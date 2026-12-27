// Requests every external link used in the content and site config.
import fs from "node:fs";
import path from "node:path";

const files = fs.readdirSync("content", { recursive: true }).map(String).filter((f) => f.endsWith(".md")).map((f) => path.join("content", f));
files.push("src/lib/site.ts");
const urls = new Map();
for (const f of files) {
  for (const m of fs.readFileSync(f, "utf8").matchAll(/https?:\/\/[^\s"'`)<>\]]+/g)) {
    if (m[0].includes("localhost") || m[0].includes("${")) continue;
    if (!urls.has(m[0])) urls.set(m[0], f);
  }
}

async function check([url, file]) {
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(25000), headers: { "user-agent": "Mozilla/5.0 (link check)" } });
    const to = res.headers.get("location") ?? "";
    const host = new URL(url).hostname;
    // Streamlit always redirects through its own sign-in host, and LinkedIn blocks automated requests.
    const manual = host.endsWith("linkedin.com") || host.endsWith("streamlit.app");
    const login = /vercel\.com\/(login|sso)/.test(to);
    const ok = (res.status < 400 && !login) || manual;
    return { ok, line: `${ok ? (manual ? "MANUAL" : "ok    ") : "FAIL  "} ${res.status} ${url}${ok ? "" : ` (${file})`}` };
  } catch (e) {
    return { ok: false, line: `FAIL   ${e.name} ${url} (${file})` };
  }
}

const results = await Promise.all([...urls].map(check));
console.log(results.map((r) => r.line).sort().join("\n"));
process.exit(results.every((r) => r.ok) ? 0 : 1);
