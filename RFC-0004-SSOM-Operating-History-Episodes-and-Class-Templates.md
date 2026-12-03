# RFC-0004: SSOM Operating History, Episodes and Class Templates

- **Status:** DRAFT. Not part of the standard. Open for comment. A first draft: less tested than RFC-0003, and nothing in it has been built against.
- **Category:** Standards Track
- **Intended Version:** not assigned. Every change is written as an additive change of the kind RFC-0002 section 9 allows in a minor release. Versioning is the maintainers' step.
- **Created:** 2026-12
- **Updates:** RFC-0002, if accepted
- **Depends on:** RFC-0003 (C3, C10 and P6), which is itself a draft
- **License:** Apache-2.0

## Abstract

RFC-0003 lets a party release readings onward with nothing that names or locates their source. Readings alone say how a machine behaved. They do not say what went wrong, what was done about it, or whether it worked. This RFC drafts the three follow-ups that the design decision register lists as planned work (DD-43, DD-44 and DD-45):

1. **Operating history without origin.** Closed forms of four existing records, Alarm, Failure Event, Action and Outcome, that say what happened to a kind of asset and never who owns it or where it is.
2. **The episode.** One new record that bounds a stretch of an asset's life and names the readings, alarms, failures, work and outcome that belong together, so that the stretch can be studied as one case.
3. **Class templates.** One new record that states, for an asset class, the Signals an asset of the class is expected to have, the unit each is compared in, and the Relationships it is expected to have.

Each part states the problem, the proposed records, what is deliberately left out, and its open questions. Each comes with draft schemas, valid and invalid fixtures, and a harness that can be run.

## Status of this document and where the draft material lives

Nothing in this RFC changes the released schemas, registry, fixtures, checklists or harness, and nothing in it changes the draft material of RFC-0003. Every schema here is new.

| Material | Location |
|---|---|
| Draft schemas (seven, all new) | `schemas/draft/rfc-0004/jsonschema/` |
| Draft fixtures, valid (4) and invalid (24) | `conformance/draft/rfc-0004/fixtures/valid/`, `conformance/draft/rfc-0004/fixtures/invalid/` |
| Draft harness | `conformance/draft/rfc-0004/validate-draft.mjs`, run with `npm run validate:draft:rfc-0004` |

The schemas are loaded on top of the published schemas and the RFC-0003 overlay; `schemas/draft/rfc-0004/README.md` states the rule. Fixtures carry the placeholder version label `1.1.0-draft`, as in RFC-0003. The label assigns no version.

Fixture names are given without their directory. Function names are functions of the draft harness.

## Limits of this draft

- **Every example is hand-built.** One invented case is used throughout: a motor whose bearing vibration rises, an alarm, a failure, a bearing replacement, and a check afterwards. Nothing has been run on data from a real plant, and nothing has been built against these records.
- **No shared vocabulary exists for the codes.** The origin-free forms replace sentences with governed codes for kinds of alarm, failure modes, kinds of work and outcomes. No such shared vocabulary exists yet. The fixtures use an invented one (`example-failure-vocabulary`). The harness checks that a code has the form of a code. It cannot check that the code is a shared term.
- **No standard was read for this draft.** ISO 14224, ISA-18.2 and IEC 62682 are sold and were not read. No statement of alignment with them is made here. The register (DD-08) records that the release's earlier claims about the first two were lowered to what is shown.
- **The limits of RFC-0003 P6 carry over.** No legal claim is made. Removing identifying fields does not by itself prevent tracing by combination, and operating history adds facts that can be combined. No re-identification test has been run.
- **Nothing has had outside review.**
- **Validation is structural.** The harness checks schemas and stated rules on fixtures.

## Index of proposals

| Id | Proposal | Kind | Depends on |
|---|---|---|---|
| H1 | Operating history in an origin-free release | profile (extends RFC-0003 P6); no core schema change | RFC-0003 P6, C10 |
| H2 | Episode | core model (one new record), and a closed form for an origin-free release | none for the record; H1 and P6 for the closed form |
| H3 | Asset class template | core model (one new record) | RFC-0003 C1, C2, C3 |

A proposal can be accepted or declined on its own, apart from the dependencies named.

---

## H1. Operating history in an origin-free release

**Kind of change:** domain profile. No core schema change.

### The problem

An origin-free release (RFC-0003 P6) carries Asset, Relationship and Observation records. P6 names the gap itself: alarms, events, failures, work and outcomes are not drafted in origin-free form. A receiver can therefore see that vibration rose on a model of motor. It cannot see that an alarm was raised, that a bearing had failed, that the bearing was replaced, or that the replacement worked. Comparing how a kind of equipment fails and what repairs it, across operators, needs those facts.

The core records for these facts hold much that points at a source or is not about the asset at all: who acknowledged an alarm, who did the work, the number of a work order, a note in the words of the plant, parts, labour, cost, lost production. An origin-free form must have no place for any of it.

### Proposed records

Four closed profile schemas. Each one requires the core record of the same kind to hold as well, and then rejects every property it does not list, in the way the P6 Observation does. Every record is therefore a valid SSOM record.

| Profile schema | Over the core record | What it keeps | What it has no place for |
|---|---|---|---|
| `profile-origin-free-alarm.json` | Alarm | asset token, alarm kind (code), state, raised and cleared times, priority, how it was derived, the reading that raised it, the limit type, value, unit and persistence | acknowledgement and shelving history, suppression context, source payload, operating mode text, risk text, a rationalisation reference |
| `profile-origin-free-failure-event.json` | Failure Event | asset token, failure mode, mechanism and cause as governed terms, status, time, kind and duration of the interruption, evidence | a production loss, a cost, a name or description on a term |
| `profile-origin-free-action.json` | Action | asset token, kind of work (code), status, time, what the work answered | who did the work, a note, parts, labour, a work request, a work plan, a warranty |
| `profile-origin-free-outcome.json` | Outcome | asset token, the work it follows, the intended and the observed result as a code with an optional metric, number and unit, the result class, time, evidence, confidence | a sentence, a cost, a commercial result, a person |

The rules, which continue the numbering of P6 for this extension:

**B8. Same release, same tokens.** A history record names an asset of the same release by its token. Every record it refers to (a reading, an alarm, a failure, work) is in the same release. A history record names its release as its source authority and carries its own token as its source reference and lineage.

**B9. Release time in place of transport times.** As in P6 rule B2, the required receive, ingest and processing times carry the release time. The event time is the true time.

**B10. The holding window applies.** A history record is released only after the holding window stated in the manifest has passed since its event time. For an alarm this holds for the cleared time as well.

**B11. Codes in place of sentences.** The core Outcome requires a `description` of what was intended and what was observed. In the origin-free form that field holds a governed code of the shared vocabulary. This is the device P6 uses where a core record requires a field the release must not fill freely: the required display name of an Asset holds its token.

**B12. Shared vocabulary only.** P6 rule B3 applies to alarm kinds, failure modes, mechanisms and causes, kinds of work, and outcome codes.

**Work is a closed Action and not a Work Execution.** The core has two records for work done: Action, and Work Execution, which specialises it. Work Execution requires a reference to a work request and to a work plan, and Work Outcome requires references to a verification. Those records describe how an organisation plans and approves work. They are not what happened to the asset, and a reference to a record that is never released resolves nowhere. The origin-free form is therefore drawn over Action and Outcome, and the kind of work is a governed code.

### Draft artifacts

- `schemas/draft/rfc-0004/jsonschema/profile-origin-free-alarm.json`, `profile-origin-free-failure-event.json`, `profile-origin-free-action.json`, `profile-origin-free-outcome.json`
- `conformance/draft/rfc-0004/validate-draft.mjs` (`validateOriginFreeHistoryRelease`)

### Examples and validation

- valid: `origin-free-history-release-motor-bearing-failure-and-repair.json`. Its manifest, assets and relationships are those of the P6 base-level fixture. It adds four readings of bearing vibration, one alarm, one failure event, one piece of work, one outcome, and the episode of H2.
- invalid, a field with no place in the record (5): `origin-free-history-alarm-with-acknowledging-operator.json`, `origin-free-history-work-names-who-did-it.json`, `origin-free-history-work-carries-a-work-request.json`, `origin-free-history-outcome-described-in-a-sentence.json`, `origin-free-history-failure-states-a-production-loss.json`
- invalid, a rule broken (5): `origin-free-history-failure-of-an-asset-outside-the-release.json`, `origin-free-history-work-answers-a-record-outside-the-release.json`, `origin-free-history-alarm-keeps-a-transport-time.json`, `origin-free-history-work-inside-the-holding-window.json`, `origin-free-history-record-of-another-release.json`

What validation cannot check: that a code is a shared term; that a code carries no name in disguise; that the true time of a failure does not equal a public event. The last is the concern of the P6 reserve option `time_grid_and_shift`, which this draft does not yet extend to history records.

### What is deliberately left out

- **Event.** The core Event has a free `event_type` and a free description, and the draft has no rule for which events are about the asset. A change of state is already released as a state reading.
- **Acknowledgement, shelving and suppression of an alarm.** They describe how an operator and a control room behaved as much as how the asset did.
- **Parts, labour, cost, lost production and warranty.** They are commercial facts about the source.
- **Work request, work plan, work verification, diagnostic, prognostic, recommendation and decision.** They describe an organisation's process and judgment.
- **The manifest.** No field is added to the P6 release manifest. The release groups and counts of P6 are about assets, and that is unchanged.
- **The reserve options.** None of the seven P6 reserve options is extended to history records. A release that applies `time_grid_and_shift`, `label_renewal` or `group_threshold` and carries history records is not covered by this draft.

### Open questions

1. A failure mode that only one operator has ever recorded can point at that operator, as a rare model can. Should the manifest state, for each failure mode and kind of work, the number of contributing parties, as it does for each release group?
2. Is an exact event time safe for a failure? A failure that stopped a public service may have been reported with its time. Should a history record be released on a coarser time than a reading by default?
3. Should the acknowledgement of an alarm be kept as a time with no person? It tells a learner how long an alarm stood unanswered, and it also describes the conduct of a control room.
4. Is the closed Action enough for work, or should a closed Work Execution be drafted with the request and the plan released as well?
5. Who governs the shared vocabulary of failure modes and kinds of work, and should it refer to a published taxonomy? The draft cannot answer this without reading standards that are sold.
6. Is the code in the place of the outcome's `description` acceptable, or should the core make that field optional when a code is given? The second is plainer and relaxes a v1.0 rule.

---

## H2. Episode

**Kind of change:** core model (one new record), and one closed profile schema for an origin-free release.

### The problem

A reading is most useful beside what happened and what was done. The records exist: Observations, Alarms, Failure Events, Actions and an Outcome. They refer to each other in places, and nothing says "these belong to one case, which began here and ended there". A person or a model that wants to learn from a failure has to rebuild the case by guessing at a window and joining on the asset. Two people will rebuild it differently, and neither can tell whether an alarm is absent because none was raised or because none was supplied.

### Proposed record

`episode.json`, a new record. An Episode holds references and never a copy of a record.

| Field | Meaning |
|---|---|
| `subject_ref`, `related_subject_refs` | The Asset whose life the stretch belongs to, and other Assets whose records may be members. |
| `episode_type` | A governed code for the kind of stretch, for example a failure and its repair. |
| `start_time`, `end_time` | The two ends. |
| `boundary` | The governed rule that set the ends, and optionally the member record that marks each end. |
| `members` | `signal_refs` (the readings of these Signals between the two ends; they are not listed one by one), `observation_refs` (single readings named on their own), `alarm_refs`, `event_refs`, `failure_event_refs`, `action_refs`. |
| `membership_state` | `complete`, `partial` or `not_assessed`. |
| `outcome_state`, `outcome_ref` | `known` with the Outcome named, `not_yet_known`, or `not_recorded`. |
| `assembly` | Whether a stated rule or a named person or team put the episode together, and when. |
| `state_lineage`, `provenance` | As on other records. A wrong episode is replaced and not edited. |

The rules:

1. `start_time` is before `end_time`.
2. Every member is supplied, is about the subject or a related subject, and has its time between the two ends. For an Alarm the time is when it was raised, for a Failure Event when it occurred, for an Action when it was executed.
3. A related subject is joined to the subject by a Relationship.
4. When `outcome_state` is `known`, the Outcome is named, is assessed between the two ends, and, where it names the work it follows, that work is a member. In every other state no Outcome is named.
5. A boundary reference is a member or the Outcome.
6. `complete` is a statement that can be checked: every Alarm, Failure Event and Action known for the subject and the related subjects between the two ends is a member. A reader may then take the absence of a record to mean that none was recorded.

An episode adds no fact about the plant. It is a statement by its assembler that these records form one case, and `assembly` and `provenance` say whose statement it is.

**In an origin-free release.** `profile-origin-free-episode.json` is the closed form. Every reference is a token of the same release, the episode kind and the boundary rule are codes, `assembly` keeps only the method and carries the release time, and the holding window is measured from the end of the episode. The form has no place for `event_refs`, because H1 drafts no origin-free Event.

### Draft artifacts

- `schemas/draft/rfc-0004/jsonschema/episode.json`, `profile-origin-free-episode.json`
- `conformance/draft/rfc-0004/validate-draft.mjs` (`ensureEpisodeSemantics`, `validateEpisodeBundle`)

### Examples and validation

- valid: `episode-bundle-motor-bearing-failure-and-repair.json` (inside one organisation, with ordinary identifiers; it spans a motor and the pump it drives), `episode-bundle-work-done-outcome-not-yet-known.json`, and the episode in `origin-free-history-release-motor-bearing-failure-and-repair.json`
- invalid (8): `episode-bundle-ends-before-it-starts.json`, `episode-bundle-work-done-after-the-end.json`, `episode-bundle-alarm-of-an-unrelated-asset.json`, `episode-bundle-member-not-in-the-bundle.json`, `episode-bundle-outcome-known-without-an-outcome.json`, `episode-bundle-outcome-of-work-outside-the-episode.json`, `episode-bundle-complete-membership-omits-an-alarm.json`, `episode-bundle-related-asset-without-a-relationship.json`

The check of rule 6 runs against the records in the bundle. It cannot know of a record that was never supplied.

### What is deliberately left out

- **A copy of any record.** An episode that carried its readings would be a second place where a reading can be corrected.
- **A label for learning.** The episode names its Outcome and its Failure Event. It does not say which of them a model should predict.
- **Features, summaries and statistics** of the readings in the window. They are Derived Assertions and can refer to the episode.
- **Nesting and overlap rules.** Whether an episode may contain another, or two of one kind may overlap for one asset, is not decided.
- **Readings from before the start.** A learner often wants a baseline. The draft leaves that to the choice of `start_time` under the boundary rule.
- **Operational context.** The batch, the product or the operating mode in force (RFC-0003 C7) is not a member in this draft.
- **A model as assembler.** `assembly.method` is a rule or a person.

### Open questions

1. Is an episode a record of the core, as drafted, or a profile for one use? It is not a truth state in the sense of RFC-0002, and it is not evidence.
2. Should the boundary rules be a governed vocabulary with definitions, so that two assemblers who name the same rule produce the same window? Without that, episodes of one kind from two sources are not comparable.
3. Should an Outcome assessed after the end be allowed? A repair is often judged weeks later. The draft requires the Outcome inside the window, which pushes the end out.
4. Is `complete` membership too strong a statement to make about alarms? An assembler knows the alarms it was given.
5. Where an episode spans related assets, should it name the Relationships that join them, so that the structure is fixed as it was at the time?
6. May a model propose an episode, with a person accepting it, as RFC-0003 C10 allows for a vocabulary mapping?

---

## H3. Asset class template

**Kind of change:** core model (one new record).

### The problem

The core has an Asset Class record: a class has a scheme and a code. It says nothing about what an asset of the class is expected to have. Two organisations that both describe a centrifugal pump therefore choose different sets of points, different names for the same point and different units. A consumer cannot tell a pump that has no suction pressure sensor from a pump whose suction pressure was not mapped, and cannot say in advance which readings a comparison across pumps may rely on.

### Proposed record

`asset-class-template.json`, a new record.

| Field | Meaning |
|---|---|
| `asset_class_ref` | The Asset Class the template is for. |
| `template_version`, `template_status` | A template is `proposed` until a named person or team accepts it, then `accepted` or `deprecated`. A changed template is a new version. |
| `expected_signals` | For each: the `metric`, the `value_kind` and optional `signal_role` (RFC-0003 C2), the `quantity_kind` and the `unit` in which values are compared across assets of the class, and whether the Signal is `expected` or `optional`. |
| `expected_relationships` | For each: a canonical relationship term, which end the asset of the class is, the class at the other end, and whether it is `expected` or `optional`. |

The rules:

1. A metric is listed once.
2. A measured Signal states a quantity kind and a unit, and the unit is a unit of that quantity kind in the registry (RFC-0003 C1). A state Signal states neither.
3. A relationship term is a canonical term of the relationship registry.
4. **A template states an expectation and not a requirement.** An Asset is never invalid for lacking an expected Signal or Relationship. A plant that has no sensor has no Signal, and saying so is true. The absence is reported as a gap.
5. A Signal of an asset of the class that uses a metric of the template has the value kind and the quantity kind the template states. Its own engineering unit may differ: the source's unit is kept, and the template's unit is the one values are converted to for comparison.
6. A Signal whose metric is not in the template is allowed, and is reported as outside the template.

`expected` means that an asset of the class normally has the Signal and its absence is worth reporting. `optional` means that the Signal is named so that those who have it use one name and one unit.

### Draft artifacts

- `schemas/draft/rfc-0004/jsonschema/asset-class-template.json`
- `conformance/draft/rfc-0004/validate-draft.mjs` (`ensureClassTemplateSemantics`, `reportAgainstTemplate`, `validateClassTemplateBundle`)

### Examples and validation

- valid: `class-template-bundle-centrifugal-pump-with-one-gap.json`. An invented template for an invented pump class lists five Signals and one Relationship. The pump in the bundle has two of the three expected Signals, in a unit other than the template's, and one Signal outside the template. The harness computes the report and compares it with the one the fixture states: one expected Signal absent, one Signal outside the template, no expected Relationship absent.
- invalid (6): `class-template-bundle-unit-not-of-the-quantity-kind.json`, `class-template-bundle-metric-listed-twice.json`, `class-template-bundle-state-signal-with-a-unit.json`, `class-template-bundle-signal-of-another-quantity-kind.json`, `class-template-bundle-template-for-a-class-not-supplied.json`, `class-template-bundle-gap-not-reported.json`

The template in the fixture is an example of the mechanism. It is not a proposed template for pumps, and this RFC proposes no template for any class.

### What is deliberately left out

- **Properties.** The nameplate attributes expected of a class are not drafted. RFC-0003 C6 refers to published dictionaries for them, and a template should refer to those and not restate them.
- **Limits.** An alarm limit belongs to one installation and its duty. A template that carried limits would be read as engineering advice.
- **Sampling rates and accuracy.**
- **Inheritance.** A class may have a parent class. Whether a template inherits from the template of the parent is not decided.
- **Model templates.** A template for an equipment model, which would be narrower than a class, is not drafted.
- **Any actual template.** Writing the template of a real class needs people who run that class of equipment.
- **A report record.** The report of an asset against a template is computed by the harness. It is not drafted as a record.

### Open questions

1. Who writes and accepts a template? The acceptance step of RFC-0003 C10 is the natural home, and that step has an interim holder only (DD-28).
2. The register plans a canonical unit for each quantity kind in the registry (DD-46). Once that exists, is the unit on a template redundant, or may a class compare in a unit other than the canonical one?
3. Are two levels, `expected` and `optional`, enough? A third level, for a Signal without which the asset cannot be compared at all, was considered and not drafted.
4. Should the report of an asset against a template be a record, so that a gap is stated and kept as data completeness is in RFC-0003 P3?
5. Should a template refer to published class definitions where they exist, and which were read? None was read for this draft.
6. Should a release group of an origin-free release name the template its assets were described against?

---

## Compatibility

None on SSOM Core v1.0.0 or v1.0.1, and none on the RFC-0003 draft. H1 adds profile schemas only; every profile record is a valid core record. H2 and H3 each add one new record kind and change no existing record. A v1.0 consumer that does not know the new records is unaffected.

## Alternatives considered

- **Release history as aggregates only** (failure counts and rates for each model). It needs no profile and remains available. It cannot tie a failure to the readings before it, which is the purpose of H2.
- **Carry the case in an extension block on a Failure Event** in place of an Episode record. Rejected: the meaning would be in a convention, and an episode with no failure, such as a start-up, would have no home.
- **Make an expected Signal a requirement on the Asset.** Rejected: it would make a true description of a plant invalid, and would invite an invented Signal to pass the check.
- **Put expected Signals on the Asset Class record itself.** Not taken: a class is a term, and what is expected of it changes more often than the term does. A separate record can be versioned and replaced on its own.

## Changelog entry

If accepted, the entry belongs under a new draft heading in `CHANGELOG.md`. This RFC adds a pointer there and no release entry.

## Third-party material

None. No text, table or code list of any standard is reproduced. Every code in the fixtures is invented.
