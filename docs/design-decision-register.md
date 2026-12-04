# SSOM Design Decision Register

- **Status:** Living record. It is updated in batches as the design and the build of SSOM continue. No entry is ever erased; see "Changing this register" and "Revision history" at the end. It records decisions and their reasons. It changes nothing in the standard.
- **Covers:** what SSOM is intended to be, the three released architecture decision records, the design decisions behind the draft RFC-0003, what the design asks of an implementation for integrity, safety, security and performance, the decisions on the identifiers of the standard itself, the decisions on the standing, the review and the stewardship of the project, the decisions and open points behind the draft RFC-0004, and the open points from a first build of the storage binding.
- **Last updated:** 2026-12-03
- **License:** Apache-2.0

## What SSOM is intended to be

SSOM, the Standardized Semantic Object Model, is intended to be a new, open and vendor-neutral standard for operational technology data: industrial assets, the context they operate in, and the telemetry they produce. It is designed to borrow from the leading existing standards and not to restate them. It is designed from the start for storage and processing at cloud scale, and for use by AI. Every decision in this register was made from that intention. Its four parts are stated below, each with the place in this repository where a reader can check it.

- **Open and neutral.** The specification, the schemas, the fixtures and the checker are public under Apache-2.0. No vendor, source platform, transport, database or cloud provider is to be privileged, and a change is proposed and discussed in public. Check: RFC-0002 section 4, principle 1; `governance.md`, "Principles" and "RFC process".
- **Aligned.** SSOM is designed to refer to what ISA-95 / IEC 62264, ISA-88, ISA-18.2, OPC UA, MIMOSA, IEC 61850, the Asset Administration Shell and others already define. What it adds is the join between them: one asset, with its readings, its events and its work, under one identity. No certification, compliance or equivalence is claimed. Check: DD-06 to DD-09 and DD-47 to DD-49; the draft crosswalk, in which every row states what was read.
- **Cloud scale.** SSOM standardises meaning and prescribes no data store, so the same records can be held in analytical stores, event archives or data lakes. In the draft, a reading is stored as one small row with its context held once. The records of one organisation are kept apart from another's by checked rules in the platform profile published beside the core, and the draft release profiles govern what may cross between organisations. SSOM defines no cloud architecture; it is designed so that one can be built on it. Check: RFC-0002 section 2.3 and principle 12; `docs/bigquery-reference-architecture-v0.9.md`, which is an example for one provider and not normative; `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`; DD-02, DD-10, DD-30 and DD-31; DD-35, DD-37 and DD-39.
- **AI use.** RFC-0001 calls the model AI-native, and RFC-0002 asks SSOM to "retain the context required for people and models to understand a record and its confidence". In practice this means four things. Provenance is required on nearly every kind of record, and a quality status on every reading. An observed value, a derived assertion, an inference, a prediction and a recommendation are distinct kinds of record, so the output of a model is never read as a measurement. Comparability is stated and never assumed. The vocabulary is governed, and in the draft a machine may suggest a meaning while only a named person or team accepts it. Check: RFC-0002 section 4, principles 11, 13 and 15; ADR-0002; the v1.0 fixture `ai-comparability-proof-bundle.json`; DD-16, DD-18, DD-20 and DD-25.

These are statements of intent. SSOM Core v1.0.0 is a first release and RFC-0003 is a draft. Nothing in this register claims adoption, maturity or outside endorsement, and the limits of what has been shown are stated where they apply. Where a decision below serves one of these intentions, its rationale ends by naming it.

## Standing of this register

`governance.md` asks that significant decisions record rationale, compatibility impact and follow-up work. The released direction of SSOM is recorded in `docs/adr/`. This register indexes those records and adds, in one place, the decisions taken while drafting [RFC-0003](../RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md).

RFC-0003 is a draft. It is not part of the standard and it is open for comment. Entries DD-01 to DD-50 are therefore the proposer's design decisions behind that draft, and the editor's rulings while drafting it. DD-47 to DD-49 are editor's rulings that are not yet in the RFC text. None is an accepted change to SSOM Core v1.0.0. Any of them can change, or be withdrawn, through the comment process in `governance.md`. Where an entry and the RFC differ, the RFC text is the proposal and the entry is in error.

DD-51 and DD-52, in part I, are of a different kind. They concern the identifiers of the standard itself and not the draft. DD-51 is a decision that is released as SSOM Core v1.0.1. DD-52 is an open point.

DD-53 to DD-57, in part J, concern the project and not the model: how it is reviewed, how its standing is described, where it is meant to live, on what terms a contribution is accepted, and where a vendor's profile stands. They are editor's rulings. They are in force as the practice of the repository and are open to comment like any other entry.

DD-58 to DD-65, in part K, are a fourth batch. DD-58 records that three planned follow-ups are now drafted as [RFC-0004](../RFC-0004-SSOM-Operating-History-Episodes-and-Class-Templates.md), which is a draft and is not part of the standard. DD-59 to DD-65 are open points: gaps in the RFC-0003 draft that a first implementation of the release profile and of the storage binding met. Each records a gap, the reasoning and the options seen. None records a decision.

DD-66 to DD-70, in part L, are a fifth batch: open points that a first build of the storage binding (P5), and of the Signal and Asset records behind it, met while it was built and tested, with a short account of what running the draft checks against that build found. Each records a gap, the reasoning and the options seen. None records a decision. Entries DD-33, DD-34, DD-62, DD-63 and DD-65 each carry a dated note from this batch; their earlier text is kept.

The limits stated in the RFC under "Limits of this draft" apply to every entry: the examples are hand-built, nothing has been run on data from a real plant, nothing has had outside review, and several standards were not read.

## How to read an entry

Each entry has the same parts.

- **Context.** The problem.
- **Decision.** What was decided.
- **Rationale.** Why, in terms a reader can test or dispute.
- **Alternatives set aside.** Each alternative that was considered, and why it was not taken. Only alternatives recorded in the RFC or the review are listed, plus the plain opposite of the decision where that is the only alternative.
- **Cost.** What the decision costs or leaves unsolved.
- **Compatibility, specification, status.** The effect on SSOM Core v1.0.0, where the decision is specified, and its status.

Status values:

| Status | Meaning |
|---|---|
| `released` | Part of a release of SSOM Core. Recorded in an ADR, or in the entry itself, which then names the release. |
| `draft` | A design decision of the proposer, embodied in the RFC-0003 draft. Open for comment. |
| `editor ruling` | A ruling by the editor on method or scope while drafting, or on the conduct of the project. Open for comment. |
| `build ruling` | A ruling made by a first implementation of the draft where the draft is silent. Provisional, pending build evidence, and a candidate for clarification in the RFC. |
| `open point` | A gap that has been found. No decision has been taken. |
| `planned` | Follow-up work that has been decided on. Nothing is drafted. |
| `replaced` | The entry has been replaced by a later entry, which it names. Its text is kept. |
| `withdrawn` | The entry has been withdrawn. The reason is stated and its text is kept. |

Conventions:

- "Additive" means additive in the sense of RFC-0002 section 9: optional fields and new record kinds, of the kind allowed in a minor release. One general caveat applies to every core addition and is not repeated: the v1.0 core schemas accept unknown properties, so a v1.0 record that happens to carry an undeclared property with a proposed name would, after acceptance, be checked against the new definition. No published fixture carries such a property.
- C1 to C10 and P1 to P6 are sections of RFC-0003. "The review" is `docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md`.
- Draft schemas are in `schemas/draft/rfc-0003/jsonschema/`. Fixtures are named without their directory and are in `conformance/draft/rfc-0003/fixtures/valid/` or `invalid/`. Function names are functions of `conformance/draft/rfc-0003/validate-draft.mjs`.
- An entry is never erased and an id is never reused. An entry that changes is marked "Replaced by DD-nn" and keeps its text. A withdrawn entry is marked as withdrawn, with the reason. The rules are under "Changing this register".
- SSOM Core v1.0.1 is a patch release of v1.0.0. It changes the base address of the schema identifiers and no meaning (DD-51). Where an entry or a row of part H says v1.0.0 or v1.0, the statement holds for v1.0.1. Where an entry says that the published schemas are unchanged, it means unchanged by the draft.

## Contents

- [What SSOM is intended to be](#what-ssom-is-intended-to-be)
- [Standing of this register](#standing-of-this-register)
- [How to read an entry](#how-to-read-an-entry)
- [Released decisions](#released-decisions)
- [A. Purpose and method](#a-purpose-and-method)
  - [DD-01 Prove the model by building against it](#dd-01-prove-the-model-by-building-against-it)
  - [DD-02 Stored as SSOM is a test and not a label](#dd-02-stored-as-ssom-is-a-test-and-not-a-label)
  - [DD-03 Draft material is kept apart from the published release](#dd-03-draft-material-is-kept-apart-from-the-published-release)
  - [DD-04 Coverage is tested before the model is extended](#dd-04-coverage-is-tested-before-the-model-is-extended)
  - [DD-05 Ten core additions and six profiles and every change additive](#dd-05-ten-core-additions-and-six-profiles-and-every-change-additive)
- [B. Alignment with existing standards](#b-alignment-with-existing-standards)
  - [DD-06 Align with and refer to existing standards and do not restate them](#dd-06-align-with-and-refer-to-existing-standards-and-do-not-restate-them)
  - [DD-07 Every crosswalk row states its basis and the checker enforces it](#dd-07-every-crosswalk-row-states-its-basis-and-the-checker-enforces-it)
  - [DD-08 Two published claims are lowered to what is shown](#dd-08-two-published-claims-are-lowered-to-what-is-shown)
  - [DD-09 Units rest on UCUM codes with QUDT identifiers beside the registry keys](#dd-09-units-rest-on-ucum-codes-with-qudt-identifiers-beside-the-registry-keys)
  - [DD-47 SSOM defines no vocabulary of its own for monitoring the systems that implement it](#dd-47-ssom-defines-no-vocabulary-of-its-own-for-monitoring-the-systems-that-implement-it)
  - [DD-48 A plant reading is an SSOM Observation and is not reduced to an OpenTelemetry metric](#dd-48-a-plant-reading-is-an-ssom-observation-and-is-not-reduced-to-an-opentelemetry-metric)
  - [DD-49 Where SSOM and OpenTelemetry meet SSOM refers to OpenTelemetry](#dd-49-where-ssom-and-opentelemetry-meet-ssom-refers-to-opentelemetry)
- [C. Signals, context and measurement](#c-signals-context-and-measurement)
  - [DD-10 A Signal record holds the context of a series once with its source binding](#dd-10-a-signal-record-holds-the-context-of-a-series-once-with-its-source-binding)
  - [DD-11 Signal behaviour is stated on the signal](#dd-11-signal-behaviour-is-stated-on-the-signal)
  - [DD-12 An interval has two explicit ends and a sample series is one Observation](#dd-12-an-interval-has-two-explicit-ends-and-a-sample-series-is-one-observation)
  - [DD-13 Limits and timed rules and suppression kinds are named fields](#dd-13-limits-and-timed-rules-and-suppression-kinds-are-named-fields)
  - [DD-14 Standing facts are attribute assertions with references to published dictionaries and hierarchies](#dd-14-standing-facts-are-attribute-assertions-with-references-to-published-dictionaries-and-hierarchies)
  - [DD-15 Operational context is a record that a reading refers to](#dd-15-operational-context-is-a-record-that-a-reading-refers-to)
  - [DD-16 A missing unit is stated and comparability is a named property](#dd-16-a-missing-unit-is-stated-and-comparability-is-a-named-property)
  - [DD-17 A derived value carries its unit and its window and stays a Derived Assertion](#dd-17-a-derived-value-carries-its-unit-and-its-window-and-stays-a-derived-assertion)
  - [DD-18 The value and unit as the source gave them are kept beside the normalised value](#dd-18-the-value-and-unit-as-the-source-gave-them-are-kept-beside-the-normalised-value)
  - [DD-19 An organisation's own names are preserved and normalisation is a mapping beside them](#dd-19-an-organisations-own-names-are-preserved-and-normalisation-is-a-mapping-beside-them)
  - [DD-20 Conversions are never guessed](#dd-20-conversions-are-never-guessed)
  - [DD-21 Batch production context is a profile over operational context](#dd-21-batch-production-context-is-a-profile-over-operational-context)
  - [DD-22 A geographic position is one structured Observation in a profile](#dd-22-a-geographic-position-is-one-structured-observation-in-a-profile)
  - [DD-23 Data completeness is a derived statement that can be recomputed](#dd-23-data-completeness-is-a-derived-statement-that-can-be-recomputed)
- [D. Growing the vocabulary](#d-growing-the-vocabulary)
  - [DD-24 A reading never seen before is kept at once as provisional](#dd-24-a-reading-never-seen-before-is-kept-at-once-as-provisional)
  - [DD-25 A rule or a machine or a person may propose a meaning and only a named person or team accepts it](#dd-25-a-rule-or-a-machine-or-a-person-may-propose-a-meaning-and-only-a-named-person-or-team-accepts-it)
  - [DD-26 Acceptance has two levels](#dd-26-acceptance-has-two-levels)
  - [DD-27 A wrong meaning is replaced and never edited](#dd-27-a-wrong-meaning-is-replaced-and-never-edited)
  - [DD-28 An interim shared vocabulary authority is named](#dd-28-an-interim-shared-vocabulary-authority-is-named)
  - [DD-29 A unit may be supplied by an accepted mapping](#dd-29-a-unit-may-be-supplied-by-an-accepted-mapping)
- [E. Storage binding](#e-storage-binding)
  - [DD-30 One row per reading holding only what varies](#dd-30-one-row-per-reading-holding-only-what-varies)
  - [DD-31 The record id is computed and a correction is a new row](#dd-31-the-record-id-is-computed-and-a-correction-is-a-new-row)
  - [DD-32 The untouched source message is kept as evidence and each reading points to it](#dd-32-the-untouched-source-message-is-kept-as-evidence-and-each-reading-points-to-it)
  - [DD-33 Rulings of the first implementation where the draft is silent](#dd-33-rulings-of-the-first-implementation-where-the-draft-is-silent)
  - [DD-34 Open points found by reading and first construction](#dd-34-open-points-found-by-reading-and-first-construction)
- [F. Release onward](#f-release-onward)
  - [DD-35 A de-identified contribution is a closed schema with tokens and not policy alone](#dd-35-a-de-identified-contribution-is-a-closed-schema-with-tokens-and-not-policy-alone)
  - [DD-36 Individual readings and not only aggregates may be released onward](#dd-36-individual-readings-and-not-only-aggregates-may-be-released-onward)
  - [DD-37 An origin-free release has two conformance levels](#dd-37-an-origin-free-release-has-two-conformance-levels)
  - [DD-38 The facts each reserve option needs are recorded from the first release](#dd-38-the-facts-each-reserve-option-needs-are-recorded-from-the-first-release)
  - [DD-39 The token that groups one source's assets is removed at base level](#dd-39-the-token-that-groups-one-sources-assets-is-removed-at-base-level)
  - [DD-40 No profile makes a legal claim](#dd-40-no-profile-makes-a-legal-claim)
  - [DD-41 Settings are placeholders and a re-identification test is an option with an independent tester](#dd-41-settings-are-placeholders-and-a-re-identification-test-is-an-option-with-an-independent-tester)
  - [DD-42 Random noise and a formal privacy guarantee are not drafted](#dd-42-random-noise-and-a-formal-privacy-guarantee-are-not-drafted)
- [G. Follow-up work](#g-follow-up-work)
- [H. What the SSOM design asks of an implementation for integrity, safety, security and performance](#h-what-the-ssom-design-asks-of-an-implementation-for-integrity-safety-security-and-performance)
  - [H.1 Evidence and truth states](#h1-evidence-and-truth-states)
  - [H.2 Identity](#h2-identity)
  - [H.3 Measurement safety](#h3-measurement-safety)
  - [H.4 Vocabulary and its growth](#h4-vocabulary-and-its-growth)
  - [H.5 Events, alarms, work and safety-related facts](#h5-events-alarms-work-and-safety-related-facts)
  - [H.6 Security, privacy and boundaries between organisations](#h6-security-privacy-and-boundaries-between-organisations)
  - [H.7 Conformance and versioning](#h7-conformance-and-versioning)
  - [H.8 Performance and scale](#h8-performance-and-scale)
  - [What the repository does not specify](#what-the-repository-does-not-specify)
- [I. Identifiers of the standard](#i-identifiers-of-the-standard)
  - [DD-51 Schema identifiers are under an address the project controls and each schema is served there](#dd-51-schema-identifiers-are-under-an-address-the-project-controls-and-each-schema-is-served-there)
  - [DD-52 The URN prefix of SSOM identifiers is not a registered namespace](#dd-52-the-urn-prefix-of-ssom-identifiers-is-not-a-registered-namespace)
- [J. Standing, review and stewardship of the project](#j-standing-review-and-stewardship-of-the-project)
  - [DD-53 The released core and the draft are open for public comment for a stated period](#dd-53-the-released-core-and-the-draft-are-open-for-public-comment-for-a-stated-period)
  - [DD-54 The release is described as self-assessed until it has been reviewed from outside](#dd-54-the-release-is-described-as-self-assessed-until-it-has-been-reviewed-from-outside)
  - [DD-55 SSOM is intended to move to a neutral body and the conditions that would start the move are stated](#dd-55-ssom-is-intended-to-move-to-a-neutral-body-and-the-conditions-that-would-start-the-move-are-stated)
  - [DD-56 A contribution is accepted under the licence of the repository with a sign-off](#dd-56-a-contribution-is-accepted-under-the-licence-of-the-repository-with-a-sign-off)
  - [DD-57 A vendor profile is optional and outside the core and is marked as such](#dd-57-a-vendor-profile-is-optional-and-outside-the-core-and-is-marked-as-such)
- [K. The RFC-0004 draft, and open points from a first implementation of the release profile](#k-the-rfc-0004-draft-and-open-points-from-a-first-implementation-of-the-release-profile)
  - [DD-58 Operating history without origin, the episode and class templates are drafted as RFC-0004](#dd-58-operating-history-without-origin-the-episode-and-class-templates-are-drafted-as-rfc-0004)
  - [DD-59 The count of contributors to date is a floor where the releasing party keeps no record of who contributed](#dd-59-the-count-of-contributors-to-date-is-a-floor-where-the-releasing-party-keeps-no-record-of-who-contributed)
  - [DD-60 The holding window is stated in whole days and should be a duration](#dd-60-the-holding-window-is-stated-in-whole-days-and-should-be-a-duration)
  - [DD-61 The checker cannot be pointed at one release](#dd-61-the-checker-cannot-be-pointed-at-one-release)
  - [DD-62 A release has no record of what a signal token stands for and the rule on stable tokens does not name signal tokens](#dd-62-a-release-has-no-record-of-what-a-signal-token-stands-for-and-the-rule-on-stable-tokens-does-not-name-signal-tokens)
  - [DD-63 Which statement of a corrected reading is current across releases is not said](#dd-63-which-statement-of-a-corrected-reading-is-current-across-releases-is-not-said)
  - [DD-64 A reading with a registered unit and no exact conversion cannot be marked not comparable](#dd-64-a-reading-with-a-registered-unit-and-no-exact-conversion-cannot-be-marked-not-comparable)
  - [DD-65 Whole numbers beyond the exact range of a floating-point number and the written form of a time need a stated rule](#dd-65-whole-numbers-beyond-the-exact-range-of-a-floating-point-number-and-the-written-form-of-a-time-need-a-stated-rule)
- [L. Open points from a first build of the storage binding and of the Signal records behind it](#l-open-points-from-a-first-build-of-the-storage-binding-and-of-the-signal-records-behind-it)
  - [What a first implementation found](#what-a-first-implementation-found)
  - [DD-66 A reading that does not fit its Signal is a stored row with no value and a stated reason and no second Signal is made](#dd-66-a-reading-that-does-not-fit-its-signal-is-a-stored-row-with-no-value-and-a-stated-reason-and-no-second-signal-is-made)
  - [DD-67 The validity of a Signal starts at the stated time of its earliest reading and the start may move earlier and never later](#dd-67-the-validity-of-a-signal-starts-at-the-stated-time-of-its-earliest-reading-and-the-start-may-move-earlier-and-never-later)
  - [DD-68 Which end of a validity period is open is not said and a description that ends where its replacement starts counts as overlap](#dd-68-which-end-of-a-validity-period-is-open-is-not-said-and-a-description-that-ends-where-its-replacement-starts-counts-as-overlap)
  - [DD-69 Make, model and exact version are plant facts, the shared class is a word from an accepted list, and the form of an exact version is not stated](#dd-69-make-model-and-exact-version-are-plant-facts-the-shared-class-is-a-word-from-an-accepted-list-and-the-form-of-an-exact-version-is-not-stated)
  - [DD-70 Further gaps in the storage binding found while building and testing](#dd-70-further-gaps-in-the-storage-binding-found-while-building-and-testing)
- [Changing this register](#changing-this-register)
- [Revision history](#revision-history)

## Released decisions

These are indexed here and are not restated. The ADR is the record.

| ADR | Decision | Status |
|---|---|---|
| [ADR-0001](adr/ADR-0001-overlapping-asset-classifications.md) | Equipment and Device are overlapping classifications of one Asset, not exclusive types. | `released` |
| [ADR-0002](adr/ADR-0002-preserve-operational-truth-states-from-observation-through-outcome.md) | Observation, Source Assertion, Derived Assertion, Inference, Prediction, Recommendation, Decision, Action and Outcome are distinct first-class objects. | `released` |
| [ADR-0003](adr/ADR-0003-preserve-asset-identity-through-identifier-reuse-and-succession.md) | Canonical Asset identity is separate from external identifier assignments, functional location context and succession. | `released` |

## A. Purpose and method

### DD-01 Prove the model by building against it

- **Context.** SSOM Core v1.0.0 and the RFC-0003 draft are validated on hand-built fixtures. The RFC states that nothing has been run on data from a real plant and that its validation does not show that a producer or a consumer exists.
- **Decision.** The draft is to be tested by construction. A first implementation is to store telemetry in the draft columnar binding (P5), the draft conformance test is to be run against what is actually stored, and every gap found by building is to be returned to this repository as a proposal with evidence.
- **Rationale.** A model proposed as a standard should be shown to hold real data at real volume. A fixture shows that a rule can be satisfied once. It does not show that the rule survives duplicates, late data, bad messages and restarts. A claim that others can re-run is a claim others can dispute. Intention served: open and neutral.
- **Alternatives set aside.** Validate on fixtures only, as v1.0.0 does. Set aside: the RFC's own limits say what that leaves unshown. Waiting for an independent second implementer is not set aside; it remains necessary and cannot be supplied by the proposer.
- **Cost.** The implementation is outside this repository. Under "Public And Proprietary Boundaries" in `governance.md`, its results are not repository evidence until they are published here in a form others can re-run. One implementation by the proposer does not show interoperability, and its findings lean towards the sources it happens to read.
- **Compatibility, specification, status.** No effect on v1.0.0. Not stated in RFC-0003; recorded here. Its first results are DD-33 and DD-34. Status: `editor ruling`.

### DD-02 Stored as SSOM is a test and not a label

- **Context.** RFC-0002 section 2.3 says SSOM is a semantic model and does not prescribe a persistence model. Nothing says when a store that is not JSON may claim that its rows are SSOM Observations. The BigQuery reference table in this repository has no column for delivery classification, receive time or lineage id, so a row of it cannot be turned back into a valid Observation.
- **Decision.** A store conforms when, for every row: the row has no undeclared column; the row and its context records project to an Observation that passes `observation.json` and the measurement-safety checks; the row extracted back from that Observation equals the stored row; and projecting the extracted row gives the same Observation.
- **Rationale.** Because storage is not prescribed, the conformance of a store can only be defined by what can be rebuilt from it. The third step shows that nothing in the row is left over. The fourth shows that nothing in the Observation is made up. Intention served: cloud scale.
- **Alternatives set aside.** Leave storage out of the standard. Rejected: any table could then be called an SSOM store. Prescribe one file or table format. Rejected: it contradicts RFC-0002 section 2.3. A Protobuf or Avro binding instead. Complementary: the same test would apply to it.
- **Cost.** The test is per row and needs the context records. Its cost on a large store is not measured. It is shown on five hand-built rows and on 2,000 rows of a synthetic sample, checked as JSON rows and not read back from a file. It covers Observations only. Whether it is the right test for other bindings is open question 8 of the RFC.
- **Compatibility, specification, status.** None on the core. P5; `columnar-observation-row.json`; `columnar-binding-bundle-five-rows.json`; `ensureColumnarBindingLossless`. Status: `draft`.

### DD-03 Draft material is kept apart from the published release

- **Context.** Several proposals change a published schema. A reader or an implementer of v1.0.0 must not be affected by a draft, or mistake draft material for the standard.
- **Decision.** Draft material sits in named draft directories. A draft schema that changes a published schema keeps the same file name and `$id` and replaces the published file only inside the draft harness, which runs every v1.0.0 check again under that overlay. Draft fixtures and the draft registry carry the placeholder label `1.1.0-draft`, which assigns no version.
- **Rationale.** The published schemas, fixtures, checklists and harness stay byte-for-byte unchanged and give the same 102 results. Running the published checks again under the overlay is the test that an existing v1.0 record validates exactly as before. The label keeps a draft record from being read as a v1.0 record.
- **Alternatives set aside.** Change the published files in place. Set aside: the release surface would no longer be what was released.
- **Cost.** Two copies of each changed schema must be kept in step until the draft is accepted or declined. The same `$id` exists in two files, so a tool that loads both directories without the overlay rule sees a conflict. The label can be misread as a promise of a version number.
- **Compatibility, specification, status.** None; this is the rule that keeps it so. RFC-0003 "Status of this document and where the draft material lives"; `schemas/draft/rfc-0003/README.md`. Status: `editor ruling`.

### DD-04 Coverage is tested before the model is extended

- **Context.** There was no record of which kinds of industrial telemetry v1.0.0 can hold. Acceptance by a schema is weak evidence, because the v1.0 schemas accept unknown properties and an untyped value.
- **Decision.** v1.0.0 was tested against twenty-one data patterns, the typical measurements of thirteen industries, and the context six source protocols supply (Sparkplug B, OPC UA, Modbus, DNP3, BACnet, IEC 61850). An addition is proposed only where a pattern failed, or held only by putting meaning into a free string, an untyped value or an ungoverned extension.
- **Rationale.** Extending by evidence keeps the core small, and each addition can be traced to an example that fails without it. The result: five patterns hold as published, four have no named field, twelve are accepted but would be written differently by two careful implementers; 44 of 161 typical measurements are comparable under v1.0.0 and 156 under the draft.
- **Alternatives set aside.** Propose additions from a list of wanted features without a coverage test. Set aside: an addition could not then be traced to a failing example.
- **Cost.** The patterns, industries and protocols were chosen by the proposer, and "typical" is a judgment. Every example is hand-built. The statements about what four of the six protocols carry are recalled and to be verified. A pattern outside the twenty-one is not covered.
- **Compatibility, specification, status.** None. The review, sections "Coverage by data pattern", "Coverage by industry" and "Coverage by source protocol"; `conformance/draft/rfc-0003/examples/`. Status: `editor ruling`.

### DD-05 Ten core additions and six profiles and every change additive

- **Context.** `governance.md` prefers the profile route where a term can be expressed as a profile-level refinement. RFC-0002 section 9 makes additive optional fields a minor-version change.
- **Decision.** What any industry needs in order to read a value goes into the core as optional fields or new record kinds (C1 to C10). What one domain or one use needs goes into a profile with no core schema change (P1 to P6). Every change is additive. A proposal can be accepted or declined on its own unless its section names a dependency.
- **Rationale.** Power, frequency, a counter, a deadband and a bounded period of operation are not specific to one industry. A batch, a position fix, a completeness figure, a de-identified record, a storage binding and an onward release each serve one domain or one use.
- **Alternatives set aside.** A batch record kind in the core. Rejected: a haul cycle or a test run has the same shape as a batch (see DD-15, DD-21). Whether the hierarchy level (C6) and the suppression kinds (C5) should be profiles is not settled; it is open question 1 of the RFC.
- **Cost.** A v1.0 consumer that validates against the v1.0 enumeration rejects a record that uses one of the 26 new quantity kinds, which is the normal effect of widening an enumeration. Two proposals relax or widen a v1.0 rule and say so: C8 (DD-16) and C10 rule 8 (DD-29).
- **Compatibility, specification, status.** Additive throughout. RFC-0003 "Index of proposals" and each "Compatibility" subsection. Status: `draft`.

## B. Alignment with existing standards

### DD-06 Align with and refer to existing standards and do not restate them

- **Context.** Most of what telemetry needs named is already named by a published standard or model: ISA-95 / IEC 62264, ISA-88, ISA-18.2 / IEC 62682, MIMOSA CCOM and OSA-CBM, The Open Group O-PAS and OSDU, OPC UA, IEC 61850, IEC CIM, ISO 14224, ISO 15926, IEC 61360 and ECLASS, the Asset Administration Shell, Project Haystack, Brick, Sparkplug B, SOSA/SSN, and the others in the draft crosswalk.
- **Decision.** SSOM carries a reference to the published model (an identifier, a code, a level name or a type name) and does not copy or restate its content. Alignment is stated construct by construct in a crosswalk. No certification, compliance or equivalence with any standard is claimed.
- **Rationale.** Implementers already hold those models. A restated copy drifts from its source and may breach its licence. What SSOM adds is the join between them: one asset, its readings, its events and its work under one identity. Intention served: aligned.
- **Alternatives set aside.** Copy property dictionaries into SSOM. Rejected: IEC CDD and ECLASS content is licensed; SSOM carries the identifier of the entry and never the entry. Put a full equipment hierarchy in the core. Rejected: the repository's own migration note says it is profile work. Carry a BatchML or B2MML document as the record. Rejected: exchange of the batch record is the business of those formats.
- **Cost.** A reference is only as useful as the reader's access to the text referred to. Several of the standards are sold and were not read; terms taken from them are marked as recalled and to be verified (open question 7 of the RFC). Alignment by reference does not make an SSOM record interoperable with a system built on those standards.
- **Compatibility, specification, status.** None. The "Alignment with published models" subsections of C2 to C6 and C9; `docs/standards-crosswalk-matrix-rfc-0003-draft.json` (28 areas, 75 mappings); RFC-0003 "Third-party material". Status: `draft`.

### DD-07 Every crosswalk row states its basis and the checker enforces it

- **Context.** The v0.9 crosswalk published with v1.0.0 cites each source as a landing page or a catalogue page. Four mappings claim `maps_to` and nine claim `fixture_backed`, including for standards whose text was not read. A reader cannot tell which statements rest on a text that was read.
- **Decision.** In the draft crosswalk every source and every mapping states its basis: `public_file_read` (with a digest or a commit), `public_page_read`, or `recalled_to_be_verified`. A recalled mapping must not claim `maps_to`, `fixture_backed` or `schema_backed`, or a loss risk of `none` or `low`. The draft harness rejects a row that breaks the rule.
- **Rationale.** An alignment claim that cannot be traced misleads implementers. A basis that a program can read is what lets the rule be checked. `governance.md` already asks that mapping text stay qualified unless field-level evidence exists. Intention served: aligned.
- **Alternatives set aside.** Edit the v0.9 crosswalk in place as part of the RFC. Rejected: it is part of the v1.0.0 release surface, and a change to it is a separate decision (DD-08). Keep the basis in prose only. Rejected: it could not be checked.
- **Cost.** The basis is stated by the author. The checker verifies its form, not that the file was read or read correctly. Seven of the 75 mappings remain recalled until a reviewer who holds the texts checks them. The basis is a prefix in two existing text fields and not a field of the artifact schema.
- **Compatibility, specification, status.** None; the v0.9 artifacts and their checks are unchanged by this entry. RFC-0003 "Supporting artifact: standards crosswalk with a stated basis"; `ensureDraftCrosswalkSemantics`; `standards-crosswalk-unread-standard-claims-exact-mapping.json`. Status: `draft`.

### DD-08 Two published claims are lowered to what is shown

- **Context.** Under the rule of DD-07, two claims published with v1.0.0 could not be shown. No fixture in the repository carries an ISO 14224 code, and that standard was not read. The ISA-18.2 alarm lifecycle claim cites a landing page; its shelving and suppression part can rest on the public OPC UA text, and its alarm state model cannot.
- **Decision.** In `docs/standards-crosswalk-matrix-v0.9.json`, `iso14224-failure-work-outcome` moves from `maps_to`, low loss, fixture backed to `requires_profile`, medium loss, partial; `isa18-alarm-lifecycle-context` moves to `supports_interoperability_with`, medium loss, partial. Each entry states what was not checked. `docs/standards-mapping-v0.9.md` is qualified to match. The change is separate from RFC-0003 and can be accepted or declined on its own.
- **Rationale.** `governance.md` asks reviewers to reject wording that implies more than schemas and fixtures prove. Lowering a claim is the safe direction: a reader loses a claim and no capability. Intention served: aligned.
- **Alternatives set aside.** Leave the claims until the texts have been read. Set aside: the claims would stand unsupported in the meantime.
- **Cost.** This is the one change in this work that edits files published with v1.0.0. It edits a crosswalk matrix and a mapping note; no schema, fixture or check result changes. A reader who relied on either claim sees it weakened. A third finding, that the ISA-95 hierarchy claim rests on public level names and not on a shown level order, is recorded in the RFC and was not acted on.
- **Compatibility, specification, status.** Two documentation artifacts of the release change; `npm run validate` gives the same 102 results. `CHANGELOG.md`, "Changed: Two Standards Crosswalk Claims Lowered To What Is Shown"; RFC-0003 "Findings about the claims published with v1.0.0". Status: `editor ruling`, applied under the "Unreleased / draft" heading.

### DD-09 Units rest on UCUM codes with QUDT identifiers beside the registry keys

- **Context.** v1.0.0 lists 14 quantity kinds, and its harness knows unit codes for 7 of them. A measurement of current, voltage, energy or frequency cannot be stored as comparable.
- **Decision.** Quantity kinds and their units are published as a machine-readable registry (40 kinds, 73 units in the draft). Each unit keeps the registry's own key and carries a UCUM code, the QUDT unit identifier where one exists, and the QUDT dimension vector. The registry is an index of references and not a new unit catalogue. No text of a sold standard is reproduced, and the notices UCUM and QUDT require are carried.
- **Rationale.** UCUM gives the code a device or a file can carry. QUDT gives a stable identifier, a dimension vector and a multiplier. Each is a check on the other: for 68 of 71 units the registry's UCUM code equals the one QUDT lists, and all 71 dimension vectors agree. Intention served: aligned.
- **Alternatives set aside.** Reference UCUM or QUDT directly and drop the enumeration. Rejected for now: the enumeration is what makes a record checkable offline. Carry only one of the two. Rejected: UCUM has no quantity kinds or identifiers, and QUDT identifiers are not what devices carry. Leave quantity kinds to each domain profile. Rejected: power, frequency and humidity are not specific to one industry.
- **Cost.** The registry must be maintained and released. The check against UCUM and QUDT needs outside files and is not part of `npm run validate`. `concentration` is one v1.0 kind and several kinds in QUDT, and is not split. No field carries the reference conditions of a standard or normal volume. One reading of the UCUM licence is stated as open in the notices file. The registry names no canonical unit and holds no conversion (DD-34, DD-46).
- **Compatibility, specification, status.** Additive; the 14 existing kinds keep their codes. C1; `schemas/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json`; `schemas/draft/rfc-0003/THIRD-PARTY-NOTICES.md`; `conformance/draft/rfc-0003/measurements/verify-unit-references.mjs`. Status: `draft`.

### DD-47 SSOM defines no vocabulary of its own for monitoring the systems that implement it

- **Context.** The programs and hosts that produce, carry or store SSOM records have health, performance, logs and traces of their own. RFC-0002 section 2.2 puts source-system implementation and deployment outside SSOM, and nothing in v1.0.0 or in the draft says how those systems are to be observed. OpenTelemetry is a public specification for exactly that subject.
- **Decision.** SSOM defines no record kind, metric name or attribute for the health, performance, logs or traces of software and computing hosts. Those are OpenTelemetry's subject. An implementation uses OpenTelemetry for them: its data models for metrics, logs and traces, its resource description and semantic conventions, its context propagation and its protocol (OTLP).
- **Rationale.** A widely used, open and vendor-neutral answer exists. A second vocabulary would have to be written, maintained and supported by tools, and would add nothing. This is DD-06 applied to the implementing systems. Basis: public files, read on 2026-12-03, all under Apache-2.0: the OpenTelemetry specification (metrics, logs and resource data models, tracing API, propagators API) at repository commit `4b225f0`; the protocol definition and the OTLP specification at commit `0836b74`; the semantic conventions for resources and for hardware at commit `51efc1d`. Names of fields are cited as names, and no file is reproduced. Intention served: aligned.
- **Alternatives set aside.** Define SSOM records for the health of implementing systems. Set aside for the reason above. Say nothing. Set aside: each implementation would then choose its own answer, and two implementations could not be observed with the same tools.
- **Cost.** SSOM standardises meaning and not deployment, so this can only be guidance; no conformance check can test it. It ties the guidance to one outside project, parts of which are still marked as in development there (the resource data model and the hardware conventions among them). The line is drawn by subject and some equipment sits on both sides of it: an edge gateway is an SSOM Asset and also a host (DD-48, DD-50).
- **Compatibility, specification, status.** None on v1.0.0. Not in RFC-0003, and no row in the draft crosswalk yet (DD-50). Status: `editor ruling`.

### DD-48 A plant reading is an SSOM Observation and is not reduced to an OpenTelemetry metric

- **Context.** An OpenTelemetry metric point and an SSOM Observation both carry a number, a time and a unit. A team that already runs OpenTelemetry could carry plant readings as metrics.
- **Decision.** A reading from operational technology is stored and exchanged as an SSOM Observation, with its asset context, unit, quality, provenance and truth state. It is not reduced to an OpenTelemetry metric point. OpenTelemetry carries how the software and the hosts are doing, and not raw plant data.
- **Rationale.** The OpenTelemetry metric data model describes itself as a model "for delivery of pre-aggregated metric timeseries data". Read against RFC-0002, a plant reading carried as a metric point would lose the following, because the model has no defined place for it:
  1. **The reading itself as a fixed fact.** The model is designed so that points can be re-aggregated over time and across attributes on the way to a store, and a gauge reports only the last sample of a reporting interval. An Observation is one reading that must arrive unchanged.
  2. **Original and normalised measurement.** A metric has one unit, a string on the metric stream. There is no place for the value and unit as the source gave them beside a normalised value, or for the conversion between them.
  3. **Quality.** The one defined flag on a point says that no value was recorded. There is no place for good, uncertain, bad or estimated, for a validation status, or for calibration and staleness.
  4. **Times and delivery.** A point has its time and an optional start time. There is no place for receive time and processing time, or for the statement that a reading is live, late, replayed or backfilled.
  5. **Corrections and contradiction.** A metric stream has one logical writer. Where two points overlap, a receiver should eliminate points, and which one is kept is not specified (that part is still marked as in development). The protocol accepts duplicate delivery after a reconnection as the right trade-off for telemetry. SSOM keeps the corrected reading beside the correction, and keeps two sources that disagree.
  6. **State and text values.** The value of a number point is a floating-point number or a 64-bit integer.
  7. **The asset.** A resource describes, by attributes, the entity the telemetry is produced for. It has no asset identity that survives a replaced device or a reused tag, no identifier assignments over time, and no relationships.
  8. **Truth state.** Nothing separates an observed value from a derived, inferred or predicted one.

  Each of these can be carried in attributes by a private convention. The meaning is then in the convention and not in the model, and two implementers will choose different keys. The attributes of a point also identify its stream, so a quality or lineage value carried as an attribute splits one series into several. The metric message does have an optional `metadata` field for attributes that do not identify the stream, and it is meant for translation to and from another data model; it is one per metric and not one per point. OpenTelemetry's unit string follows UCUM, the same code system as DD-09, so the unit itself is not lost. Intention served: AI use.
- **Alternatives set aside.** Carry plant readings as OpenTelemetry metrics with the missing parts in attributes. Set aside for the reason above. Carry them as OpenTelemetry log records, which have a free body and two times. Set aside: more can be carried, and again only by convention.
- **Cost.** An implementation runs two paths, one for plant readings and one for its own health, and tools built for OpenTelemetry do not read SSOM records until a binding exists (DD-50). The list above comes from one reading of the public data model; a reviewer who knows OpenTelemetry better may show a defined place that this reading missed, and each numbered point is written so that it can be disputed on its own. The line is not sharp everywhere: OpenTelemetry's hardware conventions already define readings such as the temperature of a hardware component, so equipment in a data hall can sit on either side.
- **Compatibility, specification, status.** None on v1.0.0. Not in RFC-0003. The proprietary platform profile published in this repository already keeps raw evidence out of observability surfaces, which is the same line seen from the other side. Status: `editor ruling`.

### DD-49 Where SSOM and OpenTelemetry meet SSOM refers to OpenTelemetry

- **Context.** SSOM records already name the processing that touched them: provenance has an adapter version, conversion lineage has the service that converted, and the processing context of the draft binding holds adapter, mapping and conversion versions. These are free strings today, and SSOM has no way to follow one reading through the processing steps.
- **Decision.** Where an SSOM record or a processing context describes a program, a service or a host, it uses the OpenTelemetry resource attribute names (for example `service.name`, `service.version`, `service.instance.id`, `host.name`) and defines none of its own. Where the path of a reading through processing steps is to be followed, the identity of that path is the trace context that OpenTelemetry uses (a trace id and a span id, in the W3C Trace Context form), so that the path can be followed with standard tools.
- **Rationale.** The same as DD-06: refer, do not restate. A shared name for the processing service lets a fault found in a record be traced to the program and version that produced it, with tools that already exist. Intention served: aligned.
- **Alternatives set aside.** Define SSOM fields for the processing service and for a processing path. Set aside for the reason above.
- **Cost.** No field is drafted. Where a trace identifier would be carried is not decided: sixteen random bytes on every row would cost more than the whole row of the draft binding measured in the review (6.04 bytes per reading), so the link more likely belongs with the source message or the batch than with each reading. A trace may be sampled, so a path may not exist for every reading. These identifiers describe the systems of the source, so they must not cross the boundary of a de-identified contribution or an origin-free release (DD-35, DD-37). `host.name` and the resource data model are still marked as in development in OpenTelemetry.
- **Compatibility, specification, status.** None on v1.0.0. Not yet in the RFC-0003 text; a candidate for C3 and P5. Status: `editor ruling`.

## C. Signals, context and measurement

### DD-10 A Signal record holds the context of a series once with its source binding

- **Context.** v1.0.0 holds the definition of a measurement point only as `signal_context`, repeated in every Observation. No record says "source point X is this metric of this asset, from this date to that date", although four of the six protocols reviewed supply a point address and never an asset.
- **Decision.** A Signal is the standing definition of one series on one subject: asset, metric, unit, quantity kind, behaviour, limits and calibration, stated once and referred to by `signal_ref`. The source binding lives in the Signal as identifier assignments with validity periods. A change in what a point means (a sensor replaced, a range changed, a register reused) is a new Signal that supersedes the old one; earlier readings keep the old Signal.
- **Rationale.** The binding decides which asset a reading belongs to, and that is a semantic fact, not a transport detail. Succession keeps each reading under the definition that was in force when it was taken, while the series can still be followed across a sensor replacement through the succession link. Intention served: cloud scale.
- **Alternatives set aside.** Model each point as an Asset with device roles. Rejected: a transmitter with four outputs is one asset and four signals. Keep the binding in a mapping package outside SSOM. Rejected: the binding is the fact SSOM exists to hold.
- **Cost.** A reader must resolve a reference. A v1.0 consumer that receives an Observation with `signal_ref` and no `signal_context` validates it and loses the context. Following a series across a replacement means following a chain of Signals. The Signal becomes one more record to govern.
- **Compatibility, specification, status.** Additive; an Observation without `signal_ref` is read as in v1.0. C3; `signal.json`; `signal-binding-bundle-transformer-top-oil-sensor-replaced.json`. Status: `draft`.

### DD-11 Signal behaviour is stated on the signal

- **Context.** v1.0.0 says what a signal measures and not how to read a value of it. An enumerated state has no list of states. A running total cannot be told from an instantaneous value. A setpoint or command series is recognised only by wording. A point that reports on change cannot state its deadband, so silence cannot be read.
- **Decision.** The signal states its role (`measured`, `setpoint`, `command`, `calculated`), its value kind, its state set, its counter rollover and reset behaviour, its reporting mode with deadband and heartbeat, and its instrument range. A fall in a running total must name its discontinuity. A `command` series is evidence that an instruction was issued and is never an instruction to a device.
- **Rationale.** The meaning of silence, of a rollover and of a state code is the same in every protocol, so it belongs in the model and not in each mapping.
- **Alternatives set aside.** A State Transition for every state point. Kept for transitions; it does not replace a polled value or list the allowed states. A separate record for counters. Rejected: only the reading rule differs. Leave deadband to protocol mapping guidance. Rejected: the meaning of silence is semantic.
- **Cost.** More optional fields that a producer may leave empty, in which case nothing is gained. For some protocols the deadband is device configuration that the source does not send, so someone must enter it.
- **Compatibility, specification, status.** Additive; the two conditional requirements apply only when `value_kind` is present. C2; `signal-behaviour-bundle-energy-register-rollover.json`; `observation-recloser-current-report-by-exception-deadband.json`. Status: `draft`.

### DD-12 An interval has two explicit ends and a sample series is one Observation

- **Context.** An Observation has one event time. For an interval value nothing says whether that time is the start or the end, and metering systems use both. A waveform or a spectrum has no named field for its axis, spacing or sample count.
- **Decision.** `observation_interval` carries `start` and `end`, and the event time equals the end. `sample_series` declares the axis, the sample count, the start, the step and the unit, with the samples inline or in a referenced block identified by a hash.
- **Rationale.** Explicit ends remove the one-interval offset between two correct implementers and also cover irregular intervals such as a billing month. A capture of 65,536 samples is one measurement with one provenance.
- **Alternatives set aside.** One Observation per sample. Rejected: the same provenance would be repeated for every sample. A flag that says start or end. Rejected: explicit ends also cover irregular intervals. Series with unequal spacing. Not covered: no evidence yet that it is needed.
- **Cost.** A v1.0 consumer reads an interval Observation as a point value at the interval end. A referenced block needs a store and a lifetime rule that the draft does not define.
- **Compatibility, specification, status.** Additive. C4; `observation-energy-interval-15-minutes.json`; `observation-vibration-waveform-inline-sample-series.json`. Status: `draft`.

### DD-13 Limits and timed rules and suppression kinds are named fields

- **Context.** In v1.0.0 a limit exists only inside an Alarm already raised. A rule such as "above a limit for ten minutes" has no field for its duration. A suppressed alarm gives one free-text reason.
- **Decision.** A signal carries its limits, each with an id, a level and a validity period. A threshold may carry a persistence duration, a clear delay and a hysteresis. An alarm raised under a timed rule cites the first and last breaching readings. A Condition may state when it was resolved. Suppression names its kind: timed shelving, one-shot shelving, suppression by design, or out of service.
- **Rationale.** A reader of an Alarm must be able to check why it fired, from the limit and the readings. The limit in force on a past date must stay readable after the limit is changed.
- **Alternatives set aside.** A separate Limit record kind. Rejected as larger than needed. A named level property. Rejected: `threshold_type` already separates warning from breach. Keep the rule in a private rule engine. Rejected for the limit and its duration; accepted for anything more complex. Alarm classes and priorities, latching, silencing and re-alarm time were not taken.
- **Cost.** The suppression terms are recalled from ISA-18.2 / IEC 62682, which was not read, and are confirmed only through the public OPC UA model; they must be checked before acceptance. v1.0.0 requires an end time on a shelved alarm, so an open one-shot shelving cannot be recorded faithfully; the draft does not relax that rule (open question 4 of the RFC).
- **Compatibility, specification, status.** Additive. C5; `signal-limits-warning-and-breach-with-succession.json`; `timed-rule-bundle-hot-spot-above-limit-for-ten-minutes.json`. Status: `draft`.

### DD-14 Standing facts are attribute assertions with references to published dictionaries and hierarchies

- **Context.** A rating, a design voltage, a firmware version and an in-service date have no named field in v1.0.0, yet readings are read against them ("load is 98 % of rating"). There is no field for the identifier of a published property-dictionary entry, or for a level in a published equipment hierarchy.
- **Decision.** An Asset or an Equipment Model carries `attribute_assertions`: a code, a value, an optional unit and quantity kind, who asserted it, and a validity period. An assertion may carry a `dictionary_reference`. A Functional Location may carry a scheme-qualified `hierarchy_level`. A changed value is a new assertion; the earlier one is kept.
- **Rationale.** A rating changes when equipment is replaced or modified, so the value must be readable as of the date of the reading. A reference to a dictionary entry gives two parties the same property without copying licensed content.
- **Alternatives set aside.** A Source Assertion per fact. Rejected as the main route: the property name, value shape and unit are all free. Use classification assertions. Rejected: a classification has no value or unit. A hierarchy in the core, and dictionary content copied into SSOM, were not taken (DD-06).
- **Cost.** The attribute codes themselves are not yet a governed vocabulary, so two producers can still choose two codes for one fact unless both cite the same dictionary entry. The hierarchy level names rest on a public schema; the level order is recalled.
- **Compatibility, specification, status.** Additive. C6; `asset-transformer-t4-attribute-assertions.json`; `equipment-model-nameplate-attributes-with-dictionary-references.json`; `functional-location-set-with-hierarchy-levels.json`. Status: `draft`.

### DD-15 Operational context is a record that a reading refers to

- **Context.** RFC-0002 section 5.9 defines Operational Context in two sentences. v1.0.0 has no schema for it and no property that refers to one, so a reading cannot say which batch, shift, trip or test it was taken in.
- **Decision.** An Operational Context is a bounded period of operation on one or more subjects, with a type, a validity period, identifiers and an optional parent. A record may refer to contexts that cover its subject and its time. The context's content is not copied into the record, and a context carries no workflow, user or control state.
- **Rationale.** A batch, a haul cycle, a vessel call and a test run have the same shape, so one generic record serves them. Keeping the context as its own record lets it be corrected once.
- **Alternatives set aside.** Derive the context at query time and store no reference. Kept as an allowed storage choice; the reference is needed where two contexts of one type can overlap on one subject. A batch-specific record in the core. Rejected (DD-21).
- **Cost.** A consumer must resolve references, and a late-created context means earlier readings carry no reference to it unless they are given successor rows or the context is derived at query time.
- **Compatibility, specification, status.** Additive. C7; `operational-context.json`; `operational-context-bundle-bioreactor-batch-and-phase.json`. Status: `draft`.

### DD-16 A missing unit is stated and comparability is a named property

- **Context.** v1.0.0 always requires a source unit. A register that carries no unit, and a state that has none, can then be recorded only with an invented unit code. The marker that keeps such readings out of comparable views is an extension that no schema defines.
- **Decision.** `source_unit_state` is `stated`, `not_stated` or `not_applicable`. A reading whose unit is not stated carries no canonical measurement and is marked not comparable. `comparability` becomes a named property with a reason.
- **Rationale.** RFC-0002 section 5.5.2 does not allow a value with unknown unit semantics to be treated as comparable, and an invented placeholder code hides that the unit is unknown. A consumer should be able to filter on comparability without knowing a private convention. Intention served: AI use.
- **Alternatives set aside.** Register a unit code that means "none". Rejected: it puts a non-unit in the registry. Omit the original measurement for such readings. Allowed in v1.0, and it drops the measurement-safety checks for the readings that most need them.
- **Cost.** This relaxes a v1.0 requirement when the new field is present. A v1.0 consumer rejects an original measurement without a source unit, so a producer that must serve v1.0 consumers keeps the v1.0 form.
- **Compatibility, specification, status.** Additive for data; every earlier fixture gives the same result. C8; `observation-modbus-register-unit-not-stated.json`; `observation-breaker-position-state-unit-not-applicable.json`. Status: `draft`.

### DD-17 A derived value carries its unit and its window and stays a Derived Assertion

- **Context.** A maximum over an incident or an average over a day is a number operators compare. In v1.0.0 its unit and period live only in the wording of a property name.
- **Decision.** A Derived Assertion may carry `asserted_measurement` (quantity kind, value, registered unit) and `derivation_window`. The v1.0 `asserted_value` equals the new value. A derived value is never rewritten as an Observation.
- **Rationale.** A derived value should be at least as comparable as the readings it came from, and RFC-0002 requires it to stay distinguishable from an Observation and to name its evidence (ADR-0002). Intention served: AI use.
- **Alternatives set aside.** Store a derived series as Observations of a `calculated` signal. Right for a value the source device calculates; wrong for one computed downstream. Put the unit inside `asserted_value`. Valid v1.0 and ungoverned.
- **Cost.** A high-rate derived series is carried as assertions, which are heavier than rows of the columnar binding; no binding for them is drafted. The condition-monitoring block names rest on a public page which says they are the blocks of ISO 13374; that standard was not read.
- **Compatibility, specification, status.** Additive; a v1.0 consumer still reads `asserted_value`. C9; `derived-assertion-peak-temperature-over-window.json`. Status: `draft`.

### DD-18 The value and unit as the source gave them are kept beside the normalised value

- **Context.** A normalised value is the result of a conversion, and a conversion table or a mapping can be wrong.
- **Decision.** The v1.0 rule is kept through every proposal: the original source value and unit are preserved separately from the canonical measurement (RFC-0002 principle 15 and section 5.5.2 rule 1). The columnar binding keeps both, and so does the base level of an origin-free release. There is one declared exception: the reserve option `rounding_and_source_measurement_removal` of P6.
- **Rationale.** An error in a conversion can be found and corrected only if the original is recoverable, and a receiver can check the conversion itself. Intention served: AI use.
- **Alternatives set aside.** Store only the normalised value. Set aside by v1.0.0 itself.
- **Cost.** The value is stored twice when the conversion is the identity (DD-34). The source's unit and rounding habit are among the facts that could help infer a source, which is why a reserve option exists to remove them. When that option is applied, the required block restates the released value and says nothing about the source; whether a plainer core state should replace that is open question 10 of the RFC.
- **Compatibility, specification, status.** None; this restates a v1.0 rule. C8, C10 rule 8, P5, P6 rule B4. Status: `released` rule, kept by the `draft`.

### DD-19 An organisation's own names are preserved and normalisation is a mapping beside them

- **Context.** Each organisation names its asset classes, models, points and units in its own way. A shared model needs shared terms to compare values.
- **Decision.** An organisation's own term is stored exactly as given: a class under its own class scheme, a model as the source names it, a metric as the source names it, a unit under the source's own vocabulary. Normalisation is a Vocabulary Mapping record beside the term. Two organisations that name one thing differently each get a mapping to the same registered term, and neither record is changed.
- **Rationale.** Operators work in their own naming and must be able to recognise their own records. A mapping can be wrong, and replacing the original would destroy the evidence needed to correct it. Intention served: open and neutral.
- **Alternatives set aside.** Rewrite records to shared terms. Rejected: RFC-0002 forbids overwriting, and a wrong mapping could not be undone. Open the quantity kind list to any namespaced code. Rejected: an ungoverned kind would sit in the one place a consumer trusts.
- **Cost.** A consumer must resolve mappings before it can compare, and a store holds two vocabularies. In an origin-free release only shared vocabulary leaves (P6 rule B3). The draft preserves names and codes; for an organisation's own structure it adds nothing beyond what v1.0.0 already has in identifier assignments, functional locations and relationships.
- **Compatibility, specification, status.** Additive. C10 rules 1 and 5; `vocabulary-mapping.json`; `vocabulary-growth-bundle-two-companies-one-pump-model-corrected.json`. Status: `draft`.

### DD-20 Conversions are never guessed

- **Context.** The draft binding reads the canonical unit of each quantity kind, and the conversion, from a processing context that has no schema. The draft registry names no canonical unit and holds no conversion (DD-34). An implementation must still decide when to write a normalised value.
- **Decision.** A normalised value is written only where the source unit is already the canonical one, or the conversion is exact by the definition of the unit system and comes from a published, versioned table. Every other reading is stored as given and marked not comparable, with a reason.
- **Rationale.** A wrong conversion produces values that look comparable and are not, which is worse than a value marked not comparable. RFC-0002 section 5.5.2 rule 3 requires a unit conversion to be traceable through governed conversion lineage, and a factor private to one implementation is not. Intention served: AI use.
- **Alternatives set aside.** Convert with factors private to the implementation. Set aside: another party could not check them.
- **Cost.** Fewer readings are comparable until the registry carries canonical units and conversions (DD-46). Conversions that depend on conditions, such as a standard gas volume, are excluded. Which unit is canonical is for now the implementation's choice, so two implementations can differ.
- **Compatibility, specification, status.** None. Not stated in RFC-0003; a candidate for clarification in C1 and P5. Status: `build ruling`.

### DD-21 Batch production context is a profile over operational context

- **Context.** Batch producers read every measurement against a batch and a step of a procedure, and need agreement on which identifier is the batch number and how the steps nest.
- **Decision.** Profile P1 fixes one batch identifier scheme and four nested levels (procedure, unit procedure, operation, phase) over the generic Operational Context, using one declared extension.
- **Rationale.** Without named levels two producers cannot agree which element is a phase. The generic record of DD-15 already carries the period.
- **Alternatives set aside.** A batch record kind in the core. Rejected. Carry a BatchML or B2MML document as the record. Rejected. Free nesting with no levels. Rejected.
- **Cost.** No conformance to ISA-88, ISA-95 or any record-keeping rule is claimed. The level names equal those of a public schema; the ISA-88 text was not read. Recipes, signatures and release decisions are out of scope.
- **Compatibility, specification, status.** None on the core. P1; `batch-profile-bundle-bioreactor-batch-and-phase.json`. Status: `draft`.

### DD-22 A geographic position is one structured Observation in a profile

- **Context.** v1.0.0 can hold a latitude and a longitude only as two unrelated scalar readings, with no coordinate reference system and no accuracy.
- **Decision.** Profile P2 makes one fix one Observation with a structured value: latitude, longitude, coordinate reference system, and optional altitude, accuracy, heading and fix type. A named place uses the existing relationship to a Functional Location.
- **Rationale.** A position is not one number with one unit, and the measurement-safety rules assume a measurement is.
- **Alternatives set aside.** Two scalar Observations. Rejected: nothing ties them into one fix. A position quantity kind in the core registry. Rejected. A GeoJSON geometry as the value. Not chosen for this draft; it could be added as a second encoding.
- **Cost.** A coordinate identifies a site, so a position reading is never part of a de-identified contribution. Geofences, routes and map matching are not defined.
- **Compatibility, specification, status.** None on the core. P2; `profile-geographic-position-observation.json`; `position-profile-observation-haul-truck-fix.json`. Status: `draft`.

### DD-23 Data completeness is a derived statement that can be recomputed

- **Context.** Operators are shown statements such as "96 of 96 readings". In v1.0.0 the expected number has no source, so the statement cannot be checked.
- **Decision.** Profile P3 makes a completeness statement a Derived Assertion about one Signal and one window. The expected count equals the window divided by the signal's expected interval; the received count never exceeds it; late and quarantined values are counted separately.
- **Rationale.** A completeness figure is only useful if another party can recompute it from the records.
- **Alternatives set aside.** A free-form Derived Assertion. Rejected: the expected count cannot be traced. A completeness field on each Observation. Rejected: completeness belongs to a window. Completeness for report-by-exception signals. Rejected: such a signal has no expected count; its health is its heartbeat.
- **Cost.** The profile says nothing about whether the values received were correct, and it does not cover signals that report on change.
- **Compatibility, specification, status.** None on the core. P3; `profile-data-completeness-assertion.json`; `data-completeness-bundle-96-of-96.json`. Status: `draft`.

## D. Growing the vocabulary

### DD-24 A reading never seen before is kept at once as provisional

- **Context.** A shared model meets things it has never seen: a class from a new industry, a vendor point with no unit, a source point whose asset is not yet known.
- **Decision.** Such a record is accepted as it stands, using existing constructs, and is marked not comparable with a reason code. A source point whose asset is unknown is bound to a provisional Signal on an unclassified logical asset with low confidence; when the asset is identified, a new Signal supersedes it. The reading is never refused and its meaning is never guessed.
- **Rationale.** A refused reading usually cannot be read from the plant again. A guessed meaning cannot be traced. The comparability marker keeps the reading out of comparable views until it has a governed meaning. Intention served: AI use.
- **Alternatives set aside.** Refuse or hold back a record until its terms are registered. Set aside: the reading is lost or delayed. Open the quantity kind list to any namespaced code. Rejected (DD-19).
- **Cost.** Provisional records accumulate and someone must work through them. A consumer that ignores the comparability marker misuses the values. Placeholder assets are records that describe nothing real until they are superseded.
- **Compatibility, specification, status.** Additive. C3 rule 5, C8, C10 rule 1; `signal-binding-bundle-source-point-not-yet-identified.json`; `vocabulary-growth-bundle-new-industry-quantity-kind-proposed.json`. Status: `draft`.

### DD-25 A rule or a machine or a person may propose a meaning and only a named person or team accepts it

- **Context.** v1.0.0 can hold an unknown term. It has no record of the step from "unknown" to "means the same as".
- **Decision.** A Vocabulary Mapping is a record that names its method (`machine_suggestion`, `person`, `rule`) and cites its evidence, including the source and the confidence of a suggestion. Only a mapping with status `accepted` gives a reading a governed meaning, and it becomes accepted only by citing an approved Decision taken by a person or a team. A Decision may name a rule and its version in place of each mapping.
- **Rationale.** The Decision is the first point at which a named party is answerable for the meaning. Everything before it can be reversed at no cost; everything after it changes what others conclude from the data. Growth without accountable acceptance turns guesses into facts. Intention served: AI use.
- **Alternatives set aside.** Let an approved rule accept mappings by itself. Partly allowed: the Decision that names the rule and fixes its version is still taken by a person or a team.
- **Cost.** Acceptance by people is slow, and it becomes the limit on how fast comparable data grows. The check is structural: it shows that a Decision is cited, not that the person looked.
- **Compatibility, specification, status.** Additive. C10 rules 2 and 3; `ensureVocabularyGrowthSemantics`; `vocabulary-growth-bundle-mapping-accepted-by-a-machine.json`. Status: `draft`.

### DD-26 Acceptance has two levels

- **Context.** A mapping accepted inside one organisation should not, by that alone, make its values comparable with another organisation's.
- **Decision.** An accepted mapping states its reach. `within_company` is accepted by an organisation's own authority and makes values comparable inside that organisation. `across_companies` is accepted only by a shared vocabulary authority.
- **Rationale.** An organisation's steward knows its own terms and has no standing to speak for another organisation's. Intention served: open and neutral.
- **Alternatives set aside.** One level of acceptance. Set aside: either every organisation would wait for a shared authority before using its own data, or one organisation's decision would bind the others.
- **Cost.** The shared level needs a body that does not yet exist (DD-28). Whether a `close`, `broader` or `narrower` mapping may make values comparable across organisations, or only `exact`, is not decided (open question 5 of the RFC).
- **Compatibility, specification, status.** Additive. C10 rule 4; `common.json` (`decisionAuthority.authority_scope`); `vocabulary-growth-bundle-company-decision-claims-all-companies.json`. Status: `draft`.

### DD-27 A wrong meaning is replaced and never edited

- **Context.** A mapping will sometimes be wrong, and readings will already have been read under it.
- **Decision.** A wrong mapping is marked superseded, closed, and points at its successor. Every record read under a mapping carries the mapping package and version, so the affected records can be listed exactly; each keeps its original row and gets a successor row under the corrected mapping. The registry itself moves by succession: a version may add or deprecate a term and must not remove or redefine one.
- **Rationale.** RFC-0002 forbids overwriting. Keeping both the old reading and the corrected one lets anyone see what was concluded, when, and under which meaning.
- **Alternatives set aside.** Rewrite stored readings when a mapping changes. Rejected.
- **Cost.** Stores grow with every correction, and a consumer must always select the current row. Re-reading every affected record after a correction is work the implementer must do; the draft checks only that it was done in the examples.
- **Compatibility, specification, status.** Additive; uses v1.0 provenance and state-lineage fields unchanged. C10 rules 6, 7 and 9; `ensureRegistrySuccessionSemantics`; `unit-registry-extract-next-version-adds-and-deprecates.json`. Status: `draft`.

### DD-28 An interim shared vocabulary authority is named

- **Context.** DD-26 needs a shared vocabulary authority, and no standards group exists for SSOM.
- **Decision.** Until such a group exists, the proposer of RFC-0003, Last Mile, acts as the shared vocabulary authority: it takes the Decisions with `across_companies` reach and releases the shared registry. When a group exists, the role passes to it.
- **Rationale.** Without some authority no mapping could reach across organisations and the mechanism could not be exercised. Naming the interim holder openly is preferable to leaving the role implicit. Intention served: open and neutral.
- **Alternatives set aside.** Leave the shared level without an authority until a group forms. Set aside: no value could then be made comparable across organisations.
- **Cost.** A single proposer holding the role sits uneasily with the vendor-neutrality principle of `governance.md`, which is why it is stated as interim. The RFC asks reviewers whether it is acceptable and which group should take the role (open question 6). This is a judgment open to challenge.
- **Compatibility, specification, status.** None on v1.0.0. C10, "Two rules this RFC proposes", rule 2. Status: `draft`.

### DD-29 A unit may be supplied by an accepted mapping

- **Context.** Many registers carry a number and no unit; the scale and the unit are in a vendor's table.
- **Decision.** One more unit state, `supplied_by_mapping`: an accepted mapping with a value transform supplies the scale and the unit. The reading keeps the raw source value, carries no source unit, names the mapping in its provenance and conversion lineage, and may then carry a canonical measurement.
- **Rationale.** Without it such readings stay non-comparable for ever, although the unit is known from documentation. Tying the unit to a named, versioned mapping keeps it traceable and correctable under DD-27.
- **Alternatives set aside.** Keep such readings non-comparable. Set aside: the v1.0 rules stay for every reading without an accepted mapping, and this state is the governed exception.
- **Cost.** This widens a v1.0 rule and the RFC calls it out: the unit of such a reading rests on a Decision and not on the source. A wrong table yields wrong comparable values until it is corrected.
- **Compatibility, specification, status.** Additive; widens one v1.0 measurement rule. C10 rule 8; `ensureMappingSuppliedUnitSemantics`; `vocabulary-growth-bundle-vendor-register-without-unit.json`. Status: `draft`.

## E. Storage binding

### DD-30 One row per reading holding only what varies

- **Context.** A full measurement-safe Observation is about 2.2 kB of JSON, and most of it is the same on every reading of a signal.
- **Decision.** In the columnar binding a row holds only what varies from reading to reading. Everything else is held once as real SSOM records: the Signal and a processing context. A short fixed list of rules fills fields that are equal to another field by definition of the binding.
- **Rationale.** On a synthetic sample the JSON form took 2,158.9 bytes per reading and the binding 6.04. Because the context is a real Signal record and not a private table, the row can be projected back to a full Observation (DD-02). Intention served: cloud scale.
- **Alternatives set aside.** Prescribe a file or table format. Rejected (DD-02). The binding does not prescribe Parquet, partitioning, sort order or compression.
- **Cost.** The binding fixes several optional choices (a signal reference in place of embedded context, one source assignment per signal version, ingest time equal to receive time); a producer that needs other choices needs another binding. It covers Observations only. The figures are from a synthetic random walk and not from plant data.
- **Compatibility, specification, status.** None on the core. P5; `columnar-observation-row.json`; the review, "Storage analysis". Status: `draft`.

### DD-31 The record id is computed and a correction is a new row

- **Context.** A row does not store a record id, and a stored reading sometimes has to be corrected.
- **Decision.** The record id is computed from the signal, the event time and the record version. A correction is a new row with the next version and a pointer to the version it corrects. No row is rewritten.
- **Rationale.** A computed id costs no storage and is the same for every reader. Correction by a new row keeps the earlier value, as RFC-0002 requires. Intention served: cloud scale.
- **Alternatives set aside.** Rewrite the row. Set aside: RFC-0002 forbids overwriting.
- **Cost.** The id contains the event time as text, and the draft does not fix the text form of a time (DD-34), so two implementations can compute different ids for one reading. A reader must select the highest version.
- **Compatibility, specification, status.** None on the core. P5; `projectColumnarObservation`; the correction row of `columnar-binding-bundle-five-rows.json`. Status: `draft`.

### DD-32 The untouched source message is kept as evidence and each reading points to it

- **Context.** A projection, a mapping or a parser can be wrong, and the binding has no column for every kind of source value.
- **Decision.** Each row carries a pointer to the raw source message it came from, and the projected Observation carries it as its lineage id. The first implementation adds two rulings: the untouched source messages are kept as evidence in a store of their own, and that evidence never holds an accepted reading that the rows lack.
- **Rationale.** With the original message recoverable, any projected value can be checked and re-derived. The second ruling keeps the rows complete, so the evidence is a check on the rows and never a second, larger source of truth.
- **Alternatives set aside.** Keep only the rows. Set aside: an exact source value that the row cannot hold would be lost (DD-33, DD-34).
- **Cost.** The evidence is a second store to keep and to protect, and it holds the source's own names and addresses. The draft says only that a row points to the raw message; how long the evidence is kept and how it is read are not specified.
- **Compatibility, specification, status.** None on the core. The pointer is in P5 (`feed_partition`, `feed_offset`). The two further rulings are not in RFC-0003. Status: `draft` for the pointer; `build ruling` for the rest.

### DD-33 Rulings of the first implementation where the draft is silent

- **Context.** Building against P5 met cases the draft does not decide. Each ruling below is provisional, pending build evidence, and is a candidate for clarification in the RFC. None is repository evidence yet (DD-01).
- **Decision.**
  1. **Text values.** A text value that maps to a registered state is stored as the state code. An unmapped text is stored as a row with no value and a stated reason; the text is recoverable from the evidence; such rows are counted.
  2. **Booleans and 64-bit integers.** They are stored as the draft allows, with the exact value recoverable from the evidence.
  3. **Stored once.** "Stored once" is exact within a stated window. Outside it, a reading sent again carries the identical record id, so any reader can remove it by id. Where the value differs, the reading sent again is treated as a correction (DD-31).
  4. **Bad messages.** A source message set aside as bad is kept as evidence with its reason and produces no reading rows.
  5. **Announcement messages.** Readings carried in a source's announcement message (for example a Sparkplug birth message) are readings and are stored.
  6. **A number in place of a name.** A reading that arrives with a number in place of its point name, before the announcement that explains the number was seen, is kept as a provisional point. A listener does not ask a plant source to announce again.
  7. **Gaps.** Every gap in a source's sequence is recorded, including a single missing message. A gap later filled by a late message is marked as filled and is not erased.
  8. **Context records.** Context records are never edited or deleted, and the store itself enforces this.
  9. **Signals per source point.** A source point has at most one current described Signal, and one provisional Signal per kind of value.
- **Rationale.** Each ruling applies a rule the draft already states to a case it does not: nothing is dropped (1, 5, 6), nothing is guessed (1, 6), nothing is rewritten (3, 7, 8), and evidence does not stand in for a reading (4). Ruling 6 also keeps a listener passive: a request to announce again is a message sent to a plant source, and SSOM does not cover control logic or direct actuation (RFC-0002 section 2.2).
- **Alternatives set aside.** For each case, the opposite: drop the unmapped text, discard the duplicate silently, erase a filled gap, ask the source to announce again. Each was set aside under the rule named above.
- **Cost.** Two rulings do not yet agree with the draft and need a change on one side. Ruling 1 stores an unmapped text with no value, while C2 allows a state reading with no value only under `bad` or `missing` quality (C2, "Semantic change", rule 3). Ruling 9 allows more than one provisional Signal for one source point, while C3 gives one source point one holder at a time (C3, "Semantic change", rule 2). The window of ruling 3 is a setting with no stated value.
- **Compatibility, specification, status.** None on v1.0.0. Not in RFC-0003. Status: `build ruling`.
- **Note added in the fifth batch (2026-12-03).** Two rulings have changed since this entry was written, and the text above is kept as it was. Ruling 9 is replaced by DD-66: a source point has one Signal, and a value that does not fit it is a row with no value and a stated reason, so the disagreement with C3 recorded under "Cost" is gone. Ruling 3 is tightened: the implementation no longer writes a record id a second time outside its window. It remembers the most recent stated times of each Signal, and for an older reading it looks in the stored rows that can hold that time before it decides between a first statement, a reading sent again and a correction. The cost of that look-up has not been measured at rate (DD-34, point 6). Ruling 6 is continued in DD-70, point 2.

### DD-34 Open points found by reading and first construction

- **Context.** Reading the draft binding closely, and beginning to build against it, found gaps. They are recorded so that reviewers see them. Each will be confirmed or withdrawn as the build is tested; where confirmed, a proposal with evidence follows (DD-01).
- **Decision.** None yet. The open points are:
  1. The row has no column for a text, a byte string or a structured value.
  2. A boolean can be stored only as a state code.
  3. A 64-bit integer is not held exactly by the number column.
  4. The text form of a time is not fixed, although the record id contains the event time.
  5. The processing context and the quality reason sets have no schema.
  6. Deciding the version of a new row needs every earlier row for the same signal and event time.
  7. The projection reads only the first source identifier assignment of a Signal.
  8. There is no column for the identity confidence of a provisional reading.
  9. A reading whose quantity kind is registered and whose unit is outside the registry cannot be projected to a valid Observation.
  10. The registry names no canonical unit for a quantity kind and holds no conversion.
  11. An identity conversion stores the same value twice.
  12. Whether a change of a signal's display name needs a new Signal is not said.
- **Rationale.** A gap stated early costs a reviewer less than one found after acceptance.
- **Alternatives set aside.** Hold the points back until the build is complete. Set aside: reviewers of the draft would comment without them.
- **Cost.** Some points may prove wrong or unimportant. Points 1 to 5, 7, 8 and 10 to 12 can be checked by reading the draft RFC, schema, registry and harness. Points 6 and 9 follow from reasoning about the projection and have not been shown by a fixture.
- **Compatibility, specification, status.** None. They concern P5, C1 and C3. Status: `open point`.
- **Note added in the fifth batch (2026-12-03).** The build has since been tested with its stored rows passed through the draft harness. Points 1 to 10 and 12 are confirmed by that build: each was met by code that had to choose. Point 11 was measured on made-up values: the column of normalised values was the largest column of the stored readings, larger than the column of the values themselves, and most of what it held repeated the value beside it. On point 6, the draft still does not say what a writer may do when it cannot afford to look at every earlier row; the options seen are a stated window inside which a record id is unique, a published reason for "version not checked against history" with a rule for readers, and a later tidying pass that is stated not to change history. Point 3 and point 4 are taken further in DD-65. Eight further points found while building are in DD-70, and what the checks found in the stored records is in part L.

## F. Release onward

### DD-35 A de-identified contribution is a closed schema with tokens and not policy alone

- **Context.** v1.0.0 has no rule for a record whose owner's identity has been removed, and two of its requirements force identifying content (a display name, and free-string source fields). Every v1.0 core schema accepts unknown properties.
- **Decision.** Profile P4 defines a de-identified Observation and Asset as ordinary SSOM records that also satisfy a closed schema. Every reference is a token the receiver cannot reverse. Every other string is a governed code, a version, a unit code or a time. Unknown properties and extensions are rejected.
- **Rationale.** With open schemas a name or an address can travel in a field nobody reviews. A closed schema proves that a record has no place to put a name, a sentence, an address or a coordinate. Intention served: cloud scale.
- **Alternatives set aside.** Rely on policy and keep the open schemas. Rejected. Replace identifiers with tokens and leave the free strings. Rejected: free strings carry site names as readily as identifiers do. Share aggregates only. It remains the safer default; P4 is for the case where individual records are shared.
- **Cost.** The profile is a structural gate. It does not show that an owner cannot be inferred from the numbers, the times, the model or the group size. It does not define how tokens are made.
- **Compatibility, specification, status.** None on the core. P4; `profile-deidentified-observation.json`; `profile-deidentified-asset.json`; `deidentified-contribution-bundle-transformer.json`. Status: `draft`.

### DD-36 Individual readings and not only aggregates may be released onward

- **Context.** Comparing the behaviour of one make, model and version of equipment across operators needs individual series. The proprietary platform profile published in this repository keeps raw evidence off surfaces shared between operators and admits only policy-cleared comparable views.
- **Decision.** Profile P6 defines a release of individual Asset, Relationship and Observation records by a party that receives contributions from many operators. An amendment to the published platform profile is proposed, as a draft section that is not in force, to admit such a release as a second kind of input. Aggregate-only release stays available and needs no profile.
- **Rationale.** A fitted parameter or a distribution cannot answer a question that was not foreseen when it was computed; an individual series can. This is a judgment about usefulness, and it is weighed against the risk stated in DD-37.
- **Alternatives set aside.** Release aggregates only. It remains available; it does not serve a consumer that needs individual series. P4 alone. Rejected: P4 keeps fields the receiving party needs and a receiver of a release does not.
- **Cost.** An individual series carries more information about its source than an aggregate does, whatever fields are removed. The amendment is not in force and cannot be approved before P6 is. A sample series, a counter with its rollover behaviour and a batch context are not allowed by the closed schema of this draft.
- **Compatibility, specification, status.** None on the core. P6; `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`, "Proposed amendment (draft, not in force)". Status: `draft`.

### DD-37 An origin-free release has two conformance levels

- **Context.** Two different things can point back at a source. The first is a field or a token that names, locates or directly groups by source. The second is the plant facts themselves: a model few parties run, an exact time, a series that follows the local weather, the source's unit and rounding habit, one asset followed over years.
- **Decision.** The base level is required: no field or token that names, locates or directly groups by source; shared vocabulary only; a holding window with pull-back; and the plant facts kept (make, model, exact version, true times, full history, every kind of reading, values as measured). The reserve level is optional: seven options, each declared separately in the release manifest with its setting, each of which removes or blurs one kind of plant fact.
- **Rationale.** The fields removed at base level have no engineering use to a receiver. The plant facts are the engineering content of a release. Tracing a source from them needs access to the release, outside knowledge, and the combination of several facts. Applying every control to every release removes most of that content whether or not the risk it answers is present: in a synthetic population, a party minimum of five with a largest share of 40 % left 36.30 % of assets with their exact version. The controls are therefore options that a releasing party applies when its own risk assessment, a contract, a regulator or an auditor requires them. Intention served: cloud scale.
- **Alternatives set aside.** One level with every control required. This was the earlier form of the draft. Rejected for the reason above.
- **Cost.** Removing identifying fields does not by itself prevent tracing by combination. A release at base level keeps the facts from which a reader with enough outside knowledge could infer a source, and the profile leaves the judgment of that risk to the releasing party. Validation cannot check that a token cannot be reversed, that party counts are true or that parties are independent. Whether the cut between the two levels is right is open question 9 of the RFC. The placement of transport times, clock source and source software version at base level is a judgment and is open to review.
- **Compatibility, specification, status.** None on the core. P6, "Conformance levels", "Base level", "Reserve level"; `profile-origin-free-release-manifest.json`; `origin-free-release-base-level-pump-set.json`; `origin-free-release-pump-set.json`; the review, "Origin-free contribution analysis". Status: `draft`.

### DD-38 The facts each reserve option needs are recorded from the first release

- **Context.** A risk may be recognised only after records have been released at base level.
- **Decision.** At base level the manifest states, for every release group, the number of independent contributing parties in the release and to date, the largest share of one party, and the asset count, with no party named. It states for every metric what the metric follows outside the asset (`origin_coupling`). A reserve option can then be applied to a later release, or by a holder to records already released to it.
- **Rationale.** A control that needs a fact which was never recorded cannot be applied later. Recording the facts costs little and keeps every option open.
- **Alternatives set aside.** Record the facts only when an option is applied. Set aside: the option could not then act on earlier releases.
- **Cost.** A control applied later reaches only the copies whose holders apply it. It cannot reach a copy already released onward. The counts are themselves information about the population of contributors. How independent parties are counted, for example two organisations under one owner, is not defined. Generalising a group in place of withholding it needs a new statement from the releasing party.
- **Compatibility, specification, status.** None on the core. P6 rule B7 and "Applying a reserve option later"; `origin-free-release-base-level-group-without-contributor-count.json`; `origin-free-release-base-level-metric-without-origin-coupling.json`. Status: `draft`.

### DD-39 The token that groups one source's assets is removed at base level

- **Context.** A token shared by all assets of one source names no one, and lets a receiver count contributors and weight by source.
- **Decision.** No such token is released. The receiver gets contributor counts as stated numbers for each release group.
- **Rationale.** The token's only content is "same source", which is exactly the direct grouping the base level removes. Intention served: cloud scale.
- **Alternatives set aside.** Keep the token and let the receiver count contributors. Rejected for the reason above.
- **Cost.** A receiver cannot weight or de-duplicate by source itself, and must trust the stated counts, which validation cannot verify.
- **Compatibility, specification, status.** None on the core. P6 rule B2 and "Alternatives considered"; `origin-free-release-base-level-grouping-token-on-an-asset.json`. Status: `draft`.

### DD-40 No profile makes a legal claim

- **Context.** "Anonymised" and "de-identified" have legal meanings that differ by jurisdiction, and the published guidance that was read is about data on people.
- **Decision.** Neither P4 nor P6 claims that a release is anonymous or anonymised in the meaning of any law. Each profile states what it proves and what it does not.
- **Rationale.** A structural check cannot establish a legal status. Applying guidance written for personal data to an organisation as the subject is a proposal of the draft, not an established reading.
- **Alternatives set aside.** Claim a named legal status for a conforming release. Set aside: nothing in the draft could support it.
- **Cost.** A party that needs a legal conclusion must reach it by its own assessment; the profiles give it a stated mechanism and no assurance. Where telemetry is about a person, privacy law applies directly.
- **Compatibility, specification, status.** None. RFC-0003 "Limits of this draft"; P4 and P6 "Claim boundary". Status: `draft`.

### DD-41 Settings are placeholders and a re-identification test is an option with an independent tester

- **Context.** Nothing in the draft shows what number of parties, what time grid or what resolution is enough.
- **Decision.** Every number in the P6 fixtures is a placeholder that shows the mechanism, and none is recommended. The manifest states the settings actually used. A re-identification test is one of the reserve options and not a condition of every release; when declared, it is met only by an independent tester, with every planted weak case found and no record attributed.
- **Rationale.** A recommended value without evidence would be copied as if it were safe. A test that cannot find a planted weak case shows nothing, and a test by the releasing party is not independent.
- **Alternatives set aside.** Recommend values. Set aside: no evidence supports any. Require a test before every release. Set aside with the single required level (DD-37).
- **Cost.** A releasing party gets no guidance on what setting is enough. Two bounds are fixed all the same (a party minimum never below 3 and a largest share never above 0.5), and they are judgments. No re-identification test has been run on any release.
- **Compatibility, specification, status.** None on the core. P6 "Status of the numbers", "Reserve level", "Known gaps"; `origin-free-release-test-by-the-releasing-party.json`. Status: `draft`.

### DD-42 Random noise and a formal privacy guarantee are not drafted

- **Context.** Adding noise and giving a formal guarantee are the usual stronger answers to tracing by combination.
- **Decision.** Neither is drafted. The reserve options use a resolution grid, a time grid and shift, group thresholds and withholding.
- **Rationale.** Noise large enough to hide a rounding habit also changes engineering conclusions, and that trade-off has not been measured. No result is known to the draft that gives a formal guarantee for long, correlated engineering time series at a usefulness an engineer would accept.
- **Alternatives set aside.** These are the alternatives; they are not rejected, only not drafted.
- **Cost.** The profile offers no formal guarantee. A remaining risk always exists; the reserve options reduce it and do not remove it. The RFC asks reviewers with that expertise for a guarantee that fits (open question 9).
- **Compatibility, specification, status.** None. P6 "Alternatives considered". Status: `draft`.

## G. Follow-up work

These items are decided as next work. Nothing is drafted for them, and each will come as its own proposal.

| Id | Follow-up | Why | Status |
|---|---|---|---|
| DD-43 | Origin-free forms of Alarm, Event, Failure Event, Work and Outcome records. | P6 covers Asset, Relationship and Observation only, and says so under "Known gaps". A comparison of equipment behaviour across operators also needs failures and work. | `replaced`. Replaced by DD-58: the item is drafted in RFC-0004. |
| DD-44 | The episode: a bounded stretch of one structure's readings, events, actions and outcome, released together. | A reading is most useful beside what happened and what was done. The item is not in RFC-0003. | `replaced`. Replaced by DD-58: the item is drafted in RFC-0004. |
| DD-45 | Class templates: the properties, signals and limits expected of an asset class. | Without them two organisations describe the same class with different sets of points. The item is not in RFC-0003. | `replaced`. Replaced by DD-58: the item is drafted in RFC-0004. |
| DD-46 | A canonical unit for each quantity kind, with conversions, in the registry. | It closes open points 9 to 11 of DD-34 and would replace the build ruling DD-20. The item is not in RFC-0003. | `planned` |
| DD-50 | An OpenTelemetry binding profile in both directions, and an OpenTelemetry row in the standards crosswalk. One direction maps a source that already emits OpenTelemetry, such as equipment in a data hall or an edge gateway, into SSOM Observations, with the loss stated. The other exposes SSOM Observations to OpenTelemetry tools, with the loss stated. | DD-47 to DD-49 draw the line and name where the two meet; none of it is drafted, and DD-48 lists what a mapping in either direction would have to state as lost. This item is to be studied and proposed. It is not promised. The item is not in RFC-0003. | `planned` |

## H. What the SSOM design asks of an implementation for integrity, safety, security and performance

This part lists what the SSOM design itself asks of an implementation, or gives to one, for four ends:

- **integrity**: a record can be trusted to say what happened, where it came from and how it was changed;
- **safety**: a value is not used as if it meant more than it does, and a safety-related fact is not hidden;
- **security**: what a record may carry, and what may cross a boundary between organisations;
- **performance**: what the design does so that records can be stored and processed at scale.

The list was built by reading the repository: the three RFCs, the ADRs, the profiles under `docs/`, the conformance checklists, the fixtures and the two checkers. Each row says where the item is specified, so each can be checked. The rows are numbered S-01 to S-90. They are not decisions; where a decision of this register stands behind a row, the row names it.

Three limits apply to the whole list.

- SSOM is a semantic standard. It is not a safety system and it controls nothing (S-44). It defines no transport, no encryption and no access control. What it leaves out is listed at the end of this part.
- The list is about the standard. It does not describe any implementation, and nothing in it is a statement about a product.
- How the systems that implement SSOM are themselves monitored is outside SSOM (DD-47).

The last column gives the standing of each row:

| Standing | Meaning |
|---|---|
| `v1.0.0` | Published in SSOM Core v1.0.0 or in a profile published with it. |
| `v1.0.0 informative` | Published with v1.0.0 as guidance or as an example. Not normative. |
| `v1.0.0 proprietary profile` | Published with v1.0.0 in the proprietary platform profile, which is optional and outside the portable core. |
| `draft` | Proposed in the RFC-0003 draft. Not in force. |

Unless a row says "should" or "may", the published text states the item as a requirement. Section numbers without a document are sections of RFC-0002; "item" is an item of its section 10, "Conformance". Published fixtures are under `conformance/fixtures/`; draft fixtures are where the conventions at the top of this register say.

### H.1 Evidence and truth states

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-01 | Observation, Source Assertion, Derived Assertion, Inference, Prediction, Recommendation, Decision, Action and Outcome are distinct kinds of record. An observation, a prediction or a recommendation is never treated automatically as a fact, and a completed action is not a successful outcome. | integrity, safety | "Normative truth-state rules" 1 to 9; ADR-0002; item 14 | `v1.0.0` |
| S-02 | A derived assertion, an inference, a prediction, a recommendation, a decision and an outcome each name the evidence they rest on, and stay traceable to source evidence. | integrity | Truth-state rules 3, 9 and 10; item 16; invalid fixture `derived-assertion-missing-evidence.json` | `v1.0.0` |
| S-03 | Two sources that contradict each other are both kept, without forced reconciliation. Conflicting source identities are both kept, and neither is deleted. | integrity | Truth-state rule 11; section 5.1.2 rules 5 and 6; item 15 | `v1.0.0` |
| S-04 | Change is by succession. A truth-state record that is corrected or replaced keeps its correction or supersession lineage (required). Validity periods and lineage "without deleting original evidence" are a "should". | integrity | Item 17; truth-state rule 12 | `v1.0.0` |
| S-05 | Provenance travels with the record: the source platform, the source authority, a source reference, a lineage id, the ingest time and the processing time. The schemas of 30 kinds of record require it, among them Observation and every truth-state record. | integrity | Section 5.10; items 2 and 4 | `v1.0.0` |
| S-06 | Enough lineage is kept to explain a semantic transformation. Provenance has fields for the mapping package, the mapping version and the adapter version. | integrity | Item 9; section 5.10 | `v1.0.0` |
| S-07 | Every reading carries a quality status (good, uncertain, bad, estimated, missing) and a validation status (valid, invalid, partial, quarantined), with reasons where relevant. | integrity, safety | Section 5.11; `observation.json` requires `quality` | `v1.0.0` |
| S-08 | Event time, source time, receive time and processing time are kept apart, with a time confidence and an ordering scope. Late evidence keeps its event time. | integrity | Section 5.12; item 25 | `v1.0.0` |
| S-09 | Live, retained snapshot, replay, backfill, late arrival, reconstructed and manual entry are told apart where known. | integrity | Section 5.12; item 5 | `v1.0.0` |
| S-10 | The source payload may be kept inline or by durable reference where forensic traceability is needed. | integrity | `docs/event-alarm-profile-v0.8.md`, "Profile rules" | `v1.0.0` |
| S-11 | A derived value states its quantity kind, its unit and the window of evidence it summarises, and stays a Derived Assertion. It is never rewritten as an Observation. | integrity | C9; DD-17 | `draft` |
| S-12 | A completeness figure is a derived statement that another party can recompute from the records. Quarantined and late values are counted separately. | integrity | P3; DD-23 | `draft` |
| S-13 | An operational context is a record of its own. A reading refers to it, it must cover the reading's subject and time, and it is corrected by supersession. | integrity | C7; DD-15 | `draft` |

### H.2 Identity

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-14 | A canonical Asset id is globally unique and never reused. It is kept separate from every external identifier. | integrity | Section 5.1.2 rule 1; ADR-0003; items 18 and 20; invalid fixture `identity-bundle-duplicate-canonical-id.json` | `v1.0.0` |
| S-15 | The same identifier value may pass to another asset only when the validity periods do not overlap in the same scope and authority. No tag, path or node identifier is assumed to be permanent. | integrity | Section 5.1.2 rules 3 and 9; `identity-bundle-overlapping-identifier-assignment.json` | `v1.0.0` |
| S-16 | An identifier assignment carries provenance, confidence, verification status, validity period, scope and authority. | integrity | Section 5.1.2 rule 7; item 19 | `v1.0.0` |
| S-17 | Replacement, split, merge, decommissioning and recommissioning are explicit succession relationships. A replacement that inherits a tag or a location is not the same asset. | integrity | Section 5.1.2 rules 4 and 10; `identity-bundle-self-successor.json` | `v1.0.0` |
| S-18 | A functional location is distinct from asset identity. An asset instance is distinct from its class, its model and an operational boundary. | integrity | Section 5.1.2 rule 8; items 21 and 26 | `v1.0.0` |
| S-19 | A core relationship uses a governed term or a namespaced code, never free text. A source relationship that cannot be mapped exactly keeps its mapping metadata and provenance. | integrity | Section 5.2; items 27 and 28; `relationship-bundle-free-text-core-use.json`; `relationship-bundle-contradictory-inverse.json` | `v1.0.0` |
| S-20 | The context of a series is held in a Signal record. A change in what a point means is a new Signal that supersedes the old one, and readings taken before the change keep the old Signal. | integrity | C3 rule 4; DD-10 | `draft` |
| S-21 | A source point is held by one Signal at a time. A reading's subject and metric equal its Signal's, and its event time falls inside the Signal's validity. | integrity | C3 rules 2 and 3; `signal-binding-bundle-source-point-claimed-by-two-signals.json` | `draft` |

### H.3 Measurement safety

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-22 | The value and the unit as the source gave them are preservable apart from the normalised measurement. | integrity, safety | Section 5.5.2 rule 1; DD-18 | `v1.0.0` |
| S-23 | A normalised measurement declares its quantity kind and its canonical unit, and its conversion is traceable through governed conversion lineage. | integrity, safety | Section 5.5.2 rules 2 and 3; `observation-missing-conversion-source-unit.json` | `v1.0.0` |
| S-24 | A value whose unit is missing, free-form or unknown is never treated as safely comparable across sources. | safety | Section 5.5.2 rule 4; `observation-vibration-unknown-unit-false-comparable.json` | `v1.0.0` |
| S-25 | A unit that does not fit its quantity kind is rejected or flagged. | safety | Section 5.5.2 rule 5; `observation-incompatible-quantity-kind.json`; `observation-incompatible-unit-conversion.json` | `v1.0.0` |
| S-26 | Calibration status, stale data, missing data and degraded communication are structured fields. No free-form field is the main carrier of unit meaning or measurement quality. | safety | Section 5.5.2 rules 6 and 9; `observation-freeform-calibration-note.json` | `v1.0.0` |
| S-27 | What was measured stays explicit: the asset, device or signal observed. | integrity | Section 5.5.2 rule 7 | `v1.0.0` |
| S-28 | A comparison across sites is built only from evidence that is eligible for comparison, and the lineage of a feature shows it. | integrity, safety | v1.0 fixtures `ai-comparability-proof-bundle.json` and `ai-comparability-proof-bundle-ineligible-feature.json` | `v1.0.0` |
| S-29 | A missing unit is stated as missing. Such a reading carries no normalised measurement and is marked as not comparable. Comparability is a named property. | safety | C8; DD-16 | `draft` |
| S-30 | A unit that the source did not state may be supplied only by an accepted, named and versioned mapping. The raw source value is kept. | safety, integrity | C10, part 8; DD-29 | `draft` |
| S-31 | Quantity kinds and units come from a registry with UCUM codes. A new registry version may add or deprecate a term. It never removes one, changes what a unit means or narrows a quantity kind. | integrity, safety | C1; C10, part 9; DD-09 | `draft` |
| S-32 | The behaviour of a series is stated on the signal. A running total that falls must state why (rollover, reset, source replaced), and a consumer does not assume continuity across a reset. | safety, integrity | C2 rule 4; DD-11 | `draft` |
| S-33 | For a signal that reports by exception, silence longer than the heartbeat interval is missing data and is not read as "unchanged". | safety, integrity | C2 rules 5 and 6 | `draft` |
| S-34 | A state value is one of the states listed for its signal. | integrity | C2 rule 3 | `draft` |
| S-35 | An interval has two explicit ends, and the source's own time stamp is kept when a mapping moves it. | integrity | C4 rule 1; DD-12 | `draft` |

### H.4 Vocabulary and its growth

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-36 | An extension is namespaced, declares its owner, version and compatibility, and never changes the meaning of a core field. | integrity | Sections 7.1 and 7.2; item 10; `relationship-bundle-extension-missing-namespace.json` | `v1.0.0` |
| S-37 | A source's own type assertions are preserved when they are mapped to SSOM classifications. | integrity | Item 12; DD-19 | `v1.0.0` |
| S-38 | A reading of a kind never seen before is kept at once as provisional. It is never refused and its meaning is never guessed. It is marked as not comparable, with a reason. | integrity, safety | C10, part 1; C3 rule 5; DD-24 | `draft` |
| S-39 | A mapping is a record that cites its evidence. A machine may suggest a meaning. Only an approved Decision by a named person or team accepts it. | integrity, safety | C10, parts 2 and 3; DD-25 | `draft` |
| S-40 | Acceptance has two levels. An organisation's steward makes a term comparable inside that organisation only. Only the shared vocabulary authority makes it comparable across organisations. | integrity | C10, part 4; DD-26 | `draft` |
| S-41 | A wrong mapping is superseded and never edited. Every record read under a mapping names its package and version, so the affected records can be listed exactly, and each keeps its original row. | integrity | C10, part 6; DD-27 | `draft` |
| S-42 | A standing fact or a limit is changed by a new entry with its own validity. The earlier entry is kept, and two values are never valid at once. | integrity | C5 rule 3; C6 rule 3; DD-13; DD-14 | `draft` |

### H.5 Events, alarms, work and safety-related facts

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-43 | Event, Alarm and State Transition are distinct from Observation, Condition, Recommendation and Action. An event is not automatically an alarm. | integrity, safety | Item 22; `docs/event-alarm-profile-v0.8.md`; `event-alarm-bundle-observation-freeform-alarm.json` | `v1.0.0` |
| S-44 | SSOM does not cover control logic or direct actuation. No record is an instruction to a device. A control interaction at a source is preserved as context, with the loss stated. | safety | Section 2.2; `docs/transformation-loss-register-v0.9.json`, `loss-opcua-methods` | `v1.0.0` |
| S-45 | A series of commands is evidence that an instruction was issued. It is never an instruction. | safety | C2 rule 1 | `draft` |
| S-46 | The alarm lifecycle is explicit, and the source's own alarm state is kept beside the canonical state when both are available. | integrity, safety | Item 24; `event-alarm-bundle-invalid-transition.json` | `v1.0.0` |
| S-47 | Suppressing or shelving an alarm keeps who or what did it and for what period. | safety, integrity | Item 23; `event-alarm-bundle-suppression-missing-validity.json` | `v1.0.0` |
| S-48 | Kinds of suppression are named, a timed shelving cannot last longer than its stated maximum, and an alarm raised under a timed rule cites the first and last readings that breached the limit. | safety, integrity | C5 rules 4 and 6; DD-13 | `draft` |
| S-49 | A warning limit lies inside its breach limit, and two limits of one level are never valid at once. | safety | C5 rule 3 | `draft` |
| S-50 | A symptom is not a diagnosis. Completed work is not proof of restored function. A verification names its evidence, and a work outcome keeps both the intended and the observed result. | integrity, safety | Section 5.7.1 rules 3, 5, 6 and 7; `docs/reliability-maintenance-profile-v0.7.md`; `reliability-bundle-missing-verification-link.json` | `v1.0.0` |
| S-51 | A recurring failure can be linked to earlier work and earlier failures, and a reliability claim stays traceable to its evidence. | integrity | Section 5.7.1 rules 8 and 9 | `v1.0.0` |
| S-52 | A bypass or override is visible while it is active, and closing safety-related work does not hide an active bypass. | safety | `docs/functional-safety-foundation-profile-v0.9.md`, "Profile rules"; `safety-foundation-bundle-bypass-active-after-work-close.json`; `event-alarm-bundle-safety-bypass-work-closed-while-active.json` | `v1.0.0` |
| S-53 | Proof-test and verification evidence stays linked to its safety context. The sensor, the logic solver and the final element are related explicitly, apart from the process asset they protect. | safety | The same profile; `validate-schemas.mjs` checks the chain | `v1.0.0` |

### H.6 Security, privacy and boundaries between organisations

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-54 | An implementation should minimise sensitive content, keep credentials outside records, apply purpose and retention metadata, protect source references that reveal topology, control access to high-resolution telemetry, and support deletion or tombstone references where required. | security | Section 11 (all "should") | `v1.0.0` |
| S-55 | A record carries no credential, private policy rule, authorisation logic or user data. Workflow, user, billing and control-plane state stay outside core semantics. | security | Sections 5.9 and 5.13; item 6; `docs/IMPLEMENTATION-BOUNDARY-GUIDANCE.md` | `v1.0.0` |
| S-56 | Nothing in SSOM implies a right to share or to aggregate data. | security | Section 2.2 | `v1.0.0` |
| S-57 | Cybersecurity facts are explicit and typed: a cyber-managed asset, its firmware and software identity, its network identity, zones, conduits, vulnerability and posture references, mitigation actions and cyber events. Every reference must resolve. | security | `docs/ot-cybersecurity-foundation-profile-v0.9.md`; `cyber-foundation-bundle-non-managed-asset.json` | `v1.0.0` |
| S-58 | A cyber risk conclusion needs evidence and a reviewed or approved state. It is not promoted automatically. | security, integrity | `validate-schemas.mjs`; `smart-pump-cyber-proof-bundle-unauthorized-risk.json` | `v1.0.0` |
| S-59 | A projection that serves a workflow system is curated, typed and rebuildable. Raw samples, high-frequency telemetry and raw payloads are not projected into it, and it does not cross from one organisation to another. | security, performance | `docs/servicenow-serving-projection-profile-v0.9.md`; the v1.0 outcome-feedback fixtures | `v1.0.0` |
| S-60 | Organisations and regions are isolation domains. Raw historian samples, high-frequency telemetry and raw payloads never become a surface shared between organisations. | security | `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`, "What this profile must not do"; its four invalid fixtures | `v1.0.0 proprietary profile` |
| S-61 | Learning across organisations takes only inputs with an explicit approval reference, and only policy-cleared comparable views, never raw evidence. | security | The same profile, "Rights and master-learning boundary" | `v1.0.0 proprietary profile` |
| S-62 | Observability surfaces may show job health, projection freshness and summaries. They never mirror raw high-frequency evidence. | security | The same profile, its section on observability | `v1.0.0 proprietary profile` |
| S-63 | A de-identified contribution is a closed schema. Every reference is a token the receiver cannot reverse. No name, free text, address or coordinate can be expressed, and unknown properties and extensions are rejected. | security | P4; DD-35; four invalid fixtures `deidentified-contribution-bundle-*.json` | `draft` |
| S-64 | A geographic position identifies a site, so a position reading is never part of a de-identified contribution. | security | P2, "Claim boundary"; `deidentified-contribution-bundle-coordinate-value.json` | `draft` |
| S-65 | An origin-free release at base level carries no field or token that names, locates or directly groups by source: no source system, host, address, path, tag, serial number, person, free text or extension. The release time stands in place of the source's transport times. | security | P6 rules B1 and B2; DD-37; DD-39 | `draft` |
| S-66 | A release uses shared vocabulary only, and a term is shared before it is released. | security, integrity | P6 rule B3 | `draft` |
| S-67 | A record is released only after a stated holding window, and a contribution withdrawn within the window is not released. | security | P6 rule B5 | `draft` |
| S-68 | A token cannot be reversed by the receiver and is used for nothing else. | security | P6 rule B6 | `draft` |
| S-69 | The facts that a later control needs are recorded from the first release: for each group the number of independent contributing parties, the largest share of one party and the asset count, with no party named, and for each metric what it follows outside the asset. | security | P6 rule B7; DD-38 | `draft` |
| S-70 | Seven reserve options, each declared by name with its setting and enforced on every record when declared: group threshold, time grid and shift, label renewal, coupled series withheld, rounding and removal of the source measurement, structure size cap, re-identification test. The stated level must match the options applied. | security | P6, "Reserve level"; DD-37; DD-41 | `draft` |
| S-71 | A re-identification test counts only when an independent tester ran it, every planted weak case was found and no record was attributed. | security | P6, "Reserve level"; `origin-free-release-test-by-the-releasing-party.json` | `draft` |
| S-72 | Each release profile states what validation cannot check and makes no legal claim. | integrity | P4 and P6, "Claim boundary"; P6, "What validation can and cannot check"; DD-40 | `draft` |
| S-73 | A release that fails any invariant is not admitted in part, it carries an explicit approval reference, and the receiving side does not join it with other data to recover its origin. | security | The platform profile, "Proposed amendment (draft, not in force)", invariants 2, 7 and 8; DD-36 | `draft` |
| S-74 | Access guidance for one analytical store: least privilege, row-level policies, tags on sensitive fields, and no copying of raw payloads across regions without a residency decision. | security | `docs/bigquery-reference-architecture-v0.9.md`, "Data access governance" and "Multi-region and data residency" | `v1.0.0 informative` |

### H.7 Conformance and versioning

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-75 | Conformance is defined by schemas, fixtures and a checker, and invalid cases are planted so that the checker is shown to refuse them: 85 valid and 45 invalid fixtures are published. A claim of conformance comes with the profile list, validation results, fixture results, the extension list and a version statement. | integrity | Section 10 items 1, 3 and 7; `governance.md`, "Conformance claims"; `conformance/validate-schemas.mjs` | `v1.0.0` |
| S-76 | Every record states its `ssom_version`. A consumer rejects or quarantines an unsupported major version. Removing a core field or changing its meaning needs a major version. | integrity, safety | Section 9; item 8 | `v1.0.0` |
| S-77 | No compliance or certification claim is made for any standard. The safety and cybersecurity profiles say so, the loss register says that safety integrity levels and security levels are not modelled, and a capability manifest that overclaims is refused. | integrity | `docs/standards-claims-matrix-v0.9.json`; `docs/transformation-loss-register-v0.9.json`; `capability-manifest-overclaim-standards-and-legacy.json` | `v1.0.0` |
| S-78 | Draft material is kept apart from the release and is labelled, so that a draft record is not read as a v1.0 record. The draft has 47 valid and 124 invalid fixtures of its own. | integrity | RFC-0003, "Status of this document and where the draft material lives"; DD-03 | `draft` |
| S-79 | Every row of the draft crosswalk states what was read, and the checker refuses a row that does not. | integrity | RFC-0003, "Supporting artifact"; DD-07 | `draft` |

### H.8 Performance and scale

| Id | What the design asks or gives | Serves | Where specified | Standing |
|---|---|---|---|---|
| S-80 | Storage is not prescribed. SSOM is a semantic model and supports several serialisations and storage patterns; no data store, event bus, cloud provider or topology is required. | performance | Sections 2.2 and 2.3; section 4, principle 12 | `v1.0.0` |
| S-81 | Semantic facts, raw evidence, current-state projections and application-private state are separate data domains, and projections are rebuildable from the facts. | performance, security | Section 2.3; `docs/IMPLEMENTATION-BOUNDARY-GUIDANCE.md` | `v1.0.0` |
| S-82 | One worked example for a cloud analytical store: five layers, partitioning by event time, clustering, typed columns for what is queried often, canonical facts that are append-only, corrections as new rows with lineage, and rebuilds that are idempotent and bounded by date. It is checked statically only, and it states that unlimited scale is not to be promised. | performance, integrity | `docs/bigquery-reference-architecture-v0.9.md` | `v1.0.0 informative` |
| S-83 | The reference material is checked to be free of invented performance claims. | integrity | `conformance/validate-schemas.mjs` (reference-validation check) | `v1.0.0` |
| S-84 | The context of a series is held once, in a Signal record, and a reading refers to it. | performance | C3; DD-10 | `draft` |
| S-85 | The columnar binding: one row per reading that holds only what varies. It prescribes no file format, table format, partitioning, sort order or compression. | performance | P5; DD-30 | `draft` |
| S-86 | A store-level round-trip test in four steps: no undeclared column; the row and its context project to a valid Observation; the row extracted back equals the stored row; projecting again gives the same Observation. | integrity, performance | P5, "Conformance test"; DD-02; `ensureColumnarBindingLossless` | `draft` |
| S-87 | The record id is computed from the signal, the event time and the record version. A correction is a new row with the next version, and no row is rewritten. | integrity, performance | P5; DD-31 | `draft` |
| S-88 | Each row points to the raw source message it came from. | integrity | P5 (`feed_partition`, `feed_offset`); DD-32 | `draft` |
| S-89 | A capture of many samples is one Observation. The block of samples may be held by reference, identified by a hash of its content. | performance, integrity | C4 rules 2 and 3; DD-12 | `draft` |
| S-90 | The review's measured sizes, on made-up data (1,200,000 readings of 480 signals from a random walk; no plant data): 2,158.9 bytes per reading as a v1.0 JSON Observation, 1,943.1 with a signal reference, and 6.04 in the columnar binding, with the context of all signals adding 0.0102 bytes per reading. The review states that no query, ingestion rate or retention behaviour was measured. | performance | The review, "Storage analysis"; `conformance/draft/rfc-0003/measurements/` | `draft` |

### What the repository does not specify

A reader who looks for the following will not find it. It is stated so that the list above is not read as more than it is.

- **Immutability as a stated rule of v1.0.0.** v1.0.0 requires correction and supersession lineage, and says that original evidence "should" not be deleted (S-04). "No row is rewritten" is the draft binding (S-87).
- **Signatures, hash chains or any cryptographic proof that a record is unaltered.** The one hash in the design identifies a block of samples held by reference (S-89).
- **Encryption, authentication, access control or key management.** Transport is out of scope (RFC-0002 section 2.2) and section 11 is guidance (S-54).
- **A rate, a latency or an availability figure,** as a requirement or as a measurement (S-90).
- **A rule for duplicates.** Provenance has an optional identity for the source message; no rule says that a reading is stored once (DD-33, ruling 3).
- **A record of a gap in a source's sequence** (DD-33, ruling 7).
- **Clock synchronisation.** The times and a time confidence can be stated; no accuracy is required.
- **Retention periods and a deletion procedure,** and how a required deletion (S-54) is reconciled with "no row is rewritten" (S-87). This is an open point.
- **Safety integrity levels and security levels.** The loss register says they are not modelled (S-77).
- **A version in a schema identifier.** The address a `$id` names serves the schema of the current main line (DD-51).
- **A registered namespace for the `urn:ssom:` prefix of identifiers** (DD-52).

## I. Identifiers of the standard

These two entries concern the identifiers of the standard itself: the address that identifies each schema, and the prefix of the identifiers that records carry. They do not belong to the RFC-0003 draft.

### DD-51 Schema identifiers are under an address the project controls and each schema is served there

- **Context.** Every schema carries a `$id`: the address that identifies it, and against which its references to other schemas resolve. From the first draft of the schemas, every `$id` was under `https://ssom.dev/schema/`. That base was a placeholder. The project never registered the address and does not control it, and the address has since been registered by another party. The 48 published schemas of SSOM Core v1.0.0 and the 22 draft schemas of RFC-0003 therefore named an address at which the project could publish nothing, and for whose content the project could not answer. Neither RFC-0002 nor `governance.md` says what a schema identifier must be or how one may change.
- **Decision.** The base of every `$id` is `https://openssom.org/schema/`, an address registered for the project. The file name after the base is unchanged, and nothing else in any schema changes. Each published schema is served at exactly the address its `$id` names, by a site built from this repository, and the build fails if an identifier and an address differ. The draft schemas move to the same base, keep the overlay rule of DD-03, and are served only under a separate draft path. The change is released as SSOM Core v1.0.1, a patch release, with its one incompatibility stated.
- **Rationale.** An identifier should be under the control of whoever issues it. Otherwise the issuer can neither serve what the identifier names nor prevent something else from being served there. A reader or a tool that follows a `$id` should reach the schema; that is how a reader checks that an identifier is real. The address is not under the name of any one company, in keeping with the vendor neutrality that `governance.md` lists first among its principles. The change is made now because its cost grows with every implementation that stores the earlier identifiers. It is numbered as a patch because it removes no field, changes no meaning and adds no field, so RFC-0002 section 9 calls for neither a major nor a minor version, and because a major version would require consumers to reject or quarantine records whose meaning has not changed.
- **Alternatives set aside.**
  - Keep the earlier base and obtain the address from its holder. Set aside: the identifiers of the standard would depend on a purchase from a party the project does not know, at a price and on a timetable the project does not set. Until it completed, the identifiers would still name an address the project does not control.
  - Use an address under the name of one company. Set aside: SSOM is meant to be vendor neutral. Its identifiers would carry one organisation's name and would depend on that organisation keeping the address.
  - Use a URN that does not resolve, for example under `urn:ssom:`. Set aside for three reasons. A URN cannot be followed, so a reader could not fetch a schema from its identifier. The references between the schemas are relative file names, which resolve against an address with a path and would have to be rewritten against a URN. And `urn:ssom:` is not a registered namespace (DD-52), so the identifiers would rest on a name that nobody has assigned to the project.
  - Change the identifiers and call the result a major version. Set aside: see the rationale. No meaning changes, and RFC-0002 section 9 would have consumers turn away the records of an unsupported major version.
  - Change the published files in place with no release. Set aside: what was released as v1.0.0 would differ from the files with no record of when or why.
- **Cost.** An implementation that stored, compared or referred to a schema by its absolute `$id` must update those strings (`docs/migration-v1.0.1.md`). The published files of v1.0.0 change, by one line each. The project must keep the address registered and the site running for as long as the identifiers are in use; if the registration lapsed, the same problem would return. The site is one more thing to maintain. The identifier carries no version, so the address serves the schema of the current main line, and an earlier release is obtained from the history of the repository; this was equally so under the earlier base, and it is not solved here. A draft schema's `$id` is the address it would have if it were published: for the 9 draft schemas that replace a published schema that address serves the published schema, and for the 13 new draft schemas it serves nothing until release, so a draft schema cannot be fetched alone by its identifier and is loaded as a set (DD-03).
- **Compatibility, specification, status.** Breaking for stored or compared `$id` strings only. No field, fixture or record changes, and a record valid under v1.0.0 is valid under v1.0.1; both harnesses give the same results with the same text. `CHANGELOG.md`, v1.0.1; `docs/releases/SSOM_v1_0_1_Release_Notes.md`; `docs/migration-v1.0.1.md`; `site/build.mjs`; `.github/workflows/pages.yml`. Status: `released`, in SSOM Core v1.0.1.

### DD-52 The URN prefix of SSOM identifiers is not a registered namespace

- **Context.** SSOM identifiers begin with `urn:ssom:`. In the published schemas, 41 patterns, 35 of them distinct, in 37 of the 48 files require an identifier to begin with `urn:ssom:<kind>:`, and RFC-0002 section 7.1 requires an extension to be named `urn:ssom:ext:<organization-or-community>:<domain>:<name>`. The RFC-0003 draft adds tokens of the form `urn:ssom:<kind>:tok:<hex>` in P4 and P6. Under RFC 8141, a URN namespace is either formal, registered with IANA under a name the registrant proposes, or informal, registered with IANA under an assigned name of the form `urn-<number>`. `ssom` is neither. It does not appear in the IANA registry of URN namespaces, read on 2026-12-03, when the registry gave 2026-10-28 as its last update. The prefix is a convention of this project and has no standing outside it. This was found while deciding DD-51.
- **Decision.** None yet. The open point is whether and when to register `ssom` as a formal URN namespace, to state in the specification that the prefix is a project convention and not a registered namespace, or to move to identifiers of another form.
- **Rationale.** It is recorded so that no reader takes the prefix for a registered namespace. Record identifiers live as long as the records, so the standing of their prefix is better settled before wide use than after. While the name is unregistered, nothing reserves it for SSOM: the rule in RFC 8141 section 5.1 is that a new formal namespace must not take a name that is already registered.
- **Alternatives set aside.** None is set aside, because no decision has been taken. The options seen so far:
  1. Register `ssom` as a formal namespace under RFC 8141 section 6. Registration is by expert review of a completed template, which asks for the purpose, the syntax, how identifiers are assigned, security and privacy, interoperability, and resolution. SSOM has not written down who assigns identifiers under the prefix or how uniqueness is kept.
  2. Keep the prefix and say in RFC-0002 that it is a project convention and not a registered namespace. No identifier changes. The exposure described in the rationale remains.
  3. Move to identifiers of another form, for example an address under `https://openssom.org/`. This would change the patterns that the published schemas require and every stored identifier, and would need a major version and a migration path.
- **Cost.** Of leaving the point open: the exposure described in the rationale, and identifiers that have the syntax of a URN and no registered meaning. Of each option: stated with the option.
- **Compatibility, specification, status.** None; nothing changes. RFC-0002 section 7.1; the `pattern` values of the published schemas; RFC-0003 P4 and P6. Status: `open point`.

## J. Standing, review and stewardship of the project

These five entries concern the project and not the model. Each is an editor's ruling, in force as the practice of the repository and open to comment.

### DD-53 The released core and the draft are open for public comment for a stated period

- **Context.** SSOM Core v1.0.0 was released without a period of public comment, and no outside party has reviewed it. `governance.md` asks for public discussion of a proposal and names issues and pull requests as the place. It states no period, and the repository did not say how to comment, what a comment should contain, or what happens to one.
- **Decision.** The released core and the RFC-0003 draft are open for public comment for 90 days from the day this decision is merged. The dates are stated in one line of `CONTRIBUTING.md`, which also says how to comment and what happens to a comment. The ten open questions of RFC-0003 are written out in `docs/rfc-0003-open-questions-for-comment.md` and are opened as one issue each. When the period ends, the maintainer adds to this register a dated account of what was received and what was decided, and states then which stability commitments are made for the released core (DD-54).
- **Rationale.** Review needs a place, a date, and a statement of what follows. Ninety days is meant to be long enough for a reader who must consult colleagues or a committee; that length is a judgment. Intention served: open and neutral.
- **Alternatives set aside.** No stated period, with comment welcome at any time. Set aside: nothing would mark the point at which stock is taken. A shorter period. Set aside as too short for a reader who has to consult others; this is a judgment. Holding back the v1.0.1 correction until after review. Set aside: v1.0.0 is already published, and the cost of the correction in DD-51 grows with time.
- **Cost.** The core was released before it was reviewed, so review may show the need for a change that RFC-0002 section 9 would make a major version. There is one maintainer, and no reply time is promised. A period that draws no comment would show nothing about the quality of the work.
- **Compatibility, specification, status.** None on any schema or record. `CONTRIBUTING.md`; `docs/rfc-0003-open-questions-for-comment.md`; `site/build.mjs` reads the dates from `CONTRIBUTING.md` and fails if `README.md` states another closing date. Status: `editor ruling`.

### DD-54 The release is described as self-assessed until it has been reviewed from outside

- **Context.** The papers of the v1.0.0 release call it "audited", "approved" and "stable". Those assessments were made by the maintainer, with automated assistance. No party other than the maintainer has reviewed the release. RFC-0002 uses the same words in three sentences, and the checker of the release requires two of those sentences word for word.
- **Decision.** The current pages of the repository describe the release as it is: SSOM Core v1.0 is the first public release line, self-assessed by the maintainer and open for public review, with compatibility rules as RFC-0002 section 9 states them. Stability commitments are to be confirmed after the comment period of DD-53. Each paper under `docs/reviews/` and `docs/releases/`, and the two assessment papers of v0.9 under `docs/`, carries a line at its top saying that it is a self-assessment and not an independent audit. The text of the records of v1.0.0 is otherwise kept as it was written. RFC-0002 is not changed.
- **Rationale.** A reader takes "audited" to mean that someone other than the author has looked. Saying plainly who assessed the release is a condition for asking others to review it. Intention served: open and neutral.
- **Alternatives set aside.** Leave the words as they are. Set aside: they would be read as a claim of outside review. Rewrite the records of v1.0.0. Set aside: a record of what was said at the time is kept and labelled, and is not replaced. Take the version number back and call the release a candidate. Set aside: v1.0.0 is published and referred to; its standing is stated in place of renumbering it.
- **Cost.** RFC-0002 still says "audited" and "first stable portable core release", and a reader who opens it without the README meets those words unqualified. Until the comment period ends, an implementer has the compatibility rules of RFC-0002 section 9 and no further promise.
- **Compatibility, specification, status.** None on any schema or record. `README.md`, "Current release version"; the first lines of the papers named above; `docs/releases/SSOM_v1_0_1_Release_Notes.md`, "Overview". Status: `editor ruling`.

### DD-55 SSOM is intended to move to a neutral body and the conditions that would start the move are stated

- **Context.** SSOM has one maintainer, who is its author, and the repository belongs to one company. `governance.md` lists vendor neutrality first among its principles. DD-28 already names the proposer as an interim holder of a shared role and says the arrangement sits uneasily with that principle.
- **Decision.** `governance.md`, "Neutral home", states the intent that SSOM moves to a neutral body: an organisation that no single vendor controls and whose process gives contributors a part in its decisions. It names no body and sets no date. It states four candidate conditions, any one of which is a reason to start: a second implementation independent of the maintainer and the maintainer's company; sustained contribution from more than one outside organisation; a request to host SSOM from such a body or from a group of users; and a decision that one party should not take alone. Starting means publishing a proposal here for comment. Until then the maintainer's role is limited as that section says: decisions recorded with reasons, public comment, proposals declined in public with the reason, and no special standing for the maintainer's company in the core.
- **Rationale.** A standard held by one vendor asks every other party to trust that vendor. Stating the intent and what would start the move lets a reader hold the maintainer to it. Naming a body before one has agreed, or a date before the conditions exist, would be a claim that cannot be supported. Intention served: open and neutral.
- **Alternatives set aside.** Say nothing. Set aside: a reader would have to guess. Name a body or a date now. Set aside for the reason above. Start the move now. Set aside: with no second implementation and no outside contribution, a receiving body would have little to judge the work by; this is a judgment and is open to challenge.
- **Cost.** An intent is not a commitment with a date. The conditions are candidates and carry no thresholds. Until the move, the final decision on any proposal rests with one person.
- **Compatibility, specification, status.** None on any schema or record. `governance.md`, "Neutral home". Status: `editor ruling`.

### DD-56 A contribution is accepted under the licence of the repository with a sign-off

- **Context.** The repository stated no terms for a contribution. Its licence file also carried a header in front of the licence text, so that the file was not the standard text of the licence.
- **Decision.** A contribution is accepted under the Apache License, Version 2.0, the licence of the repository, and is published under it. Each commit carries a sign-off by which the contributor certifies the Developer Certificate of Origin, version 1.1, which is incorporated by reference. No other agreement is asked for. `governance.md`, "Contributor terms", quotes sections 3 and 5 of the licence, the patent grant and the terms of a submission, and says that it is not legal advice. `LICENSE` is the standard text of the licence, and the copyright line is kept unchanged in `NOTICE`.
- **Rationale.** These are the plainest terms under which a contributor knows what is given and every recipient gets the same rights. No party, the maintainer's company included, receives rights that others do not. In the editor's judgment such terms do not stand in the way of the move in DD-55. Intention served: open and neutral.
- **Alternatives set aside.** A contributor agreement that assigns or separately licenses rights to the maintainer's company. Set aside: it would give one company rights the others lack. No stated terms. Set aside: a contributor and a user would both be left unsure of their rights.
- **Cost.** The sign-off is checked by hand; no automated check is configured. A later home may ask for other terms. Nothing here is legal advice, and this register records no legal review of the terms.
- **Compatibility, specification, status.** None on any schema or record. `governance.md`, "Contributor terms"; `CONTRIBUTING.md`; `LICENSE`; `NOTICE`. Status: `editor ruling`.

### DD-57 A vendor profile is optional and outside the core and is marked as such

- **Context.** The repository holds the platform profile of the maintainer's company, published with v1.0.0 as proprietary, optional and outside the portable core. A reader who meets a company's profile in a repository that calls itself vendor neutral may fairly ask where it stands.
- **Decision.** `governance.md`, "Vendor profiles", states the rule: a vendor profile is optional and outside the portable core; no rule of the core and no claim of conformance to the core depends on one; it says at its top that it is one vendor's profile; it follows the profile approval rules; and any vendor may propose one on the same terms. The existing profile is marked at its top and where `README.md` lists it, and is kept as an example of a profile. Its file is not moved.
- **Rationale.** The profile shows how a profile is written and checked, which is useful to a reader who wants to write one. Marking it makes plain that it is not part of the standard. Intention served: open and neutral.
- **Alternatives set aside.** Remove the profile from the repository, or move it to a place for vendor profiles. Not done in this batch: the checker, the fixtures, the schema reference and the records of v1.0.0 refer to it by path, so either is a larger change that needs its own proposal. Leave it unmarked. Set aside: a reader could not tell its standing from the file.
- **Cost.** A company's profile remains inside a repository that calls itself vendor neutral, and the repository's checker still runs its checks together with those of the core. Whether vendor profiles should be kept here at all once SSOM has a neutral home is left open.
- **Compatibility, specification, status.** None on any schema or record. `governance.md`, "Vendor profiles"; the first lines of `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`; `README.md`. Status: `editor ruling`.

## K. The RFC-0004 draft, and open points from a first implementation of the release profile

DD-58 concerns the draft RFC-0004. In this part, H1 to H3 are sections of RFC-0004; its draft schemas are in `schemas/draft/rfc-0004/jsonschema/`, its fixtures in `conformance/draft/rfc-0004/fixtures/`, and its harness is `conformance/draft/rfc-0004/validate-draft.mjs`.

DD-59 to DD-65 are open points on the RFC-0003 draft. A first implementation of the origin-free release profile (P6) and of the storage binding (P5) met each of them. As with DD-33 and DD-34, none is repository evidence yet (DD-01). Where an entry says what that implementation does in the meantime, that is a provisional ruling of the implementation and not a decision of this register. Under "Decision", each entry therefore says "None yet" and then states the gap and the direction that is proposed for comment.

### DD-58 Operating history without origin, the episode and class templates are drafted as RFC-0004

- **Context.** DD-43, DD-44 and DD-45 listed three follow-ups as planned, with nothing drafted. An origin-free release carried readings and no record of what went wrong, what was done or whether it worked; nothing tied the records of one case together; and nothing said what an asset of a class is expected to have.
- **Decision.** The three are drafted as RFC-0004, with seven new schemas, 4 valid and 24 invalid fixtures, and a harness. The choices made in drafting are these. (1) Origin-free history is four closed forms over the existing Alarm, Failure Event, Action and Outcome records, and no new record kind. (2) Work is a closed Action and not a Work Execution. (3) Where the core Outcome requires a sentence, the origin-free form holds a governed code. (4) No origin-free Event is drafted. (5) An Episode is a new record that holds references and no copy of a record, and states how it was bounded, whether its membership is complete, and whether its outcome is known. (6) A class template is a new record that states an expectation and not a requirement: an absent expected Signal is reported and never makes an Asset invalid. (7) A template carries no properties and no limits.
- **Rationale.** (1) Reusing the core records keeps every released record a valid SSOM record, as in P6. (2) A Work Execution requires references to a request and a plan, which describe an organisation's process and would point at records that are never released. (3) This is the device P6 uses for the required display name of an Asset. (4) The core Event has a free type and a free description, and no rule yet says which events are about the asset. (5) A copy would be a second place where a reading can be corrected; the two stated facts are what a learner needs in order not to read absence as "nothing happened". (6) A plant that has no sensor has no Signal, and a requirement would invite an invented one. (7) A limit belongs to one installation, and published dictionaries already define properties (DD-14). Intention served: AI use.
- **Alternatives set aside.** Those recorded in RFC-0004, "Alternatives considered": release history as aggregates only; carry the case in an extension on a Failure Event; make an expected Signal a requirement; put expected Signals on the Asset Class record.
- **Cost.** The draft is ahead of any build, which DD-01 warns against: nothing has been built against these records. No shared vocabulary exists for alarm kinds, failure modes, kinds of work or outcomes, so the harness checks only the form of a code. None of the reserve options of P6 is extended to history records. Operating history adds facts that can be combined to trace a source, and no re-identification test has been run. No standard on failure data or alarm management was read. The harness is not part of the workflow that runs on a pull request.
- **Compatibility, specification, status.** None on v1.0.0 or on the RFC-0003 draft; every schema is new. RFC-0004, H1 to H3. This entry replaces DD-43, DD-44 and DD-45, whose text is kept. Status: `draft`.

### DD-59 The count of contributors to date is a floor where the releasing party keeps no record of who contributed

- **Context.** P6 rule B7 has every release group state the number of independent contributing parties in this release and to date (DD-38). Rule B2 has the manifest name no contributing party. A releasing party may go further than B2 and keep no record of who contributed once a release is made, so that its own store cannot be used to trace a released record back. Such a party cannot count distinct contributors across releases: it cannot tell whether a contributor to this release is one it counted before.
- **Decision.** None yet. The gap: B7 asks for an exact count that cannot be kept without remembering who contributed. A first implementation chose to forget, and states a floor in the field: the largest number of contributors to that group in any one release so far. Proposed for comment: the profile says that the count to date is "at least", or it says that a releasing party must keep a record of contributors for counting and how that record is protected.
- **Rationale.** Forgetting is the stronger protection, and a floor errs on the safe side: where the floor meets the party minimum of `group_threshold`, the true count meets it. The draft harness checks only that the count to date is not below the count of this release, and a floor satisfies that.
- **Alternatives set aside.** None is set aside; these are the options seen. Keep a one-way token for each contributor, for counting only: the count is exact, and the party then holds what DD-39 removes from a release, a token that groups by source. Drop the count to date: `group_threshold` could then act only on the count of one release.
- **Cost.** A floor understates. A group that the true count would let through may be generalised or withheld. A receiver cannot tell a floor from an exact count unless the manifest says which it is.
- **Compatibility, specification, status.** None on the core. Concerns P6 rule B7, `profile-origin-free-release-manifest.json` (`contributing_parties_to_date`) and DD-38. Status: `open point`.

### DD-60 The holding window is stated in whole days and should be a duration

- **Context.** The manifest states the holding window as `holding_window_days`, a whole number of at least 1. A window shorter than a day cannot be stated, and a window such as 36 hours can only be rounded. A first implementation that ran a window of under a day in a test had no truthful value to write. The draft also does not say which clock the window runs on: its harness measures from the event time of a reading, while an implementation can only hold a contribution from the time it arrives.
- **Decision.** None yet. Proposed for comment: the window is an ISO 8601 duration, as the persistence and clear delays of C5 already are, and the profile states that the window runs from arrival at the releasing party.
- **Rationale.** A duration states any window without rounding. Arrival is never earlier than the event time, so a window measured from arrival also satisfies a check that measures from the event time; the reverse does not hold for a reading that arrives late.
- **Alternatives set aside.** None is set aside. Keep whole days and allow 0: a test window could then be written, and would read as "no window".
- **Cost.** A change of field in a draft schema and in every P6 fixture. A check from arrival needs the arrival time, which rule B2 removes from a release, so the harness can keep checking only the weaker, event-time form.
- **Compatibility, specification, status.** None on the core. Concerns P6 rule B5 and `profile-origin-free-release-manifest.json` (`holding`). Status: `open point`.

### DD-61 The checker cannot be pointed at one release

- **Context.** The draft harness runs on the fixtures of the repository and on nothing else. `npm run check:record` checks one record against one published schema; it does not load the draft schemas and checks nothing that needs more than one record. A party that produces a release therefore cannot run the P6 checks on it without copying its files over a fixture or editing the harness.
- **Decision.** None yet. Proposed for comment: a command that takes one release, as a folder or a file, and runs the P6 checks of the draft harness on it unchanged, adding no rule of its own, in the manner of `check:record`.
- **Rationale.** DD-02 makes "stored as SSOM" a test and not a label. A test that only its author can run on only the author's examples does not serve an implementer.
- **Alternatives set aside.** None is set aside. Leave it to each implementer to adapt the harness: two implementers would then run two different checks.
- **Cost.** The harness is one script that exports nothing. P6 defines a release as a set of records and a manifest and no file layout, so a layout would have to be stated. The harness reads a release into memory, which does not suit a large one.
- **Compatibility, specification, status.** None. Concerns `conformance/draft/rfc-0003/validate-draft.mjs` (`validateOriginFreeRelease`) and `conformance/check-record.mjs`. Status: `open point`.

### DD-62 A release has no record of what a signal token stands for and the rule on stable tokens does not name signal tokens

- **Context.** A released Observation carries an asset token, a signal token and a metric. A release holds Asset, Relationship and Observation records and no Signal record. What a signal token stands for, that is which asset and which metric, can be learned only from the readings that carry it, and nothing checks that one signal token always appears with the same asset and the same metric. Rule B6 says a token is stable across releases "so the history of one asset can be followed"; it does not say that a signal token is stable.
- **Decision.** None yet. Proposed for comment: rule B6 names both asset tokens and signal tokens. And either a closed, origin-free Signal record is added (a token, the asset token, the metric, the value kind, the quantity kind and the unit), or the profile states and the harness checks that one signal token belongs to one asset and one metric throughout a release.
- **Rationale.** A receiver keys a series by the signal token. If the token changes between releases, a series is cut in two, and a correction cannot be matched to the reading it corrects (DD-63). An Episode of RFC-0004 names its readings by signal token and relies on the same thing.
- **Alternatives set aside.** None is set aside. Leave the key to the receiver, as asset token and metric together: it fails where one asset has two points of one metric, such as two bearings.
- **Cost.** A Signal record tells a receiver how many points an asset has, including points that have no reading in the release. That is a plant fact of the kind DD-37 keeps at base level, and it is one more fact that can be combined. With `label_renewal` applied, signal tokens would have to be renewed together with asset tokens.
- **Compatibility, specification, status.** None on the core. Concerns P6 rules B1 and B6 and `profile-origin-free-observation.json`. Status: `open point`.
- **Note added in the fifth batch (2026-12-03).** Building the Signal records behind a store sharpened this point. One measuring point can have several Signals over time: its description is replaced when its unit changes or when a person describes it later (DD-66 to DD-68). The draft does not say whether a signal token stands for the measuring point or for one description of it. If it stands for a description, a series is cut at every replacement, and a receiver cannot join the parts, because a release holds no record that ties a signal token to an asset and a metric. The proposal above is therefore made more exact: a signal token stands for the measuring point and stays the same when the description of the point is replaced, and rule B6 says so by name.

### DD-63 Which statement of a corrected reading is current across releases is not said

- **Context.** Inside one store a correction is a new record that names the one it corrects (DD-31). The closed Observation of P6 has no place for that lineage. The same reading, that is the same asset token, signal token, metric and event time, can reach a receiver in two releases with two values, and the draft does not say which is current.
- **Decision.** None yet. Proposed for comment, and the provisional ruling of a first implementation: the current statement is the one from the release with the latest `released_at`. The order of arrival only breaks a tie. A statement that arrives again in a release that is not newer changes nothing. Every statement is kept.
- **Rationale.** The first form of the ruling took the statement that arrived last. It let an old release, delivered again or delivered late, become current over its own correction. The release time is stated once by the releasing party and is the same for every receiver, so two receivers of the same releases reach the same answer whatever the order of delivery.
- **Alternatives set aside.** Order of arrival alone. Set aside by the implementation for the reason above. Carry a correction reference in the origin-free Observation. Not set aside: it is plainer, it needs a change to a closed schema, and it tells a receiver that a value was corrected, which the release time already implies.
- **Cost.** Two releases with one release time fall back to order of arrival, and two receivers may then differ. The rule rests on stable signal tokens (DD-62). With `label_renewal` applied, a correction cannot be recognised at all. The rule is not checked by any fixture.
- **Compatibility, specification, status.** None on the core. Concerns P6 and DD-31. Not in RFC-0003. Status: `open point`.
- **Note added in the fifth batch (2026-12-03).** The ruling stands unchanged. Stated as three rules a fixture could test: the statement from the release with the latest release time is current; the order of arrival decides only between releases with the same release time; and a statement that is delivered again, from a release that is not newer than the one that holds the current statement, is kept and does not become current. The third rule is the one an implementation is most likely to miss, because delivery again is ordinary in any transport that retries. The rule depends on the signal token standing for the measuring point (DD-62).

### DD-64 A reading with a registered unit and no exact conversion cannot be marked not comparable

- **Context.** DD-20 rules that a normalised value is written only where the conversion is exact, and that every other reading is stored as given and marked not comparable, with a reason. The draft binding (P5) stores no comparability on the row. Its projection derives it from the Signal: a reading is not comparable only where the Signal has no unit or no quantity kind, and the two reasons it can give are `unit_not_stated_by_source` and `no_quantity_kind_for_signal`. For a Signal that has a registered unit and a quantity kind, the projection requires a canonical unit and a conversion in the processing context, and fails without them. C8 likewise ties the non-comparable marker to a unit that was not stated.
- **Decision.** None yet. The gap: the case DD-20 creates, a registered unit with no exact conversion to the canonical unit, has no form in the binding. Proposed for comment: the projection gains a third case, in which a reading whose conversion is absent from the processing context is projected with its original measurement, no canonical measurement, and a comparability of false with a reason such as `no_exact_conversion`.
- **Rationale.** Without it an implementation that follows DD-20 must either leave such a reading out or convert with a factor it should not use. Neither is acceptable under RFC-0002 section 5.5.2.
- **Alternatives set aside.** None is set aside. Wait for canonical units and conversions in the registry (DD-46): it removes most cases and not those that depend on conditions, such as a standard gas volume.
- **Cost.** One more reason code, and a rule in the projection that depends on what the processing context holds, which has no schema (DD-34, point 5). This entry is distinct from DD-34 point 9, which concerns a unit outside the registry. The gap follows from reading `projectColumnarObservation` in the draft harness and has not been shown by a fixture.
- **Compatibility, specification, status.** None on the core. Concerns P5, C8 and DD-20. Status: `open point`.

### DD-65 Whole numbers beyond the exact range of a floating-point number and the written form of a time need a stated rule

- **Context.** DD-34 records two points for the binding: a 64-bit integer is not held exactly by the number column (point 3), and the text form of a time is not fixed although the record id contains the event time (point 4). Both reach further than the binding. A number in a JSON record is read by most parsers as a 64-bit floating-point number, which holds whole numbers exactly only up to 2^53, so a 64-bit counter or totaliser can change value on the way through a conforming reader. And the `date-time` format admits many spellings of one instant: `Z` or `+00:00`, any offset, any number of fractional digits. The event time is part of a computed record id (DD-31) and of the key by which a receiver recognises one reading in two releases (DD-63), so two producers that spell one instant differently produce two ids.
- **Decision.** None yet. Proposed for comment. For whole numbers: SSOM states the range in which a number value is exact, and says how a whole number outside it is carried, for example as a decimal string with a stated representation, with the source value kept as evidence. For times: SSOM states one written form for any time that enters an identifier or a key, in UTC and with a stated treatment of fractional seconds; other spellings stay valid in a record and are brought to that form before an id is computed or two times are compared.
- **Rationale.** A value that silently changes breaks RFC-0002 section 5.5.2, and an id that depends on spelling breaks "stored once" (DD-33, ruling 3). Both are cheap to state now and costly to repair after records exist.
- **Alternatives set aside.** None is set aside. Leave both to each implementation: two implementations would then disagree on ids and on large counter values, and neither would know.
- **Cost.** A number carried as a string burdens every consumer. A fixed number of fractional digits pads some sources and cuts others; the shortest exact form avoids both and is harder to specify. A rule on ids changes the ids of an implementation that has already computed them another way.
- **Compatibility, specification, status.** None on the core until a rule is proposed. Concerns C2 (counters), P5, DD-31 and DD-34 points 3 and 4. Status: `open point`.
- **Note added in the fifth batch (2026-12-03).** What a first implementation does in the meantime, as one worked answer and not as the proposed rule. Times: every time is written in UTC with `Z`; a time stated by the source carries exactly three fractional digits, and a time taken by the receiver exactly six. Whole numbers: a value outside the exact range is stored as the nearest floating-point number, with a stated reason on every row where the two differ, and the exact value stays in the evidence. The first shows that a fixed form is cheap to hold to. It also shows the cost named above: a source that states microseconds would be cut to milliseconds in the id. The precision of a written time now also decides where a replaced description ends (DD-68).

## L. Open points from a first build of the storage binding and of the Signal records behind it

DD-66 to DD-70 are open points on the RFC-0003 draft. A first implementation that stores readings in the binding of P5, with the Signal and Asset records behind them, met each of them while it was built and tested. As with part K, none is repository evidence yet (DD-01). Where an entry says what that implementation does in the meantime, that is a provisional ruling of the implementation and not a decision of this register. Under "Decision", each entry says "None yet" and then states the gap and the direction that is proposed for comment.

### What a first implementation found

The checks of the draft harness were run, unchanged, against stores written by real pipeline code: the stored rows and the context records behind them, read back and passed to the functions the harness uses on its own fixtures. The input was made up for the tests; no data from a real plant was used, and the limit stated in the RFC still holds. At the start of one day of building, the checks refused most of the stores. At the end of that day they refused none. What changed in between was the code that writes the stores. The checks found three kinds of fault.

1. **Two descriptions of one point in force at once.** A source point that got a new description, because its unit changed, or it was described by a person after its first readings, or a point first known by a number was later named, kept its earlier Signal with no end. See DD-66 and DD-68.
2. **A reading dated before its description.** A Signal was given the time of its creation as its start, and the readings it describes carry the earlier time that the source stated. See DD-67.
3. **Touching periods counted as overlap.** Once a replaced Signal was given an end equal to the start of its replacement, the harness still refused the pair, because it includes both ends of a period. See DD-68.

Each fault was in records that passed their schemas one at a time. Each was found only by a check that reads several records together. That is the case DD-02 makes for a test in place of a label, and the case DD-61 makes for a checker that an implementer can point at a store. Another way a first store failed, an asset with no shared class from which nothing could be released, is in DD-69.

### DD-66 A reading that does not fit its Signal is a stored row with no value and a stated reason and no second Signal is made

- **Context.** C3 gives one source point one Signal at a time. A source can still send, on a point that has a description, a value that the description cannot hold: a text on a numeric point, or a text that the state set of the Signal does not list. DD-33, ruling 9, allowed one provisional Signal per kind of value beside the described Signal, and recorded that this did not agree with C3.
- **Decision.** None yet. The provisional ruling of a first implementation, which replaces ruling 9 of DD-33: such a reading is a row under the Signal its point has, with no value and a stated reason. The value as the source gave it stays in the evidence (DD-32). The row is counted. No second Signal is made, nothing is dropped and nothing is guessed. Proposed for comment: the draft says where a value that does not fit its Signal belongs, and publishes a reason code for it; C2 allows a reading with no value under a published reason, and not only under `bad` or `missing` quality; and the projection of such a row states that the value is kept in evidence, in place of describing an absent value as a numeric one.
- **Rationale.** Two Signals for one point are two descriptions in force at once, the first fault listed above. Dropping the reading breaks the count of what the source sent. Keeping the row under the one Signal keeps the series whole, and a mapping accepted later can give the earlier rows their values as corrections (DD-31).
- **Alternatives set aside.** A second, provisional Signal for the values that do not fit. Tried, and set aside by the implementation for the reason above. Keep such a value only in the evidence, with no row. Set aside: the evidence would then hold an accepted reading that the rows lack (DD-32). A text column on the row. Not set aside: it is DD-34, point 1; it would hold a text and not a byte string or a structured value.
- **Cost.** A row with no value holds nothing a reading sent again can be compared with (DD-70, point 3). The disagreement between ruling 1 of DD-33 and C2 remains, and now covers more rows. A reader must not take such a row for a missing sample: the source sent a value, and the row cannot hold it.
- **Compatibility, specification, status.** None on the core. Concerns C2, C3, C10, P5, and DD-33, rulings 1 and 9. Not in RFC-0003. Status: `open point`.

### DD-67 The validity of a Signal starts at the stated time of its earliest reading and the start may move earlier and never later

- **Context.** The draft harness refuses a reading whose event time lies outside the validity of its Signal (C3). A Signal for a point never seen before (DD-24) is made when its first reading arrives, and a first implementation gave it that moment as its start. A reading carries the time the source stated, which is earlier than its arrival: by milliseconds for a live reading, by hours for one that a source held back during an outage and sent later. Such readings lay before the start of their own Signal. The same happens to a Signal that a person describes after readings of its point are stored, and to a reading that arrives late with an earlier stated time than any before it. The draft does not say what the start of a Signal means, and a stored Signal record is never edited (DD-33, ruling 8).
- **Decision.** None yet. The provisional ruling of a first implementation has three parts. (1) The validity of a Signal for a point never seen before starts at the stated time of the earliest reading stored for the point, and not at its arrival. (2) When a reading with an earlier stated time arrives later, the start moves back to that time. This is the one change to a stored Signal that is allowed besides marking it as replaced: the start moves earlier and never later, the change is recorded with when and why, and no row of readings is rewritten. (3) A person who describes a point may state when the description starts to hold. Without a stated start it is the stated time of the earliest reading already stored for the point, or else the time of the description. Proposed for comment: C3 says what the start of a Signal's validity means, and either names "the start moves earlier" as a permitted change or says how the same fact is recorded without changing the record.
- **Rationale.** A reading must never lie outside the validity of its own Signal; otherwise a conforming store is refused by the check, or the reading has to be left out. The time of arrival is a fact about the receiver and not about the plant. The start may move only earlier because a later start would put stored readings outside the Signal.
- **Alternatives set aside.** None is set aside; these are the options seen. Leave the start of a provisional Signal unstated: the harness then reads it as unbounded, which claims that the description held before anything was seen, and the question returns when the Signal is replaced. Make a new Signal for each earlier reading: one point would have several descriptions, which is the first fault listed above.
- **Cost.** This is a change to a record the draft treats as never edited, and a reader that holds a copy of the Signal holds the old start. The rule trusts the clock of the source: a source that states a time far in the past moves the start far back, and no bound is proposed. Where the point has an earlier Signal that was replaced, the start cannot move back past the end of that Signal (DD-68), and what then happens to the reading is not decided. No fixture shows the rule.
- **Compatibility, specification, status.** None on the core. Concerns C3, C10, `signal.json` (`state_lineage`) and the check behind the fixture `signal-binding-bundle-observation-outside-signal-validity.json`. Not in RFC-0003. Status: `open point`.

### DD-68 Which end of a validity period is open is not said and a description that ends where its replacement starts counts as overlap

- **Context.** A change of meaning makes a new Signal that follows the old one (C3). The plain way to write that is: the old Signal ends at a time, and the new one starts at that same time. Neither the released text nor the draft says whether `valid_to` is the last instant of a period or the first instant after it. Both harnesses include both ends: two periods overlap when each starts at or before the end of the other, and a reading belongs to a Signal when its event time is at or after the start and at or before the end. Two periods that touch are therefore refused as an overlap, and a reading stated at exactly the shared instant belongs to both descriptions.
- **Decision.** None yet. The provisional ruling of a first implementation: a replaced Signal ends at the last millisecond before its replacement starts; marking it as replaced and setting that end are one act; and the end is never moved later afterwards. Proposed for comment: SSOM states, for every pair of `valid_from` and `valid_to`, that a period includes its start and excludes its end, and the harnesses follow. A replaced description then ends exactly where its replacement starts, with no overlap and no gap.
- **Rationale.** Two descriptions of one measuring point must never hold at the same time, and no reading should fall between them. With both ends included, the only way to meet the first is to leave a gap of one step of time, and the size of that step depends on the precision of a written time, which is not fixed (DD-65). The `date-time` format allows finer fractions than a millisecond, so a reading stated inside that last millisecond belongs to neither description. A period that excludes its end has neither problem.
- **Alternatives set aside.** None is set aside. Keep both ends included and state one precision for every time, so that "one step before" has a meaning: it settles the gap and adds a rule that every producer must round to. Include the end and exclude the start: it settles the overlap equally and is the less common reading.
- **Cost.** The meaning of `valid_to` would be stated for the released schemas as well as for the draft, and the released harness makes the same comparison, so this is more than an editorial change: a check of v1.0 would change its answer for periods that touch. Records already written with an end one millisecond early would carry a gap of one millisecond under the proposed reading. No standard on temporal periods was read for this entry.
- **Compatibility, specification, status.** To be assessed. Under the proposed reading the published harness would accept periods that touch, which it refuses today, and would refuse a record dated at exactly the end of the period it refers to, which it accepts today. Whether a published fixture depends on either has not been checked. Concerns C3, identifier assignments, relationships and every other record with `valid_from` and `valid_to`; `intervalsOverlap` in both harnesses. Status: `open point`.

### DD-69 Make, model and exact version are plant facts, the shared class is a word from an accepted list, and the form of an exact version is not stated

- **Context.** P6, rule B4, keeps the make, the model and the exact version of an asset in a release, and every released asset belongs to a release group that names an asset class. A first implementation of the releasing side read a store written by real pipeline code and could release nothing from it: the assets carried the source's own words for what they are, and no shared class, make, model or version. Nothing in the draft says where those facts come from or who may state them. Separately, the closed Asset of P6 allows the value of an attribute to be a number or a lower-case word of letters, digits and underscores. An exact version as makers write one, such as `2.9.4`, is neither, so the fact that B4 keeps cannot be written. Opening the value to any text would let through a build string or a serial number that identifies one unit, which the profile exists to keep out.
- **Decision.** None yet. The provisional ruling of a first implementation: an Asset holds, beside the source's own words, which are kept exactly (DD-19), an optional shared class and an optional make, model and exact version. The shared class is a word from an accepted list and is never guessed; where it is empty the class is "not stated" and the asset is not released. Make, model and version are recorded as the owner of the asset states them. All four are plant facts and not identity. A person states them, singly or in a list of points; a change is recorded and rewrites no stored reading; and they are held once, with the Asset, and are not copied onto readings. Proposed for comment: the profile states the form an exact version may take, wide enough for real versions (numerals separated by dots, a short suffix) and too narrow for an identifying string, for example by a bounded length and a small alphabet; and it says where the accepted list of classes is kept.
- **Rationale.** A guessed class puts an asset's readings into the wrong release group, and a receiver cannot detect it. The version is among the facts that learning across organisations most needs, since behaviour changes with it. A rule on the form of a version is the only place where the two aims of the profile, keep the plant facts and remove the origin, meet in one field.
- **Alternatives set aside.** Let a machine assign the class from the source's words. Set aside by the implementation: a machine may propose and a named person accepts (DD-25). Copy the facts onto every reading. Set aside by the implementation: two places can drift apart. Allow any text as a version: not acceptable for the reason in the context.
- **Cost.** An asset whose class nobody has stated contributes nothing, so a first release from a new store can be empty. No shared register of asset classes or of equipment models exists in this repository (RFC-0003, C10, "Open points"). A pattern cannot tell a version from a short serial number; only the counts of a release group (DD-38) guard against a version that a single unit carries.
- **Compatibility, specification, status.** None on the core. Concerns P6 rule B4, `profile-origin-free-asset.json` (the value of an attribute), `profile-origin-free-release-manifest.json` (`version_detail`) and the attribute `model_version`. Status: `open point`.

### DD-70 Further gaps in the storage binding found while building and testing

- **Context.** DD-34 lists twelve gaps found by reading the draft binding. Building and testing against it found eight more. They are recorded in the same way, each with what the first implementation does in the meantime.
- **Decision.** None yet. The open points are:
  1. **A state the source sends as text.** An entry of a state set has a state, a source value and a description. Where the source sends the text `RUN` for the state `running`, nothing in the entry says so, and the projection cannot say that the source's own value was a text. The implementation adds the source's text to the entry, which the schema permits as an unknown property, and stores the code.
  2. **A point the source names only by a number.** Some protocols announce a name with a number once and then send the number alone. DD-33, ruling 6, keeps such a reading as a provisional point. When the name is learned, the number is a second identifier of the same point, for a period. The Signal schema can express that; the draft does not say that an identifier assignment may be an alias with a validity period, or that a reading may be bound through any assignment in force. See DD-34, point 7.
  3. **A row with no value cannot be compared with a reading sent again.** "The same value again is the same record" can be decided from a stored row only where the row holds the value. For a text, a byte string or a structured value the row is empty (DD-66). The implementation remembers such values while it runs; after a restart, a reading sent again is stored as a correction with the same empty columns. A digest of the value kept in evidence, on the row, would settle it.
  4. **A reason set has no rule for order or identity.** Two writers that give the same reasons in a different order, or under different keys, produce context that cannot be merged. The implementation fixes the order and derives the key from the ordered list. See DD-34, point 5.
  5. **An Asset must state a lifecycle state and has no word for "not known".** A placeholder Asset for a source device that nobody has identified has no known state. The implementation writes `not_stated`, the word the draft already uses for a unit.
  6. **The row has no place for the unit a source states on a reading.** Some sources state the unit with every reading. The binding holds a unit once, on the Signal. A unit stated later than the first reading, or changed, therefore forces a new Signal for the same point, and a reading that states a unit other than the unit of its Signal cannot say so in its own columns. The implementation makes a new Signal that follows the old one, stores a reading whose unit differs with a reason and with no normalised value, and keeps the stated unit recoverable from the evidence.
  7. **How a unit in the source's own words is written is not said.** The draft says an unknown term is kept and not guessed (DD-19, DD-24). It does not say which vocabulary a unit such as `widgets/min` belongs to, or what its code is, so two builders will write it in two ways. The implementation writes the text as the code, under a vocabulary named for the source system, with no quantity kind, and never matches it to a registered code by spelling alone.
  8. **The projection drops the unit of a state Signal.** A boolean is stored as a state (DD-34, point 2). Where a source states a unit on such a point, the projection writes "not applicable" whatever the Signal holds.
- **Rationale.** As for DD-34: a gap stated early costs a reviewer less than one found after acceptance. Each point was met by code that had to choose, and two implementers who choose differently produce stores that cannot be merged.
- **Alternatives set aside.** None. Each point names what one implementation does, and none of those choices is proposed as the rule.
- **Cost.** Points 1, 4, 5, 7 and 8 can be checked by reading the draft schemas and the harness. Points 2, 3 and 6 depend on the behaviour of a source and of a running writer, and no fixture shows them. Point 6 multiplies Signals for a source that changes its unit often; the implementation bounds how many it will make for one point, and the draft has no such bound.
- **Compatibility, specification, status.** None. They concern P5, C1, C3, C8 and C10. Status: `open point`.

## Changing this register

This register is a living record. It is updated in batches as the design and the build of SSOM continue, and each batch is one dated line in the revision history below.

- An entry is never erased.
- An entry that changes is marked "Replaced by DD-nn" and keeps its text. The entry that replaces it states what changed and why.
- An entry that is withdrawn is marked as withdrawn, with the reason, and keeps its text.
- An id is never reused. The same holds for the rows of part H.
- A plain error of fact or of reference is corrected in place, and the revision history names the entry that was corrected.

A comment on a decision is made through the issue and pull-request process in `governance.md`, against RFC-0003 or against this file. When the maintainers accept, change or decline a proposal, its entries here are updated with the outcome and the reason, and an accepted semantic direction ends in an RFC update, an ADR, or both.

## Revision history

- 2026-12-03. First issue. The statement of what SSOM is intended to be; the index of ADR-0001 to ADR-0003; entries DD-01 to DD-50; rows S-01 to S-90.
- 2026-12-03. Second batch. Added part I with DD-51, the schema identifier base, released as SSOM Core v1.0.1, and DD-52, an open point on the `urn:ssom:` prefix. The meaning of the status `released` is widened from v1.0.0 to any release of SSOM Core. A convention is added that statements about v1.0.0 hold for v1.0.1. Two lines are added to "What the repository does not specify". No earlier entry is changed.
- 2026-12-03. Third batch. Added part J with DD-53 to DD-57: the public comment period, the standing of the release, the intent to move to a neutral body and what would start the move, contributor terms, and the standing of vendor profiles. The meaning of the status `editor ruling` is widened to cover rulings on the conduct of the project. No earlier entry is changed.
- 2026-12-03. Fourth batch. Added part K with DD-58 to DD-65. DD-58 records that the follow-ups DD-43, DD-44 and DD-45 are drafted as RFC-0004; those three rows are marked as replaced by DD-58 and keep their text. DD-59 to DD-65 are seven open points on the RFC-0003 draft that a first implementation of the release profile and the storage binding met: the count of contributors to date, the form of the holding window, a checker for one release, the signal token, the current statement of a corrected reading across releases, a registered unit with no exact conversion, and large whole numbers and the written form of a time. A study paper, `docs/opentelemetry-and-ssom.md`, works out DD-47 to DD-49 and gives the planned item DD-50 its first content; DD-50 stays `planned` and no entry is added for the paper.
- 2026-12-03. Fifth batch. Added part L with DD-66 to DD-70 and a short account, "What a first implementation found". The five entries are open points on the RFC-0003 draft from a first build of the storage binding and of the Signal and Asset records behind it: a reading that does not fit its Signal, when the validity of a Signal starts, which end of a validity period is open, the shared class, make, model and exact version of an asset, and eight further gaps in the binding. A dated note is added to DD-33, DD-34, DD-62, DD-63 and DD-65; the earlier text of each is kept. Ruling 9 of DD-33 is replaced by DD-66 and ruling 3 of DD-33 is tightened; DD-33 as a whole is not replaced.
