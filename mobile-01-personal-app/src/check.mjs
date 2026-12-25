import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "about.html", "work.html", "contact.html", "privacy.html"];
const requiredLinks = ["index.html", "about.html", "work.html", "contact.html"];

for (const page of pages) {
  const html = await readFile(join(root, page), "utf8");
  if (!html.includes("<h1>")) throw new Error(`${page} is missing an h1`);
  if (!html.includes("Amina Rahman")) throw new Error(`${page} is missing the public name`);
  if (!html.includes('name="viewport"')) throw new Error(`${page} is missing a viewport tag`);
  if (!html.includes('class="tabbar"')) throw new Error(`${page} is missing the bottom tab bar`);
  for (const link of requiredLinks) {
    if (!html.includes(`href="${link}"`)) throw new Error(`${page} is missing ${link}`);
  }
  if (/testimonial|bestseller|award-winning|downloads/i.test(html)) {
    throw new Error(`${page} contains an invented claim`);
  }
}

const facts = await readFile(join(root, "facts.md"), "utf8");
if (!facts.includes("None yet")) throw new Error("Fact sheet should not invent published work");

console.log("Personal mobile app sample checks passed.");
