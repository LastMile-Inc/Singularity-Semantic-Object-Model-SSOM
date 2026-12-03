// RFC-0003 draft: coverage examples.
//
// Runs two sets of hand-built examples through the repository's own validation
// code and prints the figures quoted in
// docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md.
//
//   1. Pattern examples (patterns/, pattern-manifest.json): one or more files per
//      telemetry data pattern, each an attempt to express the pattern with
//      SSOM v1.0.0 as published.
//   2. Industry measurements (industry-measurements.json): for each listed
//      measurement one Observation with a canonical measurement is generated and
//      checked twice, against observation.json and against
//      validateMeasurementObservation().
//
// Each set is run against the published harness and against the draft harness.
// Nothing is re-implemented: the runner is built at run time from the harness
// file itself (every line before `const results = [];`, which is the Ajv setup,
// the schema loading and every validate*/ensure* function).
//
// Usage (from the repository root):
//   node conformance/draft/rfc-0003/examples/run-coverage.mjs            compare with expected-results.json
//   node conformance/draft/rfc-0003/examples/run-coverage.mjs --write    rewrite expected-results.json
//   node conformance/draft/rfc-0003/examples/run-coverage.mjs --verbose  also print every check
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = process.cwd();
const args = new Set(process.argv.slice(2));

const harnesses = {
  published: "conformance/validate-schemas.mjs",
  draft: "conformance/draft/rfc-0003/validate-draft.mjs"
};

const runnerTail = `
const __manifest = JSON.parse(fs.readFileSync(process.env.RFC0003_MANIFEST, "utf8"));
const __kinds = {
  schema: (e, rel) => validateFixture(e.id, e.schema, rel),
  measurement: (e, rel) => validateMeasurementObservation(e.id, rel),
  "event-alarm-bundle": (e, rel) => {
    const bundle = validateEventAlarmBundle(e.id, rel);
    ensureEventAlarmSemantics(bundle, e.id);
  },
  "identity-bundle": (e, rel) => {
    const bundle = validateIdentityBundle(e.id, rel);
    ensureUniqueCanonicalIds(bundle.assets || []);
    ensureAssignmentValidity(bundle.assets || []);
    ensureNoOverlappingAssignments(bundle.assets || []);
    ensureSuccessionRelationships(bundle.relationships || []);
  },
  "relationship-bundle": (e, rel) => {
    const bundle = validateRelationshipBundle(e.id, rel);
    ensureRelationshipSemantics(bundle, e.id);
  },
  "truth-state-bundle-schema": (e, rel) => validateTruthStateLineageBundle(e.id, rel)
};
const __out = [];
for (const entry of __manifest.entries) {
  let outcome = "accepted";
  let detail = "";
  try {
    __kinds[entry.kind](entry, entry.file);
  } catch (error) {
    outcome = "rejected";
    detail = String(error.message || error).split("\\n").slice(0, 3).join(" | ");
  }
  __out.push({ id: entry.id, kind: entry.kind, outcome, detail });
}
fs.writeFileSync(process.env.RFC0003_RESULTS, JSON.stringify(__out));
`;

function runManifest(harnessName, manifest) {
  const harnessText = fs.readFileSync(path.join(rootDir, harnesses[harnessName]), "utf8");
  const cut = harnessText.indexOf("\nconst results = [];");
  if (cut < 0) {
    throw new Error(`${harnesses[harnessName]} has no \`const results = [];\` line`);
  }
  const stamp = `${process.pid}-${harnessName}`;
  const runnerPath = path.join(here, `.runner-${stamp}.mjs`);
  const manifestPath = path.join(here, `.manifest-${stamp}.json`);
  const resultsPath = path.join(here, `.results-${stamp}.json`);
  try {
    fs.writeFileSync(runnerPath, harnessText.slice(0, cut) + "\n" + runnerTail);
    fs.writeFileSync(manifestPath, JSON.stringify(manifest));
    execFileSync(process.execPath, [runnerPath], {
      cwd: rootDir,
      env: { ...process.env, RFC0003_MANIFEST: manifestPath, RFC0003_RESULTS: resultsPath },
      stdio: ["ignore", "ignore", "inherit"]
    });
    return JSON.parse(fs.readFileSync(resultsPath, "utf8"));
  } finally {
    for (const file of [runnerPath, manifestPath, resultsPath]) {
      fs.rmSync(file, { force: true });
    }
  }
}

// --- 1. pattern examples -------------------------------------------------------

const patternManifest = JSON.parse(fs.readFileSync(path.join(here, "pattern-manifest.json"), "utf8"));
const exampleDir = path.relative(rootDir, here);
const patternEntries = patternManifest.entries.map((entry) => ({
  ...entry,
  file: path.join(exampleDir, entry.file)
}));

function summarisePatterns(rows) {
  const accepted = rows.filter((row) => row.outcome === "accepted").map((row) => row.id);
  const rejected = rows.filter((row) => row.outcome === "rejected").map((row) => row.id);
  return { checks: rows.length, accepted: accepted.length, rejected: rejected.length, rejected_ids: rejected };
}

// --- 2. industry measurements --------------------------------------------------

const industries = JSON.parse(fs.readFileSync(path.join(here, "industry-measurements.json"), "utf8"));
const generatedDir = path.join(here, `.generated-${process.pid}`);
const probeTime = "2026-03-10T12:00:00Z";

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function buildProbe(industryIndex, measurementIndex, measurement) {
  const id = slug(`${String(industryIndex).padStart(2, "0")}-${String(measurementIndex).padStart(2, "0")}-${measurement.name}`);
  const unit = { unit_code: measurement.unit_code, vocabulary_id: "ucum-compatible", symbol: measurement.symbol };
  const observation = {
    record_id: `urn:ssom:record:probe-${id}`,
    semantic_truth_state: "observation",
    ssom_version: "1.0.0",
    subject_ref: "urn:ssom:asset:probe",
    metric: measurement.name,
    value: 1.0,
    unit: measurement.symbol,
    event_time: probeTime,
    quality: { status: "good", validation_status: "valid" },
    original_measurement: {
      source_value: 1.0,
      source_unit: { ...unit, dimension: measurement.quantity_kind },
      source_timestamp: probeTime,
      source_representation: "numeric_scalar"
    },
    canonical_measurement: {
      quantity_kind: measurement.quantity_kind,
      canonical_value: 1.0,
      canonical_unit: { ...unit, dimension: measurement.quantity_kind }
    },
    conversion_lineage: {
      source_unit: unit,
      canonical_unit: unit,
      conversion_method: "identity",
      conversion_service: "probe",
      conversion_version: "0",
      conversion_timestamp: probeTime
    },
    measurement_quality: {
      quality_code: "good",
      communication_quality: "good",
      validity_status: "valid",
      missing_data_state: "present",
      stale_data_state: "fresh"
    },
    signal_context: { measurement_target_ref: "urn:ssom:asset:probe" },
    time_synchronization_context: { source_timestamp: probeTime, ingestion_timestamp: probeTime },
    provenance: {
      source_platform: "probe",
      source_authority_id: "probe",
      source_reference: "probe",
      lineage_id: "probe",
      ingest_time: probeTime,
      processing_time: probeTime
    },
    temporal_integrity: {
      event_time: probeTime,
      receive_time: probeTime,
      processing_time: probeTime,
      delivery_classification: "live"
    }
  };
  return { id, observation };
}

function buildProbeEntries() {
  fs.mkdirSync(generatedDir, { recursive: true });
  const entries = [];
  industries.industries.forEach((industry, industryOffset) => {
    industry.measurements.forEach((measurement, measurementOffset) => {
      const { id, observation } = buildProbe(industryOffset + 1, measurementOffset + 1, measurement);
      const file = path.join(generatedDir, `${id}.json`);
      fs.writeFileSync(file, JSON.stringify(observation, null, 1));
      const relative = path.relative(rootDir, file);
      entries.push({ id: `${id}|schema`, probe: id, industry: industry.name, measurement: measurement.name, kind: "schema", schema: "observation.json", file: relative });
      entries.push({ id: `${id}|measurement`, probe: id, industry: industry.name, measurement: measurement.name, kind: "measurement", file: relative });
    });
  });
  return entries;
}

function summariseIndustries(entries, rows) {
  const outcome = new Map(rows.map((row) => [row.id, row.outcome]));
  const table = [];
  const notComparable = [];
  for (const industry of industries.industries) {
    const line = { industry: industry.name, probed: 0, comparable: 0, kind_in_schema_harness_rejects: 0, kind_not_in_schema: 0 };
    const seen = new Set();
    for (const entry of entries) {
      if (entry.industry !== industry.name || seen.has(entry.probe)) {
        continue;
      }
      seen.add(entry.probe);
      line.probed += 1;
      const schemaOk = outcome.get(`${entry.probe}|schema`) === "accepted";
      const measurementOk = outcome.get(`${entry.probe}|measurement`) === "accepted";
      if (schemaOk && measurementOk) {
        line.comparable += 1;
      } else if (schemaOk) {
        line.kind_in_schema_harness_rejects += 1;
        notComparable.push(`${industry.name}: ${entry.measurement}`);
      } else {
        line.kind_not_in_schema += 1;
        notComparable.push(`${industry.name}: ${entry.measurement}`);
      }
    }
    table.push(line);
  }
  const total = table.reduce(
    (sum, line) => ({
      industry: "All",
      probed: sum.probed + line.probed,
      comparable: sum.comparable + line.comparable,
      kind_in_schema_harness_rejects: sum.kind_in_schema_harness_rejects + line.kind_in_schema_harness_rejects,
      kind_not_in_schema: sum.kind_not_in_schema + line.kind_not_in_schema
    }),
    { industry: "All", probed: 0, comparable: 0, kind_in_schema_harness_rejects: 0, kind_not_in_schema: 0 }
  );
  table.push(total);
  return { checks: rows.length, table, not_comparable: notComparable };
}

function printIndustryTable(title, summary) {
  console.log(`\n${title}`);
  console.log("| Industry | Probed | Comparable | Kind in schema, harness rejects | Kind not in schema | Share comparable |");
  console.log("|---|---|---|---|---|---|");
  for (const line of summary.table) {
    const share = Math.round((100 * line.comparable) / line.probed);
    console.log(`| ${line.industry} | ${line.probed} | ${line.comparable} | ${line.kind_in_schema_harness_rejects} | ${line.kind_not_in_schema} | ${share} % |`);
  }
}

// --- run -------------------------------------------------------------------------

const actual = { pattern_examples: {}, industry_measurements: {} };
let probeEntries;
try {
  probeEntries = buildProbeEntries();
  for (const harnessName of Object.keys(harnesses)) {
    const patternRows = runManifest(harnessName, { entries: patternEntries });
    actual.pattern_examples[harnessName] = summarisePatterns(patternRows);
    const probeRows = runManifest(harnessName, { entries: probeEntries });
    actual.industry_measurements[harnessName] = summariseIndustries(probeEntries, probeRows);
    if (args.has("--verbose")) {
      for (const row of [...patternRows, ...probeRows]) {
        console.log(`${harnessName.padEnd(9)} ${row.outcome.padEnd(8)} ${row.id}${row.detail ? `  <- ${row.detail.slice(0, 160)}` : ""}`);
      }
    }
  }
} finally {
  fs.rmSync(generatedDir, { recursive: true, force: true });
}

// The verdict recorded for each pattern example is a judgement, not a harness
// result. The harness result that goes with it is checked here.
let verdictMismatches = 0;
const publishedRejected = new Set(actual.pattern_examples.published.rejected_ids);
for (const entry of patternManifest.entries) {
  const rejected = publishedRejected.has(entry.id);
  if ((entry.expect_v1_0 === "invalid") !== rejected) {
    verdictMismatches += 1;
    console.log(`UNEXPECTED ${entry.id}: manifest expects ${entry.expect_v1_0} under the published harness`);
  }
}

for (const harnessName of Object.keys(harnesses)) {
  const patterns = actual.pattern_examples[harnessName];
  console.log(`\nPattern examples, ${harnessName} harness (${harnesses[harnessName]}): ${patterns.checks} checks, ${patterns.accepted} accepted, ${patterns.rejected} rejected`);
  for (const id of patterns.rejected_ids) {
    console.log(`  rejected: ${id}`);
  }
  printIndustryTable(`Industry measurements, ${harnessName} harness: ${actual.industry_measurements[harnessName].checks} checks`, actual.industry_measurements[harnessName]);
}

const expectedPath = path.join(here, "expected-results.json");
if (args.has("--write")) {
  fs.writeFileSync(expectedPath, JSON.stringify(actual, null, 2) + "\n");
  console.log(`\nWrote ${path.relative(rootDir, expectedPath)}`);
  process.exit(verdictMismatches === 0 ? 0 : 1);
}

const expected = JSON.parse(fs.readFileSync(expectedPath, "utf8"));
const same = JSON.stringify(expected) === JSON.stringify(actual);
console.log(same && verdictMismatches === 0 ? "\nRFC-0003 coverage examples: results equal expected-results.json" : "\nRFC-0003 coverage examples: results DIFFER from expected-results.json");
process.exit(same && verdictMismatches === 0 ? 0 : 1);
