# SSOM v1.0.1 Release Notes

**Self-assessment.** These notes are the maintainer's own record of the release, prepared with automated assistance. The checks they report are the repository's own. No independent audit was made.

- Date: the date in the heading `## v1.0.1` of `CHANGELOG.md`, which is the one place where the release date is stated
- Kind: patch release of `SSOM Core v1.0.0`

## Overview

Standing of the release: SSOM Core v1.0 is the first public release line. It is self-assessed by the maintainer and open for public review, with compatibility rules as RFC-0002 section 9 states them. Stability commitments are to be confirmed after the comment period that `CONTRIBUTING.md` states.

`SSOM Core v1.0.1` corrects the base address of the schema identifiers. It changes no field, rule, vocabulary, fixture, or checklist requirement. A record that is valid under `SSOM Core v1.0.0` is valid under `SSOM Core v1.0.1`.

An implementation that stored, compared, or referred to a schema by its absolute `$id` must update those strings. No other implementation needs to act.

## What changes

- The `$id` of each of the 48 published schemas under `schemas/jsonschema/` moves from `https://ssom.dev/schema/<file>.json` to `https://openssom.org/schema/<file>.json`. The `$id` line is the only line that changes in each file.
- The 22 draft schemas of RFC-0003 under `schemas/draft/rfc-0003/jsonschema/` move with them, so that a draft schema that replaces a published schema keeps the same file name and the same `$id`. RFC-0003 remains a draft and is not part of this release.
- The repository now builds a site that serves each published schema at the address its `$id` names. See "The address and what it serves".
- A correction that lowered two standards-mapping claims was made on the main line after v1.0.0 and is first released here. It is described in `CHANGELOG.md`.
- The release is opened for public review, and its standing is stated plainly. The repository gains an overview, a page on how SSOM relates to existing standards, a contributing guide with a comment period, a code of conduct, contributor terms, a statement of intent to move to a neutral body, and a command that checks one record. The papers of earlier releases are labelled as self-assessments. None of this changes a schema, registry, fixture, or checklist. It is described in `CHANGELOG.md` and recorded in `docs/design-decision-register.md`, entries DD-53 to DD-57.

## Why

The earlier base, `https://ssom.dev/schema/`, was a placeholder address. It was written into the schemas when they were first drafted. The project never registered it and does not control it.

An identifier that names an address the project does not control cannot be made to serve the schema it names, and the project cannot answer for what that address serves. `openssom.org` is registered for the project, and it is not an address under the name of any one company.

## What does not change

- Every property, requirement, enumeration, and definition in every schema.
- References between the schemas. They are relative, for example `common.json#/$defs/provenance`, and resolve against the new base as they did against the old one.
- The relationship registry, the fixtures, the checklist requirements, and `conformance/validate-schemas.mjs`. `npm run validate` gives the same 102 results, with the same text, as for v1.0.0. `npm run validate:draft` gives the same 151 results.
- RFC-0002. It is the specification of v1.0.1 as it is of v1.0.0, and its text is unchanged.
- Records. The schemas require `ssom_version` and do not restrict its value. A record that states `1.0.0` is valid under v1.0.1 and need not be rewritten. A producer may state `1.0.1` in new records; nothing requires it, because the two versions define the same records.

## Why this is a patch release

The rules of the repository are these.

- RFC-0002 section 9: SSOM uses semantic versioning. Removing a core field or changing its semantic meaning requires a major version. Additive optional fields are minor-version changes.
- `governance.md`, "Versioning And Compatibility": a version change must state whether it is additive, breaking, or mixed, and a breaking change must identify the affected schema fields, fixture families, migration path, and claim impact.

Neither text defines a patch release, and neither says how a schema identifier may change. No earlier release in `CHANGELOG.md` is a patch release. The numbering therefore rests on the following reading, which is open to comment like any other decision.

- The change removes no field and changes no meaning, so section 9 does not require a major version. It adds no field, so it is not a minor change.
- A major version would also do harm. Section 9 says consumers must reject or quarantine an unsupported major version. A major version would therefore turn away records whose meaning has not changed.
- The change is nevertheless not free of incompatibility, and this release does not say that it is. Under the three words of `governance.md` it is breaking, in one respect only:
  - Affected schema field: `$id`, in all 48 published schemas.
  - Affected fixture families: none. No fixture carries a schema address.
  - Migration path: `docs/migration-v1.0.1.md`.
  - Claim impact of the identifier change: none.
- Semantic versioning as generally published calls for a major version when any incompatible change is made to what a release declares public. On that stricter reading this change would be a major version. That reading was not taken, for the reason in the second point, and because the project never published a schema at the earlier address.
- The crosswalk correction carried in this release lowers two standards-mapping claims and changes no schema, fixture, or checklist.

## Compatibility and migration

- An implementation that keeps a copy of the schema files and loads them by file name, as `conformance/validate-schemas.mjs` does, needs no change.
- An implementation that stored a schema's `$id`, compared one, or referred to a schema by its absolute address must replace the base `https://ssom.dev/schema/` with `https://openssom.org/schema/`. The file name after the base is unchanged.
- The v1.0.0 file and the v1.0.1 file of the same name differ only in the `$id` line. An implementation may treat a v1.0.0 identifier as naming the same schema as the v1.0.1 identifier with the same file name.
- The project does not control what the earlier address serves. A schema should not be fetched from it.
- Steps and checks are in `docs/migration-v1.0.1.md`.

## The address and what it serves

`site/build.mjs` builds a static site from the repository, and `.github/workflows/pages.yml` deploys it.

| Address | Content |
| --- | --- |
| `https://openssom.org/schema/<file>.json` | Each of the 48 published schemas, byte for byte, at the address its `$id` names. |
| `https://openssom.org/registry/core-relationship-vocabulary.json` | The governed relationship registry. The relative path between a schema and the registry is the same as in the repository. |
| `https://openssom.org/draft/rfc-0003/schema/<file>.json` | The 22 draft schemas of RFC-0003, kept apart. A draft file is never served under `/schema/`. |
| `https://openssom.org/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json` | The draft registry of RFC-0003, with `THIRD-PARTY-NOTICES.md` beside it at `/draft/rfc-0003/`. |
| `https://openssom.org/` | A short page that says what SSOM is, what is released, what is a draft, and how to comment. |

The build fails if a published schema's `$id` is not exactly the address the file is served at, if a draft schema's `$id` breaks the overlay rule, or if a reference in a served schema does not resolve to a served schema and an existing location in it. `.github/workflows/validate.yml` runs the same build on every push and pull request, so a mismatch is found before a change is merged.

## Known limitations

- A schema identifier carries no version. The address serves the schema of the current main line. An earlier release is obtained from the history of the repository. This was equally so under the earlier base.
- A draft schema's `$id` is the address it would have if it were published. For the 9 draft schemas that replace a published schema, that address serves the published schema. For the 13 new draft schemas, it serves nothing until the schema is released. The draft schemas are loaded as a set, as `schemas/draft/rfc-0003/README.md` describes, and are not fetched one at a time.
- The `urn:ssom:` prefix that the schemas require in record identifiers is not a registered URN namespace. This release does not change it. It is recorded as an open point in `docs/design-decision-register.md`, entry DD-52.

## Record of the decision

`docs/design-decision-register.md`, entry DD-51, records the context, the decision, the alternatives that were set aside, and the cost.
