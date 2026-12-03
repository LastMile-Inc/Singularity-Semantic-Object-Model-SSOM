# RFC-0004 Draft Schemas

Status: DRAFT. Not part of the standard. Open for comment.

This directory holds the schemas proposed by `RFC-0004-SSOM-Operating-History-Episodes-and-Class-Templates.md`. Nothing here is part of SSOM v1.0.0 or of its patch release v1.0.1, and nothing here changes a published schema or a schema of the RFC-0003 draft.

## Every file is new

RFC-0004 adds schemas and replaces none. The site build and the draft harness both fail if a file here has the name of a published schema or of an RFC-0003 draft schema.

| File | Part of the RFC | What it is |
| --- | --- | --- |
| `profile-origin-free-alarm.json` | 1 | A closed form of Alarm for an origin-free release |
| `profile-origin-free-failure-event.json` | 1 | A closed form of Failure Event for an origin-free release |
| `profile-origin-free-action.json` | 1 | A closed form of Action, for work done, for an origin-free release |
| `profile-origin-free-outcome.json` | 1 | A closed form of Outcome for an origin-free release |
| `episode.json` | 2 | The Episode record |
| `profile-origin-free-episode.json` | 2 | A closed form of Episode for an origin-free release |
| `asset-class-template.json` | 3 | The Asset Class Template record |

## How to load them

The schemas refer to the published schemas as changed by the RFC-0003 draft. Load every file in `schemas/jsonschema/`, let each file in `schemas/draft/rfc-0003/jsonschema/` replace the published file of the same name, and then add the files of this directory. `conformance/draft/rfc-0004/validate-draft.mjs` does exactly this.

## Identifiers and the served site

The `$id` of each schema is the address it would have if it were published, `https://openssom.org/schema/<file>.json`. That address serves nothing until the schema is released. The site serves these files only under `/draft/rfc-0004/schema/`, so that a draft is never served at a published address. A draft schema is not to be fetched alone by its `$id`.
