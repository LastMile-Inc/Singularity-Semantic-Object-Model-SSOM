# SSOM Migration Note v1.0.1

## Scope

This note describes the transition from `SSOM Core v1.0.0` to `SSOM Core v1.0.1`.

`SSOM Core v1.0.1` is a patch release. It changes one thing: the base address of the schema identifiers. The reason and the versioning basis are in `docs/releases/SSOM_v1_0_1_Release_Notes.md`.

## What changed

| | v1.0.0 | v1.0.1 |
| --- | --- | --- |
| `$id` of a published schema | `https://ssom.dev/schema/<file>.json` | `https://openssom.org/schema/<file>.json` |
| Every other line of every schema | | unchanged |
| References between schemas | relative | relative, unchanged |
| Registry, fixtures, checklist requirements, validation harness | | unchanged |

The earlier base was a placeholder address that the project never registered and does not control.

## Who needs to act

Act if an implementation did any of the following with the earlier base.

- Stored a schema's `$id`, for example as the key of a schema registry or a cache.
- Compared a `$id` with an expected string.
- Referred to a schema by its absolute address, in a `$ref`, in a `$schema` property, or in configuration.
- Fetched a schema over the network from its `$id`.

No action is needed if an implementation keeps a copy of the schema files and loads them by file name, as `conformance/validate-schemas.mjs` does.

## Recommended migration actions

1. Take the schema files of v1.0.1 from `schemas/jsonschema/`.
2. Replace the base `https://ssom.dev/schema/` with `https://openssom.org/schema/` wherever an absolute schema address is stored, compared, or referred to. The file name after the base is unchanged.
3. Do not fetch a schema from the earlier address. The project does not control what that address serves.
4. Run `npm run validate`. It gives the same 102 results as for v1.0.0.

## Records

- A record that is valid under v1.0.0 is valid under v1.0.1. No record needs to be rewritten.
- The schemas require `ssom_version` and do not restrict its value. A record that states `1.0.0` remains valid. A producer may state `1.0.1` in new records; nothing requires it.
- No fixture carries a schema address, so no fixture changes.

## Comparing identifiers across the two releases

The v1.0.0 file and the v1.0.1 file of the same name differ only in the `$id` line. An implementation that holds identifiers of both forms may treat an identifier under the earlier base as naming the same schema as the identifier under the new base with the same file name.

## Checking the result

- `npm run site:build` fails if a published schema's `$id` is not exactly `https://openssom.org/schema/<file>.json`.
- A search of an implementation's own code, configuration, and stored data for `ssom.dev` should find nothing after migration.

## Draft schemas

The draft schemas of RFC-0003 moved to the new base with the published schemas, so that a draft schema that replaces a published schema keeps the same file name and the same `$id`. They are not part of v1.0.1. See `schemas/draft/rfc-0003/README.md`.
