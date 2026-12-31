import fs from "node:fs";
import { parse } from "yaml";
import { marked } from "marked";
import { pages } from "./src/reader.js";

const notes = [];
for (const file of fs.readdirSync("posts")) {
  if (!file.endsWith(".md")) continue;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file))
    throw Error("Invalid slug: " + file);
  const raw = fs.readFileSync("posts/" + file, "utf8").replaceAll("\r\n", "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw Error("Missing front matter: " + file);
  const { title, date, tags = [], published } = parse(match[1]);
  if (published !== true) continue;
  if (
    !title ||
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    !Array.isArray(tags) ||
    !match[2].trim()
  )
    throw Error("Incomplete post: " + file);
  notes.push({
    id: file.slice(0, -3),
    title,
    date,
    tags,
    html: marked(match[2]),
  });
}
notes.sort((a, b) => b.date.localeCompare(a.date));
const site = pages(notes);
fs.rmSync("docs", { recursive: true, force: true });
for (const [path, html] of site) {
  fs.mkdirSync("docs/" + path, { recursive: true });
  fs.writeFileSync("docs/" + path + "index.html", html);
}
fs.writeFileSync("docs/.nojekyll", "");
fs.copyFileSync("src/reading.css", "docs/reading.css");
if (notes.length) fs.copyFileSync("src/reading.js", "docs/reading.js");
// Copy only web images belonging to published posts.
for (const { id } of notes) {
  const dir = "posts/" + id;
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (/^[a-z0-9-]+\.(png|webp)$/.test(name))
      fs.copyFileSync(dir + "/" + name, "docs/" + id + "/" + name);
  }
}
