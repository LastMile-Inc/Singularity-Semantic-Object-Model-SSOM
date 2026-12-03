# RFC-0004 Draft Conformance Material

Status: DRAFT. Not part of the standard. Open for comment.

This directory holds the fixtures and the validation harness that go with `RFC-0004-SSOM-Operating-History-Episodes-and-Class-Templates.md`. Nothing here is part of SSOM v1.0.0 or of its patch release v1.0.1. The published harness, the published fixtures and the RFC-0003 draft material are unchanged and do not read this directory.

## Contents

| Path | What it is |
| --- | --- |
| `validate-draft.mjs` | The draft harness. It loads the published schemas, the RFC-0003 overlay and the new RFC-0004 schemas, and runs the RFC-0004 checks only. |
| `fixtures/valid/` | Four fixtures: one origin-free release with operating history, two episode bundles, one class template bundle. |
| `fixtures/invalid/` | Twenty-four fixtures. Each is one valid fixture with one thing changed, and each is checked for the stated reason, not only for failing. |

All data in this directory is hand-built. No plant data is included. The names in the fixtures (`P-101`, `M-101`, `example-plant`, `example-failure-vocabulary`) are invented.

## How to run

From the repository root:

```sh
npm ci
npm run validate:draft:rfc-0004   # 7 draft schemas, 28 results
```

The harness fails if a fixture file sits in `fixtures/` and is not named in a check.

## Limits

- The harness checks schemas and the stated rules on these files. It does not show that any producer or consumer implements them, and nothing here has been run on data from a real plant.
- The Asset, Relationship and Observation records of the origin-free fixture are checked here against their RFC-0003 schemas only. The rules of the origin-free release profile for those records (RFC-0003 P6) are checked by `validateOriginFreeRelease` in the RFC-0003 draft harness, which this harness does not call. That part of the valid fixture was run through that function once, by hand, when the fixture was written, and passed at base level.
- The harness cannot check that a code is a term of the shared vocabulary. No shared vocabulary of alarm kinds, failure modes, kinds of work or outcomes exists yet.
- The command is not part of the workflow that runs on a pull request. Neither is the RFC-0003 draft harness.
