# RFC-0003 Draft Conformance Material

Status: DRAFT. Not part of the standard. Open for comment.

This directory holds the fixtures, the validation harness, the worked examples, and the measurement scripts that go with `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md`. Nothing here is part of SSOM v1.0.0 or of its patch release v1.0.1. The published harness (`conformance/validate-schemas.mjs`), the published fixtures (`conformance/fixtures/`), and `conformance/checklist-v1.0.md` are unchanged and do not read this directory.

The review that explains the figures is `docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md`.

## Contents

| Path | What it is |
| --- | --- |
| `validate-draft.mjs` | The published harness with the rule changes of the RFC. It loads the published schemas, lets each draft schema of the same name replace the published one, runs every v1.0.0 check again, and adds the draft checks. |
| `fixtures/valid/`, `fixtures/invalid/` | Draft fixtures. Every invalid fixture is checked for the stated reason, not only for failing. |
| `checklist-rfc-0003-draft.md` | Draft checklist lines. Does not alter the v1.0 checklist. |
| `examples/` | Hand-built examples of telemetry data patterns and of typical measurements by industry, with a runner that checks them against the published harness and against the draft harness. |
| `measurements/` | Scripts for the storage figures, the release-group cost figures, and the check of the draft unit registry against published unit vocabularies. |

All data in this directory is synthetic or hand-built. No plant data is included.

## How to run

All commands are run from the repository root.

```sh
npm ci
npm run validate          # published v1.0.0 harness: 102 results, unchanged
npm run validate:draft    # draft harness: the same 102 results under the draft overlay, plus 49 draft results
npm run examples:rfc-0003 # coverage examples, compared with examples/expected-results.json
```

The measurement scripts are optional and need more than the repository's own dependencies.

```sh
# Storage figures (Python 3 with pyarrow and zstandard). Writes to measurements/out/, which is ignored by git.
python3 -m pip install -r conformance/draft/rfc-0003/measurements/requirements.txt
python3 conformance/draft/rfc-0003/measurements/storage-size.py
node conformance/draft/rfc-0003/measurements/check-binding-sample.mjs

# Release-group cost figures (Node only). Compares with release-group-cost-expected.json.
node conformance/draft/rfc-0003/measurements/release-group-cost.mjs

# Draft unit registry against UCUM and QUDT. The header of the script gives the
# three commands that fetch the UCUM parser and the two QUDT files.
node conformance/draft/rfc-0003/measurements/verify-unit-references.mjs qudt-units.ttl qudt-quantitykinds.ttl
```

The recorded results of the runs quoted in the review are `examples/expected-results.json`, `measurements/storage-results-recorded.json`, `measurements/release-group-cost-expected.json`, and `measurements/unit-reference-verification.json`.

## Reading the draft harness

`diff conformance/validate-schemas.mjs conformance/draft/rfc-0003/validate-draft.mjs` shows every proposed harness change. The v1.0.0 results come first in the output. Each carries the text of the published harness after the prefix `v1.0 result under the draft overlay: `. The draft results follow and begin with `RFC-0003 draft`.

## Limits

Every fixture and example was written for the RFC. The harness checks schemas and stated invariants on these files. It does not show that any producer or consumer implements them, and nothing here has been run on data from a real plant.
