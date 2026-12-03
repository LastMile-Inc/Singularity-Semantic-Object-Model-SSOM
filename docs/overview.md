# SSOM in ten minutes

This page is for a data engineer or a standards reader who has ten minutes. It says what SSOM is, shows one example with the actual records, says plainly what has and has not been shown, and ends with three commands that let you check it.

## What SSOM is

SSOM, the Standardized Semantic Object Model, is a set of record definitions for industrial operations data. It defines what an asset, a reading, an alarm, a statement worked out from readings, a piece of work and its result must each carry so that another party can read them without asking the sender what they mean. The definitions are JSON Schemas, with a specification (RFC-0002), test records and a checker that runs.

Three ideas run through all of it.

- **One identity for the thing.** An asset has one SSOM identity that is never reused. Tags, serial numbers and node ids are identifiers assigned to it for a period, by a named authority.
- **Every value keeps its origin.** A reading carries the value and unit as the source gave them, the normalised value, the conversion between them, its quality, its source and its times.
- **Kinds of statement stay apart.** A measurement, a claim made by a source system, a value worked out by a rule, a conclusion, a forecast, a recommendation, a decision and the result of work are different kinds of record. The output of a model is never stored as a measurement.

## What SSOM is not

- It is not a protocol or a transport. It does not replace OPC UA, MQTT, Sparkplug, Modbus or any other.
- It does not control anything. It defines no command to a plant, a controller or a safety system.
- It does not replace the standards it refers to. [Why SSOM](why-ssom.md) says how it relates to each.
- It prescribes no database, cloud provider or product.
- It is not certified, endorsed or adopted by any body. It is new, it has one maintainer, and no outside party has reviewed it yet. That review is what the [comment period](../CONTRIBUTING.md) asks for.

## The record kinds and how they relate

```mermaid
flowchart TD
  A["Asset<br/>identity, identifiers over time, class, model, location, relationships"]
  O["Observation<br/>a reading with unit, quality, source and times"]
  S["Source Assertion<br/>what a source system says is so"]
  E["Event, Alarm, State Transition<br/>something happened, or needs attention"]
  D["Derived Assertion, Inference, Prediction<br/>worked out from evidence, each its own kind"]
  R["Recommendation, Decision"]
  W["Work Request, Work Plan, Work Execution, Work Verification"]
  WO["Work Outcome<br/>did the work achieve what was intended"]
  O -->|is about| A
  S -->|is about| A
  E -->|is about| A
  O -->|can raise| E
  O -->|evidence for| D
  S -->|evidence for| D
  D -->|evidence for| R
  E -->|evidence for| R
  R -->|leads to| W
  W -->|judged by| WO
  O -->|later readings judge| WO
```

Read it from the top. Everything is about an Asset. Observations and Source Assertions are evidence. Events and Alarms record that something happened. Derived Assertions, Inferences and Predictions are worked out from evidence and name the evidence they used. A Recommendation and a Decision lead to work, and a Work Outcome says, from later readings, whether the work did what was intended.

There are more kinds than the diagram shows: asset class, equipment model, functional location, operational boundary, relationship, condition, failure mode, failure event, identity lifecycle event and others. [docs/schema-reference-v1.0.md](schema-reference-v1.0.md) lists them all.

## One example: pump P-101

The repository's test records include one pump followed through its life. The file is [`conformance/fixtures/v0.9/valid/integrated-bundle-pump-p101-lifecycle.json`](../conformance/fixtures/v0.9/valid/integrated-bundle-pump-p101-lifecycle.json). Each block below is an excerpt of a record in that file: the field names and values are the file's, and fields are left out for length. The example is hand-built. It is not data from a plant. The records state `"ssom_version": "0.9.0"` because the file was written for v0.9, the model that v1.0 released without adding record kinds; the file is part of the release's checks.

**1. A source value becomes an Observation.** A monitoring service reports the pump's bearing vibration as 0.33 in/s. The Observation keeps that value and unit, adds the normalised value, and says how one was turned into the other and when the reading arrived.

```json
{
  "record_id": "urn:ssom:record:p101-vibration-inps-20260629t091500z",
  "semantic_truth_state": "observation",
  "subject_ref": "urn:ssom:asset:pump-p101-v1",
  "metric": "bearing_vibration_velocity_rms",
  "event_time": "2026-06-29T09:15:00Z",
  "quality": { "status": "good", "validation_status": "valid", "score": 0.95 },
  "original_measurement": { "source_value": 0.33, "source_unit": { "unit_code": "IN_PER_S", "vocabulary_id": "ucum-compatible", "symbol": "in/s", "dimension": "vibration_velocity" } },
  "canonical_measurement": { "quantity_kind": "vibration_velocity", "canonical_value": 8.382 },
  "conversion_lineage": { "formula_reference": "in_per_s * 25.4", "conversion_method": "deterministic_unit_conversion" },
  "temporal_integrity": { "event_time": "2026-06-29T09:15:00Z", "receive_time": "2026-06-29T09:16:10Z", "delivery_classification": "late_arrival" }
}
```

**2. Two sources disagree, and both are kept.** The controller says the pump is running normally. The monitoring service says a bearing is suspect. Each is a Source Assertion, and both carry the same `contradiction_group`. Neither is overwritten.

```json
{
  "assertion_id": "urn:ssom:assertion:p101-plc-running-normal",
  "semantic_truth_state": "source_assertion",
  "asserted_property": "operational_state",
  "asserted_value": "running_normal",
  "asserted_by": "PLC-17",
  "contradiction_group": "p101-health-20260629"
}
```

```json
{
  "assertion_id": "urn:ssom:assertion:p101-oem-degraded",
  "semantic_truth_state": "source_assertion",
  "asserted_property": "pump_health_state",
  "asserted_value": "bearing_degradation_suspected",
  "asserted_by": "OEM Condition Monitor",
  "contradiction_group": "p101-health-20260629"
}
```

**3. A statement is worked out, and says from what.** A rule compares the readings with the baseline. The result is a Derived Assertion. It is not a measurement, and it names its evidence. An Inference (`probable_bearing_degradation`) and a Prediction (a failure probability of 0.46 within 14 days) follow in the same file, each as its own kind of record with its own evidence.

```json
{
  "assertion_id": "urn:ssom:assertion:p101-vibration-trend-velocity",
  "semantic_truth_state": "derived_assertion",
  "asserted_property": "vibration_trend_state",
  "asserted_value": "sustained_above_baseline",
  "derivation_method": "cross_source_velocity_normalization_trend_rule",
  "evidence_refs": [
    "urn:ssom:record:p101-vibration-mmps-20260629t090000z",
    "urn:ssom:record:p101-vibration-inps-20260629t091500z",
    "urn:ssom:assertion:p101-oem-degraded"
  ]
}
```

**4. Work is recommended, decided, done and verified.** A Recommendation, a Decision (`approved`), a Work Request, a Work Plan and a Work Execution follow, each pointing to the one before. Then a Work Verification says the function was restored, on the evidence of a reading of 4.6 mm/s taken after the work.

```json
{
  "verification_id": "urn:ssom:work-verification:p101-bearing-postwork",
  "work_execution_ref": "urn:ssom:action:p101-bearing-work-completed",
  "verification_status": "verified",
  "restoration_status": "restored",
  "evidence_refs": ["urn:ssom:record:p101-vibration-mmps-postwork-20260629t154500z"]
}
```

**5. The outcome is judged later, and it is not what the work order said.** Four days on, vibration is back at 8.9 mm/s. The Work Outcome records that the completed and verified work did not hold.

```json
{
  "outcome_id": "urn:ssom:outcome:p101-bearing-work-outcome",
  "semantic_truth_state": "outcome",
  "work_execution_ref": "urn:ssom:action:p101-bearing-work-completed",
  "outcome_disposition": "ineffective",
  "intended_outcome": { "description": "Reduce vibration RMS below 5.0 mm/s and sustain improved reliability.", "target_metric": "bearing_vibration_velocity_rms", "target_value": 5.0, "unit": "mm/s" },
  "observed_outcome": { "description": "Vibration fell immediately after work but recurrence within days showed no sustained reliability improvement.", "result_class": "mixed", "measured_metric": "bearing_vibration_velocity_rms", "measured_value": 8.9, "unit": "mm/s" }
}
```

**6. The pump is replaced, the tag is reused, and the history stays with the right machine.** The new pump takes the tag `P-101` and the same location. It gets a new SSOM identity. The tag is assigned to the old pump until `2026-07-04T11:59:59Z` and to the new one from `2026-07-04T12:00:00Z`, so every record above still belongs to the pump it was about.

```json
{
  "event_id": "urn:ssom:identity-event:p101-replacement-20260704",
  "event_type": "replacement",
  "subject_refs": ["urn:ssom:asset:pump-p101-v1"],
  "resulting_asset_refs": ["urn:ssom:asset:pump-p101-v2"],
  "affected_identifier_values": ["P-101", "Plant-2/Area-B/Unit-14"],
  "effective_time": "2026-07-04T12:00:00Z"
}
```

**An alarm.** The pump file carries no Alarm record. The alarm kind is shown by another test record, [`conformance/fixtures/v0.8/valid/event-alarm-bundle-high-temperature-threshold.json`](../conformance/fixtures/v0.8/valid/event-alarm-bundle-high-temperature-threshold.json), about a furnace. The Alarm names its asset and the Observation that crossed the limit, and keeps the state as the source system named it beside the governed state.

```json
{
  "alarm_id": "urn:ssom:alarm:furnace01-high-temperature",
  "semantic_truth_state": "alarm",
  "subject_ref": "urn:ssom:asset:furnace-01",
  "alarm_state": "active",
  "derivation_type": "observation_threshold_breach",
  "observation_ref": "urn:ssom:record:furnace01-discharge-temperature-high",
  "lifecycle": { "canonical_alarm_state": "active", "original_source_alarm_state": "HI_ACTIVE" }
}
```

## What is released, what is draft, and what has been shown

| | Standing |
|---|---|
| **SSOM Core v1.0.1** | Released. It is the first public release line (v1.0.0, then a patch that corrected the schema addresses). It is self-assessed by the maintainer and open for public review. Compatibility follows RFC-0002 section 9. Stability commitments are to be confirmed after the comment period. |
| **RFC-0003** | Draft. It is not part of the standard. It proposes sixteen additions for telemetry and is open for comment. |

| Question | Answer | Check |
|---|---|---|
| Do the published schemas, test records and stated rules agree with one another? | Yes. 102 checks pass. | `npm run validate` |
| Do the draft additions agree with one another, and does every v1.0 record still pass under them? | Yes. 151 checks pass. | `npm run validate:draft` |
| Does each published schema have an identifier equal to the address it is served at? | Yes. The build fails otherwise. | `npm run site:build` |
| Is any test record data from a real plant? | No. Every one is hand-built. | RFC-0003, "Limits of this draft" |
| Has anyone outside reviewed it? | No. The papers under `docs/reviews/` are the maintainer's own assessments. | The first line of each paper |
| Is there an independent implementation? | No. The register records one by the proposer, outside this repository, whose results are not evidence here until published in a form others can re-run. | [Register](design-decision-register.md), DD-01 |
| Is it shown to work at scale? | No. The draft storage binding was measured on synthetic samples only. | The RFC-0003 review, storage section |
| Does it conform to, or stand in for, any other standard? | No such claim is made. Alignment is stated row by row with what was read; 7 of the 75 draft rows rest on recollection of texts that are sold and were not read. | `docs/standards-crosswalk-matrix-rfc-0003-draft.json` |

## Check it yourself in three commands

You need Git and Node.js 22, the version the repository's own workflow uses.

```sh
git clone https://github.com/LastMile-Inc/Standardized-Semantic-Object-Model-SSOM.git && cd Standardized-Semantic-Object-Model-SSOM
npm ci
npm run validate
```

The last command prints the 102 checks that passed, or stops at the first that failed. `npm run validate:draft` does the same for the draft, with 151.

## Check one record of your own

Put one record in a JSON file and name the schema it should satisfy:

```sh
npm run check:record -- observation my-reading.json
npm run check:record -- --list
```

The first command checks the file against the published `observation` schema. The second lists the 48 schema names. What the command checks, exactly:

- the record against the published JSON Schema of that name;
- for an Observation, the measurement checks that the checker applies to a single Observation: the unit and the quantity kind must agree, and a normalised value needs a known unit.

What it does not check:

- any rule that needs more than one record: identifier reuse over time, contradiction and correction, relationship rules, alarm transitions, the chain from work to outcome, and the profiles. The checker applies those to the repository's test records only;
- units outside the short list the v1.0 checker knows. An Observation with a normalised value in another unit fails the measurement step. That is a limit of the checker, and RFC-0003 proposes a unit registry in its place;
- the RFC-0003 draft schemas.

A pass is not a conformance claim. `governance.md` says what a conformance claim needs.

## Where to go next

- [Why SSOM, and how it relates to the standards you already use](why-ssom.md)
- [How to comment](../CONTRIBUTING.md), and until when
- [RFC-0002](../RFC-0002-SSOM-Core-Operational-Context-and-Conformance.md), the specification of the release
- [RFC-0003](../RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md), the draft, with ten open questions for reviewers at its end
- [Design decision register](design-decision-register.md): what was decided, why, and what was set aside
