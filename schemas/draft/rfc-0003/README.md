# RFC-0003 Draft Schemas

Status: DRAFT. Not part of the standard. Open for comment.

This directory holds the schemas and the registry proposed by `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md`. Nothing here is part of SSOM v1.0.0 or of its patch release v1.0.1. This directory changes nothing in the published schemas in `schemas/jsonschema/` or in the published registry in `schemas/registry/`.

## The overlay rule

The files in `jsonschema/` are of two kinds.

**Changed copies of a published schema.** These have the same file name and the same `$id` as the published file. Each is the published file plus the additions of the RFC.

- `alarm.json`
- `asset.json`
- `common.json`
- `condition.json`
- `derived-assertion.json`
- `equipment-model.json`
- `event.json`
- `functional-location.json`
- `observation.json`

**New schemas.** These have no published counterpart.

- `signal.json`, `operational-context.json`, `vocabulary-mapping.json`, `quantity-kind-unit-registry.json`
- `columnar-observation-row.json`
- `profile-geographic-position-observation.json`, `profile-data-completeness-assertion.json`
- `profile-deidentified-observation.json`, `profile-deidentified-asset.json`
- `profile-origin-free-observation.json`, `profile-origin-free-asset.json`, `profile-origin-free-relationship.json`, `profile-origin-free-release-manifest.json`

To use the draft schemas, load every file in `schemas/jsonschema/` and then let each file in this directory replace the published file of the same name. Do not load a changed copy beside the published file it replaces: the two share one `$id`.

`conformance/draft/rfc-0003/validate-draft.mjs` does exactly this. It then runs every v1.0.0 check again under the overlay, and adds the draft checks. The published harness, `conformance/validate-schemas.mjs`, never reads this directory.

## Identifiers and the served site

The `$id` of a draft schema is the address the schema would have if it were published, `https://openssom.org/schema/<file>.json`. The site that serves the published schemas serves the draft files only under `/draft/rfc-0003/schema/`, so that a draft is never served at a published address.

- For a changed copy, the `$id` address serves the published schema of the same name.
- For a new schema, the `$id` address serves nothing until the schema is released.

A draft schema is therefore not to be fetched alone by its `$id`. Its references would resolve to the published files, which lack the draft definitions. Load the draft schemas as a set, by the overlay rule above.

## What the changed copies change

Every difference from the published file is one of the following.

- A new optional property, or a new definition in `common.json`.
- Two enumerations widened: `quantityKind` (14 to 40 values) and `identifierRole` (11 values added).
- One requirement made conditional: `originalMeasurement` requires `source_unit` unless the new `source_unit_state` says the unit was not stated, is not applicable, or was supplied by a mapping. A record without `source_unit_state` is checked exactly as in v1.0.
- Conditional requirements that apply only when a new property is present.

One caveat applies. The v1.0 core schemas accept unknown properties. A v1.0 record that happens to carry an undeclared property with the name of a property proposed here would be checked against the new definition. No published fixture carries such a property.

To see every difference:

```sh
diff <(node -e 'console.log(JSON.stringify(require("./schemas/jsonschema/common.json"),null,2))') \
     <(node -e 'console.log(JSON.stringify(require("./schemas/draft/rfc-0003/jsonschema/common.json"),null,2))')
```

## Registry

`registry/core-quantity-kind-unit-vocabulary.json` is the draft quantity kind and unit registry of proposal C1. It carries the version label `1.1.0-draft`. The label is a placeholder; it does not assign a version.

## Third-party material

See `THIRD-PARTY-NOTICES.md`.
