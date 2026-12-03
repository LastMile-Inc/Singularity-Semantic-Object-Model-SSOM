// RFC-0003 draft: cross-check of the storage measurement sample.
//
// storage-size.py writes a bundle of stored rows, their context records and the
// Observation each row must project to. This script runs that bundle through
// ensureColumnarBindingLossless() of the draft harness: every row must satisfy
// the draft row schema, project to a valid Observation, equal the Observation
// the Python script produced, and project back to the same row.
//
// The harness code is not re-implemented: the runner is built at run time from
// conformance/draft/rfc-0003/validate-draft.mjs (every line before
// `const results = [];`).
//
// Usage (from the repository root, after storage-size.py):
//   node conformance/draft/rfc-0003/measurements/check-binding-sample.mjs [path/to/binding-sample.json]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = process.cwd();
const samplePath = path.resolve(process.argv[2] || path.join(here, "out", "binding-sample.json"));
if (!fs.existsSync(samplePath)) {
  console.error(`No sample bundle at ${samplePath}. Run storage-size.py first.`);
  process.exit(1);
}

const harnessText = fs.readFileSync(path.join(rootDir, "conformance/draft/rfc-0003/validate-draft.mjs"), "utf8");
const cut = harnessText.indexOf("\nconst results = [];");
if (cut < 0) {
  throw new Error("validate-draft.mjs has no `const results = [];` line");
}

const tail = `
const __bundle = JSON.parse(fs.readFileSync(process.env.RFC0003_SAMPLE, "utf8"));
const __projected = ensureColumnarBindingLossless(__bundle, "storage measurement sample");
console.log("rows projected to valid Observations and back without loss: " + __projected.length);

// Planted failures: the check must reject a changed value and a code outside the enumeration.
const __planted = [
  ["one stored value changed", (bundle) => { const row = bundle.rows.find((r) => typeof r.value_num === "number"); row.value_num += 1; }],
  ["one quality code outside the enumeration", (bundle) => { bundle.rows[0].mq_quality_code = "fine"; }]
];
for (const [label, mutate] of __planted) {
  const copy = JSON.parse(JSON.stringify(__bundle));
  mutate(copy);
  let rejected = false;
  try {
    ensureColumnarBindingLossless(copy, label);
  } catch (error) {
    rejected = true;
  }
  if (!rejected) {
    throw new Error("planted failure was accepted: " + label);
  }
  console.log("planted failure rejected: " + label);
}
`;

const runnerPath = path.join(here, `.runner-${process.pid}.mjs`);
try {
  fs.writeFileSync(runnerPath, harnessText.slice(0, cut) + "\n" + tail);
  execFileSync(process.execPath, [runnerPath], {
    cwd: rootDir,
    env: { ...process.env, RFC0003_SAMPLE: samplePath },
    stdio: "inherit"
  });
} finally {
  fs.rmSync(runnerPath, { force: true });
}
