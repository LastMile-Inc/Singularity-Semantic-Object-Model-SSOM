// Builds the static site that serves the SSOM schemas at the addresses their `$id` values name.
//
// Usage: node site/build.mjs [output-directory]      (default: _site)
//
// The build fails, and writes nothing, if:
//   - a published schema's `$id` is not exactly the address the schema is served at;
//   - a draft schema's `$id` breaks the overlay rule of schemas/draft/rfc-0003/README.md;
//   - a schema of a later draft has the file name of a published schema or of an earlier draft;
//   - a `$ref` in a served schema does not resolve to a served schema and an existing location in it;
//   - a draft file would be served under /schema/;
//   - CONTRIBUTING.md does not state the comment period in its one line, or README.md states a
//     different closing date.
//
// No dependencies. Schema and registry files are copied byte for byte.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.resolve(repoRoot, process.argv[2] || "_site");

const repositoryUrl = "https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM";
const host = fs.readFileSync(path.join(repoRoot, "site/static/CNAME"), "utf8").trim();
const origin = `https://${host}`;

// Repository directory -> site directory. The two published directories are siblings in the
// repository and in the site, and so are the two draft directories, so a relative path between
// a schema and a registry is the same in both places.
const published = {
  schemas: { from: "schemas/jsonschema", to: "schema" },
  registry: { from: "schemas/registry", to: "registry" }
};
const draft = {
  schemas: { from: "schemas/draft/rfc-0003/jsonschema", to: "draft/rfc-0003/schema" },
  registry: { from: "schemas/draft/rfc-0003/registry", to: "draft/rfc-0003/registry" },
  notices: { from: "schemas/draft/rfc-0003/THIRD-PARTY-NOTICES.md", to: "draft/rfc-0003/THIRD-PARTY-NOTICES.md" }
};

// Drafts after RFC-0003. Each adds new schemas on top of the published schemas and the RFC-0003
// overlay, and replaces none.
const laterDrafts = [
  {
    label: "RFC-0004",
    document: "RFC-0004-SSOM-Operating-History-Episodes-and-Class-Templates.md",
    schemas: { from: "schemas/draft/rfc-0004/jsonschema", to: "draft/rfc-0004/schema" }
  }
];

const failures = [];
const fail = (message) => failures.push(message);

// The comment period is stated in one line of CONTRIBUTING.md. The landing page takes its dates
// from that line, and README.md, which repeats the closing date, must agree with it.
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function parseDay(text) {
  const match = /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/.exec(text);
  if (!match || !months.includes(match[2])) return null;
  const date = new Date(Date.UTC(Number(match[3]), months.indexOf(match[2]), Number(match[1])));
  return date.getUTCDate() === Number(match[1]) ? date : null;
}
const commentPeriod = { start: "", end: "", days: 0 };
{
  const contributing = fs.readFileSync(path.join(repoRoot, "CONTRIBUTING.md"), "utf8");
  const lines = contributing.split("\n").filter((line) => line.startsWith("**Comment period:**"));
  const match = lines.length === 1 ? /^\*\*Comment period:\*\* (.+) to (.+)\.$/.exec(lines[0]) : null;
  const start = match && parseDay(match[1]);
  const end = match && parseDay(match[2]);
  if (!start || !end || end <= start) {
    fail('CONTRIBUTING.md: expected exactly one line of the form "**Comment period:** 3 December 2026 to 3 March 2027." with the end after the start.');
  } else {
    commentPeriod.start = match[1];
    commentPeriod.end = match[2];
    commentPeriod.days = Math.round((end - start) / 86400000);
    const readme = fs.readFileSync(path.join(repoRoot, "README.md"), "utf8");
    const stated = [...readme.matchAll(/Comments are open until ([^.*]+)\./g)].map((found) => found[1]);
    if (stated.length !== 1 || stated[0] !== commentPeriod.end) {
      fail(`README.md: expected exactly one "Comments are open until ${commentPeriod.end}." to agree with the comment period in CONTRIBUTING.md; found ${JSON.stringify(stated)}.`);
    }
  }
}

function jsonFiles(directory) {
  return fs
    .readdirSync(path.join(repoRoot, directory))
    .filter((name) => name.endsWith(".json"))
    .sort();
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(repoRoot, relativePath), "utf8"));
}

function collectRefs(node, found = []) {
  if (Array.isArray(node)) {
    for (const item of node) collectRefs(item, found);
  } else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key === "$ref" && typeof value === "string") found.push(value);
      else collectRefs(value, found);
    }
  }
  return found;
}

function hasAnchor(node, anchor) {
  if (Array.isArray(node)) return node.some((item) => hasAnchor(item, anchor));
  if (node && typeof node === "object") {
    return node.$anchor === anchor || Object.values(node).some((value) => hasAnchor(value, anchor));
  }
  return false;
}

function fragmentExists(document, fragment) {
  if (fragment === "") return true;
  if (!fragment.startsWith("/")) return hasAnchor(document, fragment);
  let node = document;
  for (const rawToken of fragment.slice(1).split("/")) {
    const token = decodeURIComponent(rawToken).replace(/~1/g, "/").replace(/~0/g, "~");
    if (node === null || typeof node !== "object" || !Object.prototype.hasOwnProperty.call(node, token)) return false;
    node = node[token];
  }
  return true;
}

// Every `$ref` is resolved the way a JSON Schema reader resolves it: against the `$id` of the
// schema that holds it. `documentsById` maps an absolute schema address to its parsed document.
function checkRefs(label, schema, documentsById) {
  let count = 0;
  for (const ref of collectRefs(schema)) {
    count += 1;
    const target = new URL(ref, schema.$id);
    const fragment = target.hash.startsWith("#") ? target.hash.slice(1) : "";
    target.hash = "";
    const document = documentsById.get(target.href);
    if (!document) {
      fail(`${label}: "$ref": "${ref}" resolves to ${target.href}, which is not a served schema.`);
    } else if (!fragmentExists(document, fragment)) {
      fail(`${label}: "$ref": "${ref}" names a location that does not exist in ${target.href}.`);
    }
  }
  return count;
}

// 1. Published schemas: the `$id` must be the address the file is served at.
const publishedNames = jsonFiles(published.schemas.from);
const publishedById = new Map();
for (const name of publishedNames) {
  const schema = readJson(`${published.schemas.from}/${name}`);
  const servedAt = `${origin}/${published.schemas.to}/${name}`;
  if (schema.$id !== servedAt) {
    fail(`${published.schemas.from}/${name}: "$id" is ${JSON.stringify(schema.$id)} and the file is served at ${servedAt}.`);
    continue;
  }
  publishedById.set(schema.$id, schema);
}

// 2. Draft schemas: same file name and same `$id` as the published schema they replace; a new
//    draft schema takes the `$id` it would have if it were published. Draft files are served
//    only under the draft path.
const draftNames = jsonFiles(draft.schemas.from);
const overlayById = new Map(publishedById);
for (const name of draftNames) {
  const schema = readJson(`${draft.schemas.from}/${name}`);
  const publishedAddress = `${origin}/${published.schemas.to}/${name}`;
  if (schema.$id !== publishedAddress) {
    fail(`${draft.schemas.from}/${name}: "$id" is ${JSON.stringify(schema.$id)}; the overlay rule requires ${publishedAddress}.`);
    continue;
  }
  overlayById.set(schema.$id, schema);
}
if (draft.schemas.to === published.schemas.to || draft.schemas.to.startsWith(`${published.schemas.to}/`)) {
  fail(`Draft schemas must not be served under /${published.schemas.to}/.`);
}

// 2b. Later drafts add schemas and replace none. Each is checked on top of the overlay above and is
//     served only under its own draft path.
const laterDraftById = new Map(overlayById);
const laterDraftNames = new Map();
for (const set of laterDrafts) {
  const names = jsonFiles(set.schemas.from);
  laterDraftNames.set(set, names);
  for (const name of names) {
    const schema = readJson(`${set.schemas.from}/${name}`);
    const publishedAddress = `${origin}/${published.schemas.to}/${name}`;
    if (schema.$id !== publishedAddress) {
      fail(`${set.schemas.from}/${name}: "$id" is ${JSON.stringify(schema.$id)}; a draft schema takes the address it would have if published, ${publishedAddress}.`);
    } else if (laterDraftById.has(schema.$id)) {
      fail(`${set.schemas.from}/${name}: a schema of this name already exists. ${set.label} adds schemas and replaces none.`);
    } else {
      laterDraftById.set(schema.$id, schema);
    }
  }
  if (set.schemas.to === published.schemas.to || set.schemas.to.startsWith(`${published.schemas.to}/`)) {
    fail(`Draft schemas must not be served under /${published.schemas.to}/.`);
  }
}

// 3. References. A published schema must resolve within the published set alone. A draft schema
//    must resolve within the overlay: the published set with each draft file replacing the
//    published file of the same name.
let publishedRefCount = 0;
let draftRefCount = 0;
let laterDraftRefCount = 0;
if (failures.length === 0) {
  for (const name of publishedNames) {
    const schema = publishedById.get(`${origin}/${published.schemas.to}/${name}`);
    publishedRefCount += checkRefs(`${published.schemas.from}/${name}`, schema, publishedById);
  }
  for (const name of draftNames) {
    const schema = overlayById.get(`${origin}/${published.schemas.to}/${name}`);
    draftRefCount += checkRefs(`${draft.schemas.from}/${name}`, schema, overlayById);
  }
  for (const set of laterDrafts) {
    for (const name of laterDraftNames.get(set)) {
      const schema = laterDraftById.get(`${origin}/${published.schemas.to}/${name}`);
      laterDraftRefCount += checkRefs(`${set.schemas.from}/${name}`, schema, laterDraftById);
    }
  }
}

if (failures.length > 0) {
  console.error("SSOM site build failed:");
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}

// 4. Write the site.
fs.rmSync(outDir, { recursive: true, force: true });
const written = [];

function copy(fromRelative, toRelative) {
  const target = path.join(outDir, toRelative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(repoRoot, fromRelative), target);
  written.push(toRelative);
}

function write(toRelative, text) {
  const target = path.join(outDir, toRelative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
  written.push(toRelative);
}

const escapeHtml = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
body { max-width: 46rem; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; line-height: 1.5; }
code { font-family: ui-monospace, monospace; }
</style>
</head>
<body>
${body}
</body>
</html>
`;
}

function fileList(names, titles) {
  const items = names.map((name) => {
    const title = titles.get(name);
    return `<li><a href="${escapeHtml(name)}"><code>${escapeHtml(name)}</code></a>${title ? ` ${escapeHtml(title)}` : ""}</li>`;
  });
  return `<ul>\n${items.join("\n")}\n</ul>`;
}

{
  const template = fs.readFileSync(path.join(repoRoot, "site/static/index.html"), "utf8");
  const landing = template
    .replaceAll("{{comment_period_start}}", escapeHtml(commentPeriod.start))
    .replaceAll("{{comment_period_end}}", escapeHtml(commentPeriod.end));
  if (landing === template || landing.includes("{{")) {
    console.error("SSOM site build failed:\n- site/static/index.html: the comment period placeholders are missing, or an unknown placeholder is left.");
    process.exit(1);
  }
  write("index.html", landing);
}
for (const name of ["404.html", "CNAME"]) copy(`site/static/${name}`, name);
copy("LICENSE", "LICENSE.txt");
copy("NOTICE", "NOTICE.txt");

const publishedTitles = new Map();
for (const name of publishedNames) {
  copy(`${published.schemas.from}/${name}`, `${published.schemas.to}/${name}`);
  publishedTitles.set(name, publishedById.get(`${origin}/${published.schemas.to}/${name}`).title);
}
const publishedRegistryNames = jsonFiles(published.registry.from);
for (const name of publishedRegistryNames) copy(`${published.registry.from}/${name}`, `${published.registry.to}/${name}`);

const draftTitles = new Map();
for (const name of draftNames) {
  copy(`${draft.schemas.from}/${name}`, `${draft.schemas.to}/${name}`);
  draftTitles.set(name, overlayById.get(`${origin}/${published.schemas.to}/${name}`).title);
}
const draftRegistryNames = jsonFiles(draft.registry.from);
for (const name of draftRegistryNames) copy(`${draft.registry.from}/${name}`, `${draft.registry.to}/${name}`);
copy(draft.notices.from, draft.notices.to);

write(
  `${published.schemas.to}/index.html`,
  page(
    "SSOM published schemas",
    `<h1>SSOM published schemas</h1>
<p>These are the ${publishedNames.length} JSON Schemas of the current SSOM Core release. Each file is served at the address its <code>$id</code> names, <code>${escapeHtml(origin)}/${published.schemas.to}/&lt;file&gt;.json</code>, and is a byte-for-byte copy of the file in <code>${published.schemas.from}/</code> of the <a href="${repositoryUrl}">repository</a>. References between the schemas are relative and resolve here.</p>
<p>The governed relationship registry is at ${publishedRegistryNames
      .map((name) => `<a href="../${published.registry.to}/${escapeHtml(name)}"><code>/${published.registry.to}/${escapeHtml(name)}</code></a>`)
      .join(", ")}.</p>
${fileList(publishedNames, publishedTitles)}
<p><a href="../">SSOM</a></p>`
  )
);

const replacing = draftNames.filter((name) => publishedNames.includes(name));
const added = draftNames.filter((name) => !publishedNames.includes(name));
write(
  `${draft.schemas.to}/index.html`,
  page(
    "SSOM RFC-0003 draft schemas",
    `<h1>SSOM RFC-0003 draft schemas</h1>
<p><strong>Draft. Not part of the standard. Open for comment.</strong> These are the ${draftNames.length} schemas proposed by <a href="${repositoryUrl}/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md">RFC-0003</a>, copied byte for byte from <code>${draft.schemas.from}/</code> of the <a href="${repositoryUrl}">repository</a>. They are served here, apart from the published schemas, so that a draft is never served at a published address.</p>
<p>A draft schema's <code>$id</code> is the address it would have if it were published, under <code>${escapeHtml(origin)}/${published.schemas.to}/</code>, and not the address of this page. ${replacing.length} of the files replace a published schema of the same name and <code>$id</code>; that address serves the published schema. ${added.length} are new; that address serves nothing until the schema is released.</p>
<p>The draft schemas are therefore to be loaded as a set and not fetched one at a time: load every <a href="../../../${published.schemas.to}/">published schema</a>, then let each file here replace the published file of the same name. The <a href="${repositoryUrl}/blob/main/${draft.schemas.from.replace(/\/jsonschema$/, "")}/README.md">draft schemas README</a> states the rule.</p>
<p>The draft registry is at ${draftRegistryNames
      .map((name) => `<a href="../registry/${escapeHtml(name)}"><code>/${draft.registry.to}/${escapeHtml(name)}</code></a>`)
      .join(", ")}. Notices for third-party material in the draft are in <a href="../THIRD-PARTY-NOTICES.md"><code>THIRD-PARTY-NOTICES.md</code></a>.</p>
<h2>Replace a published schema</h2>
${fileList(replacing, draftTitles)}
<h2>New</h2>
${fileList(added, draftTitles)}
<p><a href="../../../">SSOM</a></p>`
  )
);

for (const set of laterDrafts) {
  const names = laterDraftNames.get(set);
  const titles = new Map();
  for (const name of names) {
    copy(`${set.schemas.from}/${name}`, `${set.schemas.to}/${name}`);
    titles.set(name, laterDraftById.get(`${origin}/${published.schemas.to}/${name}`).title);
  }
  write(
    `${set.schemas.to}/index.html`,
    page(
      `SSOM ${set.label} draft schemas`,
      `<h1>SSOM ${set.label} draft schemas</h1>
<p><strong>Draft. Not part of the standard. Open for comment.</strong> These are the ${names.length} schemas proposed by <a href="${repositoryUrl}/blob/main/${set.document}">${set.label}</a>, copied byte for byte from <code>${set.schemas.from}/</code> of the <a href="${repositoryUrl}">repository</a>. They are served here, apart from the published schemas, so that a draft is never served at a published address.</p>
<p>Every file is new. Its <code>$id</code> is the address it would have if it were published, under <code>${escapeHtml(origin)}/${published.schemas.to}/</code>; that address serves nothing until the schema is released. The schemas refer to the published schemas as changed by the <a href="../../rfc-0003/schema/">RFC-0003 draft</a>, so they are to be loaded as a set on top of both. The <a href="${repositoryUrl}/blob/main/${set.schemas.from.replace(/\/jsonschema$/, "")}/README.md">draft schemas README</a> states the rule.</p>
${fileList(names, titles)}
<p><a href="../../../">SSOM</a></p>`
    )
  );
}

// 5. Check what was written: /schema/ holds the published schemas and nothing else, unchanged.
const servedSchemaFiles = fs.readdirSync(path.join(outDir, published.schemas.to)).filter((name) => name.endsWith(".json")).sort();
if (JSON.stringify(servedSchemaFiles) !== JSON.stringify(publishedNames)) {
  console.error(`SSOM site build failed:\n- /${published.schemas.to}/ does not hold exactly the published schemas.`);
  process.exit(1);
}
for (const name of publishedNames) {
  const source = fs.readFileSync(path.join(repoRoot, published.schemas.from, name));
  const served = fs.readFileSync(path.join(outDir, published.schemas.to, name));
  if (!source.equals(served)) {
    console.error(`SSOM site build failed:\n- /${published.schemas.to}/${name} differs from ${published.schemas.from}/${name}.`);
    process.exit(1);
  }
}

console.log("SSOM site build passed:");
console.log(`- ${publishedNames.length} published schemas, each with an "$id" equal to the address it is served at under ${origin}/${published.schemas.to}/`);
console.log(`- ${publishedRefCount} references in the published schemas resolve to a served published schema and an existing location in it`);
console.log(`- ${draftNames.length} draft schemas served only under /${draft.schemas.to}/, each with the "$id" the overlay rule requires`);
console.log(`- ${draftRefCount} references in the draft schemas resolve within the overlay of the published and the draft schemas`);
for (const set of laterDrafts) {
  console.log(`- ${laterDraftNames.get(set).length} ${set.label} draft schemas served only under /${set.schemas.to}/, each new, with the "$id" it would have if published`);
}
console.log(`- ${laterDraftRefCount} references in the later draft schemas resolve within the published schemas, the RFC-0003 overlay and their own draft`);
console.log(`- comment period ${commentPeriod.start} to ${commentPeriod.end} (${commentPeriod.days} days), read from CONTRIBUTING.md; README.md states the same closing date`);
console.log(`- ${written.length} files written to ${path.relative(repoRoot, outDir) || "."}/`);
