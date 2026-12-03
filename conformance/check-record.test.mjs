// Test of conformance/check-record.mjs. Run with: npm run test:check-record
//
// 1. Agreement with the harness. Every call in conformance/validate-schemas.mjs that checks ONE record names a
//    schema, a fixture and whether the fixture must pass. The tool must give the same verdict for each.
// 2. Planted faults. A record changed to be wrong must fail, and a request the tool cannot serve must stop it.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CheckError, checkRecord, publishedSchemaNames } from "./check-record.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const harness = fs.readFileSync(path.join(repoRoot, "conformance", "validate-schemas.mjs"), "utf8");
const toolPath = path.join(repoRoot, "conformance", "check-record.mjs");
const results = [];
const failures = [];

function check(condition, message) {
  if (condition) results.push(message);
  else failures.push(message);
}

// Calls of the form name("test name", "schema.json", "fixture path" ...) or name("test name", "fixture path" ...).
function harnessCalls(name, withSchema) {
  const text = withSchema ? `"([^"]+\\.json)",\\s*"([^"]+)"` : `"([^"]+)"`;
  const pattern = new RegExp(`(?:^|[\\s=])${name}\\(\\s*"[^"]*",\\s*${text}`, "gm");
  return [...harness.matchAll(pattern)].map((match) =>
    withSchema ? { schema: match[1], fixture: match[2] } : { schema: "observation.json", fixture: match[1] }
  );
}

const mustPass = [...harnessCalls("validateFixture", true), ...harnessCalls("validateMeasurementObservation", false)];
const mustFail = [...harnessCalls("expectInvalid", true), ...harnessCalls("expectInvalidMeasurementObservation", false)];
const verdict = ({ schema, fixture }) => checkRecord(schema, path.join(repoRoot, fixture)).passed;

const wronglyFailed = mustPass.filter((call) => !verdict(call));
const wronglyPassed = mustFail.filter((call) => verdict(call));
check(
  mustPass.length >= 30 && wronglyFailed.length === 0,
  `${mustPass.length - wronglyFailed.length} of ${mustPass.length} records the harness expects to pass also pass the single-record check`
);
check(
  mustFail.length >= 10 && wronglyPassed.length === 0,
  `${mustFail.length - wronglyPassed.length} of ${mustFail.length} records the harness expects to fail also fail the single-record check`
);
for (const call of [...wronglyFailed, ...wronglyPassed]) failures.push(`  disagreement: ${call.schema} ${call.fixture}`);

const usesMeasurementChecks = harnessCalls("expectInvalidMeasurementObservation", false).filter((call) => {
  const result = checkRecord(call.schema, path.join(repoRoot, call.fixture));
  return result.steps.length === 2 && result.steps[0].passed && !result.steps[1].passed;
});
check(
  usesMeasurementChecks.length > 0,
  `${usesMeasurementChecks.length} records pass the schema and are rejected only by the measurement checks taken from the harness`
);

// Planted faults.
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "ssom-check-record-"));
const goodFixture = path.join(repoRoot, mustPass.find((call) => call.schema === "observation.json").fixture);
const good = JSON.parse(fs.readFileSync(goodFixture, "utf8"));

const missingField = path.join(workDir, "observation-without-subject.json");
const { subject_ref: removed, ...withoutSubject } = good;
fs.writeFileSync(missingField, JSON.stringify(withoutSubject));
check(removed !== undefined && !checkRecord("observation", missingField).passed, "an Observation with its subject removed fails");

const wrongKind = path.join(workDir, "observation-checked-as-alarm.json");
fs.writeFileSync(wrongKind, JSON.stringify(good));
check(!checkRecord("alarm", wrongKind).passed, "an Observation checked against the Alarm schema fails");

const throwsCheckError = (run) => {
  try {
    run();
    return false;
  } catch (error) {
    return error instanceof CheckError;
  }
};
const notJson = path.join(workDir, "not-json.json");
fs.writeFileSync(notJson, "{ this is not JSON");
check(throwsCheckError(() => checkRecord("observation", notJson)), "a file that is not JSON stops the tool");
check(throwsCheckError(() => checkRecord("no-such-schema", goodFixture)), "a schema name that is not published stops the tool");
check(throwsCheckError(() => checkRecord("observation", path.join(workDir, "absent.json"))), "a missing file stops the tool");

// The command line gives the exit codes the tool documents.
const exitCode = (...args) => spawnSync(process.execPath, [toolPath, ...args], { cwd: workDir, encoding: "utf8" }).status;
check(exitCode("observation", goodFixture) === 0, "the command exits 0 for a record that passes");
check(exitCode("observation", missingField) === 1, "the command exits 1 for a record that fails");
check(exitCode("observation", notJson) === 2 && exitCode() === 2, "the command exits 2 when it cannot run the check");
const listed = spawnSync(process.execPath, [toolPath, "--list"], { encoding: "utf8" }).stdout.trim().split("\n");
check(listed.length === publishedSchemaNames().length, `--list names the ${publishedSchemaNames().length} published schemas`);

fs.rmSync(workDir, { recursive: true, force: true });

if (failures.length > 0) {
  console.error("SSOM single-record check test failed:");
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}
console.log("SSOM single-record check test passed:");
for (const message of results) console.log(`- ${message}`);
