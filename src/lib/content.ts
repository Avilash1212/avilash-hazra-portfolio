import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import Slugger from "github-slugger";
import type { Evaluation, Project, Teardown } from "./types";

const ROOT = path.join(process.cwd(), "content");

function load<T extends { slug: string; order: number; body: string }>(dir: string): T[] {
  const folder = path.join(ROOT, dir);
  return fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(folder, f), "utf8"));
      return { ...data, slug: f.replace(/\.md$/, ""), body: content.trim() } as T;
    })
    .sort((a, b) => a.order - b.order);
}

export const getProjects = () => load<Project>("projects");
export const getTeardowns = () => load<Teardown>("teardowns");
export const getEvaluations = () => load<Evaluation>("evaluations");

export function withNeighbours<T extends { slug: string }>(items: T[], slug: string) {
  const i = items.findIndex((x) => x.slug === slug);
  if (i < 0) return null;
  return { item: items[i], next: items[(i + 1) % items.length] };
}

export function getHeadings(body: string) {
  const slugger = new Slugger();
  const out: { id: string; text: string }[] = [];
  let fenced = false;
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    if (fenced) continue;
    const m = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!m) continue;
    const text = m[2].replace(/[*`]/g, "");
    const id = slugger.slug(text);
    if (m[1].length === 2) out.push({ id, text });
  }
  return out;
}

export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}

/** Reads width and height from a PNG header, so images never shift the layout. */
export function imageSize(src: string) {
  const fd = fs.openSync(path.join(process.cwd(), "public", src), "r");
  try {
    const buf = Buffer.alloc(24);
    fs.readSync(fd, buf, 0, 24, 0);
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } finally {
    fs.closeSync(fd);
  }
}
