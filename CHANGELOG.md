# Changelog

## Unreleased / draft

Nothing under this heading is part of a release. It changes nothing in SSOM Core v1.0.1.

### Added: RFC-0003 Draft, Telemetry Coverage And Extensions (Not Part Of The Standard; Open For Comment)

- Proposed, as a draft section that is not in force, an amendment to `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md` that would admit an origin-free release (RFC-0003 P6, at base level, with the reserve options available and not applied by default) as a cross-tenant learning input. The profile's rules, schema, and fixtures are unchanged.
- Added `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md`, a draft with sixteen proposals: ten additions to the core model (C1 to C10) and six profiles (P1 to P6).
- Added draft schemas and a draft quantity kind and unit registry under `schemas/draft/rfc-0003/`. A draft schema that changes a published schema has the same file name and `$id` and replaces it only inside the draft harness.
- Added draft fixtures, a draft harness, a draft checklist, coverage examples, and measurement scripts under `conformance/draft/rfc-0003/`.
- Added a draft standards crosswalk, `docs/standards-crosswalk-matrix-rfc-0003-draft.json`, in which every source and every mapping states its basis.
- Added the review `docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md`.
- Added the scripts `npm run validate:draft` and `npm run examples:rfc-0003`.
- Added `docs/design-decision-register.md`, a living register that states what SSOM is intended to be, indexes ADR-0001 to ADR-0003, records the design decisions behind the RFC-0003 draft with their rationale, alternatives, cost, and compatibility impact, and lists what the design asks of an implementation for integrity, safety, security, and performance. The entries are the proposer's decisions and the editor's rulings while drafting; none is an accepted change to the standard.

### Added: RFC-0004 First Draft, Operating History, Episodes And Class Templates (Not Part Of The Standard)

- Added `RFC-0004-SSOM-Operating-History-Episodes-and-Class-Templates.md`, a first draft with three proposals that follow from RFC-0003: closed forms of Alarm, Failure Event, Action and Outcome for an origin-free release (H1); the Episode record (H2); and the Asset Class Template record (H3). Nothing has been built against it.
- Added seven draft schemas under `schemas/draft/rfc-0004/`. Every one is new; none replaces a published schema or a schema of the RFC-0003 draft.
- Added 4 valid and 24 invalid draft fixtures and a draft harness under `conformance/draft/rfc-0004/`, and the script `npm run validate:draft:rfc-0004` (28 results).
- The site serves the RFC-0004 draft schemas only under `/draft/rfc-0004/schema/`. The site build fails if one of them has the name of a published schema or of an RFC-0003 draft schema.
- Added `docs/opentelemetry-and-ssom.md`, a study paper on where SSOM meets OpenTelemetry: how programs and hosts are described apart from plant assets, where a trace context is carried, and what survives when an Observation is expressed as a metric point and back. It proposes no field.
- Added a fourth batch to `docs/design-decision-register.md`: DD-58, which records the RFC-0004 draft and replaces the planned items DD-43 to DD-45, and DD-59 to DD-65, seven open points on the RFC-0003 draft.

### Added: Open Points From A First Build Of The Storage Binding (Design Decision Register, Fifth Batch)

- Added part L to `docs/design-decision-register.md`: DD-66 to DD-70, five open points on the RFC-0003 draft from a first build of the storage binding (P5) and of the Signal and Asset records behind it, and a short account, "What a first implementation found", of what running the draft checks against stores written by that build showed. Dated notes are added to DD-33, DD-34, DD-62, DD-63 and DD-65. No schema, fixture or harness changes; the entries record gaps and decide nothing.

### Changed: Draft Schema Identifiers Follow The Published Base

- The `$id` of each of the 22 draft schemas under `schemas/draft/rfc-0003/jsonschema/` moves from `https://ssom.dev/schema/<file>.json` to `https://openssom.org/schema/<file>.json`, with the published schemas (see v1.0.1). The `$id` line is the only line that changes in each file. A draft schema that replaces a published schema still has the same file name and the same `$id`. `npm run validate:draft` gives the same 151 results.
- The site serves the draft schemas only under `/draft/rfc-0003/schema/`. A draft schema's `$id` is the address it would have if it were published; that address serves the published schema of the same name, or nothing where the draft schema is new. The draft schemas are loaded as a set, as `schemas/draft/rfc-0003/README.md` describes, and are not fetched one at a time.

### Unchanged

- The draft material changes no published schema, registry, fixture, or checklist, and does not change `conformance/validate-schemas.mjs`. `npm run validate` gives the same 102 results. The only change to the published schemas since v1.0.0 is the identifier base recorded under v1.0.1.

## v1.0.1 - 2026-12-03

Patch release. It corrects the address under which the schemas are identified and carries one correction to standards-mapping claims that was made after v1.0.0. No field, rule, vocabulary, fixture, or checklist requirement changes. A record that is valid under `SSOM Core v1.0.0` is valid under `SSOM Core v1.0.1`.

The release also opens SSOM for public review and states its standing plainly: it is self-assessed by the maintainer, and no outside party has reviewed it. The entries for that are at the end of this section. They change no schema, registry, fixture, or checklist.

### Changed: Schema Identifier Base Corrected

- The `$id` of each of the 48 published schemas under `schemas/jsonschema/` moves from `https://ssom.dev/schema/<file>.json` to `https://openssom.org/schema/<file>.json`. The `$id` line is the only line that changes in each file.
- Reason: the earlier base was a placeholder address that the project never registered and does not control. `openssom.org` is registered for the project.
- References between the schemas are relative and are unchanged. `conformance/validate-schemas.mjs` is unchanged, and `npm run validate` gives the same 102 results.
- Compatibility, in the terms `governance.md` asks for: the change adds nothing and changes no meaning. It is breaking in one respect only, for an implementation that stored, compared, or referred to a schema by its absolute `$id`; such an implementation must update those strings. Affected schema field: `$id`. Affected fixture families: none. Migration path: `docs/migration-v1.0.1.md`. Claim impact: none.
- Records are unaffected. No fixture carries a schema address, and a record that states `ssom_version` `1.0.0` stays valid and need not be rewritten.
- The project does not control what the earlier address serves. A schema should not be fetched from it.
- The decision, the alternatives set aside, and the cost are recorded in `docs/design-decision-register.md`, entry DD-51. Release notes: `docs/releases/SSOM_v1_0_1_Release_Notes.md`.

### Added: Schemas Served At Their Identifiers

- Added `site/build.mjs`, `site/static/`, and `.github/workflows/pages.yml`. They build and deploy a static site in which every published schema is at the path of its `$id`, `/schema/<file>.json`, and the governed relationship registry is at `/registry/`, so that a relative path between a schema and the registry is the same on the site as in the repository.
- The RFC-0003 draft schemas are served only under `/draft/rfc-0003/schema/`, never under `/schema/`.
- The build fails if a published schema's `$id` is not the address the file is served at, if a draft schema's `$id` breaks the overlay rule, or if a reference in a served schema does not resolve. `.github/workflows/validate.yml` runs the same build on every push and pull request.
- Added the script `npm run site:build`.

### Changed: Two Standards Crosswalk Claims Lowered To What Is Shown

- This correction was made on the main line after v1.0.0 and is first released here. Claim impact: the two standards-mapping claims named below are lower than in v1.0.0.
- `docs/standards-crosswalk-matrix-v0.9.json`: `iso14224-failure-work-outcome` moves from `maps_to`, low loss, fixture backed to `requires_profile`, medium loss, partial. `isa18-alarm-lifecycle-context` moves from `maps_to`, low loss, fixture backed to `supports_interoperability_with`, medium loss, partial. Each entry states what was not checked.
- `docs/standards-mapping-v0.9.md`: the ISO 14224 highlight is qualified and an ISA-18.2 and IEC 62682 highlight is added.
- No schema, fixture, checklist, or harness changes. `npm run validate` gives the same 102 results.

### Added: Opened For Public Review

- Added `docs/overview.md`, a ten-minute introduction with one worked example taken from the published fixtures, and `docs/why-ssom.md`, which says how SSOM relates to existing standards and states the basis of each statement.
- Added `CONTRIBUTING.md`. It states the comment period in one line, says how to comment, what a useful comment contains, and what happens to a comment. Added `docs/rfc-0003-open-questions-for-comment.md`, the ten open questions of RFC-0003 written out as one thread each.
- Added `CODE_OF_CONDUCT.md` (Contributor Covenant 3.0), three issue forms, an issue form configuration, and a pull request template. `SECURITY.md` now names the private report form.
- `README.md` opens with what SSOM is, where it stands, the comment period, and where to start. Its earlier content is kept below that. The landing page of the site links the same pages.
- `site/build.mjs` reads the comment period from `CONTRIBUTING.md` for the landing page and fails if `README.md` states another closing date. The site also serves `NOTICE`.
- The decision is recorded in `docs/design-decision-register.md`, entry DD-53.

### Changed: Standing Of The Release Stated Plainly

- `README.md` no longer calls v1.0.0 a "stable release of the audited" core. It says that v1.0 is the first public release line, self-assessed by the maintainer and open for public review, with compatibility rules as RFC-0002 section 9 states them, and that stability commitments are to be confirmed after the comment period.
- Each paper under `docs/reviews/` and `docs/releases/`, and the two v0.9 assessment papers under `docs/`, carries a first line saying that it is a self-assessment by the maintainer, prepared with automated assistance, and not an independent audit. The text of the v1.0.0 records is otherwise kept. RFC-0002 is unchanged.
- Removed process leftovers that mean nothing to a reader: references to numbered "Prompt" work steps in seven files, including two entries further down this changelog, and one description of the repository as private.
- The decision is recorded in `docs/design-decision-register.md`, entry DD-54.

### Added: Neutral Home, Contributor Terms, And The Rule For Vendor Profiles

- `governance.md` gains "Neutral home" (the intent to move SSOM to a neutral body, the candidate conditions that would start the move, and the limits on the maintainer's role until then), "Contributor terms" (contributions under the licence of the repository, a sign-off under the Developer Certificate of Origin 1.1, and the patent grant of the licence quoted), and "Vendor profiles".
- `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md` is marked at its top, and where `README.md` lists it, as one vendor's profile, optional and outside the portable core, kept as an example of a profile. The file is not moved and its rules are unchanged.
- The decisions are recorded in `docs/design-decision-register.md`, entries DD-55 to DD-57.

### Added: Check Of A Single Record

- Added `npm run check:record -- <schema> <file>`, in `conformance/check-record.mjs`. It checks one record against a published schema and, for an Observation, applies the measurement checks of `conformance/validate-schemas.mjs`, taken from that file unchanged. It adds no rule. It does not apply any check that needs more than one record, and a pass is not a conformance claim.
- Added `npm run test:check-record`, which requires the command to give the same verdict as the harness on every record the harness checks singly. `.github/workflows/validate.yml` runs it.

### Changed: Repository Housekeeping

- `LICENSE` is now the standard text of the Apache License, Version 2.0, with nothing before it. The copyright line that stood before the text is kept unchanged in `NOTICE`, which also points to the notices for third-party material.
- `package-lock.json`: `fast-uri` moves from 3.1.3 to 3.1.9. It is a dependency of the validator library used by the checkers. Both checkers give the same results with the same text.
- The actions used by `.github/workflows/validate.yml` are pinned to commit ids.

## v1.0.0 - 2026-06-30

### Changed: Final Release Gate And Promotion Decision

- Promoted the audited portable semantic core from the `v0.9.0` draft surface to `SSOM Core v1.0.0` after closing discovery, proof-bundle, proprietary-boundary, and reference-validation workstreams.
- Added the final `SSOM_v1_0_Release_Acceptance_Audit` artifact and a current `conformance/checklist-v1.0.md` release checklist.
- Designated the optional proprietary `Last Mile Platform Operations and SSOM Master Profile v1.0.0` as a separate, validator-backed release surface that remains explicitly outside portable SSOM Core semantics.

### Added: Industry Profiles And Candidate-Specification Package

- Added initial bounded industry-profile scaffolds for process manufacturing, discrete manufacturing, utilities and electric power, water and wastewater, and facilities and data centers, each with an end-to-end example fixture.
- Added a candidate-specification package and release-readiness assessment covering governance, conformance, capability evidence, standards traceability, BigQuery architecture, ServiceNow coexistence, claims discipline, and publication posture.

### Changed: Candidate Review Positioning

- README, capability-manifest posture, migration guidance, and conformance checklist now reflect candidate-spec external review readiness while preserving draft and qualified-claims boundaries.

### Added: Serving, Safety, And Cyber Foundation Profiles

- Added a formal ServiceNow serving projection profile with a typed curated projection bundle and fixture coverage for pump, PLC, VFD, chiller, and robot-cell scenarios.
- Added a functional safety foundation profile with bounded safety context, proof-test evidence, bypass visibility, and a negative fixture proving work closure cannot hide an active bypass.
- Added an OT cybersecurity foundation profile with bounded cyber-managed asset, firmware or software identity, network identity, zone, conduit, vulnerability, posture, mitigation, and cyber-event semantics.

### Changed: Standards And Capability Evidence

- Upgraded ServiceNow, safety, and cyber profile references from documentation-only placeholders to formal profile docs, schemas, fixtures, and validator-backed capability-manifest evidence.
- Updated standards mapping, profile applicability, migration guidance, README boundary language, and conformance checklist entries to preserve the qualified interoperability boundary.

### Added: Layered BigQuery Reference Architecture

- Replaced illustrative BigQuery SQL with a layered BigQuery reference architecture covering raw evidence, canonical SSOM facts, curated operational intelligence, serving projections, and AI feature or evaluation datasets.
- Added typed BigQuery DDL for dataset creation, canonical fact history, relationship and identity history, observation and event tables, serving projections, graph-edge views, and AI feature or label surfaces.
- Added reference queries for condition trends, cross-site peer comparison, action-to-outcome effectiveness, late-arriving corrections, ServiceNow serving projections, and AI retrieval context.

### Changed: BigQuery Guidance And Migration Notes

- Added a dedicated BigQuery architecture document covering event-time partitioning, clustering, workload shapes, late-arriving data, correction lineage, replay, retention, governance, residency, cost controls, and deployment limits.
- Expanded implementation-boundary and migration guidance so BigQuery reference artifacts stay clearly separate from the normative SSOM semantic contract.

### Added: Traceable Standards Crosswalks And Claims Boundaries

- Added a reusable standards-mapping artifact schema and structured artifacts for the standards crosswalk matrix, source-system mapping guidance, transformation-loss register, profile applicability matrix, and standards claims matrix.
- Added field-level, qualified mapping entries for MIMOSA, ISA-95, OPC UA, O-PAS, ISO 14224, ISO 55000, IEC 81346, IEC 62443, IEC 61511, ISA-18 or IEC 62682, ISA-88, B2MML, and AutomationML.
- Added validator checks proving mapping artifacts include maturity and limitation fields, profile-dependent mappings identify required profiles, and README standards language stays within the allowed claim boundary.

### Changed: Standards Documentation

- README now positions SSOM as an AI-native semantic bridge and links to the new structured crosswalk artifacts.
- ServiceNow coexistence guidance now points to the structured source-system mapping artifact.

### Added: Capability Manifest And Topology Coverage

- Added a capability-manifest JSON Schema plus valid and invalid fixtures covering supported profile declarations, executable evidence, qualified standards-mapping claims, and legacy-artifact posture.
- Added semantic validation rejecting duplicate profile claims, unsupported published-crosswalk claims, and placeholder XSDs that are not marked deprecated and non-normative.
- Added a v0.9 utility-substation relationship bundle proving SSOM can represent relays, breakers, transformers, control cabinets, zones, and conduits in one governed topology.

### Changed: Governance And Legacy Artifact Posture

- Expanded governance with controlled vocabulary stewardship, extension namespace registration, profile approval, versioning, deprecation workflow, ADR expectations, standards-mapping review, security disclosure, and public-versus-proprietary boundary guidance.
- Marked placeholder XSD artifacts as deprecated non-normative compatibility markers and clarified that reference BigQuery SQL is example-only rather than a normative semantic definition.

### Added: P0 Closure Edge-Case Hardening

- Added v0.4 truth-state lineage fixtures proving corrected source assertions, superseded derived assertions, revised inferences, superseded recommendations, and reassessed outcomes preserve original evidence, provenance, and temporal context.
- Added v0.6 measurement fixtures proving raw evidence with unknown or ungoverned units may be preserved without being falsely normalized or marked safely comparable.
- Added a v0.7 multi-cycle recurrence bundle proving recurrence can link prior condition, prior work, verification, outcome, failure history, and maintenance-strategy change context explicitly.
- Added semantic validation for truth-state supersession lineage, unknown-unit comparability restrictions, and recurrence-aware work-history linkage.

### Changed: Standards Claim Discipline

- Standards-mapping, README, and RFC wording now describe conceptual alignment and semantic-preservation intent rather than implying formal interoperability, profile completeness, or standards-certified behavior.

### Added: Integrated Pump Lifecycle Cross-Feature Conformance

- Added an executable Pump P-101 integrated lifecycle bundle proving truth-state, measurement-safety, reliability outcome, recurrence, and replacement identity continuity work together in one end-to-end scenario.
- Added an invalid integrated bundle proving overlapping engineering-tag reuse across original and replacement assets is rejected.
- Added semantic validation proving short-term vibration reduction does not automatically imply sustained reliability improvement and that replacement preserves history without reusing canonical identity.

### Added: Governed Relationship Registry and Operational Boundary Semantics

- Added dedicated schemas for Asset Class, Equipment Model, and Operational Boundary plus governed relationship typing for core and namespaced extension relationship codes.
- Added a machine-readable core relationship registry with inverse, family, domain, direction, cardinality, temporal, profile, and alias metadata.
- Added v0.9 relationship fixtures for cooling-water system composition, drive and power chains, robot-cell context, process-segment flow, and namespaced source relationship preservation.
- Added semantic validation proving inverse-pair integrity, subject and object domain validity, extension namespace stewardship, free-text rejection, and temporal validity for relationships.

### Changed: Ontology Boundaries

- README and RFC-0002 now distinguish Asset instances from Asset Classes, Equipment Models, Functional Locations, and non-serialized operational boundaries such as Systems, Process Segments, Production Units, and Control Entities.
- Core relationship guidance now rejects unrestricted free-text core relationship types and reserves detailed ISA-95 style hierarchy expansion for profiles rather than the core model.

### Added: Event, Alarm, and State-Transition Semantics

- Added dedicated schemas for Event, Alarm, and State Transition plus shared event-category, alarm-state, threshold, suppression, source-payload, and transition definitions.
- Added v0.8 fixtures for VFD fault event-to-alarm-to-recommendation flow, communication-loss event without alarm, threshold-breach alarm, maintenance suppression, safety bypass activation, late-arriving historian event evidence, and false-alarm verification after instrument drift.
- Added semantic validation proving event and alarm records stay distinct from free-form Observation or Condition text, alarm lifecycle transitions remain valid, suppression or shelving retains provenance and valid interval, late-arrival timing is preserved, and source payload preservation remains possible.

### Changed: Scope and Positioning

- README and RFC-0002 now treat Event, Alarm, and State Transition as first-class schema-backed semantics rather than planned profile scope.
- Canonical Operational Record envelope now includes `state_transition` as a governed `record_type`.

### Added: Reliability Work and Outcome Semantics

- Added dedicated schemas for Symptom, Failure Mode, Failure Mechanism, Failure Cause, Failure Event, Diagnostic, Prognostic, Maintenance Strategy, Work Request, Work Plan, Work Execution, Work Verification, and Work Outcome.
- Added v0.7 bundle fixtures for motor-bearing degradation, ineffective pump seal replacement, VFD replacement with configuration restoration, safety-related proof-test evidence, recommendation-to-decision without action, and neutral post-work outcome.
- Added semantic validation proving verified work outcomes require verification evidence, work outcomes preserve intended versus observed results, structured failure semantics cannot collapse into free-form text, and completed work may lead to positive, neutral, inconclusive, or ineffective outcomes.

### Changed: Reliability And Maintenance Scope

- RFC-0002 and README now distinguish failure mode, failure mechanism, failure cause, work request, work execution, work verification, and measurable work outcome.
- RFC-0002 and README now explicitly state that a completed work execution is not proof of restored function.
- Standards mapping language now uses qualified ISO 14224-like and MIMOSA-like alignment language only.

### Added: Measurement and Unit Safety Semantics

- Added structured Observation semantics for original source measurement, canonical normalized measurement, governed unit references, conversion lineage, structured measurement quality, calibration context, signal context, and time-synchronization context.
- Added semantic validation and v0.6 fixtures for pressure, temperature, vibration acceleration, flow, valve position, stale data, overdue calibration, and late-arriving historian observations.
- Added negative tests proving incompatible quantity kinds and incompatible units are rejected or flagged, canonical measurement requires explicit quantity kind, conversion lineage requires source-unit traceability, and structured calibration fields are preferred over free-form notes.

### Changed: Observation Safety Rules

- Observation guidance now warns that a value is not operationally comparable merely because it is numeric.
- RFC-0002 and README now distinguish source unit, canonical unit, quantity kind, engineering unit, display unit, conversion reference, measurement quality, and operational context.

### Added: Semantic Truth and Decision Lifecycle

- Added normative JSON Schemas for Source Assertion, Derived Assertion, Inference, Prediction, Recommendation, Decision, Action, and Outcome.
- Added shared truth-state schema definitions for evidence references, prediction horizon, responsible party, decision authority, outcome assessment, and correction or supersession lineage.
- Added a v0.4 fixture chain showing Observation through Outcome for a degrading pump vibration scenario.
- Added v0.4 migration guidance, schema reference documentation, examples, conformance checklist, and ADR documentation.

### Added: Asset Identity Lifecycle and Succession

- Added identity lifecycle support for canonical Asset identity, external identifiers, identifier assignments, scopes, authorities, aliases, functional-location references, and succession semantics.
- Added normative JSON Schemas for Functional Location and Identity Lifecycle Event.
- Added v0.5 identity lifecycle fixture bundles covering replacement, multi-source convergence, OPC UA node migration, duplicate tags across scopes, decommission and recommission, split, and merge scenarios.

### Changed: Identity Continuity Rules

- Asset identity now distinguishes canonical SSOM identity from external identifier assignments.
- Relationship vocabulary now includes succession semantics such as `replaces`, `succeeds`, `split_into`, and `merged_from`.
- README and RFC-0002 now explicitly distinguish Asset identity, Asset identifier, Asset class, Asset model, Functional Location, external source reference, and Asset succession.

### Changed: Scope and Positioning

- README and RFC-0002 now distinguish observations, assertions, inferences, predictions, recommendations, decisions, actions, outcomes, events, alarms, and state transitions explicitly.
- README no longer claims that SSOM already standardizes detailed work history or full AI reasoning behavior.

## v0.3.0 - 2026-06-29

### Added: Asset Equipment and Device Role Classification

- Asset is now explicitly defined as the canonical lifecycle identity for industrial entities across lifecycle, provenance, relationships, condition, work, and outcomes.
- Equipment and Device are now explicitly defined as distinct, overlapping operational classifications of Asset rather than mutually exclusive top-level types.
- The update is additive and backward-compatible with the v0.2 draft because the new schema fields are optional and existing Asset payloads remain valid.
- New governed vocabularies were added for asset forms, equipment roles, device roles, and lifecycle roles.
- New classification assertions preserve provenance, effective period, confidence, source-specific type retention, and derivation traceability.
- New examples, migration guidance, standards mapping notes, ServiceNow coexistence guidance, and conformance fixtures were added.
- Existing implementations should not infer that Equipment and Device are mutually exclusive.