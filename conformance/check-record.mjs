// Checks ONE record in a JSON file against one published SSOM schema.
//
//   npm run check:record -- <schema> <file>     for example: npm run check:record -- observation my-reading.json
//   npm run check:record -- --list              lists the published schemas
//
// What it checks:
//   1. The record against the published JSON Schema of that name in schemas/jsonschema/, loaded the way the
//      conformance harness loads it.
//   2. For an Observation, the measurement checks the harness applies to a single Observation
//      (the harness function validateMeasurementObservation). The harness of this release knows only the unit
//      codes in its own short list (unitCatalog). An Observation that carries a normalised value in a unit
//      outside that list fails this step. That is a limit of the harness and not a rule of the schema.
//
// What it does not check: anything that needs more than one record. The harness checks sets of records for
// identifier reuse over time, contradiction and supersession, relationship rules, event and alarm transitions,
// work and outcome chains, and the profiles. Those checks run on the repository's fixtures with
// "npm run validate". This tool does not run them on your record, and a pass here is not a conformance claim.
//
// It adds no rule of its own. The harness is one script that runs when loaded and exports nothing, so this tool
// reads the harness source, takes the declarations named in HARNESS_DECLARATIONS and runs them unchanged.
// If one of them cannot be found, the tool stops with an error and checks nothing.
//
// Exit code: 0 the record passed, 1 the record failed, 2 the tool could not run the check.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaDir = path.join(repoRoot, "schemas", "jsonschema");
const harnessPath = path.join(repoRoot, "conformance", "validate-schemas.mjs");

const HARNESS_DECLARATIONS = [
  "function assert",
  "function validateFixture",
  "const unitCatalog",
  "const quantityKindDimensions",
  "function getUnitDimension",
  "function validateMeasurementObservation"
];

export class CheckError extends Error {}

// Returns the text of one top-level declaration of the harness: from its first line to the line that closes it.
function declarationText(source, opening) {
  const lines = source.split("\n");
  const start = lines.findIndex((line) => line.startsWith(`${opening}(`) || line.startsWith(`${opening} =`));
  if (start === -1) {
    throw new CheckError(`The harness has no top-level declaration "${opening}". This tool must be updated to match the harness.`);
  }
  const end = lines.findIndex((line, index) => index > start && (line === "}" || line === "};"));
  if (end === -1) {
    throw new CheckError(`The end of the harness declaration "${opening}" was not found.`);
  }
  return lines.slice(start, end + 1).join("\n");
}

function loadHarnessFunctions(ajv, recordPath) {
  const source = fs.readFileSync(harnessPath, "utf8");
  const body = HARNESS_DECLARATIONS.map((opening) => declarationText(source, opening)).join("\n\n");
  // The harness reads a fixture by a path relative to the repository. Here it reads the one record given.
  const readJson = () => JSON.parse(fs.readFileSync(recordPath, "utf8"));
  const build = new Function("ajv", "readJson", `${body}\n\nreturn { validateFixture, validateMeasurementObservation };`);
  return build(ajv, readJson);
}

export function publishedSchemaNames() {
  return fs.readdirSync(schemaDir).filter((name) => name.endsWith(".json")).sort();
}

function loadPublishedSchemas() {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const ids = new Map();
  for (const fileName of publishedSchemaNames()) {
    const schema = JSON.parse(fs.readFileSync(path.join(schemaDir, fileName), "utf8"));
    ajv.addSchema(schema, schema.$id || fileName);
    ajv.addSchema(schema, fileName);
    ids.set(fileName, schema.$id || fileName);
  }
  return { ajv, ids };
}

// Checks one record. Returns { schemaFile, schemaId, steps, passed }. Throws CheckError when the check cannot run.
export function checkRecord(schemaName, recordFile) {
  const schemaFile = schemaName.endsWith(".json") ? schemaName : `${schemaName}.json`;
  const { ajv, ids } = loadPublishedSchemas();
  if (!ids.has(schemaFile)) {
    throw new CheckError(`"${schemaName}" is not a published schema. Run with --list to see the names.`);
  }
  const recordPath = path.resolve(recordFile);
  if (!fs.existsSync(recordPath)) {
    throw new CheckError(`File not found: ${recordFile}`);
  }
  try {
    JSON.parse(fs.readFileSync(recordPath, "utf8"));
  } catch (error) {
    throw new CheckError(`${recordFile} is not a JSON file: ${error.message}`);
  }

  const harness = loadHarnessFunctions(ajv, recordPath);
  const steps = [];
  const run = (label, check) => {
    try {
      check();
      steps.push({ label, passed: true, detail: "" });
    } catch (error) {
      steps.push({ label, passed: false, detail: String(error.message || error) });
    }
  };

  run(`schema validation against ${schemaFile}`, () => harness.validateFixture("record", schemaFile, recordFile));
  if (schemaFile === "observation.json" && steps[0].passed) {
    run("measurement checks of the harness (validateMeasurementObservation)", () =>
      harness.validateMeasurementObservation("record", recordFile)
    );
  }

  return { schemaFile, schemaId: ids.get(schemaFile), steps, passed: steps.every((step) => step.passed) };
}

function main(argv) {
  if (argv.length === 1 && argv[0] === "--list") {
    for (const name of publishedSchemaNames()) console.log(name.replace(/\.json$/, ""));
    return 0;
  }
  if (argv.length !== 2 || argv.some((argument) => argument.startsWith("--"))) {
    console.error("Usage: npm run check:record -- <schema> <file>\n       npm run check:record -- --list");
    return 2;
  }

  const [schemaName, recordFile] = argv;
  let result;
  try {
    result = checkRecord(schemaName, recordFile);
  } catch (error) {
    if (!(error instanceof CheckError)) throw error;
    console.error(`SSOM single-record check could not run:\n- ${error.message}`);
    return 2;
  }

  console.log(`SSOM single-record check ${result.passed ? "passed" : "failed"}:`);
  console.log(`- record: ${recordFile}`);
  console.log(`- schema: ${result.schemaId}`);
  for (const step of result.steps) {
    console.log(`- ${step.label}: ${step.passed ? "passed" : "failed"}`);
    for (const line of step.detail.split("\n").filter(Boolean)) console.log(`    ${line}`);
  }
  console.log("- not checked: any rule that needs more than one record. See the head of conformance/check-record.mjs.");
  return result.passed ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
