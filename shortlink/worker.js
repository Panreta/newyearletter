// Short links for New Year letters.
//
//   POST /api/letters   (Authorization: Bearer <WRITE_KEY>)  body: {"code": "<letter code>"}
//        → {"id": "k3F9xQ", "url": "https://<this worker>/k3F9xQ"}
//   GET  /<id>          → redirects to SITE_URL#<letter code>
//
// The letter code is the same compressed text the full link carries after "#".
// Storage: Workers KV namespace bound as LETTERS.
//   "l:<id>"   → letter code
//   "c:<hash>" → id   (so the same letter always gets the same short link)

const ID_CHARS = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O/1/l/I
const ID_LEN = 6;
const MAX_CODE = 20000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const site = env.SITE_URL;
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (url.pathname === "/api/letters" && request.method === "POST") {
      return createLetter(request, env, url, cors);
    }

    if (request.method === "GET" || request.method === "HEAD") {
      const id = url.pathname.slice(1);
      if (id === "") return Response.redirect(site, 302);
      if (id === "api/health") return json({ ok: true }, 200, cors);
      if (/^[A-Za-z0-9]{4,12}$/.test(id)) {
        const code = await env.LETTERS.get("l:" + id);
        if (code) {
          return new Response(null, {
            status: 302,
            headers: { Location: site + "#" + code, "Cache-Control": "public, max-age=300", "Referrer-Policy": "no-referrer" },
          });
        }
      }
      return notFound(site);
    }

    return new Response("Method not allowed", { status: 405 });
  },
};

async function createLetter(request, env, url, cors) {
  const auth = request.headers.get("Authorization") || "";
  if (!env.WRITE_KEY || !timingSafeEqual(auth, "Bearer " + env.WRITE_KEY)) {
    return json({ error: "wrong key" }, 401, cors);
  }
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400, cors); }
  const code = body && body.code;
  if (typeof code !== "string" || !/^[zp][A-Za-z0-9_-]+$/.test(code) || code.length > MAX_CODE) {
    return json({ error: "bad letter code" }, 400, cors);
  }

  const hash = await sha256(code);
  let id = await env.LETTERS.get("c:" + hash);
  if (!id) {
    for (let tries = 0; tries < 5 && !id; tries++) {
      const candidate = randomId();
      if (!(await env.LETTERS.get("l:" + candidate))) id = candidate;
    }
    if (!id) return json({ error: "could not allocate id" }, 500, cors);
    await env.LETTERS.put("l:" + id, code);
    await env.LETTERS.put("c:" + hash, id);
  }
  return json({ id, url: url.origin + "/" + id }, 200, cors);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const h = { "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Max-Age": "86400", Vary: "Origin" };
  if (allowed.includes(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), { status, headers: { ...headers, "Content-Type": "application/json" } });

function randomId() {
  const bytes = crypto.getRandomValues(new Uint8Array(ID_LEN));
  return Array.from(bytes, (b) => ID_CHARS[b % ID_CHARS.length]).join("");
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function notFound(site) {
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Letter not found</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1026;color:#f3eee2;font-family:Georgia,serif;text-align:center;padding:16px">
<div><h1 style="font-weight:400">This letter couldn't be found</h1>
<p>The link may be incomplete. Ask the sender to send it again.</p>
<p><a style="color:#e8c27a" href="${site}">Write your own New Year letter</a></p></div></body>`;
  return new Response(html, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
