// DICT-SDK tests (Security S1-S7). Run: node --test app/dictation.test.mjs (Node 22.18+ strips the .ts types).
// No dependency: a fake fetch and a synthetic Int16 source.
import { test } from "node:test";
import assert from "node:assert/strict";
import { startDictation, DictationCodes, NoticeKeys, wav } from "./dictation.ts";

const Base = "https://abs.example";
const Tenant = "d9b08c1e-0ffa-40fe-aa47-3b72de9a9528";

function json(status, body) {
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function cloud(extra = {}) {
    return { processing: "cloud", noticeVersion: "v1", source: "instance", processor: "xAI", ...extra };
}

/** A fake fetch: settings answer, then each POST takes the next answer from the list. Records every call. */
function fakeFetch(settings, posts = []) {
    const calls = [];
    const fetch = async (url, init) => {
        calls.push({ url: String(url), init });
        if (String(url).includes("/SpeechToText/Settings")) {
            if (settings instanceof Error) throw settings;
            return typeof settings === "function" ? settings() : settings;
        }
        const next = posts.shift();
        if (!next) return json(200, { text: "ok", language: "en", durationMs: 1000 });
        return typeof next === "function" ? next() : next;
    };
    return { fetch, calls, posts: () => calls.filter(c => c.init?.method === "POST") };
}

async function* loud(samples, frame = 4000) {
    for (let at = 0; at < samples; at += frame) {
        const out = new Int16Array(Math.min(frame, samples - at));
        out.fill(8000);
        yield out;
    }
}

function options(fake, extra = {}) {
    return {
        baseUrl: Base, tenantId: Tenant, getToken: () => "token-abc", confirmedNoticeVersion: "v1",
        source: loud(16000), sampleRate: 16000, fetch: fake.fetch, ...extra,
    };
}

async function collect(session) {
    const events = [];
    for await (const event of session) events.push(event);
    return events;
}

function errorOf(events) {
    return events.find(e => e.kind === "error")?.error;
}

// S2: the setting decides; anything but "cloud" sends no audio.
for (const [name, settings] of [
    ["on_device", json(200, cloud({ processing: "on_device" }))],
    ["an unknown value", json(200, cloud({ processing: "maybe" }))],
    ["a 403 forbidden_local", json(403, { errorCode: "dictation.forbidden_local" })],
    ["a 503 settings_unavailable", json(503, { errorCode: "dictation.settings_unavailable" })],
    ["no answer", new TypeError("network down")],
    ["an unreadable answer", new Response("not json", { status: 200 })],
]) {
    test(`S2: ${name} ends the session with forbidden_local and sends no audio`, async () => {
        const fake = fakeFetch(settings);
        const events = await collect(startDictation(options(fake)));

        assert.equal(errorOf(events)?.code, DictationCodes.forbiddenLocal);
        assert.equal(fake.posts().length, 0);
        assert.equal(events.at(-1).kind, "closed");
    });
}

test("S2: PascalCase settings fields are read too", async () => {
    const fake = fakeFetch(json(200, { Processing: "cloud", NoticeVersion: "v1", Source: "workspace", Processor: null }));
    const events = await collect(startDictation(options(fake)));

    assert.equal(events[0].kind, "ready");
    assert.equal(events[0].settings.source, "workspace");
    assert.equal(fake.posts().length, 1);
});

// S1: the notice version is required, never filled in, never retried.
test("S1: a missing confirmedNoticeVersion is refused before any request", async () => {
    const fake = fakeFetch(json(200, cloud()));
    const events = await collect(startDictation(options(fake, { confirmedNoticeVersion: undefined })));

    assert.equal(errorOf(events)?.code, DictationCodes.invalidOptions);
    assert.equal(fake.calls.length, 0);
});

test("S1: a stale confirmed version ends the session before any audio", async () => {
    const fake = fakeFetch(json(200, cloud({ noticeVersion: "v2" })));
    const events = await collect(startDictation(options(fake, { confirmedNoticeVersion: "v1" })));

    assert.equal(errorOf(events)?.code, DictationCodes.noticeRequired);
    assert.equal(fake.posts().length, 0);
});

test("S1: a 428 ends the session with notice_required and is never retried", async () => {
    const fake = fakeFetch(json(200, cloud()), [json(428, { errorCode: "dictation.notice_required" })]);
    const events = await collect(startDictation(options(fake, { source: loud(48000), maxClipSeconds: 1 })));

    const error = errorOf(events);
    assert.equal(error?.code, DictationCodes.noticeRequired);
    assert.equal(error?.status, 428);
    assert.equal(fake.posts().length, 1, "no retry and no further clip");
});

test("S1: every clip carries the caller's version and language in the query, and the token only in a header", async () => {
    const fake = fakeFetch(json(200, cloud()));
    const events = await collect(startDictation(options(fake, { source: loud(40000), maxClipSeconds: 1, language: "es-CO" })));

    assert.equal(events.filter(e => e.kind === "final").length, 3, "1 s ceiling over 2.5 s of audio");
    for (const call of fake.posts()) {
        const url = new URL(call.url);
        assert.equal(url.searchParams.get("confirmedNoticeVersion"), "v1");
        assert.equal(url.searchParams.get("language"), "es-CO");
        assert.equal(call.init.headers.Authorization, "Bearer token-abc");
        assert.equal(call.init.headers["X-TenantId"], Tenant);
        assert.equal(call.init.headers["Content-Type"], "audio/wav");
    }
    for (const call of fake.calls) assert.ok(!call.url.includes("token-abc"), "a token never goes in a URL");
});

// S3: one clip in flight.
test("S3: clips are posted one at a time", async () => {
    let inFlight = 0;
    let most = 0;
    const slow = () => new Promise(resolve => {
        inFlight++;
        most = Math.max(most, inFlight);
        setTimeout(() => { inFlight--; resolve(json(200, { text: "x", language: "en", durationMs: 1000 })); }, 5);
    });
    const fake = fakeFetch(json(200, cloud()), [slow, slow, slow]);
    await collect(startDictation(options(fake, { source: loud(40000), maxClipSeconds: 1 })));

    assert.equal(most, 1);
});

test("S3: a pause after 2 s of speech closes a clip early", async () => {
    async function* speechThenPause() {
        yield* loud(32000);
        yield new Int16Array(16000);
        yield* loud(8000);
    }
    const fake = fakeFetch(json(200, cloud()));
    const events = await collect(startDictation(options(fake, { source: speechThenPause() })));

    assert.equal(events.filter(e => e.kind === "final").length, 2);
});

// S4: busy gets one retry; nothing else is retried.
test("S4: busy is retried once, then succeeds", async () => {
    const fake = fakeFetch(json(200, cloud()), [json(429, { errorCode: "dictation.busy" })]);
    const events = await collect(startDictation(options(fake)));

    assert.equal(fake.posts().length, 2);
    assert.equal(events.filter(e => e.kind === "final").length, 1);
    assert.equal(errorOf(events), undefined);
});

test("S4: busy twice ends the session with busy", async () => {
    const fake = fakeFetch(json(200, cloud()),
        [json(429, { errorCode: "dictation.busy" }), json(429, { errorCode: "dictation.busy" })]);
    const events = await collect(startDictation(options(fake)));

    assert.equal(errorOf(events)?.code, DictationCodes.busy);
    assert.equal(fake.posts().length, 2);
});

test("S4: provider_unavailable is not retried", async () => {
    const fake = fakeFetch(json(200, cloud()), [json(503, { errorCode: "dictation.provider_unavailable" })]);
    const events = await collect(startDictation(options(fake)));

    assert.equal(errorOf(events)?.code, DictationCodes.providerUnavailable);
    assert.equal(fake.posts().length, 1);
});

// S5: no audio, text or token in errors or console output.
test("S5: a canary token, phrase and server message never reach an error or the console", async () => {
    const canaryToken = "canary-token-7f3a";
    const canaryText = "canary phrase 91c2";
    const printed = [];
    const saved = { log: console.log, info: console.info, warn: console.warn, error: console.error, debug: console.debug };
    for (const name of Object.keys(saved)) console[name] = (...args) => printed.push(args.map(String).join(" "));
    try {
        const fake = fakeFetch(json(200, cloud()), [
            json(200, { text: canaryText, language: "en", durationMs: 1000 }),
            json(400, { errorCode: "dictation.audio_invalid", errorMessage: `bad audio ${canaryText} ${canaryToken}` }),
        ]);
        const events = await collect(startDictation(options(fake, {
            source: loud(40000), maxClipSeconds: 1, getToken: () => canaryToken,
        })));

        const error = errorOf(events);
        assert.equal(error?.code, DictationCodes.audioInvalid);
        for (const leak of [canaryToken, canaryText]) {
            assert.ok(!error.message.includes(leak));
            assert.ok(!String(error.stack).includes(leak));
            assert.ok(!printed.some(line => line.includes(leak)));
        }
    } finally {
        Object.assign(console, saved);
    }
});

// S6: the language hint is checked on the client.
for (const language of ["es CO", "x".repeat(36), "es-CO;drop", ""]) {
    test(`S6: the language hint ${JSON.stringify(language.slice(0, 12))} is refused before any request`, async () => {
        const fake = fakeFetch(json(200, cloud()));
        const events = await collect(startDictation(options(fake, { language })));

        assert.equal(errorOf(events)?.code, DictationCodes.languageInvalid);
        assert.equal(fake.calls.length, 0);
    });
}

test("an abort ends the session without an error event", async () => {
    const controller = new AbortController();
    async function* endless() {
        for (;;) {
            yield new Int16Array(1600);
            await new Promise(resolve => setTimeout(resolve, 1));
        }
    }
    const fake = fakeFetch(json(200, cloud()));
    setTimeout(() => controller.abort(), 20);
    const events = await collect(startDictation(options(fake, { source: endless(), signal: controller.signal })));

    assert.equal(errorOf(events), undefined);
    assert.equal(events.at(-1).kind, "closed");
});

test("wav writes a 44-byte PCM16 mono header", () => {
    const bytes = wav(new Int16Array([1, -1]), 16000);
    const view = new DataView(bytes.buffer);

    assert.equal(bytes.length, 48);
    assert.equal(String.fromCharCode(...bytes.subarray(0, 4)), "RIFF");
    assert.equal(String.fromCharCode(...bytes.subarray(8, 12)), "WAVE");
    assert.equal(view.getUint16(22, true), 1, "mono");
    assert.equal(view.getUint32(24, true), 16000);
    assert.equal(view.getUint16(34, true), 16, "16-bit");
    assert.equal(view.getInt16(46, true), -1);
});

test("the notice keys carry the version", () => {
    for (const key of Object.values(NoticeKeys)) assert.match(key, /^dictation\.notice\.v1\./);
});

// ---- DICT-SDK-STREAM (8015): the stream transport (Security DESIGN OK m1798566903302, Comms wire m1798566956200) ----

const Ticket = "Tk7_canary-AbCdEfGhIjK"; // 22 base64url characters
const StreamUrl = `wss://abs.example/api/v2/IntelligenceService/SpeechToText/Stream`;

function ticketAnswer(extra = {}) {
    return json(200, { ticket: Ticket, socketUrl: StreamUrl, expiresInSeconds: 30, subprotocol: "abs.dictation.v1", ...extra });
}

/** A fake WebSocket class. Each new socket runs the next script (or the last one) once it is built. */
function fakeSockets(...scripts) {
    const sockets = [];
    class FakeSocket {
        constructor(url, protocols) {
            this.url = url;
            this.protocols = protocols;
            this.readyState = 0;
            this.bufferedAmount = 0;
            this.sent = [];
            this.closedBy = undefined;
            this.protocol = "";
            const script = scripts[Math.min(sockets.length, scripts.length - 1)];
            sockets.push(this);
            setTimeout(() => script(this), 0);
        }
        send(data) {
            this.sent.push(data);
            if (typeof data === "string" && this.onText) this.onText(JSON.parse(data));
        }
        close(code) {
            this.closedBy = code;
            this.readyState = 3;
        }
        open(protocol = "abs.dictation.v1") {
            this.protocol = protocol;
            this.readyState = 1;
            this.onopen?.({});
        }
        event(body) {
            this.onmessage?.({ data: JSON.stringify(body) });
        }
        serverClose(code, reason = "server words here") {
            this.readyState = 3;
            this.onclose?.({ code, reason });
        }
    }
    return { WebSocket: FakeSocket, sockets };
}

/** Opens, answers a final per stop, and ends with close 4000 after the stop frame. */
function happyScript(socket) {
    socket.onText = frame => {
        if (frame.type === "stop") setTimeout(() => socket.serverClose(4000, "end"), 0);
    };
    socket.open();
    socket.event({ type: "partial", text: "hel" });
    socket.event({ type: "final", text: "hello", durationMs: 900 });
    socket.event({ type: "formatted", text: "Hello." });
    socket.event({ type: "command-result", commandId: "new_line" });
}

async function* slow(frames, samples = 1600, gapMs = 30) {
    for (let i = 0; i < frames; i++) {
        await new Promise(resolve => setTimeout(resolve, gapMs));
        yield new Int16Array(samples).fill(8000);
    }
}

function streamOptions(fake, sockets, extra = {}) {
    return options(fake, { transport: "stream", WebSocket: sockets.WebSocket, source: loud(4800, 1600), ...extra });
}

test("stream: the offer is exactly the subprotocol and the ticket, events map, and the stop ends with close 4000", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(happyScript);
    const started = Date.now();

    const events = await collect(startDictation(streamOptions(fake, sockets)));

    assert.equal(errorOf(events), undefined);
    assert.deepEqual(events.map(e => e.kind), ["ready", "partial", "final", "formatted", "commandResult", "closed"]);
    assert.equal(events[2].text, "hello");
    assert.equal(events[4].command, "new_line");
    const socket = sockets.sockets.single ?? sockets.sockets[0];
    assert.equal(sockets.sockets.length, 1);
    assert.equal(socket.url, StreamUrl);
    assert.deepEqual(socket.protocols, ["abs.dictation.v1", `ticket.${Ticket}`]);
    const audio = socket.sent.filter(d => typeof d !== "string");
    assert.equal(audio.reduce((n, d) => n + d.byteLength, 0), 4800 * 2);
    for (const frame of audio) assert.ok(frame.byteLength >= 640 && frame.byteLength <= 32768, `frame ${frame.byteLength}`);
    assert.deepEqual(JSON.parse(socket.sent.at(-1)), { type: "stop" });
    // 300 ms of audio, never faster than 1.5x: at least 200 ms minus the first frame's share.
    assert.ok(Date.now() - started >= 150, `paced ${Date.now() - started} ms`);

    const ticketPost = fake.posts()[0];
    assert.match(ticketPost.url, /\/SpeechToText\/StreamTickets$/);
    assert.deepEqual(JSON.parse(ticketPost.init.body), { confirmedNoticeVersion: "v1" });
    assert.equal(ticketPost.init.headers.Authorization, "Bearer token-abc");
});

test("stream: frames are re-cut to 640 B to 32 KiB whatever the source frame size", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(happyScript);
    async function* odd() {
        yield new Int16Array(100); // 200 B, below the floor: held
        yield new Int16Array(40000); // 80000 B: cut at 32 KiB
        yield new Int16Array(7); // the tail
    }

    await collect(startDictation(streamOptions(fake, sockets, { source: odd() })));

    const sizes = sockets.sockets[0].sent.filter(d => typeof d !== "string").map(d => d.byteLength);
    assert.equal(sizes.reduce((a, b) => a + b, 0), (100 + 40000 + 7) * 2);
    for (const size of sizes.slice(0, -1)) assert.ok(size >= 640 && size <= 32768, `frame ${size}`);
    assert.ok(sizes.at(-1) <= 32768);
});

for (const [name, settings, code] of [
    ["on_device", json(200, cloud({ processing: "on_device" })), DictationCodes.forbiddenLocal],
    ["a stale notice", json(200, cloud({ noticeVersion: "v2" })), DictationCodes.noticeRequired],
]) {
    test(`stream: ${name} sends no ticket request and builds no socket`, async () => {
        const fake = fakeFetch(settings, [ticketAnswer()]);
        const sockets = fakeSockets(happyScript);

        const events = await collect(startDictation(streamOptions(fake, sockets)));

        assert.equal(errorOf(events)?.code, code);
        assert.equal(fake.posts().length, 0);
        assert.equal(sockets.sockets.length, 0);
    });
}

for (const [name, answer] of [
    ["a ws: url", { socketUrl: StreamUrl.replace("wss:", "ws:") }],
    ["another host", { socketUrl: StreamUrl.replace("abs.example", "evil.example") }],
    ["another port", { socketUrl: StreamUrl.replace("abs.example", "abs.example:8443") }],
    ["userinfo", { socketUrl: StreamUrl.replace("wss://", "wss://u:p@") }],
    ["a query", { socketUrl: StreamUrl + "?x=1" }],
    ["another path", { socketUrl: StreamUrl.replace("/Stream", "/Other") }],
    ["a short ticket", { ticket: "short" }],
    ["a ticket with a bad character", { ticket: "Tk7_canary-AbCdEfGhIj!" }],
]) {
    test(`stream: ${name} in the ticket reply never builds a socket`, async () => {
        const fake = fakeFetch(json(200, cloud()), [ticketAnswer(answer)]);
        const sockets = fakeSockets(happyScript);

        const events = await collect(startDictation(streamOptions(fake, sockets)));

        assert.equal(errorOf(events)?.code, DictationCodes.requestFailed);
        assert.equal(sockets.sockets.length, 0);
    });
}

test("stream: a server that echoes another protocol is closed and the session ends", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(socket => socket.open(`ticket.${Ticket}`));

    const events = await collect(startDictation(streamOptions(fake, sockets)));

    assert.equal(errorOf(events)?.code, DictationCodes.requestFailed);
    assert.equal(sockets.sockets[0].closedBy, 1000);
    assert.equal(sockets.sockets[0].sent.length, 0);
});

for (const [close, code] of [
    [4001, DictationCodes.streamRefused],
    [4002, DictationCodes.unpriced],
    [4003, DictationCodes.forbiddenLocal],
    [4009, DictationCodes.tooLarge],
    [4013, DictationCodes.tooLong],
    [4028, DictationCodes.noticeRequired],
    [4029, DictationCodes.busy],
    [4999, DictationCodes.requestFailed],
]) {
    test(`stream: close ${close} ends with ${code}, is never retried and never shows the server's words`, async () => {
        const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer()]);
        const sockets = fakeSockets(socket => {
            socket.open();
            setTimeout(() => socket.serverClose(close), 5);
        });

        const events = await collect(startDictation(streamOptions(fake, sockets, { source: slow(20) })));

        const error = errorOf(events);
        assert.equal(error?.code, code);
        assert.doesNotMatch(error.message, /server words/);
        assert.equal(fake.posts().length, 1);
        assert.equal(sockets.sockets.length, 1);
    });
}

test("stream: 4011 reconnects once with a new ticket and no frame is lost", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer()]);
    const sockets = fakeSockets(
        socket => {
            socket.open();
            setTimeout(() => socket.serverClose(4011), 70);
        },
        happyScript);

    const events = await collect(startDictation(streamOptions(fake, sockets, { source: slow(6) })));

    assert.equal(errorOf(events), undefined);
    assert.equal(fake.posts().length, 2);
    assert.equal(sockets.sockets.length, 2);
    const bytes = sockets.sockets.flatMap(s => s.sent.filter(d => typeof d !== "string")).reduce((n, d) => n + d.byteLength, 0);
    assert.equal(bytes, 6 * 1600 * 2);
});

test("stream: a second 4011 ends with provider_unavailable after exactly two tickets", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer(), ticketAnswer()]);
    const sockets = fakeSockets(socket => {
        socket.open();
        setTimeout(() => socket.serverClose(4011), 20);
    });

    const events = await collect(startDictation(streamOptions(fake, sockets, { source: slow(30) })));

    assert.equal(errorOf(events)?.code, DictationCodes.providerUnavailable);
    assert.equal(fake.posts().length, 2);
});

test("stream: a refusal before the upgrade (1006, never opened) is retried once, then provider_unavailable", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer(), ticketAnswer()]);
    const sockets = fakeSockets(socket => {
        socket.onerror?.({});
        socket.serverClose(1006);
    });

    const events = await collect(startDictation(streamOptions(fake, sockets)));

    assert.equal(errorOf(events)?.code, DictationCodes.providerUnavailable);
    assert.equal(fake.posts().length, 2);
    assert.equal(sockets.sockets.length, 2);
});

test("stream: a refused ticket mint ends with its code and builds no socket", async () => {
    const fake = fakeFetch(json(200, cloud()), [json(403, { errorCode: "dictation.forbidden" })]);
    const sockets = fakeSockets(happyScript);

    const events = await collect(startDictation(streamOptions(fake, sockets)));

    assert.equal(errorOf(events)?.code, DictationCodes.forbidden);
    assert.equal(sockets.sockets.length, 0);
});

test("stream: only 16 kHz is accepted, before any request", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(happyScript);

    const events = await collect(startDictation(streamOptions(fake, sockets, { sampleRate: 24000 })));

    assert.equal(errorOf(events)?.code, DictationCodes.invalidOptions);
    assert.equal(fake.calls.length, 0);
});

test("stream: setMode(\"dictation\") sends the mode frame; the clip transport ignores it", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(socket => {
        happyScript(socket);
    });
    const session = startDictation(streamOptions(fake, sockets, { source: slow(4) }));
    const seen = [];
    for await (const event of session) {
        seen.push(event);
        if (event.kind === "partial") session.setMode("dictation");
    }

    const texts = sockets.sockets[0].sent.filter(d => typeof d === "string").map(d => JSON.parse(d));
    assert.deepEqual(texts[0], { type: "mode", value: "dictation" });
    assert.equal(errorOf(seen), undefined);
    startDictation(options(fakeFetch(json(200, cloud())))).setMode("dictation"); // no throw
});

test("stream: command mode is not offered; setMode(\"command\") sends no frame and the stream ends normally", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(socket => {
        happyScript(socket);
    });
    const session = startDictation(streamOptions(fake, sockets, { source: slow(4) }));
    const seen = [];
    for await (const event of session) {
        seen.push(event);
        if (event.kind === "partial") session.setMode("command"); // a plain JS caller, past the type
    }

    const modes = sockets.sockets[0].sent.filter(d => typeof d === "string").map(d => JSON.parse(d))
        .filter(m => m.type === "mode");
    assert.deepEqual(modes, []);
    assert.equal(errorOf(seen), undefined);
    assert.equal(seen.at(-1).kind, "closed");
    startDictation(options(fakeFetch(json(200, cloud())))).setMode("command"); // no throw
});

test("stream: an abort sends stop and ends without an error event", async () => {
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer()]);
    const sockets = fakeSockets(socket => socket.open());
    const controller = new AbortController();
    async function* live() {
        yield new Int16Array(1600);
        await new Promise(() => {}); // a microphone that never yields again
    }
    setTimeout(() => controller.abort(), 50);

    const events = await collect(startDictation(streamOptions(fake, sockets, { source: live(), signal: controller.signal })));

    assert.equal(errorOf(events), undefined);
    assert.equal(events.at(-1).kind, "closed");
    assert.deepEqual(JSON.parse(sockets.sockets[0].sent.at(-1)), { type: "stop" });
});

test("stream: the ticket appears only in the one offer: never in an event, an error, a URL or a request", async () => {
    const runs = [];
    for (const script of [happyScript, socket => { socket.open(); setTimeout(() => socket.serverClose(4001), 5); }]) {
        const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer()]);
        const sockets = fakeSockets(script);
        const events = await collect(startDictation(streamOptions(fake, sockets, { source: slow(3) })));
        runs.push({ fake, sockets, events });
    }

    for (const { fake, sockets, events } of runs) {
        const seen = JSON.stringify(events.map(e => e.kind === "error" ? { code: e.error.code, message: e.error.message } : e));
        assert.ok(!seen.includes(Ticket), "an event carries the ticket");
        for (const call of fake.calls) assert.ok(!call.url.includes(Ticket) && !String(call.init?.body ?? "").includes(Ticket));
        for (const socket of sockets.sockets) {
            assert.ok(!socket.url.includes(Ticket));
            assert.equal(socket.protocols.filter(p => p.includes(Ticket)).length, 1);
            assert.ok(socket.sent.every(d => typeof d !== "string" || !d.includes(Ticket)));
        }
    }
    // Positive control: the scan finds the ticket where it must be.
    assert.ok(runs[0].sockets.sockets[0].protocols.join(",").includes(Ticket));
});

test("stream: a stop with no close in 10 s ends with request_failed, never a silent normal end", async () => {
    // Comms m1798567309939: the last final may be missing, so the caller must see it.
    const fake = fakeFetch(json(200, cloud()), [ticketAnswer(), ticketAnswer()]);
    const sockets = fakeSockets(socket => socket.open());

    const events = await collect(startDictation(streamOptions(fake, sockets)));

    assert.equal(errorOf(events)?.code, DictationCodes.requestFailed);
    assert.deepEqual(JSON.parse(sockets.sockets[0].sent.at(-1)), { type: "stop" });
    assert.equal(fake.posts().length, 1);
});
