// DICT-SDK (2.8.7): a dictation helper for the ABS API. Hand-written; the clients/* folders are generated.
//
// It turns a stream of PCM16 audio into text with the ABS speech-to-text route
// (POST api/v2/IntelligenceService/SpeechToText/Transcriptions). Audio is cut into clips of at most 25 s, on a
// pause or at the ceiling; one clip is in flight at a time and each clip yields one "final" event.
//
// Rules (Security DESIGN OK S1-S7, Comms 7700 D2):
//  - Before any audio is sent, the helper reads the workspace setting (GET .../SpeechToText/Settings). Audio goes out
//    only when processing is "cloud". "on_device", an unknown value, a refusal or no answer ends the session with
//    dictation.forbidden_local, and nothing is sent. There is no fallback.
//  - The caller passes the notice version its user confirmed (confirmedNoticeVersion). The helper never fills it in.
//    When it differs from the server's noticeVersion, or the server answers 428 dictation.notice_required, the session
//    ends with dictation.notice_required. The helper never retries that: the caller's UI shows the notice and starts again.
//  - dictation.busy gets one retry after a short random wait. Every other refusal ends the session.
//  - No audio, text or token is ever logged, and none appears in an error message. Tokens never go in a URL.
//  - The helper returns text; it never sends a message anywhere.

/** The notice text keys (version v1). The helper ships no notice text: hosts render their own localized strings. */
export const NoticeKeys = {
    title: "dictation.notice.v1.title",
    body: "dictation.notice.v1.body",
    processor: "dictation.notice.v1.processor",
    confirm: "dictation.notice.v1.confirm",
    indicator: "dictation.notice.v1.indicator",
} as const;

/** The refusal codes the server and the helper use. */
export const DictationCodes = {
    audioInvalid: "dictation.audio_invalid",
    tooLong: "dictation.too_long",
    tooLarge: "dictation.too_large",
    formatUnsupported: "dictation.format_unsupported",
    empty: "dictation.empty",
    languageInvalid: "dictation.language_invalid",
    busy: "dictation.busy",
    forbidden: "dictation.forbidden",
    providerUnavailable: "dictation.provider_unavailable",
    forbiddenLocal: "dictation.forbidden_local",
    noticeRequired: "dictation.notice_required",
    settingsUnavailable: "dictation.settings_unavailable",
    /** The helper's own code for a failure it cannot name (a network error, an unreadable answer). */
    requestFailed: "dictation.request_failed",
    /** The helper's own code for a caller-side mistake (a missing option, a bad sample rate). */
    invalidOptions: "dictation.invalid_options",
} as const;

/** A refusal. Its message is fixed per code and never carries audio, text, a token or a server message. */
export class DictationError extends Error {
    readonly code: string;
    readonly status: number | undefined;

    constructor(code: string, status?: number) {
        super(`Dictation stopped: ${code}${status === undefined ? "" : ` (HTTP ${status})`}.`);
        this.name = "DictationError";
        this.code = code;
        this.status = status;
    }
}

/** The workspace setting, as GET .../SpeechToText/Settings returns it. */
export interface DictationSettings {
    processing: string;
    noticeVersion: string;
    source: string;
    processor: string | null;
}

export type DictationEvent =
    | { kind: "ready"; settings: DictationSettings }
    | { kind: "final"; text: string; language: string | null; durationMs: number }
    | { kind: "error"; error: DictationError }
    | { kind: "closed" };

export interface DictationOptions {
    /** The API origin, for example https://absuite.net. */
    baseUrl: string;
    /** The workspace (tenant) id; it goes in the X-TenantId header. */
    tenantId: string;
    /** Called before each request; its token goes only in the Authorization header and is never kept. */
    getToken: () => string | Promise<string>;
    /** The notice version the user confirmed in the host's UI. Required; the helper never fills it in. */
    confirmedNoticeVersion: string;
    /** Mono PCM16 audio frames. */
    source: AsyncIterable<Int16Array>;
    /** The source's sample rate: 16000 or 24000 (the server's range). */
    sampleRate: number;
    /** A BCP 47 language hint, at most 35 characters. The server stays the authority. */
    language?: string;
    signal?: AbortSignal;
    /** Replaceable for tests and non-browser hosts. Defaults to globalThis.fetch. */
    fetch?: typeof fetch;
    /** The clip ceiling in seconds (default 25, at most 60). */
    maxClipSeconds?: number;
}

const SettingsPath = "/api/v2/IntelligenceService/SpeechToText/Settings";
const TranscriptionsPath = "/api/v2/IntelligenceService/SpeechToText/Transcriptions";
const LanguagePattern = /^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/;
const SilenceRms = 500;
const SilenceMs = 700;
const MinClipMs = 2000;

/** Starts a dictation session. Iterate it for events; it ends with "closed" (after an "error" when it was refused). */
export function startDictation(options: DictationOptions): AsyncIterable<DictationEvent> {
    return { [Symbol.asyncIterator]: () => run(options)[Symbol.asyncIterator]() };
}

async function* run(options: DictationOptions): AsyncGenerator<DictationEvent> {
    try {
        validate(options);
        const settings = await readSettings(options);
        if (settings.processing !== "cloud") throw new DictationError(DictationCodes.forbiddenLocal);
        if (settings.noticeVersion !== options.confirmedNoticeVersion) throw new DictationError(DictationCodes.noticeRequired);
        yield { kind: "ready", settings };

        const ceiling = Math.min(options.maxClipSeconds ?? 25, 60) * options.sampleRate;
        for await (const clip of clips(options.source, options.sampleRate, ceiling, options.signal)) {
            yield { kind: "final", ...(await transcribe(options, clip)) };
        }
    } catch (failure) {
        if (!isAbort(failure, options.signal)) yield { kind: "error", error: asDictationError(failure) };
    }
    yield { kind: "closed" };
}

function validate(options: DictationOptions): void {
    if (!options || typeof options.baseUrl !== "string" || !options.baseUrl
        || typeof options.tenantId !== "string" || !options.tenantId
        || typeof options.getToken !== "function"
        || typeof options.confirmedNoticeVersion !== "string" || !options.confirmedNoticeVersion
        || !options.source
        || (options.sampleRate !== 16000 && options.sampleRate !== 24000)) {
        throw new DictationError(DictationCodes.invalidOptions);
    }
    if (options.language !== undefined
        && (options.language.length > 35 || !LanguagePattern.test(options.language))) {
        throw new DictationError(DictationCodes.languageInvalid);
    }
}

async function headers(options: DictationOptions): Promise<Record<string, string>> {
    const token = await options.getToken();
    return { Authorization: `Bearer ${token}`, "X-TenantId": options.tenantId };
}

async function send(options: DictationOptions, url: string, init: RequestInit): Promise<Response> {
    const fetcher = options.fetch ?? globalThis.fetch;
    try {
        return await fetcher(url, { ...init, signal: options.signal });
    } catch (failure) {
        if (isAbort(failure, options.signal)) throw failure;
        throw new DictationError(DictationCodes.requestFailed);
    }
}

async function readSettings(options: DictationOptions): Promise<DictationSettings> {
    let response: Response;
    try {
        response = await send(options, join(options.baseUrl, SettingsPath), {
            method: "GET",
            headers: await headers(options),
        });
    } catch (failure) {
        // No answer is never "cloud" either (S2).
        if (isAbort(failure, options.signal)) throw failure;
        throw new DictationError(DictationCodes.forbiddenLocal);
    }
    // A refusal, including 403 forbidden_local and 503 settings_unavailable, never means "cloud".
    if (!response.ok) throw new DictationError(DictationCodes.forbiddenLocal, response.status);

    let body: unknown;
    try {
        body = await response.json();
    } catch {
        throw new DictationError(DictationCodes.forbiddenLocal, response.status);
    }
    const processing = field(body, "processing");
    const noticeVersion = field(body, "noticeVersion");
    if (typeof processing !== "string" || typeof noticeVersion !== "string") {
        throw new DictationError(DictationCodes.forbiddenLocal);
    }
    const source = field(body, "source");
    const processor = field(body, "processor");
    return {
        processing,
        noticeVersion,
        source: typeof source === "string" ? source : "",
        processor: typeof processor === "string" ? processor : null,
    };
}

async function transcribe(options: DictationOptions, clip: Int16Array):
    Promise<{ text: string; language: string | null; durationMs: number }> {
    const query = new URLSearchParams({ confirmedNoticeVersion: options.confirmedNoticeVersion });
    if (options.language) query.set("language", options.language);
    const url = `${join(options.baseUrl, TranscriptionsPath)}?${query.toString()}`;
    const body = wav(clip, options.sampleRate);

    for (let attempt = 0; ; attempt++) {
        const response = await send(options, url, {
            method: "POST",
            headers: { ...(await headers(options)), "Content-Type": "audio/wav" },
            body: body.buffer as ArrayBuffer,
        });
        if (response.ok) {
            const answer = await readJson(response);
            const text = field(answer, "text");
            const language = field(answer, "language");
            const durationMs = field(answer, "durationMs");
            return {
                text: typeof text === "string" ? text : "",
                language: typeof language === "string" ? language : null,
                durationMs: typeof durationMs === "number" ? durationMs : 0,
            };
        }

        const code = await errorCode(response);
        if (code === DictationCodes.busy && attempt === 0) {
            await wait(300 + Math.floor(Math.random() * 700), options.signal);
            continue;
        }
        if (response.status === 428) throw new DictationError(DictationCodes.noticeRequired, 428);
        throw new DictationError(code, response.status);
    }
}

async function errorCode(response: Response): Promise<string> {
    try {
        const code = field(await response.json(), "errorCode");
        if (typeof code === "string" && /^dictation\.[a-z_]+$/.test(code)) return code;
    } catch {
        // An unreadable error body is named by the helper's own code below.
    }
    return response.status === 428 ? DictationCodes.noticeRequired : DictationCodes.requestFailed;
}

async function readJson(response: Response): Promise<unknown> {
    try {
        return await response.json();
    } catch {
        throw new DictationError(DictationCodes.requestFailed, response.status);
    }
}

/** A JSON field read case-insensitively (the server may answer camelCase or PascalCase). */
function field(body: unknown, name: string): unknown {
    if (body === null || typeof body !== "object") return undefined;
    const wanted = name.toLowerCase();
    for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
        if (key.toLowerCase() === wanted) return value;
    }
    return undefined;
}

/** Cuts the source into clips: at the ceiling, or on a pause once a clip holds MinClipMs of audio. */
async function* clips(source: AsyncIterable<Int16Array>, sampleRate: number, ceiling: number, signal?: AbortSignal):
    AsyncGenerator<Int16Array> {
    let parts: Int16Array[] = [];
    let length = 0;
    let silent = 0;
    const silenceSamples = Math.floor(sampleRate * SilenceMs / 1000);
    const minSamples = Math.floor(sampleRate * MinClipMs / 1000);

    for await (const frame of source) {
        if (signal?.aborted) throw signal.reason ?? new DOMException("Aborted", "AbortError");
        let offset = 0;
        while (offset < frame.length) {
            const take = Math.min(frame.length - offset, ceiling - length);
            const piece = frame.subarray(offset, offset + take);
            parts.push(piece);
            length += take;
            offset += take;
            silent = rms(piece) < SilenceRms ? silent + take : 0;

            if (length >= ceiling || (length >= minSamples && silent >= silenceSamples)) {
                yield concat(parts, length);
                parts = [];
                length = 0;
                silent = 0;
            }
        }
    }
    if (length > 0) yield concat(parts, length);
}

function rms(samples: Int16Array): number {
    if (samples.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < samples.length; i++) {
        const value = samples[i] ?? 0;
        sum += value * value;
    }
    return Math.sqrt(sum / samples.length);
}

function concat(parts: Int16Array[], length: number): Int16Array {
    const out = new Int16Array(length);
    let at = 0;
    for (const part of parts) {
        out.set(part, at);
        at += part.length;
    }
    return out;
}

/** A RIFF/WAVE file: PCM16, mono, little-endian. */
export function wav(samples: Int16Array, sampleRate: number): Uint8Array {
    const dataBytes = samples.length * 2;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);
    const ascii = (at: number, text: string) => {
        for (let i = 0; i < text.length; i++) view.setUint8(at + i, text.charCodeAt(i));
    };
    ascii(0, "RIFF");
    view.setUint32(4, 36 + dataBytes, true);
    ascii(8, "WAVE");
    ascii(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    ascii(36, "data");
    view.setUint32(40, dataBytes, true);
    for (let i = 0; i < samples.length; i++) view.setInt16(44 + i * 2, samples[i] ?? 0, true);
    return new Uint8Array(buffer);
}

function join(baseUrl: string, path: string): string {
    return baseUrl.replace(/\/+$/, "") + path;
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) return reject(signal.reason);
        const timer = setTimeout(resolve, ms);
        signal?.addEventListener("abort", () => {
            clearTimeout(timer);
            reject(signal.reason);
        }, { once: true });
    });
}

function isAbort(failure: unknown, signal?: AbortSignal): boolean {
    return signal?.aborted === true || (failure instanceof Error && failure.name === "AbortError");
}

function asDictationError(failure: unknown): DictationError {
    return failure instanceof DictationError ? failure : new DictationError(DictationCodes.requestFailed);
}
