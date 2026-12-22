const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const build = path.resolve(__dirname, "../build");
const html = fs.readFileSync(path.join(build, "index.html"), "utf8");
assert.equal(
  (html.match(/<h1\b/g) || []).length,
  1,
  "Expected one prerendered H1",
);
assert.match(
  html,
  /Software Engineer 2 at Bayer/,
  "Profile must exist before JavaScript runs",
);
assert.match(html, /rel="canonical" href="https:\/\/suhailkk.web.app\/"/);
assert.match(
  html,
  /property="og:image" content="https:\/\/suhailkk.web.app\/social-preview.jpg"/,
);
const structuredData = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);
assert(structuredData, "Missing structured data");
assert(
  JSON.parse(structuredData[1])["@graph"].some(
    (item) => item["@type"] === "Person",
  ),
);
for (const match of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
  const asset = match[1].split("?")[0];
  assert(
    fs.existsSync(path.join(build, asset)),
    `Missing built resource: ${asset}`,
  );
}
for (const file of [
  "robots.txt",
  "sitemap.xml",
  "social-preview.jpg",
  "manifest.json",
]) {
  assert(
    fs.existsSync(path.join(build, file)),
    `Missing SEO resource: ${file}`,
  );
}
assert.match(
  fs.readFileSync(path.join(build, "robots.txt"), "utf8"),
  /Sitemap: https:\/\/suhailkk.web.app\/sitemap.xml/,
);
assert.match(
  fs.readFileSync(path.join(build, "sitemap.xml"), "utf8"),
  /<loc>https:\/\/suhailkk.web.app\/<\/loc>/,
);
console.log(
  "Build verified: prerendered content, SEO metadata, structured data and local resources.",
);
