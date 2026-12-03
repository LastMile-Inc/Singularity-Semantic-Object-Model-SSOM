# SSOM RFC-0003 Telemetry Coverage And Standards Alignment Review

**Self-assessment.** This paper is a self-assessment by the maintainer, prepared with automated assistance. It is not an independent audit.

- Date: 2026-12-03
- Repository: `LastMile-Inc/Standardized-Semantic-Object-Model-SSOM`
- Baseline reviewed: `SSOM Core v1.0.0` as published on `main`
- Draft reviewed: `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md` and the draft material it names
- Later note, added with SSOM Core v1.0.1: after this review was written, the patch release `SSOM Core v1.0.1` changed the `$id` line of each published schema and of each draft schema to the base `https://openssom.org/schema/`. Nothing else in a schema changed, both harnesses give the same results with the same text, and the statements in this review about v1.0.0 hold for v1.0.1. Where this review says the published schemas are unchanged, it means unchanged by the draft.

## Review scope

This review records how SSOM v1.0.0 was tested against the kinds of data industrial telemetry produces, what held, what did not, what RFC-0003 proposes in answer, and what has not been shown.

This review is non-normative. It introduces no change to the v1.0.0 release surface. The published schemas, registry, fixtures, checklists, and validation harness are unchanged, and RFC-0003 is a draft that is not part of the standard.

It covers five things:

1. the coverage test: twenty-one data patterns, the typical measurements of thirteen industries, and six source protocols;
2. the standards alignment: which published model each proposal follows, and on what basis each statement about a standard rests;
3. the storage analysis: a columnar binding and its size on a synthetic sample;
4. the vocabulary growth mechanism; and
5. the origin-free contribution analysis: the classes of tracing risk, the controls, and what the controls cost.

## How to reproduce every figure

All commands are run from the repository root. Node 22 is what the repository workflow uses.

```sh
npm ci
npm run validate            # section "Validation results": 102 results, the v1.0.0 baseline
npm run validate:draft      # section "Validation results": 151 results under the draft overlay
npm run examples:rfc-0003   # sections "Coverage by data pattern" and "Coverage by industry"
```

`npm run examples:rfc-0003` prints both coverage tables for the published harness and for the draft harness, and compares them with `conformance/draft/rfc-0003/examples/expected-results.json`. Add `-- --verbose` to print every check.

The remaining figures need tools outside the repository's own dependencies.

```sh
# Section "Storage analysis" (Python 3 with pyarrow and zstandard; about one minute)
python3 -m pip install -r conformance/draft/rfc-0003/measurements/requirements.txt
python3 conformance/draft/rfc-0003/measurements/storage-size.py
node conformance/draft/rfc-0003/measurements/check-binding-sample.mjs

# Section "What the controls cost" (Node only)
node conformance/draft/rfc-0003/measurements/release-group-cost.mjs

# Section "Units": the draft registry against UCUM and QUDT
npm install --no-save @lhncbc/ucum-lhc@8.0.1
Q=https://raw.githubusercontent.com/qudt/qudt-public-repo/930f0476ca7dbf5703bb7586d0426f640582ab77/src/main/rdf/vocab
curl -L -o ../qudt-units.ttl         $Q/unit/VOCAB_QUDT-UNITS-ALL.ttl
curl -L -o ../qudt-quantitykinds.ttl $Q/quantitykinds/VOCAB_QUDT-QUANTITY-KINDS-ALL.ttl
node conformance/draft/rfc-0003/measurements/verify-unit-references.mjs ../qudt-units.ttl ../qudt-quantitykinds.ttl
```

The recorded results of the runs quoted here are in `conformance/draft/rfc-0003/examples/expected-results.json` and, under `conformance/draft/rfc-0003/measurements/`, `storage-results-recorded.json`, `release-group-cost-expected.json`, and `unit-reference-verification.json`. The storage figures depend on the versions of pyarrow and zstandard; the recorded file names the versions used.

The crosswalk counts in the section "Standards alignment" are checked by `npm run validate:draft` (its last two results) and can be read from `docs/standards-crosswalk-matrix-rfc-0003-draft.json`.

## Limits of this review

These limits apply to every statement below.

- **Every example is hand-built.** The pattern examples, the industry measurement list, the draft fixtures, and the measurement samples were written or generated for this review. The industry list is a judgement and is published in full so that it can be challenged.
- **Nothing has been run on real plant data.** No producer or consumer implementation of any proposal exists in this repository. Validation is structural: schemas and stated invariants on fixtures.
- **The control numbers are placeholders.** The holding window and the settings of the reserve options of the origin-free profile (the party minimum, the largest share, the time grid, the shift range, the resolution, the label window, the structure size) show the mechanism. No value is recommended, and nothing here shows what value is enough.
- **Nothing has had outside review.** No standards body, vendor, operator, or independent tester has reviewed the proposals, the crosswalk, or the profiles.
- **No legal claim is made.** Neither the de-identified nor the origin-free profile claims that a release is "anonymised" under any law. Removing identifying fields does not by itself prevent tracing by combination; the reserve options of the origin-free profile exist for that. No re-identification test has been run.
- **Sold standards were not read.** Where the text of a standard is sold, it was not read and is not quoted. Every statement about a standard is marked with its basis, and the statements that are recalled and to be verified are listed for reviewers who hold the texts.
- **The coverage figure after the draft is by construction.** The draft unit registry was written after the industry measurement list, so the share of measurements it covers is a check that the registry was written as intended. It is not evidence about measurements outside the list.

## Executive summary

**What holds in v1.0.0.** Five of the twenty-one data patterns hold as published: an alarm with a start and an end, quality flags and bad or substituted values, late and corrected data, a manual or laboratory reading, and a change of relationship. Replacement of an asset under a reused tag also holds. OPC UA context has a named home for nearly everything the protocol supplies.

**What does not hold.** Four patterns have no named field for their meaning: a counter that resets or rolls over, report-by-exception with a deadband, a waveform or spectrum, and batch or lot context. Twelve patterns are accepted but carry an essential part of their meaning in a free string, in the untyped `value`, or in an ungoverned convention, so two careful implementers would produce different records.

**The comparable set is small.** Of 161 measurements judged typical across thirteen industries, 44 (27 %) can be stored as a comparable measurement under the published harness. For 49 the quantity kind is in the schema enumeration and the harness has no unit for it. For 68 the quantity kind is not in the schema.

**What RFC-0003 proposes.** Sixteen additions: ten to the core model and six profiles. Each is additive. Under the draft overlay every v1.0.0 result is unchanged, and 156 of the 161 measurements become comparable; the other five are states and positions, which the draft carries by other means.

**Standards alignment.** A draft crosswalk covers 28 standards areas with 75 mappings. Each states its basis: 62 rest on a public file that was read, 6 on a public page of the body, and 7 are recalled and to be verified. Two claims published with v1.0.0 could not be shown: the ISO 14224 failure-code mapping and the ISA-18.2 alarm-state mapping.

**What is not shown.** No proposal has been exercised on real data or by a second implementer. The origin-free profile is a structural gate with two conformance levels; it does not establish that a release cannot be traced, and its reserve options carry placeholder numbers.

## Method

### The checker

Every example is run through the repository's own validation code. The example runner (`conformance/draft/rfc-0003/examples/run-coverage.mjs`) builds itself at run time from the harness file, so the schema loading and every validation function are the repository's. Each example names the validation function it is run through and the outcome expected under the published harness.

### Why acceptance is not enough

`observation.json` accepts unknown properties, as does every v1.0 core schema, and `value` is untyped. An Observation with two invented top-level keys is accepted (example `X00-tolerance-probe-invented-top-level-keys`). Acceptance by the harness therefore never proves that SSOM defines the meaning. Each example also records which part of its meaning sits outside a named field.

### Verdicts

- **HOLDS:** every needed meaning sits in a field v1.0 names and defines, and the example is accepted.
- **AWKWARD:** the example is accepted, but an essential part of the meaning sits in a free string, in the untyped `value`, or in a convention the standard does not define, or two record kinds are equally valid for the same fact.
- **NOT:** no named field carries the meaning. The example is accepted only by inventing keys, or the natural form is rejected.

A verdict is a judgement recorded with the example in `conformance/draft/rfc-0003/examples/pattern-manifest.json`, together with the reason.

## Coverage by data pattern

One or more compact examples per pattern, 41 checks in all. Under the published harness 37 are accepted and 4 are rejected; the four rejections are deliberate negative examples that show a gap. The example files are in `conformance/draft/rfc-0003/examples/patterns/`.

| # | Pattern | v1.0 verdict | Examples | Finding | RFC-0003 |
| --- | --- | --- | --- | --- | --- |
| P01 | Periodic analog measurement | HOLDS for 7 quantity kinds; AWKWARD or NOT for the rest | `P01a` pressure, `P01b` temperature, `P01c` bearing temperature hold. `P01d` motor current as a raw value. `P01e-NEG` current with a quantity kind: rejected by the harness. `P01f-NEG` transformer load in MVA: rejected by the schema. `P01g` MVA kept as non-comparable raw evidence. | A well-defined MVA reading must be stored as if its unit were unknown. The non-comparable marker is `extensions.measurement_comparability`, required by the harness and defined in no schema. | C1, C8 |
| P02 | Discrete or enumerated state | AWKWARD | `P02a` breaker closed as an Observation. `P02b` pump stopped to running as a State Transition. `P02c-NEG` state in the structured form: rejected, a unit is required. | `value` is untyped, so "closed", true, 1 and "CLOSED" are all valid. Nothing lists the allowed states. Observation and State Transition are both valid for a polled status. | C2, C8 |
| P03 | Counter that resets or rolls over | NOT | `P03` energy register rollover | Both readings are stored. Nothing says the point is a running total, where it wraps, or that 43 after 99,999,871 is a wrap and not a fall. | C2 |
| P04 | Setpoint and commanded value | HOLDS as context; AWKWARD as its own series | `P04a` setpoint as `signal_context.setpoint`. `P04b` setpoint series and run command. | That a series is a setpoint or a command lives only in the wording of `metric` and `event_type`. | C2 |
| P05 | Alarm with a start and an end | HOLDS | `P05` top-oil alarm raised, acknowledged, cleared | `raised_at`, lifecycle, and `cleared_at` are named, and the repository checks the order of transitions. | none |
| P06 | Limit with warning and breach levels, valid over time | AWKWARD | `P06` top-oil limits as Source Assertions | A limit that exists before any alarm has no record. `thresholdReference` appears only inside a raised Alarm. Property names and the value shape are conventions. | C5 |
| P07 | Quality flag; bad, stale, or substituted value | HOLDS | `P07a` substituted pipeline flow. `P07b` bad level with no value. | Named fields exist for substituted, estimated, stale, and the source's own flag. | none |
| P08 | Late, out-of-order, and corrected data | HOLDS | `P08a` late arrival. `P08b` correction. | `delivery_classification`, `ordering_state`, and `state_lineage.correction_of_ref`. The earlier record is not rewritten. | none |
| P09 | Deadband or report-by-exception | NOT | `P09` recloser current | The reading is stored. That a silence means "unchanged within the deadband" and not "no data" has no field. | C2 |
| P10 | Waveform or spectrum | NOT | `P10` gearbox vibration | An array is accepted because `value` is untyped. No field holds the sample rate, the count, the axis, or a pointer to the block. | C4 |
| P11 | Multi-value profile | AWKWARD | `P11` rack inlet temperature map | Holds only as one Observation per position, tied by a shared `lineage_id` by convention. | C4 for a profile along one axis. A snapshot across assets is not addressed. |
| P12 | Interval value | AWKWARD | `P12` energy over 15 minutes | One `event_time`, and nothing says which end of the interval it marks. | C4, C1 |
| P13 | Batch or lot context | NOT | `P13` bioreactor pH | No record describes a batch, lot, recipe, or phase, and an Observation has no field to point at one. | C7, P1 |
| P14 | Moving asset with position | AWKWARD for coordinates; HOLDS for a named place | `P14a` haul truck fix. `P14b` crane moves berth, as a time-bounded relationship. | Coordinates hold only as two unrelated numbers. Which pair is one fix, the coordinate system, and the accuracy have no field. | P2 |
| P15 | Laboratory or manual reading | HOLDS | `P15` chlorine residual | `manual_entry` is a named value. Sample, analysis, and entry times map to three time fields. | none |
| P16 | Derived value | AWKWARD | `P16` transformer aging factor | A Derived Assertion names its method and inputs. It has no unit, no quantity kind, and no period. | C9 |
| P17 | Rule over time and its Condition | AWKWARD | `P17` hot-spot above a limit for ten minutes | Condition, Alarm, level, and evidence hold and cross-reference. The duration exists only in free strings. A Condition has no end time. | C5 |
| P18 | Data completeness statement | AWKWARD | `P18` 96 of 96 | A Derived Assertion can say it. No SSOM record holds the expected interval, so the expected count cannot be traced. | P3, C2 |
| P19 | Nameplate fact and its change at a replacement | Replacement HOLDS; nameplate values AWKWARD | `P19a` transformer replaced under a reused tag. `P19b` rating as a Source Assertion. | The replacement passes the repository's identity checks. Rating, voltage, firmware, and install date have only the free `context` object. | C6 |
| P20 | Relationship change | HOLDS | `P20` sensor moved, feeder re-switched | Two time-bounded relationships with governed codes. | none |
| P21 | Unit the source does not state | AWKWARD | `P21a` holding register. `P21b-NEG` leaving the unit out: rejected. | The raw-evidence form works, but the truthful statement, no unit, is rejected, so a placeholder unit must be invented. | C8 |

Counts by pattern: 5 HOLDS (P05, P07, P08, P15, P20), 12 AWKWARD, 4 NOT (P03, P09, P10, P13).

Under the draft harness the same 41 examples give 39 accepted and 2 rejected. The two that become accepted are `P01e-NEG` (current in amperes) and `P01f-NEG` (apparent power), because the draft registry has those kinds and units. The two that stay rejected, `P02c-NEG` and `P21b-NEG`, are v1.0-form records with no unit; the draft does not relax that rule for a record that does not carry the new `source_unit_state`. Every other example gives the same result as before.

## Coverage by industry

For each industry, 11 to 14 measurements judged typical are listed in `conformance/draft/rfc-0003/examples/industry-measurements.json`. For each one an Observation with a canonical measurement is generated and checked twice: against `observation.json` and against the repository's measurement-safety check.

| Industry | Probed | Comparable in v1.0 | Kind in schema, harness rejects | Kind not in schema | Comparable under the draft |
| --- | --- | --- | --- | --- | --- |
| Electric transmission and distribution | 13 | 3 | 4 | 6 | 13 |
| Power generation including wind and solar | 14 | 3 | 4 | 7 | 14 |
| Water and wastewater | 12 | 3 | 6 | 3 | 12 |
| Oil and gas | 13 | 5 | 4 | 4 | 13 |
| Chemicals and process plants | 12 | 4 | 4 | 4 | 12 |
| Discrete manufacturing and robotics | 13 | 3 | 4 | 6 | 13 |
| Food and cold chain | 11 | 3 | 4 | 4 | 10 |
| Pharmaceuticals and batch | 12 | 3 | 3 | 6 | 12 |
| Data centres and critical facilities | 12 | 3 | 5 | 4 | 12 |
| Commercial buildings | 12 | 5 | 2 | 5 | 12 |
| Mining and heavy mobile equipment | 13 | 4 | 2 | 7 | 12 |
| Rail and fleet | 12 | 3 | 4 | 5 | 11 |
| Ports and logistics | 12 | 2 | 3 | 7 | 10 |
| **All** | **161** | **44 (27 %)** | **49** | **68** | **156 (97 %)** |

The five measurements that are not comparable under the draft are two states (a defrost state and a twist-lock state), which the draft carries as a state set (C2) and not as a quantity, and three geographic positions, which the draft carries as one position fix (P2).

Where the industry changes the pattern answer:

- **Electric power.** Active, reactive, and apparent power, power factor, frequency, and tap position are missing kinds. Supervisory points report by exception (P09).
- **Generation, wind, and solar.** Wind speed, pitch, yaw, irradiance, and power are missing kinds. Condition monitoring needs waveforms (P10).
- **Water.** pH, turbidity, and conductivity are missing kinds. Flow totalisers are counters (P03). Laboratory samples hold (P15).
- **Oil and gas.** Standard gas volume, mass flow, and density are missing kinds. Custody totals are counters (P03). Substituted values hold (P07).
- **Process and batch industries.** Batch and phase context is what the record is organised around, and it has no place (P13).
- **Discrete manufacturing.** Torque, angle, cycle time, part count, and force are missing kinds. States and counters dominate (P02, P03).
- **Buildings and data centres.** Humidity, demand, and state of charge are missing kinds. Change-of-value reporting is report-by-exception (P09). Meters are counters and intervals (P03, P12).
- **Mobile equipment, rail, and ports.** Payload, speed, and distance are missing kinds. Position as a fix does not hold (P14); a named place does.

In no industry are half of the listed measurements comparable under v1.0.0.

## Coverage by source protocol

What each protocol supplies with a value, and where v1.0.0 can hold it. The Sparkplug B and OPC UA rows rest on public files that were read. The statements about what Modbus, DNP3, BACnet, and IEC 61850 messages carry are recalled and to be verified; those specifications were not read for this review.

| Protocol | Supplied with the value | Not supplied | v1.0 verdict | Example | RFC-0003 |
| --- | --- | --- | --- | --- | --- |
| Sparkplug B | Topic, metric name, per-metric time, datatype, sequence, historical flag, one optional quality property | The asset. The unit. | AWKWARD: no record for the binding from a metric to an asset | `PR1` | C3, C8 |
| OPC UA | Node identifier and namespace, value, status code, source and server time, engineering unit, range | The asset, unless a companion model is used | HOLDS. Server time has no named field. | `PR2` | none needed; C2 adds the instrument range |
| Modbus | Register address and raw number | Unit, scale, quality, time, asset | AWKWARD: see P21. No identifier role for a register. | `P21a` | C3, C8, C10 |
| DNP3 | Point index, value, quality flags, time on events | Unit, asset. The deadband is device configuration. | AWKWARD for the reading. Report-by-exception does not hold (P09). | `P09` | C2, C3 |
| BACnet | Object identifier, present value, engineering units, status flags | A timestamp on a present value. The change-of-value increment. | AWKWARD: event time is the reader's clock; change-of-value is P09. | `PR5` | C2, C3 |
| IEC 61850 | Object reference, value, validity, time, time quality, test flag | The unit, which comes from the data class | AWKWARD: deadband and trigger have no field; the test flag survives only in a free object. | `PR6` | C2, C3. The test flag is not addressed. |

## Validation results

| Run | Before the draft | With the draft material present |
| --- | --- | --- |
| Published harness, `npm run validate` | exit 0, 102 results | exit 0, the same 102 results, text identical |
| Draft harness, `npm run validate:draft` | not applicable | exit 0, 151 results: the 102 v1.0.0 results under the draft overlay, then 49 draft results |
| Draft fixtures | not applicable | 47 valid, 124 invalid; every invalid fixture is checked for the stated reason |
| `git diff --check` | clean | clean |

The published schemas, the published registry, the published fixtures, `conformance/checklist-v1.0.md`, and `conformance/validate-schemas.mjs` are byte-for-byte unchanged. The draft schemas live in `schemas/draft/rfc-0003/` and replace a published schema only inside the draft harness. `schemas/draft/rfc-0003/README.md` lists every kind of difference between a draft schema and the published schema of the same name.

One caveat is stated in the RFC and repeated here. The v1.0 core schemas accept unknown properties. A v1.0 record that happens to carry an undeclared property with the name of a property proposed by the RFC would, after acceptance, be checked against the new definition. No published fixture carries such a property.

## Standards alignment

### The basis rule

Every statement about a standard carries one of three bases.

| Basis | Meaning |
| --- | --- |
| Public file read | A schema, model file, or code list published by the body, or, where marked, an open-source rendering of it, was downloaded and read. The crosswalk records its address and a digest or commit. |
| Public page read | A page of the body itself was fetched and read. |
| Recalled, to be verified | The text was not read, because it is sold or because the page could not be fetched. The statement is a recollection and may be wrong. |

No sold text is quoted or reproduced. Names of types and properties from public schemas are cited as names.

The draft crosswalk, `docs/standards-crosswalk-matrix-rfc-0003-draft.json`, uses the existing artifact schema. The draft harness adds one rule: a mapping that is recalled and not yet verified may not claim an exact mapping, a low or no loss, or fixture or schema backing. Three planted violations are rejected.

Two notes on how the reading was done:

- **MIMOSA.** The CCOM and OSA-CBM packages are available from MIMOSA after accepting its licence agreement. They were read. Nothing from them is reproduced in this repository, and they are described at the level of concepts only. No MIMOSA list is copied or mapped term by term.
- **IEC CIM.** The IEC parts are sold. An open-source class library generated from one published profile of the model was read. It is a third party's rendering and not the IEC text.

### The map of standards areas

| Standards area | Sources: file / page / recalled | Mappings | Basis of the mappings: file / page / recalled |
| --- | --- | --- | --- |
| UCUM (Unified Code for Units of Measure) | 1 / 1 / 0 | 2 | 2 / 0 / 0 |
| QUDT (Quantities, Units, Dimensions and Types) | 2 / 0 / 0 | 3 | 3 / 0 / 0 |
| UNECE Recommendation 20 (codes for units of measure used in international trade) | 1 / 0 / 1 | 1 | 1 / 0 / 0 |
| OPC UA (IEC 62541): data access, alarms and conditions, historical access, aggregates, and companion specifications for devices, process devices, machinery and packaging | 2 / 2 / 0 | 9 | 8 / 1 / 0 |
| ISA-95 / IEC 62264 (enterprise-control integration) and its XML form B2MML | 1 / 1 / 1 | 4 | 4 / 0 / 0 |
| ISA-88 / IEC 61512 (batch control), BatchML, and the machine-state report TR88.00.02 (PackML) | 1 / 1 / 1 | 2 | 2 / 0 / 0 |
| ISA-18.2 / IEC 62682 (management of alarm systems for the process industries) | 0 / 2 / 1 | 3 | 1 / 1 / 1 |
| MIMOSA CCOM and OSA-EAI (asset lifecycle information exchange) | 1 / 1 / 0 | 6 | 6 / 0 / 0 |
| MIMOSA OSA-CBM and ISO 13374 (condition monitoring and diagnostics: data processing) | 1 / 1 / 1 | 3 | 3 / 0 / 0 |
| The Open Group O-PAS (Open Process Automation Standard) | 0 / 1 / 1 | 1 | 0 / 0 / 1 |
| The Open Group OSDU Data Platform (energy data) | 1 / 0 / 1 | 1 | 0 / 0 / 1 |
| IEC 61850 (communication networks and systems for power utility automation) | 1 / 0 / 1 | 2 | 1 / 0 / 1 |
| IEC CIM (IEC 61970 and IEC 61968: common information model for electric power) | 1 / 0 / 1 | 4 | 4 / 0 / 0 |
| ISO 15926 (lifecycle data for process plants), its reference data library, and CFIHOS | 0 / 2 / 1 | 1 | 0 / 1 / 0 |
| ISO 14224 (collection and exchange of reliability and maintenance data for equipment, petroleum and gas industries) | 0 / 0 / 1 | 1 | 0 / 0 / 1 |
| IEC 61360 / IEC CDD (common data dictionary), ECLASS, and the identifier form IRDI | 1 / 1 / 1 | 2 | 1 / 1 / 0 |
| Asset Administration Shell (IEC 63278) and IDTA submodel templates | 1 / 1 / 1 | 2 | 2 / 0 / 0 |
| Project Haystack (tagging for building and energy data) | 1 / 1 / 0 | 3 | 3 / 0 / 0 |
| Brick Schema (and ASHRAE Standard 223P, as recalled and to be verified) | 1 / 0 / 1 | 3 | 3 / 0 / 0 |
| Eclipse Sparkplug B | 2 / 0 / 0 | 4 | 4 / 0 / 0 |
| W3C SOSA/SSN and OGC SensorThings (with OGC WaterML by its public page) | 2 / 1 / 0 | 4 | 4 / 0 / 0 |
| MTConnect (ANSI/MTC1.4, machine tools and discrete manufacturing) | 1 / 0 / 0 | 3 | 3 / 0 / 0 |
| SunSpec Modbus information models (solar, storage, inverters) | 1 / 0 / 0 | 3 | 3 / 0 / 0 |
| GS1 EPCIS 2.0 (supply chain events with sensor data) | 1 / 0 / 0 | 2 | 2 / 0 / 0 |
| DMTF Redfish (data centre equipment: sensors and thresholds) | 1 / 0 / 0 | 2 | 2 / 0 / 0 |
| Reference designation systems: IEC 81346, KKS and RDS-PP for power plants | 0 / 0 / 1 | 1 | 0 / 0 / 1 |
| Other sector standards noted and not read: IEC 61400-25 (wind), ISO 15143-3 / AEMP (mobile equipment telematics), SAE J1939 (vehicle networks), railML (rail), Energistics WITSML and PRODML (drilling and production), NAMUR NE 107 (device status), ISO 22400 (manufacturing indicators), BACnet (buildings) | 0 / 2 / 1 | 1 | 0 / 0 / 1 |
| De-identification guidance: NIST SP 800-188, the Article 29 Working Party Opinion 05/2014, the UK ICO anonymisation guidance, and ISO/IEC 20889 and 27559, as recalled and to be verified | 1 / 2 / 1 | 2 | 0 / 2 / 0 |
| **All: 28 areas** | **25 / 19 / 17** | **75** | **62 / 6 / 7** |

The full map, one row per mapping with its basis, is the annex at the end of this review.

### Claims published with v1.0.0, checked

`docs/standards-crosswalk-matrix-v0.9.json`, as published with v1.0.0, covers 13 standards areas with 16 mappings. It cites each source at the level of a landing page, a catalogue page, or a catalogue search.

| Published claim | As published with v1.0.0 | Finding |
| --- | --- | --- |
| ISO 14224, `iso14224-failure-work-outcome` | maps to, low loss, fixture backed | **Not shown.** The standard is sold and was not read. No fixture in the repository carries an ISO 14224 code. |
| ISA-18.2, `isa18-alarm-lifecycle-context` | maps to, low loss, fixture backed | **Partly shown.** Shelving and suppression can rest on the public OPC UA alarm text, whose section 4.8 refers to the alarm model defined in ISA 18.2. The alarm state model of the standard itself was not read. |
| ISA-95, `isa95-equipment-hierarchy-boundaries` | maps to, medium loss, partial | **Names shown, order not.** The level names can rest on the public B2MML schema. The order of the levels is in the sold text. |
| OPC UA, three mappings | maps to or preserves semantics, low loss, fixture backed | **Shown.** Supported by the public node set and the online reference. |
| MIMOSA, two mappings | supports interoperability or preserves semantics | **Shown at the level of the schema.** No CCOM exchange file is produced or read by this repository. |
| O-PAS | supports interoperability, documented | Conceptual. The standard text was not read. |
| ISA-88, IEC 81346 | profile required, partial | Accurate as written. |
| B2MML, AutomationML, ISO 55000, IEC 62443, IEC 61511 | profile required or supports interoperability | Outside telemetry. Not re-examined. |

The README statement that SSOM is "designed to align with and preserve relevant semantics" is a statement of intent and is accurate as such.

A separate change that accompanies RFC-0003 lowers the first two claims in `docs/standards-crosswalk-matrix-v0.9.json` and `docs/standards-mapping-v0.9.md`. RFC-0003 itself does not edit the v0.9 artifacts, and that change can be accepted or declined on its own.

### What must be checked against texts that were not read

Reviewers who hold these texts are asked to confirm or correct the statements marked as recalled.

1. **ISA-95 / IEC 62264-1 and -2.** The order of the hierarchy levels and which level may contain which.
2. **ISA-88 / IEC 61512.** The procedural level names and their order. The state names, before any state set is registered.
3. **ISA-18.2 / IEC 62682.** The standard's own terms for shelving, suppression by design, and out of service. The alarm states. Whether a one-shot shelving has an end time.
4. **ISO 13374-1 and -2.** The six processing block names and definitions, taken here from a public MIMOSA page.
5. **ISO 14224.** The failure mode, mechanism, cause, and maintenance activity tables against SSOM's vocabularies.
6. **IEC 61850-7-3 and -7-4.** The quality definition, the deadband and range settings of measured values, and the logical node and data object names.
7. **IEC 61970-301.** The class and attribute names against the open-source library that was read, and against the current release.
8. **IEC 61360 and the IEC Common Data Dictionary.** The structure of an identifier against the pattern in the draft harness.
9. **IEC 63278-1.** The definition of the shell identifiers.
10. **IEC 81346-1 and -2, and the power-plant designation systems.** Before any parsing of a designation is proposed.
11. **OPC UA Parts 4, 8, and 13.** These are free to read and were not read in full: the deadband of a subscription, the engineering-unit identifier, and the aggregate definitions.
12. **UNECE Recommendation 20.** Every common code in the draft registry against the UNECE list; the codes were taken as QUDT lists them.
13. **ISO/IEC 20889 and 27559.** The names of de-identification techniques, so that the origin-free profile uses the same words.
14. **ISO 15926-4, the CFIHOS library, and ECLASS.** Before any class or property mapping is claimed.
15. **Terms of use.** The UCUM licence and the QUDT licence were read, and what they ask of this material is in `schemas/draft/rfc-0003/THIRD-PARTY-NOTICES.md`. One reading is open and is stated there: whether a registry that keeps its own unit keys and lists the UCUM code beside each is a use the UCUM licence permits. The terms of the other public files whose names are cited are listed in the same file where they were read.

### Units

The draft registry (proposal C1) has 73 unit codes and 40 quantity kinds. It was checked against two published vocabularies by a script that is not part of the repository harness.

| Check | Result |
| --- | --- |
| Unit codes that parse as valid UCUM | 73 of 73 |
| Units with a QUDT identifier | 71 of 73; all 71 are found in the QUDT units vocabulary |
| UCUM code equal to the one QUDT lists | 68 of 71; the other three have a QUDT entry with no UCUM code |
| Dimension vector equal to QUDT's | 71 of 71 |
| Size in SI base units equal to the QUDT multiplier | 66 of 69 compared |
| Quantity kinds with a QUDT quantity kind | 39 of 40; all 39 are found, and each allows the dimension of its units |

The three magnitudes that differ are explained: revolutions per minute (QUDT states it in radians per second), pH (logarithmic), and NTU (QUDT gives a multiplier of zero). The two units with no QUDT entry are a standard and a normal gas volume rate; no unit code system carries their reference conditions, and no field for them is proposed yet. `concentration`, a v1.0 quantity kind, is not one quantity kind in QUDT; the registry records that no single QUDT kind fits.

## Storage analysis

RFC-0002 says SSOM is a semantic model and not a required database. It does not say when a compact stored row may be called an SSOM Observation. Profile P5 of the RFC proposes a test: a row and its context records must project to a valid Observation, and the row extracted back from that Observation must equal the stored row.

### Size on a synthetic sample

Everything in this section is **measured on a synthetic sample** generated by `conformance/draft/rfc-0003/measurements/storage-size.py`: 1,200,000 readings of 480 signals, one reading per second, values from a quantised random walk. No plant data is involved. Real signals are usually smoother than a random walk and may compress differently. The ratios between the options are more meaningful than the absolute bytes.

| Option | What a stored reading is | Bytes per reading |
| --- | --- | --- |
| A | SSOM v1.0 Observation as JSON, signal context embedded on every reading | 2,158.9 raw; 90.5 compressed (zstd level 3) |
| B | Observation as JSON with a signal reference (proposal C3) | 1,943.1 raw; 86.8 compressed (zstd level 3) |
| D | Columnar binding (profile P5): one Parquet row per reading holding only what varies, context held once as Signal records | 6.04 (zstd level 1, sorted by signal and time) |

Further figures from the same run:

- Option D at zstd level 3, sorted by signal and time: 5.67 bytes per reading. In arrival order at level 1: 4.48.
- The context records for all 480 signals total 905,372 bytes as JSON and 12,199 bytes compressed, which is 0.0102 bytes per reading in this sample.
- Option A raw is 357.6 times option D. Option A compressed is 15.0 times option D. Option B compressed is 14.4 times option D.
- The largest columns in option D are the source value (1.57 bytes per reading), the canonical value (1.29), three times (0.77 to 0.78 each), and the position in the raw source log (0.68). Every quality and classification column is under 0.03.
- Library versions: pyarrow 26.0.1, zstandard 0.25.0.

### What the cross-check shows, and what it does not

`check-binding-sample.mjs` takes 2,000 rows sampled from the same run, with the Observation each row must project to as produced by the Python script, and runs them through the projection and extraction functions of the draft harness. All 2,000 project to valid Observations and back without loss. Two planted failures are rejected: one changed value, and one quality code outside the enumeration.

This shows that the rows whose size was measured carry everything a valid Observation needs. It does not show a store in operation. The rows were checked as JSON rows, not read back from a Parquet file, and no query, ingestion rate, or retention behaviour was measured.

The cross-check is also the origin of one rule in proposal C2: a counter reading may have no value only under `bad` or `missing` quality. The sample contains such readings, and the rule has a valid and an invalid fixture.

## Vocabulary growth

A shared model meets things it has never seen: an asset class from a new industry, a vendor point with no unit, a model one organisation names differently from another. Proposal C10 records the step from "unknown" to "means the same as". It uses records v1.0 already has (Source Assertion, Inference, Decision, the mapping package and version in provenance, the correction link) and adds one record, the Vocabulary Mapping.

| Step | What happens | Who or what may do it |
| --- | --- | --- |
| 1. Capture | A reading whose class, model, point, quantity kind, or unit is not registered is kept at once, as the source gave it, marked provisional and not comparable. It is never refused and its meaning is never guessed. | Software |
| 2. Propose | A mapping from the local term to a registered term is proposed, with its method and its evidence. | A rule, a machine suggestion, or a person |
| 3. Accept | The mapping is made effective by an approved Decision that names it, or names the rule that produced it. | A person or a team only |
| 4. Reach | An accepted mapping states how far it makes values comparable: inside one organisation, or across organisations. | An organisation's own steward for the first; the shared vocabulary authority for the second |
| 5. Apply | Readings from the mapping's start of validity may be read under it. Each names the mapping package and version. Original rows stay. | Software, under the accepted mapping |
| 6. Correct | A wrong mapping is closed and superseded, never edited. Every reading read under it can be listed by package and version and gets a successor row. | A person or a team, by a new Decision |

**The line.** A machine may capture and may suggest. A machine may not accept. The line is drawn at the Decision because that is the first point at which a named party is answerable for the meaning. For a model shared by many parties, a silent wrong meaning is worse than a missing one.

**The registry itself** is versioned by succession: a version may add a term and may deprecate a term; it may not remove a term, change what a unit means, narrow what a quantity kind means, or backdate a new term.

Three worked examples and a registry succession are validated by the draft harness, each with planted faults that are rejected: an operator in an industry outside the thirteen reviewed, with a quantity kind the registry does not have; a vendor register with no unit, later explained by the vendor's register table; and two organisations that name one pump model differently, where the first mapping was wrong and was corrected. The maker and model names are invented.

**Two rules the RFC proposes.** A machine may suggest a meaning; only a named person or team accepts it. Until a standards group exists for SSOM, an interim shared vocabulary authority is named in proposal C10.

**Not settled:** where shared registers of asset classes and equipment models come from; whether a `close`, `broader`, or `narrower` mapping may make values comparable across organisations; and how often the registry may be released.

## Origin-free contribution analysis

Profile P4 of the RFC proves that a contributed record has no place for a name, a sentence, an address, or a coordinate. Profile P6 governs what a party that receives contributions may release onward. It has two conformance levels. This section states the classes of risk, the level that answers each, and the rule by which a control was put in one level or the other. It does not describe how to trace any party, and every illustration is synthetic.

### The rule for the two levels

- **Base level (required).** A field or a token that names, locates or directly groups by source is removed. Nothing of engineering use is lost by it.
- **Reserve level (optional).** A control that removes or blurs plant facts, because they might be combined with outside knowledge to infer a source, is a separately declared option. It is off unless the releasing party declares it, and the release statement says for each option whether it is applied and with what setting.

A release at base level is a conforming release. It keeps make, model and exact version, true times, full history, every kind of reading, and values and units as measured.

### Classes of risk, by level

| # | Class of risk | Level | What the base level does | Reserve option | Cost of the reserve option, when applied |
| --- | --- | --- | --- | --- | --- |
| 1 | **A rare model or version.** Few parties operate it. | reserve | The contributor count and largest share of every release group are stated, so the option can act later. | `group_threshold` | The rarest equipment arrives only as its class. See the figures below. |
| 2 | **An exact time.** A released time can equal the time of an event known outside the release. | reserve | The holding window. No transport time of the source is carried. | `time_grid_and_shift` | A release has no true calendar time. It cannot be joined to outside series, and two unrelated structures cannot be compared at one moment. |
| 3 | **A sequence of times.** The intervals between events can be recognised. | reserve | None. | `label_renewal`, `time_grid_and_shift` | An asset's history is cut into pieces. A slow change over a longer period cannot be followed. |
| 4 | **A series that follows the environment**, such as the weather or the daylight. | reserve | Every metric states what it follows, so the option can act later. | `coupled_series_withheld` | For some industries the main readings are the ones that follow the environment. |
| 5 | **A quantity shared by everyone on one network.** | reserve | As 4. | `coupled_series_withheld` | Such series are not released. |
| 6 | **The size or shape of a fleet.** | reserve | No record stands for a site, an area or an owner. No token groups the assets of one source. | `structure_size_cap` | A release shows how an asset and its near neighbours behave, not how a whole plant behaves. |
| 7 | **One asset followed for a long time.** | reserve | None. | `label_renewal` | Long histories are lost. |
| 8 | **The source's unit and habits.** | reserve | Shared vocabulary codes only. No software version of the source system. No mapping package of an organisation. | `rounding_and_source_measurement_removal` | A conversion cannot be checked downstream. Precision is lost. |
| 9 | **A characteristic value**, such as a rating that shows in the readings. | reserve | The properties of an asset are part of its release group, so the contributor count covers them. | `group_threshold` over banded properties | More assets are generalised. |
| 10 | **A combination** of details that are each harmless. | reserve | None. | `group_threshold`, `reidentification_test` | More generalisation, and the cost of a test. |
| 11 | **A contributor works out the rest** of a small group. | reserve | The largest share of one party is stated for every group. | `group_threshold` | As 1. |
| 12 | **The moment a group first appears** in a release. | reserve | The contributor count to date is stated for every group. | `group_threshold` | As 1. The release calendar is outside the profile. |
| 13 | **Which contributing party or which channel** a record arrived through. | base | The release statement names no contributing party. No field records a region or a channel of arrival. | none | None. |
| 14 | **A person inside the telemetry**, such as the person who entered a value. | base | A person reference cannot be expressed in a released record. | none | None. Whether a series about one person's behaviour may be released is outside the profile; privacy law applies directly to such data. |

Two classes are answered completely at base level, because the only thing that carries them is an identifying field. Twelve are answered by a reserve option, and for nine of those the base level also removes an identifying field or records the fact the option needs.

The transport times, the clock source, and the software version of the source system are not plant facts and do not name a source. They describe the source's systems and have no engineering use downstream, so the draft removes them at base level. That placement is a judgement and is open to review.

### What the base level records for later

A reserve option can be applied to a later release, or by a holder to records it already holds. The base level records what each option needs: the number of independent contributing parties behind every release group, in the release and to date, and the largest share of one party, with no party named; and, for every metric, what it follows outside the asset. A control applied later reaches only the copies whose holders apply it. It cannot reach a copy already released onward.

### What validation can and cannot check

The draft harness checks the shape of every released record at both levels, the release time in place of every transport time, the holding window, that every asset equals one stated group, that every group states its counts and every metric what it follows, and that the stated level matches the options applied. For each declared option it enforces the option on the records. 54 planted faults are rejected, each for its own reason: 13 carry an identifying field or token at base level, 11 miss a recorded fact or break a base rule, 13 state a level or declare an option that the release does not bear out, and 17 break a declared reserve option.

It cannot check that a token cannot be reversed, that the party counts are true, that the parties are independent of each other, that a withdrawn contribution was left out, that a metric was classified correctly, that a shift was applied, or that a test was performed well. Those rest on the releasing party and, where a test is declared, on the tester.

### The re-identification test

The test is one of the reserve options. It is not a condition of a release. When it is declared, the release statement records who performed it, against which version of the controls, which kinds of attack, how many weak cases were planted and how many were found, and how many records were attributed; the option is met only by an independent tester, every planted case found, and no record attributed.

The shape of the test follows published guidance that was read in part. The Article 29 Working Party opinion 05/2014 (public file, read) asks three questions of a release: can a subject be singled out, can records be linked, and can something be inferred. It states that removing direct identifiers is not enough. The UK ICO anonymisation guidance (public page, read) describes a motivated intruder test. The NIST SP 800-188 publication page (public page, read) describes re-identification studies. A test that cannot find a planted weak case shows nothing, which is why the option requires planted cases.

No such test has been run on any release.

### What the group threshold costs

`release-group-cost.mjs` builds a **synthetic population** (60 parties, 289 structures, 4,637 assets, 133 equipment models in use, with model popularity falling with rank) and reports how much descriptive detail survives the reserve option `group_threshold`. The population shape is an assumption stated in the script. The figures show the direction and rough size of the cost. They are not a measurement of any real population, and the thresholds are placeholders. At base level, where the option is not applied, every asset keeps its exact version.

With the option not applied, in this population 28.75 % of assets have an exact model version that only one party operates, and 62.93 % have one that fewer than five parties operate.

| Party minimum, largest share | Exact version kept | Major version only | Model only | Class only | Withheld |
| --- | --- | --- | --- | --- | --- |
| 3 parties, 50 % | 54.93 % | 7.50 % | 2.93 % | 34.63 % | 0 % |
| 5 parties, 40 % | 36.30 % | 17.36 % | 1.79 % | 44.55 % | 0 % |
| 10 parties, 40 % | 22.47 % | 11.95 % | 0 % | 65.58 % | 0 % |
| 20 parties, 25 % | 4.96 % | 13.24 % | 0 % | 66.68 % | 15.12 % |

The trade-off is direct: the stricter the minimum, the less a release says about which model and version an asset is, and the least common equipment loses the most. This is the reason the option is a reserve option.

### What is not established

- **No legal claim is made.** "Anonymised" and "de-identified" have legal meanings that differ by jurisdiction. The profile does not claim that a release meets any of them.
- **Removing identifying fields does not by itself prevent tracing by combination.** The reserve options exist for that. No number is shown to be enough for any of them.
- **The guidance read is about people.** Applying its methods to an organisation as the subject is a proposal of the draft.
- **Where telemetry is about a person**, privacy law applies directly.
- **How independent parties are counted**, for example two organisations under one owner, is open.
- **Alarm, Event, Failure Event, Work, and Outcome records** are not drafted in origin-free form.
- **A remaining risk always exists.** The reserve options reduce it. They do not remove it.
## What is not shown

- No proposal has been implemented by a producer or a consumer, and none has been exercised on real plant data.
- No second implementer has tried the proposals, so the claim that they remove the ambiguity found in v1.0.0 is untested.
- The industry measurement list and the pattern verdicts are judgements of one review.
- The statements about standards that are marked as recalled have not been verified against the texts.
- The storage figures are from one synthetic sample and one pair of library versions. No store was operated.
- The origin-free profile has not been tested by an independent party, the settings of its reserve options are placeholders, and it makes no legal claim.
- The external check of the unit registry against UCUM and QUDT is not part of the repository build.

## Command record

```sh
npm ci
npm run validate
npm run validate:draft
npm run examples:rfc-0003
git diff --check
```

Results at the time of this review: `npm run validate` exit 0 with 102 results; `npm run validate:draft` exit 0 with 151 results; `npm run examples:rfc-0003` reports results equal to `expected-results.json`; `git diff --check` clean.

## Annex: the standards map, row by row

One row per mapping of `docs/standards-crosswalk-matrix-rfc-0003-draft.json`. The JSON file also holds, for each mapping, the direction, the transformation needed, the evidence in this repository, and the known limitation, and, for each source, its address and digest or commit.

| Standards area | Mapping | SSOM construct | Published concept | Relationship claimed | Basis |
| --- | --- | --- | --- | --- | --- |
| ucum | `ucum-unit-reference-code` | registry units[].reference_code, units[].references.ucum | UCUM case-sensitive unit expression | maps to | public file, read |
| ucum | `ucum-annotation-carries-no-meaning` | quantity_kinds[].code for relative humidity, turbidity, standard gas volume | UCUM annotation in curly braces, for example %{RH}, {NTU}, m3/h{normal} | requires transformation | public file, read |
| qudt | `qudt-unit-identifier` | registry units[].references.qudt_unit, units[].dimension_vector | qudt:Unit, qudt:hasDimensionVector, qudt:ucumCode | maps to | public file, read |
| qudt | `qudt-quantity-kind-identifier` | registry quantity_kinds[].references.qudt_quantity_kind with match exact, close, broader, narrower or none | qudt:QuantityKind | maps to | public file, read |
| qudt | `qudt-conversion-magnitude` | conversion_lineage, canonical_measurement | qudt:conversionMultiplier, qudt:conversionOffset | preserves semantics from | public file, read |
| unece-rec20 | `unece-common-code` | registry units[].references.unece_rec20 | UNECE Recommendation 20 common code | maps to | public file, read |
| opc-ua | `opcua-analog-ranges` | signal_context.engineering_range, signal_context.instrument_range, engineering_unit | AnalogItemType: EURange, InstrumentRange, EngineeringUnits | maps to | public file, read |
| opc-ua | `opcua-discrete-state-sets` | signal value_kind and state_set (C2) | TwoStateDiscreteType, MultiStateDiscreteType, MultiStateValueDiscreteType | maps to | public file, read |
| opc-ua | `opcua-exception-reporting` | signal reporting and deadband with basis absolute, percent_of_range, percent_of_value (C2) | HistoricalDataConfigurationType: Stepped, ExceptionDeviation, ExceptionDeviationFormat, MinTimeInterval, MaxTimeInterval | maps to | public file, read |
| opc-ua | `opcua-limit-alarm` | signal limits, threshold_reference, clear_delay_duration (C5) | LimitAlarmType: HighHighLimit, HighLimit, LowLimit, LowLowLimit; AlarmConditionType: OnDelay, OffDelay | maps to | public file, read |
| opc-ua | `opcua-shelving-suppression` | alarm suppression_context.suppression_kind: shelved_timed, shelved_one_shot, suppressed_by_design, out_of_service; max_time_shelved (C5) | AlarmConditionType: ShelvingState (TimedShelved, OneShotShelved), SuppressedState, OutOfServiceState, MaxTimeShelved | maps to | public page, read |
| opc-ua | `opcua-aggregates` | derived measurement method and window (C9); observation_interval (C4) | Aggregate functions: Average, TimeAverage, Minimum, Maximum, Range, Total, Count, Delta, Start, End, Interpolative, StandardDeviationSample, DurationGood, PercentGood, WorstQuality | preserves semantics from | public file, read |
| opc-ua | `opcua-device-nameplate` | attribute_assertions on Asset and Equipment Model (C6); identifier_assignments | DI: Manufacturer, Model, SerialNumber, HardwareRevision, SoftwareRevision, DeviceRevision, ProductCode, ProductInstanceUri, AssetId, DeviceClass | maps to | public file, read |
| opc-ua | `opcua-device-health` | Condition or state Observation with a governed state set | DI DeviceHealthEnumeration: NORMAL, FAILURE, CHECK_FUNCTION, OFF_SPEC, MAINTENANCE_REQUIRED | maps to | public file, read |
| opc-ua | `opcua-machine-states` | Operational Context (C7) and batch profile (P1) | PackML node set states: Idle, Starting, Execute, Completing, Complete, Holding, Held, Unholding, Suspending, Suspended, Unsuspending, Stopping, Stopped, Aborting, Aborted, Clearing, Resetting | requires profile | public file, read |
| isa95-iec62264 | `isa95-equipment-level` | functional_location.hierarchy_level with scheme iec62264_role_based_equipment (C6) | B2MML EquipmentLevel: Enterprise, Site, Area, ProcessCell, Unit, ProductionLine, WorkCell, ProductionUnit, StorageZone, StorageUnit, WorkCenter, WorkUnit, EquipmentModule, ControlModule, Other | maps to | public file, read |
| isa95-iec62264 | `isa95-equipment-vs-physical-asset` | Functional Location and Asset, joined by an installation relationship | B2MML Equipment and PhysicalAsset, EquipmentAssetMapping | maps to | public file, read |
| isa95-iec62264 | `isa95-class-property` | Asset Class, Equipment Model, attribute_assertions (C6) | B2MML EquipmentClass, PhysicalAssetClass and their properties | preserves semantics from | public file, read |
| isa95-iec62264 | `isa95-operations-records` | Work Request, Work Plan, Work Execution; Operational Context (C7) | Operations schedule, performance, capability and definition | requires profile | public file, read |
| isa88-iec61512 | `isa88-procedural-level` | Operational Context with context_kind batch, procedure, unit procedure, operation, phase (P1) | BatchML procedural element levels and batch record entries | requires profile | public file, read |
| isa88-iec61512 | `isa88-batch-state` | Operational Context state | Batch and procedural element states, and the commands Start, Stop, Hold, Restart, Abort | requires profile | public file, read |
| isa18-iec62682 | `isa18-suppression-kinds` | alarm suppression_context.suppression_kind (C5) | Shelving, suppression by design and out of service, as carried by OPC UA Part 9 | preserves semantics from | public page, read |
| isa18-iec62682 | `isa18-alarm-states` | Alarm, State Transition | The alarm state model of the standard | preserves semantics from | recalled, to be verified |
| isa18-iec62682 | `isa18-alarm-setting-attributes` | signal limits: on-delay as a timed rule, clear_delay_duration, hysteresis (C5) | Alarm attributes such as on-delay, off-delay and deadband | preserves semantics from | public file, read |
| mimosa-ccom | `ccom-asset-segment-model` | Asset, Functional Location, Equipment Model, installation relationship with validity | CCOM's concepts of an asset, the place it is installed, its model, and its installation history | maps to | public file, read |
| mimosa-ccom | `ccom-measurement-location` | Signal record and source binding (C3) | CCOM's concept of a measurement location | maps to | public file, read |
| mimosa-ccom | `ccom-measurement-kinds` | Observation with observation_interval and sample_series (C4) | CCOM's concepts of a measurement and of the kinds of measured data | maps to | public file, read |
| mimosa-ccom | `ccom-region-limits` | signal limits with hysteresis and clear delay (C5) | CCOM's concept of alarm regions on a measurement location | maps to | public file, read |
| mimosa-ccom | `ccom-attributes-units` | attribute_assertions (C6); unit registry (C1) | CCOM's concepts of an attribute, a unit of measure and a quantity | preserves semantics from | public file, read |
| mimosa-ccom | `ccom-health-prognosis` | Condition, Diagnostic, Prognostic, Recommendation, Derived Assertion | CCOM's concepts of a health assessment, a remaining-life assessment and a recommendation | maps to | public file, read |
| osa-cbm-iso13374 | `osacbm-six-blocks` | Observation (data acquisition); Derived Assertion with processing_block data_manipulation or state_detection; Condition, Diagnostic (health assessment); Prognostic (prognostic assessment); Recommendation (advisory generation) | OSA-CBM's functional layers, one for each processing block of a condition-monitoring system | maps to | public file, read |
| osa-cbm-iso13374 | `osacbm-data-shapes` | sample_series: waveform, spectrum, band spectrum (C4) | OSA-CBM's concepts of waveform and spectrum data | maps to | public file, read |
| osa-cbm-iso13374 | `osacbm-prognosis` | Prognostic | OSA-CBM's concepts of remaining useful life and future health | preserves semantics from | public file, read |
| opas | `opas-through-selected-standards` | Signal, Observation, Alarm as mapped to OPC UA | O-PAS connectivity and information model parts, which, as recalled and to be verified build on OPC UA | supports interoperability with | recalled, to be verified |
| osdu | `osdu-master-and-reference-data` | Asset Class, Equipment Model, registry terms (C10) | OSDU master-data and reference-data schemas | supports interoperability with | recalled, to be verified |
| iec61850 | `iec61850-quality-flags` | measurement_quality, quality.reasons | Quality flags badReference, estimatorReplaced, failure, oldData, operatorBlocked, oscillatory, outOfRange, overFlow, source, suspect, test, validity | preserves semantics from | public file, read |
| iec61850 | `iec61850-logical-node-naming` | Signal source binding (C3), signal metric | Logical node and data object names, for example a measurement node and its data objects | requires profile | recalled, to be verified |
| iec-cim | `cim-identity` | identity.identifier_assignments with role cim_mrid (C3) | IdentifiedObject.mRID | maps to | public file, read |
| iec-cim | `cim-measurement` | Signal (C3) with value kind (C2); Observation | Measurement (measurementType, phases, unitSymbol, unitMultiplier) with subclasses Analog, Discrete, Accumulator; AnalogValue, AccumulatorValue; MeasurementValueSource, MeasurementValueQuality | maps to | public file, read |
| iec-cim | `cim-limits` | signal limits (C5) | AnalogLimit, AnalogLimitSet; OperationalLimit, OperationalLimitSet, OperationalLimitType (acceptableDuration, direction, limitType) | maps to | public file, read |
| iec-cim | `cim-controls` | Observation with signal role command or setpoint (C2) | Control, Command, SetPoint | preserves semantics from | public file, read |
| iso15926-cfihos | `iso15926-class-and-property` | Asset Class, Equipment Model, attribute_assertions.dictionary_reference with scheme cfihos or other (C6) | Equipment classes and property definitions of the reference data libraries | supports interoperability with | public page, read |
| iso14224 | `iso14224-failure-codes` | Failure Mode, Failure Mechanism, Failure Cause, Failure Event, Work Execution, Work Outcome | Failure mode, mechanism and cause code lists; maintenance activity codes; equipment class boundaries | preserves semantics from | recalled, to be verified |
| iec61360-eclass | `irdi-on-attribute` | attribute_assertions[].dictionary_reference {scheme: irdi, identifier, dictionary_version} (C6) | IRDI of a property: registration authority, item code and version | maps to | public file, read |
| iec61360-eclass | `eclass-class-of-product` | Asset Class class_scheme and class_code | ECLASS classification class of a product | supports interoperability with | public page, read |
| aas-iec63278 | `aas-digital-nameplate` | Equipment Model and Asset attribute_assertions with dictionary references (C6) | Digital Nameplate: ManufacturerName, ManufacturerProductDesignation, ManufacturerProductFamily, ManufacturerProductType, OrderCodeOfManufacturer, SerialNumber, YearOfConstruction, DateOfManufacture, HardwareVersion, FirmwareVersion, SoftwareVersion, CountryOfOrigin | maps to | public file, read |
| aas-iec63278 | `aas-global-asset-id` | identity.identifier_assignments with role aas_global_asset_id (C3) | AssetInformation globalAssetId | maps to | public file, read |
| haystack | `haystack-point-role-kind` | signal role and value_kind (C2); state_set | point with sensor, cmd or sp; kind; enum; unit; minVal, maxVal | maps to | public file, read |
| haystack | `haystack-refs` | Signal subject, Functional Location, relationships | equipRef, siteRef, spaceRef; site, equip, space | maps to | public file, read |
| haystack | `haystack-location-tags` | position profile (P2); never in an origin-free release (P6) | geoCoord, geoAddr, tz, weatherStationRef | requires profile | public file, read |
| brick | `brick-point-classes` | signal role (C2) | brick:Point with subclasses Sensor, Setpoint, Command, Alarm, Status, Parameter | maps to | public file, read |
| brick | `brick-relations` | relationships contains, is_part_of, feeds, measures | brick:hasPoint, brick:isPartOf, brick:feeds, brick:hasLocation | maps to | public file, read |
| brick | `brick-units` | unit registry references to QUDT (C1) | brick:hasUnit pointing to a QUDT unit, brick:hasQuantity | maps to | public file, read |
| sparkplug | `sparkplug-metric` | Observation with source binding (C3) | Metric: name, alias, timestamp, datatype, is_historical, is_transient, is_null, properties | preserves semantics from | public file, read |
| sparkplug | `sparkplug-no-unit` | original_measurement.source_unit_state not_stated (C8) | No unit field in the payload; a unit may sit in a free property | extends | public file, read |
| sparkplug | `sparkplug-quality` | quality.status | Quality property: 0 bad, 192 good, 500 stale | maps to | public file, read |
| sparkplug | `sparkplug-session` | data completeness profile (P3) | Birth and death certificates, sequence numbers | requires profile | public file, read |
| sosa-sensorthings | `sosa-observation` | Observation: subject_ref, metric, value, event_time, provenance.processing_time | sosa:Observation with hasFeatureOfInterest, observedProperty, hasSimpleResult, phenomenonTime, resultTime, madeBySensor; SensorThings Observation, Datastream, ObservedProperty, FeatureOfInterest | maps to | public file, read |
| sosa-sensorthings | `sensorthings-datastream` | Signal record (C3) | SensorThings Datastream with unitOfMeasurement, Sensor, Thing | maps to | public file, read |
| sosa-sensorthings | `sosa-actuation` | Observation with signal role command (C2) | sosa:Actuation, sosa:Actuator | preserves semantics from | public file, read |
| sosa-sensorthings | `sensorthings-location` | position profile (P2); never in an origin-free release (P6) | SensorThings Location, HistoricalLocation | requires profile | public file, read |
| mtconnect | `mtconnect-statistic` | derived measurement method (C9) | DataItemStatisticsEnum: AVERAGE, KURTOSIS, MAXIMUM, MEDIAN, MINIMUM, MODE, RANGE, ROOT_MEAN_SQUARE, STANDARD_DEVIATION | maps to | public file, read |
| mtconnect | `mtconnect-reset-trigger` | signal counter behaviour: reset and rollover (C2) | DataItemResetValueEnum: ACTION_COMPLETE, ANNUAL, DAY, LIFE, MAINTENANCE, MONTH, POWER_ON, SHIFT, WEEK | preserves semantics from | public file, read |
| mtconnect | `mtconnect-units` | unit registry (C1); source unit kept beside the canonical one | UnitsEnum (53 values) and NativeUnitsEnum (97 values) | requires transformation | public file, read |
| sunspec | `sunspec-point-types` | signal value_kind, counter behaviour, state set (C2) | Point types acc32, acc64, enum16, bitfield16, bitfield32, sunssf | maps to | public file, read |
| sunspec | `sunspec-scale-factor` | source value and conversion lineage; value_transform of a Vocabulary Mapping (C10) | Scale factor point (sunssf) applied to a value point | requires transformation | public file, read |
| sunspec | `sunspec-units` | unit registry (C1) | Free unit strings: V, A, W, VA, var, Wh, Hz, Pct, and both Var and var, Wh and WH, W/m2 and W/m^2 | requires transformation | public file, read |
| gs1-epcis | `epcis-sensor-report` | Observation with observation_interval and a derived method (C4, C9) | sensorReport: type, value, minValue, maxValue, meanValue, sDev, percRank, percValue, uom; sensorMetadata: time, startTime, endTime, deviceID, dataProcessingMethod | maps to | public file, read |
| gs1-epcis | `epcis-business-context` | Operational Context (C7): lot, shipment | EPCIS event dimensions what, where, why (business step, disposition) | requires profile | public file, read |
| redfish | `redfish-thresholds` | signal limits with timed rule, hysteresis and clear delay (C5) | Thresholds: LowerCaution, LowerCritical, LowerFatal, UpperCaution, UpperCritical, UpperFatal, each with Reading, Activation, DwellTime, HysteresisReading, HysteresisDuration | maps to | public file, read |
| redfish | `redfish-reading-context` | signal_context ranges, sampling interval; counters (C2) | ReadingRangeMin, ReadingRangeMax, Accuracy, Precision, SensingInterval, AveragingInterval, PeakReading, LifetimeReading, SensorResetTime, ReadingBasis | maps to | public file, read |
| designation-systems | `reference-designation-as-identifier` | identity.identifier_assignments with role reference_designation (C3) | A reference designation of a plant item | supports interoperability with | recalled, to be verified |
| other-sector | `sector-point-names` | signal metric and source binding (C3); Vocabulary Mapping (C10) | Sector point names, for example the logical nodes of a wind turbine or the parameter groups of a vehicle network | supports interoperability with | recalled, to be verified |
| deidentification-guidance | `reidentification-test-record` | origin-free release manifest: reserve option reidentification_test (P6) | Re-identification study (NIST); motivated intruder test (ICO); singling out, linkability, inference (Working Party) | preserves semantics from | public page, read |
| deidentification-guidance | `generalisation-and-suppression` | release groups, version detail and banded properties; reserve option group_threshold (P6) | Transforming quasi-identifiers; generalisation; suppression of small groups | preserves semantics from | public page, read |
