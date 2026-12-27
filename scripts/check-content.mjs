// Checks every content file before a build: required fields, images, and links between items.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const required = {
  projects: ["title", "summary", "category", "status", "order", "cover", "coverAlt", "tags", "takeaway"],
  teardowns: ["title", "product", "category", "date", "order", "summary", "problem", "insight", "evidence", "cover", "coverAlt"],
  evaluations: ["title", "product", "status", "type", "order", "summary", "objective", "method", "finding", "metrics", "links"],
};
const statuses = ["Completed", "Ongoing", "Proposed", "Learning exercise"];
const routes = { projects: "products", teardowns: "product-thinking", evaluations: "evaluations" };
const problems = [];
const items = {};

for (const dir of Object.keys(required)) {
  items[dir] = fs.readdirSync(path.join("content", dir)).filter((f) => f.endsWith(".md")).map((f) => ({ slug: f.slice(0, -3), ...matter(fs.readFileSync(path.join("content", dir, f), "utf8")) }));
}
const known = new Set(["/", "/about", ...Object.values(routes).map((r) => `/${r}`), ...Object.entries(items).flatMap(([d, list]) => list.map((i) => `/${routes[d]}/${i.slug}`))]);

for (const [dir, list] of Object.entries(items)) {
  for (const { slug, data, content } of list) {
    const at = `${dir}/${slug}`;
    for (const key of required[dir]) if (data[key] === undefined || data[key] === "") problems.push(`${at}: missing "${key}"`);
    if (dir === "projects") for (const key of ["demo", "github"]) if (!(key in data)) problems.push(`${at}: "${key}" must be a URL or null`);
    if (dir === "evaluations" && !statuses.includes(data.status)) problems.push(`${at}: unknown status "${data.status}"`);
    const images = [...content.matchAll(/!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)/g)].map((m) => ({ alt: m[1], src: m[2] }));
    if (data.cover) images.push({ alt: data.coverAlt, src: data.cover });
    for (const i of images) {
      if (!i.alt) problems.push(`${at}: image without alt text ${i.src}`);
      if (!fs.existsSync(path.join("public", i.src))) problems.push(`${at}: image not found ${i.src}`);
      if (!i.src.endsWith(".png")) problems.push(`${at}: images must be PNG ${i.src}`);
    }
    for (const m of content.matchAll(/(?<!!)\[[^\]]+\]\((\/[^)#\s]*)/g)) if (!known.has(m[1])) problems.push(`${at}: broken internal link ${m[1]}`);
    if (data.evaluation && !known.has(`/evaluations/${data.evaluation}`)) problems.push(`${at}: unknown evaluation ${data.evaluation}`);
    if (data.teardown && !known.has(`/product-thinking/${data.teardown}`)) problems.push(`${at}: unknown teardown ${data.teardown}`);
    if (data.project && !known.has(`/products/${data.project}`)) problems.push(`${at}: unknown project ${data.project}`);
    if (/\b(TODO|TBD|lorem ipsum)\b|\[Avilash to confirm\]/i.test(content)) problems.push(`${at}: placeholder text`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Content OK: ${Object.entries(items).map(([d, l]) => `${l.length} ${d}`).join(", ")}`);
