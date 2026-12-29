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
//
// DICT-SDK-STREAM (8015): transport "stream" uses the live route of DICT-1 (ADO 7753) instead of clips
// (Security DESIGN OK m1798566903302, Comms contract m1798566315305 sections 1-3):
//  - The same settings pre-read, then POST .../SpeechToText/StreamTickets mints a single-use ticket.
//  - The reply's socketUrl must be wss:, on the same host and port as baseUrl, with no userinfo or query, on the fixed
//    path, and the ticket must be 22 base64url characters. Otherwise no WebSocket is ever built.
//  - The ticket is used only in the one offer ["abs.dictation.v1", "ticket.<ticket>"]; it is never kept, logged or put
//    in a URL or an error. The server must echo exactly "abs.dictation.v1".
//  - Audio: PCM16 LE mono 16 kHz, frames of 640 B to 32 KiB, never faster than 1.5x real time, with back-pressure.
//  - The coded closes map 1:1 to DictationCodes; the server's reason text never surfaces. Only "unavailable" (4011)
//    or a drop reconnects, once, with a new ticket.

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
    /** Stream close "refused" (4001): the ticket, the offer, a changed setting or a bad frame. Never retried. */
    streamRefused: "dictation.stream_refused",
    /** Stream close "unpriced" (4002): no price or budget, or the running cost went over it. */
    unpriced: "dictation.unpriced",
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
    | { kind: "partial"; text: string }
    | { kind: "final"; text: string; language: string | null; durationMs: number }
    | { kind: "formatted"; text: string }
    | { kind: "commandResult"; command: string }
    | { kind: "error"; error: DictationError }
    | { kind: "closed" };

/** What startDictation returns: the events, plus the mode switch (stream transport only; ignored for clips). */
export interface DictationSession extends AsyncIterable<DictationEvent> {
    /**
     * Sets the dictation mode. Only the caller switches it, never speech. Command mode is not offered: the server
     * refuses it and ends the stream, so any other value is ignored and sends nothing.
     */
    setMode(mode: "dictation"): void;
}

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
    /** "clips" (default): one POST per clip. "stream": the live WebSocket route, 16 kHz only. */
    transport?: "clips" | "stream";
    /** Replaceable for tests and non-browser hosts. Defaults to globalThis.WebSocket. Stream transport only. */
    WebSocket?: typeof WebSocket;
}

const SettingsPath = "/api/v2/IntelligenceService/SpeechToText/Settings";
const TranscriptionsPath = "/api/v2/IntelligenceService/SpeechToText/Transcriptions";
const LanguagePattern = /^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$/;
const SilenceRms = 500;
const SilenceMs = 700;
const MinClipMs = 2000;

/** Starts a dictation session. Iterate it for events; it ends with "closed" (after an "error" when it was refused). */
export function startDictation(options: DictationOptions): DictationSession {
    const control: StreamControl = { mode: undefined, socket: undefined };
    return {
        [Symbol.asyncIterator]: () =>
            (options?.transport === "stream" ? runStream(options, control) : run(options))[Symbol.asyncIterator](),
        setMode(mode) {
            if (mode !== "dictation") return;
            control.mode = mode;
            sendMode(control);
        },
    };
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

// ---- stream transport (8015) ----

const StreamTicketsPath = "/api/v2/IntelligenceService/SpeechToText/StreamTickets";
const StreamPath = "/api/v2/IntelligenceService/SpeechToText/Stream";
const StreamSubprotocol = "abs.dictation.v1";
const TicketPattern = /^[A-Za-z0-9_-]{22}$/;
const StreamSampleRate = 16000;
/** 20 ms of PCM16 at 16 kHz: the server's frame floor. */
export const StreamMinFrameBytes = 640;
/** The server's frame ceiling. */
export const StreamMaxFrameBytes = 32768;
/** The helper never sends faster than this many times real time (the server's bucket allows 2). */
export const StreamPace = 1.5;
const BytesPerMs = StreamSampleRate * 2 / 1000;
const StopWaitMs = 10_000;
/** Not a wire code: no close within StopWaitMs of the stop, so a last final may be missing (Comms m1798567309939). */
const StopTimedOut = -1;
const MaxBuffered = 64 * 1024;

interface StreamControl {
    mode: "dictation" | undefined;
    socket: WebSocket | undefined;
}

type Incoming = { event: DictationEvent } | { close: number };

/** The close number to the error it ends with; null = a normal end; "retry" = one reconnect is allowed. */
function closeOutcome(code: number): DictationError | null | "retry" {
    switch (code) {
        case 4000: return null;
        case 4001: return new DictationError(DictationCodes.streamRefused);
        case 4002: return new DictationError(DictationCodes.unpriced);
        case 4003: return new DictationError(DictationCodes.forbiddenLocal);
        case 4009: return new DictationError(DictationCodes.tooLarge);
        case 4013: return new DictationError(DictationCodes.tooLong);
        case 4028: return new DictationError(DictationCodes.noticeRequired);
        case 4029: return new DictationError(DictationCodes.busy);
        case 4011:
        case 1006: return "retry";
        default: return new DictationError(DictationCodes.requestFailed);
    }
}

function sendMode(control: StreamControl): void {
    const socket = control.socket;
    if (control.mode && socket && socket.readyState === 1) {
        socket.send(JSON.stringify({ type: "mode", value: control.mode }));
    }
}

async function* runStream(options: DictationOptions, control: StreamControl): AsyncGenerator<DictationEvent> {
    const frames = streamFrames(options.source)[Symbol.asyncIterator]();
    const queue: Incoming[] = [];
    let wake: (() => void) | undefined;
    const push = (item: Incoming) => {
        queue.push(item);
        wake?.();
    };
    // One sender for the whole session; it writes to whichever socket is open, so a reconnect loses no frame.
    const link: StreamLink = { socket: undefined, startedAt: 0, sentBytes: 0, stopped: false, sourceDone: false, waiters: [] };
    let stopTimer: ReturnType<typeof setTimeout> | undefined;
    const onAbort = () => {
        if (link.socket?.readyState === 1) link.socket.send(JSON.stringify({ type: "stop" }));
        push({ close: 4000 });
    };
    let sender: Promise<void> | undefined;

    try {
        validate(options);
        if (options.sampleRate !== StreamSampleRate) throw new DictationError(DictationCodes.invalidOptions);
        const settings = await readSettings(options);
        if (settings.processing !== "cloud") throw new DictationError(DictationCodes.forbiddenLocal);
        if (settings.noticeVersion !== options.confirmedNoticeVersion) throw new DictationError(DictationCodes.noticeRequired);
        yield { kind: "ready", settings };
        options.signal?.addEventListener("abort", onAbort, { once: true });

        for (let attempt = 0; ; attempt++) {
            let socket: WebSocket;
            try {
                socket = await openStream(options, push);
            } catch (failure) {
                // A refusal before the upgrade (403 or 404) is a drop to a browser (Security R3): one more try at most.
                if (!(failure instanceof StreamDrop)) throw failure;
                if (attempt === 0 && !link.sourceDone && !options.signal?.aborted) continue;
                throw new DictationError(DictationCodes.providerUnavailable);
            }
            setSocket(link, socket);
            control.socket = socket;
            sendMode(control);
            sender ??= pump(link, frames, () => {
                if (link.socket?.readyState === 1) link.socket.send(JSON.stringify({ type: "stop" }));
                stopTimer = setTimeout(() => push({ close: StopTimedOut }), StopWaitMs);
            }).catch(() => push({ close: 1006 }));

            let outcome: DictationError | null | "retry" = null;
            for (;;) {
                if (queue.length === 0) await new Promise<void>(resolve => { wake = resolve; });
                wake = undefined;
                const item = queue.shift();
                if (item === undefined) continue;
                if ("event" in item) {
                    yield item.event;
                    continue;
                }
                outcome = closeOutcome(item.close);
                break;
            }
            setSocket(link, undefined);
            control.socket = undefined;
            if (socket.readyState === 0 || socket.readyState === 1) socket.close(1000);

            if (outcome === null || options.signal?.aborted) break;
            if (outcome === "retry") {
                if (attempt === 0 && !link.sourceDone) continue;
                throw new DictationError(DictationCodes.providerUnavailable);
            }
            throw outcome;
        }
    } catch (failure) {
        if (!isAbort(failure, options.signal)) yield { kind: "error", error: asDictationError(failure) };
    } finally {
        link.stopped = true;
        setSocket(link, undefined);
        control.socket = undefined;
        if (stopTimer !== undefined) clearTimeout(stopTimer);
        options.signal?.removeEventListener("abort", onAbort);
        // Never wait on the source here: a live microphone may not yield again. The sender checks "stopped" before any send.
        void frames.return?.(undefined).catch(() => undefined);
        void sender;
    }
    yield { kind: "closed" };
}

interface StreamLink {
    socket: WebSocket | undefined;
    startedAt: number;
    sentBytes: number;
    stopped: boolean;
    sourceDone: boolean;
    waiters: (() => void)[];
}

function setSocket(link: StreamLink, socket: WebSocket | undefined): void {
    link.socket = socket;
    link.startedAt = Date.now();
    link.sentBytes = 0;
    for (const waiter of link.waiters.splice(0)) waiter();
}

/** The open socket, or undefined once the session stopped. Waits through a reconnect. */
async function openSocket(link: StreamLink): Promise<WebSocket | undefined> {
    while (!link.stopped && (link.socket === undefined || link.socket.readyState !== 1)) {
        await new Promise<void>(resolve => link.waiters.push(resolve));
    }
    return link.stopped ? undefined : link.socket;
}

/** Pulls one frame only after the last one is out (back-pressure), never faster than StreamPace x real time. */
async function pump(link: StreamLink, frames: AsyncIterator<Uint8Array>, onSourceEnd: () => void): Promise<void> {
    for (;;) {
        const next = await frames.next();
        if (link.stopped) return;
        if (next.done) break;
        const frame = next.value;
        for (;;) {
            const socket = await openSocket(link);
            if (socket === undefined) return;
            const due = link.sentBytes / BytesPerMs / StreamPace - (Date.now() - link.startedAt);
            if (due > 0) await pause(due);
            while (link.socket === socket && socket.bufferedAmount > MaxBuffered) await pause(20);
            if (link.stopped) return;
            if (link.socket !== socket || socket.readyState !== 1) continue;
            socket.send(frame);
            link.sentBytes += frame.byteLength;
            break;
        }
    }
    link.sourceDone = true;
    if (!link.stopped) onSourceEnd();
}

/** Mints a ticket and opens the socket. Resolves once the server echoed exactly abs.dictation.v1. */
async function openStream(options: DictationOptions, push: (item: Incoming) => void): Promise<WebSocket> {
    const minted = await mintTicket(options);
    const Socket = options.WebSocket ?? globalThis.WebSocket;
    if (typeof Socket !== "function") throw new DictationError(DictationCodes.invalidOptions);

    return await new Promise<WebSocket>((resolve, reject) => {
        let opened = false;
        const socket = new Socket(minted.socketUrl, [StreamSubprotocol, "ticket." + minted.ticket]);
        socket.binaryType = "arraybuffer";
        socket.onopen = () => {
            if (socket.protocol !== StreamSubprotocol) {
                socket.close(1000);
                reject(new DictationError(DictationCodes.requestFailed));
                return;
            }
            opened = true;
            resolve(socket);
        };
        socket.onmessage = message => {
            if (typeof message.data !== "string") return;
            const event = wireEvent(message.data);
            if (event) push({ event });
        };
        socket.onclose = close => {
            if (opened) {
                push({ close: close.code });
                return;
            }
            const outcome = closeOutcome(close.code);
            reject(outcome === "retry" || outcome === null || close.code === 1005 ? new StreamDrop() : outcome);
        };
        socket.onerror = () => {
            if (!opened) reject(new StreamDrop());
        };
    });
}

/** A socket that never opened (Security R3: a 403 or 404 before the upgrade looks like 1006 to a browser). */
class StreamDrop extends Error {}

async function mintTicket(options: DictationOptions): Promise<{ ticket: string; socketUrl: string }> {
    const body: Record<string, string> = { confirmedNoticeVersion: options.confirmedNoticeVersion };
    if (options.language) body.language = options.language;
    const response = await send(options, join(options.baseUrl, StreamTicketsPath), {
        method: "POST",
        headers: { ...(await headers(options)), "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!response.ok) {
        const code = await errorCode(response);
        throw new DictationError(response.status === 428 ? DictationCodes.noticeRequired : code, response.status);
    }
    const answer = await readJson(response);
    const ticket = field(answer, "ticket");
    const socketUrl = field(answer, "socketUrl");
    if (typeof ticket !== "string" || !TicketPattern.test(ticket)
        || typeof socketUrl !== "string" || !sameHostStream(socketUrl, options.baseUrl)) {
        throw new DictationError(DictationCodes.requestFailed);
    }
    return { ticket, socketUrl };
}

/** wss:, the same host and port as baseUrl, no userinfo, query or fragment, the fixed stream path. */
export function sameHostStream(socketUrl: string, baseUrl: string): boolean {
    let socket: URL;
    let base: URL;
    try {
        socket = new URL(socketUrl);
        base = new URL(baseUrl);
    } catch {
        return false;
    }
    const port = (url: URL) => url.port || (url.protocol === "http:" || url.protocol === "ws:" ? "80" : "443");
    return socket.protocol === "wss:"
        && socket.hostname.toLowerCase() === base.hostname.toLowerCase()
        && port(socket) === port(base)
        && socket.username === "" && socket.password === ""
        && socket.search === "" && socket.hash === ""
        && socket.pathname === StreamPath;
}

/** The wire events (Comms m1798566956200): lowercase, hyphenated; "end" is a close, never an event. */
function wireEvent(data: string): DictationEvent | undefined {
    let body: unknown;
    try {
        body = JSON.parse(data);
    } catch {
        return undefined;
    }
    const type = field(body, "type");
    const text = field(body, "text");
    const words = typeof text === "string" ? text : "";
    switch (type) {
        case "partial": return { kind: "partial", text: words };
        case "final": {
            const durationMs = field(body, "durationMs");
            const language = field(body, "language");
            return {
                kind: "final",
                text: words,
                language: typeof language === "string" ? language : null,
                durationMs: typeof durationMs === "number" ? durationMs : 0,
            };
        }
        case "formatted": return { kind: "formatted", text: words };
        case "command-result": {
            const commandId = field(body, "commandId");
            return { kind: "commandResult", command: typeof commandId === "string" ? commandId : "" };
        }
        default: return undefined;
    }
}

/** Re-cuts the source into PCM16 LE frames of StreamMinFrameBytes to StreamMaxFrameBytes (the last may be shorter). */
async function* streamFrames(source: AsyncIterable<Int16Array>): AsyncGenerator<Uint8Array> {
    let held = new Uint8Array(0);
    for await (const samples of source) {
        const bytes = new Uint8Array(samples.length * 2);
        const view = new DataView(bytes.buffer);
        for (let i = 0; i < samples.length; i++) view.setInt16(i * 2, samples[i] ?? 0, true);
        const joined = new Uint8Array(held.length + bytes.length);
        joined.set(held, 0);
        joined.set(bytes, held.length);
        let at = 0;
        while (joined.length - at >= StreamMinFrameBytes) {
            const take = Math.min(joined.length - at, StreamMaxFrameBytes);
            yield joined.slice(at, at + take);
            at += take;
        }
        held = joined.slice(at);
    }
    if (held.length > 0) yield held;
}

function pause(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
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
