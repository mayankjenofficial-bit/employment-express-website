// Password lock for /team/ (HTTP Basic Auth). Username: team
// Only a SHA-256 hash of the password is stored here, never the password itself.
const PASSWORD_HASH = "847d9ef0a709403ad579aeb542dffab6720f2eaeea4b079dfe7790425d3af97c";

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function onRequest(context) {
  const header = context.request.headers.get("Authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const i = decoded.indexOf(":");
      const user = decoded.slice(0, i);
      const pass = decoded.slice(i + 1);
      if (user === "team" && safeEqual(await sha256(pass), PASSWORD_HASH)) {
        const res = await context.next();
        const out = new Response(res.body, res);
        out.headers.set("Cache-Control", "private, no-store");
        out.headers.set("X-Robots-Tag", "noindex, nofollow");
        return out;
      }
    } catch (e) {}
  }
  return new Response("Team login required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Employment Express Team", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow"
    }
  });
}
