# RFC-0003: the ten open questions, written out for comment

RFC-0003 ends with ten open questions for reviewers. This page writes each one out so that it can be discussed on its own. Each section below is the text of one discussion thread: a title, the question as the RFC asks it, why it matters, the options seen so far, and where it is in the RFC.

The threads are opened as issues in this repository when the comment period begins, one issue for each question, and each issue carries the text below. To comment, find the issue with the same title and reply there. If you do not find it, open a new issue with the "Comment on an RFC section" form and name the question. [CONTRIBUTING.md](../CONTRIBUTING.md) gives the comment period and says what happens to a comment.

The options listed are those the draft or the register names, and in some cases the plain alternatives the question implies. They are not a closed list, and none is a recommendation unless the text says so. An answer that rejects the question is a useful answer.

## Question 1

**Title:** RFC-0003 Q1: Is the cut between core and profile right?

**The question.** Are the sixteen proposals the right cut between core and profile? In particular, should the hierarchy level (C6) and the suppression kinds (C5) be profiles?

**Why it matters.** The draft puts into the core what any industry needs in order to read a value, and into a profile what one domain or one use needs. A field in the core is something every implementer has to understand. A field in a profile is something only those who claim the profile have to understand. Two items sit near the line: the hierarchy level on a Functional Location, whose one listed scheme comes from a single family of standards, and the kinds of alarm suppression, whose terms come from the process industries.

**Options seen.**

- Leave both in the core as optional fields, as drafted.
- Move the hierarchy level to a domain profile.
- Move the suppression kinds to a domain profile.
- A different cut altogether. Say which proposal you would move, and why.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 1. [Index of proposals](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#index-of-proposals); [C5](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c5-limits-timed-rules-and-suppression-kinds), "Semantic change", rule 6; [C6](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c6-attribute-assertions-and-references-to-published-dictionaries-and-hierarchies), "Semantic change", rule 6. Register: [DD-05](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-05-ten-core-additions-and-six-profiles-and-every-change-additive).

## Question 2

**Title:** RFC-0003 Q2: Should the quantity kind `concentration` be split?

**The question.** `concentration` is one v1.0 quantity kind and several kinds in QUDT. Should it be split, and how is a v1.0 record then read (C1)?

**Why it matters.** The units registered for `concentration` are a mass per volume (`mg.L-1`) and fractions (`%`, `[ppm]`, `[ppb]`). QUDT separates these kinds, and its own `Concentration` is amount of substance per volume, which fits none of the registered units. Two readings of the kind `concentration` can therefore be values that should not be compared. `concentration` is a term of the released v1.0, so a split changes how an existing record is read.

**Options seen.**

- Keep one kind and rely on the unit to tell the cases apart, as v1.0 does.
- Split it into several kinds, and state how a v1.0 record that says `concentration` is read afterwards.
- Keep `concentration` and add narrower kinds beside it.
- The draft does not choose. The registry records that there is no QUDT match and says why.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 2. [C1](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c1-quantity-kind-and-unit-registry), "Findings of the reference check" and "Open points". Register: [DD-09](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-09-units-rest-on-ucum-codes-with-qudt-identifiers-beside-the-registry-keys).

## Question 3

**Title:** RFC-0003 Q3: Where should the reference conditions of a standard or normal gas volume be carried?

**The question.** Where should the reference conditions of a standard or normal gas volume be carried (C1)?

**Why it matters.** A standard or normal volume is a volume stated at a reference temperature and pressure, and those differ between industries and countries. No unit code system carries them. Two flows in what looks like the same unit are comparable only when both state their reference conditions. The draft proposes no field for them.

**Options seen.**

- On the Signal, as part of what the signal measures.
- On the unit entry of the registry, with one unit entry for each set of reference conditions.
- On each Observation.
- The draft proposes none of these. It says only that such a volume is comparable when the Signal states its reference conditions.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 3. [C1](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c1-quantity-kind-and-unit-registry), "Findings of the reference check" and "Open points".

## Question 4

**Title:** RFC-0003 Q4: Should v1.0's rule that a shelved alarm has an end time be relaxed for one-shot shelving?

**The question.** SSOM v1.0 requires an end time on a shelved alarm, and a one-shot shelving has none until the alarm clears. Should the v1.0 rule be relaxed (C5)?

**Why it matters.** The draft names the kinds of suppression, among them `shelved_one_shot`. A one-shot shelving ends when the alarm next clears, so while it is open it has no end time. v1.0 requires an end time on every suppressed or shelved alarm. A faithful record of an open one-shot shelving is therefore not a valid v1.0 record. The draft does not relax the rule, because a published negative test record depends on it.

**Options seen.**

- Keep the v1.0 rule as it is. An open one-shot shelving then has no valid v1.0 record until it ends.
- Relax the rule for `shelved_one_shot` only. This changes a rule of the released core.
- Relax it for every kind and require the end time when the suppression ends.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 4. [C5](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c5-limits-timed-rules-and-suppression-kinds), "Known gap". Register: [DD-13](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-13-limits-and-timed-rules-and-suppression-kinds-are-named-fields).

## Question 5

**Title:** RFC-0003 Q5: May a `close`, `broader` or `narrower` mapping make values comparable across organisations?

**The question.** May an accepted `close`, `broader` or `narrower` mapping make values comparable across organisations, or only `exact` (C10)?

**Why it matters.** In the draft, a local term is given a governed meaning by a mapping to a registered term, and an accepted mapping says how far it makes values comparable. If only `exact` mappings count, fewer values can be compared across organisations and each comparison is safe. If looser mappings count, more values can be compared and some comparisons will be between things that are not quite the same. The draft does not decide; its examples accept `narrower` for a model revision.

**Options seen.**

- Only `exact`.
- `exact` and `narrower`, since a narrower term is still an instance of the registered one.
- Any accepted mapping, with the relation carried on every value so that a reader can filter.
- Different answers for different kinds of term: units, metrics, asset classes, equipment models.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 5. [C10](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c10-vocabulary-growth-provisional-terms-mappings-as-evidence-governed-acceptance), "Semantic change", items 2 to 4, and "Open points". Register: [DD-26](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-26-acceptance-has-two-levels).

## Question 6

**Title:** RFC-0003 Q6: Who should hold the shared vocabulary authority, and how often may the registry be released?

**The question.** Is the interim shared vocabulary authority proposed in C10 acceptable, which group should take the role over, and how often may the registry be released?

**Why it matters.** A mapping that reaches across organisations has to be accepted by someone, and the shared registry has to be released by someone. No standards group exists for SSOM. The draft names its proposer as the interim holder of that role and says the role passes to a group when one exists. The register says plainly that one proposer holding the role sits uneasily with vendor neutrality. A new quantity kind also needs a new registry version, and the draft does not say how often the registry may be released or whether a consumer must accept a newer version than the one it was built against.

**Options seen.**

- Accept the interim arrangement as drafted, with a stated condition that ends it.
- Leave the shared level without an authority until a group exists. No value could then be made comparable across organisations.
- Name the kind of group that should take the role. Say which, and why it would accept it.
- For releases: a fixed rhythm, release on need, or additive releases that a consumer may ignore.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 6. [C10](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#c10-vocabulary-growth-provisional-terms-mappings-as-evidence-governed-acceptance), "Two rules this RFC proposes", rule 2, and "Open points". Register: [DD-28](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-28-an-interim-shared-vocabulary-authority-is-named). The repository's `governance.md` states the intent to move SSOM to a neutral body.

## Question 7

**Title:** RFC-0003 Q7: Readers who hold the sold standards: please confirm or correct the statements marked as recalled

**The question.** The terms taken from ISA-18.2, ISA-88, ISA-95, IEC 81346, IEC 61850, IEC 61970, ISO 13374 and ISO 14224 are recalled or reached through a public model that cites them. Reviewers who hold those texts are asked to confirm or correct each statement marked as recalled.

**Why it matters.** The draft reads only what is public. Where a standard's text is sold, the draft relies on a public model or schema that cites it, or on recollection, and says which. A term that is recalled may be wrong. Of the 75 rows of the draft crosswalk, 7 are marked `recalled, to be verified`. One wrong term in an alarm or failure vocabulary would mislead every reader who trusts the mapping.

**Options seen.**

- For each statement you can check: confirm it, or give the correct term and, where the licence of the text allows, the clause number. Please do not paste text from a sold standard.
- Say where a mapping should be weaker than stated, for example `requires_profile` in place of `maps_to`.
- Say where a public source exists that the draft did not find.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 7. [Supporting artifact: standards crosswalk with a stated basis](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#supporting-artifact-standards-crosswalk-with-a-stated-basis); the file `docs/standards-crosswalk-matrix-rfc-0003-draft.json`, rows whose limitation begins "Basis: recalled, to be verified"; the "Alignment with published models" and "Sources" parts of each proposal.

## Question 8

**Title:** RFC-0003 Q8: Is project, validate, extract, compare the right conformance test for other bindings?

**The question.** Is the conformance test of the columnar binding (project, validate, extract, compare) the right test for other bindings (P5)?

**Why it matters.** SSOM prescribes no storage format, so the draft defines when a store may say its rows are SSOM Observations: every row projects to a valid Observation, the row extracted back from that Observation equals the stored row, and projecting again gives the same Observation. The test is shown on five hand-built rows and on 2,000 rows of a synthetic sample. It covers Observations only, and its cost on a large store is not measured. The draft suggests the same test would apply to a message binding such as Protobuf or Avro, and does not show it.

**Options seen.**

- Yes, the same four steps for every binding.
- Yes for stores, and a different test for message bindings.
- No. Say what the test misses, or what it demands that a sound binding cannot meet.
- It needs to cover record kinds other than Observation before the question can be answered.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 8. [P5](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#p5-columnar-binding), including "Alternatives considered". Register: [DD-02](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-02-stored-as-ssom-is-a-test-and-not-a-label).

## Question 9

**Title:** RFC-0003 Q9: Is the cut between the base level and the reserve level of the origin-free profile right, and what settings are enough?

**The question.** Is the cut between the base level and the reserve level of P6 right? For each reserve option, what setting is enough? Is there a formal guarantee that fits long, correlated engineering time series?

**Why it matters.** Profile P6 governs what a party that receives contributed records may release onward. Its base level removes what names the source and keeps the plant facts. Its reserve level is seven separately declared options, each of which removes or blurs one kind of plant fact. Removing identifying fields does not by itself prevent tracing by combination. Every number in the draft is a placeholder, no re-identification test has been run, the profile makes no legal claim, and it offers no formal guarantee.

**Options seen.**

- The cut is right as drafted.
- One or more reserve options belong in the base level. Say which, and what risk it answers.
- For each reserve option, a setting you would defend, with the reasoning or a reference.
- A formal guarantee that is known to hold for long, correlated time series at a usefulness an engineer would accept. The draft knows of none and does not draft one.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 9. [P6](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#p6-origin-free-release-profile), "Conformance levels", "Base level", "Reserve level" and "Alternatives considered"; and "Limits of this draft" near the top of the RFC. Register: [DD-41](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-41-settings-are-placeholders-and-a-re-identification-test-is-an-option-with-an-independent-tester) and [DD-42](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/docs/design-decision-register.md#dd-42-random-noise-and-a-formal-privacy-guarantee-are-not-drafted).

## Question 10

**Title:** RFC-0003 Q10: Should the core have a state "original measurement withheld by the releasing party"?

**The question.** Should a core state "original measurement withheld by the releasing party" replace the way P6 fills the required original-measurement block when the reserve option `rounding_and_source_measurement_removal` is applied?

**Why it matters.** v1.0 requires every Observation with a normalised value to carry the value and unit as the source gave them. Under one reserve option of P6 the releasing party removes exactly that. To keep the record valid, the draft fills the required block with the released value, unit and time, and the draft checker checks that they are equal. The record stays valid and the block says nothing about the source, but a reader has to know the release manifest to see that the block is not the source's.

**Options seen.**

- Keep the draft's approach. No rule of v1.0 changes.
- Add a core state that says the original measurement was withheld by the releasing party. It says the same thing more plainly and relaxes a v1.0 rule.
- Another way to mark the block on the record itself.

**Where it is.** RFC-0003, [Open questions for reviewers](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#open-questions-for-reviewers), question 10. [P6](https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM/blob/main/RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md#p6-origin-free-release-profile), "Reserve level", the paragraph after the table of options.
