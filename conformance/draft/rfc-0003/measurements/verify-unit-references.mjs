// RFC-0003 draft: check of the draft unit registry against published references.
//
// For every unit in schemas/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json:
//   - the UCUM code is parsed by a UCUM implementation (@lhncbc/ucum-lhc);
//   - the QUDT unit identifier is looked up in the QUDT units vocabulary;
//   - the UCUM code is compared with the UCUM code QUDT lists for that unit;
//   - the dimension vector is compared with the QUDT dimension vector;
//   - the size of one unit in SI base units, as computed by the UCUM parser, is
//     compared with the QUDT conversion multiplier.
// For every quantity kind with a QUDT identifier, the identifier is looked up in
// the QUDT quantity-kind vocabulary and its dimension vector is compared.
//
// Neither reference is redistributed here. Fetch them, then run the script:
//
//   npm install --no-save @lhncbc/ucum-lhc@8.0.1
//   Q=https://raw.githubusercontent.com/qudt/qudt-public-repo/930f0476ca7dbf5703bb7586d0426f640582ab77/src/main/rdf/vocab
//   curl -L -o qudt-units.ttl         $Q/unit/VOCAB_QUDT-UNITS-ALL.ttl
//   curl -L -o qudt-quantitykinds.ttl $Q/quantitykinds/VOCAB_QUDT-QUANTITY-KINDS-ALL.ttl
//   node conformance/draft/rfc-0003/measurements/verify-unit-references.mjs qudt-units.ttl qudt-quantitykinds.ttl
//
// (Download the two files to a directory outside the repository.)
//
// The result of the run recorded with the review is in
// unit-reference-verification.json, with the SHA-256 of the two QUDT files used.
// QUDT changes over time, so a later run can differ; the script prints the
// differences from the recorded summary instead of failing on them.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = process.cwd();
const require = createRequire(path.join(rootDir, "package.json"));

const [unitsPath, kindsPath] = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
if (!unitsPath || !kindsPath) {
  console.error("Usage: node conformance/draft/rfc-0003/measurements/verify-unit-references.mjs <qudt-units.ttl> <qudt-quantitykinds.ttl> [--write]");
  process.exit(2);
}

let ucum;
try {
  ucum = require("@lhncbc/ucum-lhc");
} catch (error) {
  console.error("The UCUM parser is not installed. Run: npm install --no-save @lhncbc/ucum-lhc@8.0.1");
  process.exit(2);
}
const utils = ucum.UcumLhcUtils.getInstance();

// Minimal reader for the QUDT vocabulary files: one block per subject, one
// `predicate object ;` per line. Long text literals are skipped.
function readVocabulary(filePath, prefix) {
  const subjects = new Map();
  let current = null;
  let inLongText = false;
  for (const line of fs.readFileSync(filePath, "utf8").split("\n")) {
    if (inLongText) {
      if (line.includes('"""')) {
        inLongText = false;
      }
      continue;
    }
    const start = line.match(new RegExp(`^${prefix}:(\\S+)\\s*$`));
    if (start) {
      current = { id: start[1], properties: new Map() };
      subjects.set(current.id, current);
      continue;
    }
    if (!line.startsWith("  ")) {
      current = line.trim() === "" ? current : null;
      continue;
    }
    if (!current) {
      continue;
    }
    const quotes = line.split('"""').length - 1;
    if (quotes === 1) {
      inLongText = true;
      continue;
    }
    const property = line.trim().match(/^(\S+)\s+(.*?)\s*[;.]$/);
    if (!property) {
      continue;
    }
    if (!current.properties.has(property[1])) {
      current.properties.set(property[1], []);
    }
    current.properties.get(property[1]).push(property[2]);
  }
  return subjects;
}

const literal = (text) => {
  const match = text.match(/^"(.*)"(?:\^\^\S+|@\S+)?$/);
  return match ? match[1] : text;
};
const localName = (text) => text.split(/[:/]/).pop();
const sha256 = (filePath) => crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");

const qudtUnits = readVocabulary(unitsPath, "unit");
const qudtKinds = readVocabulary(kindsPath, "quantitykind");
const registry = JSON.parse(fs.readFileSync(path.join(rootDir, "schemas/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json"), "utf8"));

const rows = [];
const problems = [];
for (const unit of registry.units) {
  const parsed = utils.validateUnitString(unit.references.ucum, true);
  const row = { unit_code: unit.unit_code, ucum: unit.references.ucum, ucum_valid: parsed.status === "valid" };
  if (!row.ucum_valid) {
    problems.push(`${unit.unit_code}: UCUM code not valid`);
  }
  if (unit.references.qudt_unit) {
    const entry = qudtUnits.get(unit.references.qudt_unit.split("/").pop());
    row.qudt_found = Boolean(entry);
    if (!entry) {
      problems.push(`${unit.unit_code}: QUDT unit not found`);
    } else {
      const listedUcum = (entry.properties.get("qudt:ucumCode") || []).map(literal);
      const dimension = localName((entry.properties.get("qudt:hasDimensionVector") || [""])[0]);
      const multiplier = (entry.properties.get("qudt:conversionMultiplier") || [null])[0];
      const offset = (entry.properties.get("qudt:conversionOffset") || [null])[0];
      row.qudt_lists_this_ucum = listedUcum.includes(unit.references.ucum);
      if (!row.qudt_lists_this_ucum && listedUcum.length > 0) {
        row.qudt_lists_ucum = listedUcum;
      }
      row.dimension_equals_qudt = dimension === unit.dimension_vector;
      if (!row.dimension_equals_qudt) {
        problems.push(`${unit.unit_code}: dimension differs from QUDT`);
      }
      try {
        const base = utils.convertToBaseUnits(unit.references.ucum, 1);
        if (base.status === "succeeded" && multiplier !== null && (offset === null || Number(offset) === 0)) {
          // UCUM's base unit of mass is the gram; QUDT's multiplier is to the kilogram.
          const massExponent = (base.unitToExp && base.unitToExp.g) || 0;
          const si = base.magnitude * 10 ** (-3 * massExponent);
          const qudt = Number(multiplier);
          row.magnitude_agrees = qudt !== 0 && Math.abs(si - qudt) <= 1e-9 * Math.max(Math.abs(si), Math.abs(qudt));
          if (!row.magnitude_agrees) {
            row.ucum_magnitude_si = si;
            row.qudt_multiplier = qudt;
          }
        }
      } catch (error) {
        row.magnitude_note = String(error.message || error).slice(0, 80);
      }
    }
  }
  rows.push(row);
}

const kindRows = [];
for (const kind of registry.quantity_kinds) {
  const row = { code: kind.code, match: kind.references.match };
  if (kind.references.qudt_quantity_kind) {
    const entry = qudtKinds.get(kind.references.qudt_quantity_kind.split("/").pop());
    row.qudt_found = Boolean(entry);
    if (!entry) {
      problems.push(`${kind.code}: QUDT quantity kind not found`);
    } else {
      const dimension = localName((entry.properties.get("qudt:hasDimensionVector") || [""])[0]);
      row.qudt_dimension_allowed = kind.dimension_vectors.includes(dimension);
      if (!row.qudt_dimension_allowed) {
        problems.push(`${kind.code}: QUDT dimension ${dimension} is not among ${kind.dimension_vectors}`);
      }
    }
  }
  kindRows.push(row);
}

const count = (list, test) => list.filter(test).length;
const result = {
  ucum_parser: `@lhncbc/ucum-lhc ${require("@lhncbc/ucum-lhc/package.json").version}`,
  qudt_files_sha256: { units: sha256(unitsPath), quantity_kinds: sha256(kindsPath) },
  summary: {
    units: rows.length,
    ucum_code_valid: count(rows, (row) => row.ucum_valid),
    units_with_qudt_identifier: count(rows, (row) => row.qudt_found !== undefined),
    qudt_identifier_found: count(rows, (row) => row.qudt_found === true),
    ucum_code_equals_qudt_listing: count(rows, (row) => row.qudt_lists_this_ucum === true),
    dimension_equals_qudt: count(rows, (row) => row.dimension_equals_qudt === true),
    magnitude_checked: count(rows, (row) => row.magnitude_agrees !== undefined),
    magnitude_agrees: count(rows, (row) => row.magnitude_agrees === true),
    quantity_kinds: kindRows.length,
    quantity_kinds_with_qudt_identifier: count(kindRows, (row) => row.qudt_found !== undefined),
    quantity_kind_identifier_found: count(kindRows, (row) => row.qudt_found === true),
    quantity_kind_dimension_allowed: count(kindRows, (row) => row.qudt_dimension_allowed === true),
    problems
  },
  differences_to_explain: {
    ucum_code_differs_from_qudt_listing: rows.filter((row) => row.qudt_lists_this_ucum === false).map((row) => ({ unit_code: row.unit_code, registry: row.ucum, qudt: row.qudt_lists_ucum || [] })),
    magnitude_differs: rows.filter((row) => row.magnitude_agrees === false).map((row) => ({ unit_code: row.unit_code, ucum_magnitude_si: row.ucum_magnitude_si, qudt_multiplier: row.qudt_multiplier }))
  }
};

console.log(JSON.stringify(result, null, 2));
const recordedPath = path.join(here, "unit-reference-verification.json");
if (process.argv.includes("--write")) {
  fs.writeFileSync(recordedPath, JSON.stringify(result, null, 2) + "\n");
  console.log(`Wrote ${path.relative(rootDir, recordedPath)}`);
} else if (fs.existsSync(recordedPath)) {
  const recorded = JSON.parse(fs.readFileSync(recordedPath, "utf8"));
  const same = JSON.stringify(recorded.summary) === JSON.stringify(result.summary);
  console.log(same ? "Summary equals the recorded run." : "Summary differs from the recorded run (the QUDT files or the parser version may have changed).");
}
process.exit(problems.length === 0 ? 0 : 1);
