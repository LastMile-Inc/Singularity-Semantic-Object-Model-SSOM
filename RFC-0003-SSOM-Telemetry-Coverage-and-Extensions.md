# RFC-0003: SSOM Telemetry Coverage and Extensions

- **Status:** DRAFT. Not part of the standard. Open for comment.
- **Category:** Standards Track
- **Intended Version:** not assigned. Every change is written as an additive change of the kind RFC-0002 section 9 allows in a minor release. Versioning is the maintainers' step.
- **Created:** 2026-12
- **Updates:** RFC-0002, if accepted
- **License:** Apache-2.0

## Abstract

SSOM v1.0.0 was tested against the kinds of data that industrial telemetry produces: twenty-one data patterns, the typical measurements of thirteen industries, and the context six source protocols supply. Many patterns hold as published. Several do not, or hold only by putting meaning into a free string, an untyped value or an ungoverned extension. This RFC proposes sixteen additions that close those gaps: ten to the core model (C1 to C10) and six profiles (P1 to P6). Each is stated with its motivation, scope, compatibility, examples and alternatives, as `governance.md` asks, and each comes with draft schemas, valid and invalid fixtures, and validation code that can be run.

The evidence and the method are in `docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md`.

## Status of this document and where the draft material lives

Nothing in this RFC changes the v1.0.0 release surface. The published schemas, registry, fixtures, checklists and validation harness are byte-for-byte unchanged, and `conformance/validate-schemas.mjs` gives the same 102 results as before.

Note added with SSOM Core v1.0.1: the current release is SSOM Core v1.0.1, a patch release of v1.0.0 that corrects the base address of the schema identifiers and changes no meaning. Where this RFC says v1.0.0 or v1.0, the statement holds for v1.0.1. That release, and not this RFC, changed the `$id` line of each published schema; nothing else in the published schemas, registry, fixtures, checklists or validation harness has changed since v1.0.0. The draft schemas carry the same base, so the rule in the paragraph after the table still holds.

The draft material sits beside the published material, in clearly named draft locations:

| Material | Location |
|---|---|
| Draft schemas (changed copies of published schemas, and new schemas) | `schemas/draft/rfc-0003/jsonschema/` |
| Draft quantity kind and unit registry | `schemas/draft/rfc-0003/registry/` |
| Draft fixtures, valid and invalid | `conformance/draft/rfc-0003/fixtures/valid/`, `conformance/draft/rfc-0003/fixtures/invalid/` |
| Draft validation harness | `conformance/draft/rfc-0003/validate-draft.mjs` |
| Draft conformance checklist | `conformance/draft/rfc-0003/checklist-rfc-0003-draft.md` |
| Coverage examples and measurement scripts | `conformance/draft/rfc-0003/examples/`, `conformance/draft/rfc-0003/measurements/` |
| Draft standards crosswalk | `docs/standards-crosswalk-matrix-rfc-0003-draft.json` |

A draft schema that changes a published schema has the same file name and the same `$id` as the published one. The draft harness loads the published schemas and lets a draft file replace the published file of the same name. It then runs every v1.0.0 check again under that overlay, which is the test that an existing v1.0 record validates exactly as before, and adds the draft checks. `schemas/draft/rfc-0003/README.md` states the rule in full.

Draft fixtures and the draft registry carry the version label `1.1.0-draft`. The label is a placeholder so that draft records cannot be mistaken for v1.0 records. It does not assign a version.

## Limits of this draft

- **Every example is hand-built.** The fixtures, the coverage examples and the measurement samples were written or generated for this RFC. Nothing has been run on data from a real plant.
- **The numbers in the origin-free profile are placeholders.** The holding window and the settings of the reserve options of P6 (the party minimum, the largest share, the time grid, the shift range and the others) show the mechanism. No value is recommended, and nothing here shows what value is enough.
- **Nothing has had outside review.** No standards body, vendor, operator or independent tester has reviewed the proposals, the crosswalk or the profiles.
- **No legal claim is made.** Neither P4 nor P6 claims that a release is "anonymised" under any law. Removing identifying fields does not by itself prevent tracing by combination; the reserve options of P6 exist for that. No re-identification test has been run.
- **Several standards were not read.** Where a standard is sold, its text was not read and is not quoted. Statements about it are marked as recalled and to be verified, in the crosswalk and in the sections below.
- **Validation is structural.** The draft harness checks schemas and stated invariants on fixtures. It does not show that a producer or a consumer exists that implements them.

## How to read a section

Each core proposal (C) has: Motivation, Scope, Semantic change, Draft artifacts, Compatibility, Examples and validation, and Alternatives considered. Where a published model already names the thing, an Alignment subsection says which model, and whether the statement rests on a public file that was read, a public page that was read, or is recalled and to be verified.

Each profile (P) has what `governance.md` asks of a profile proposal: scope and semantic invariants, required schemas and fixtures, and a claim boundary, together with motivation, compatibility and alternatives.

Fixture names are given without their directory. Valid fixtures are in `conformance/draft/rfc-0003/fixtures/valid/` and invalid fixtures in `conformance/draft/rfc-0003/fixtures/invalid/`. Function names are functions of the draft harness. In lists of draft artifacts, a path under `schemas/draft/rfc-0003/jsonschema/` that has the name of a published schema is the changed copy of that schema.

A proposal can be accepted or declined on its own unless its section names a dependency.

## Index of proposals

| Id | Proposal | Kind | Depends on |
|---|---|---|---|
| C1 | Quantity kind and unit registry | core vocabulary | none |
| C2 | Signal behaviour (role, value kind, state set, counter, reporting and deadband, range) | core, optional fields | none |
| C3 | Signal record and source binding | core, new record kind | none |
| C4 | Observation interval and sample series | core, optional fields | none |
| C5 | Limits, timed rules and suppression kinds | core, optional fields | C3 for a shared limit set |
| C6 | Attribute assertions and references to published dictionaries and hierarchies | core, optional fields | C1 |
| C7 | Operational context record and references | core, new record kind | none |
| C8 | Unit state and named comparability | core, optional fields | none |
| C9 | Derived measurement and derivation window | core, optional fields | C1 |
| C10 | Vocabulary growth: provisional terms, mappings as evidence, governed acceptance | core, new record type | C1, C3, C8 |
| P1 | Batch production context profile | domain profile | C7 |
| P2 | Mobile asset geographic position profile | domain profile | none |
| P3 | Data completeness profile | domain profile | C2, C3 |
| P4 | De-identified contribution profile | domain profile | C3, C4, C6, C8 |
| P5 | Columnar binding | binding profile | C3, C8 |
| P6 | Origin-free release profile | domain profile | C10, P4 |

A general note on compatibility applies to every core proposal. The v1.0 core schemas accept unknown properties. A v1.0 record that happens to carry an undeclared property with the name of one of the properties proposed here would, after acceptance, be checked against the new definition. No published fixture carries such a property.

## C1. Quantity kind and unit registry

**Kind of change:** core model (vocabulary).

### Motivation

`common.json#/$defs/quantityKind` lists 14 quantity kinds. The validation harness's built-in unit table knows 14 unit codes covering 7 of them. A canonical measurement of current, voltage, energy, level, concentration, rotational speed or position is accepted by `observation.json` and rejected by `validateMeasurementObservation`. Active, reactive and apparent power, frequency, power factor, mass flow, density, humidity, pH, turbidity, conductivity, speed, angle, torque, force, mass, length, duration and count are in neither. In the coverage review (`docs/reviews/SSOM_RFC_0003_Telemetry_Coverage_And_Standards_Alignment_Review.md`), 44 of 161 typical measurements across 13 industries could be stored as a comparable measurement. The rest could only be stored as raw, non-comparable evidence, which is the treatment RFC-0002 section 4 reserves for readings whose unit is unknown.

### Scope

Quantity kinds, unit codes, and their references to published unit vocabularies. No conversion arithmetic. No change to how an Observation is shaped.

### Semantic change

1. Governed quantity kinds and the unit codes accepted for each are published as a machine-readable registry, in the same way the relationship vocabulary already is.
2. **Code system.** Every unit entry carries a `reference_code` that is a case-sensitive UCUM code (Unified Code for Units of Measure, version 2.2). The registry is an index of references. It is not a new universal unit catalogue, so RFC-0002 section 5.5.2 rule 10 still holds.
3. **Identifier.** Each unit also carries the QUDT unit identifier where QUDT has one (71 of 73), and each quantity kind carries the QUDT quantity kind where one fits, with a stated closeness of match (39 of 40). QUDT gives a stable web identifier, a dimension vector and a conversion multiplier per unit. UCUM gives the code a device or a file can carry. The two are used together; neither replaces the other.
4. **Form of the code.** Where QUDT lists a UCUM code for the unit, the registry uses exactly that string, so the two references can be checked against each other by a program.
5. **Dimension.** Each unit carries the QUDT dimension vector. Each quantity kind lists the dimension vectors it allows. A unit whose dimension its quantity kind does not allow is rejected. This is a second, independent check on the unit to quantity kind table.
6. **Cross reference.** The UN/CEFACT Recommendation 20 common code is carried where QUDT lists one. It is a cross reference only and was not checked against the UNECE list itself.
7. A unit code MAY serve more than one quantity kind (percent serves a ratio, a level and a valve opening). A canonical measurement is valid only if both its source unit and its canonical unit are registered for its quantity kind.
8. The `quantityKind` enum in `common.json` and the registry MUST list the same kinds. The draft harness checks this.
9. 26 quantity kinds are added. The 14 existing kinds keep their codes.

### Findings of the reference check

The check is `conformance/draft/rfc-0003/measurements/verify-unit-references.mjs`; its recorded result is `unit-reference-verification.json` beside it.

- All 73 UCUM codes parse as valid in the UCUM implementation published by the U.S. National Library of Medicine (`@lhncbc/ucum-lhc` 8.0.1). For 68 of the 71 units that have a QUDT identifier, the registry's UCUM code equals the one QUDT lists. The other three (the unity, NTU, percent relative humidity) have a QUDT entry with no UCUM code; their UCUM codes use the unity or percent with an annotation, and the registry says so.
- All 71 dimension vectors equal QUDT's. The size of one unit in SI base units, computed by the UCUM parser, was compared with the QUDT conversion multiplier for 69 units: 66 agree. Revolutions per minute differs because QUDT states it in radians per second. pH is logarithmic. QUDT gives NTU a multiplier of zero.
- `concentration` (a v1.0 quantity kind) is not one quantity kind. Its registered units are a mass per volume (`mg.L-1`) and fractions (`%`, `[ppm]`, `[ppb]`). QUDT separates these (MassConcentration, MassFraction, VolumeFraction) and its own `Concentration` is amount of substance per volume, which fits none of the registered units. The registry records `match: none` and says why. Splitting the kind is an open point; it is not done here because `concentration` is a v1.0 term.
- `level` allows a length and a percentage. The registry lists both dimensions and records the QUDT match as `close`.
- Two units have no QUDT entry: thousand standard cubic feet per day and normal cubic metres per hour. Their UCUM codes are built from UCUM atoms with an annotation. No unit code system carries the reference temperature and pressure. A standard or normal volume is comparable only when the Signal states its reference conditions, and no field for them is proposed yet.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`quantityKind` enum widened from 14 to 40 values)
- `schemas/draft/rfc-0003/jsonschema/quantity-kind-unit-registry.json` (new)
- `schemas/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json` (new)
- `conformance/draft/rfc-0003/validate-draft.mjs` (unit table read from the registry, same error messages; `ensureQuantityKindUnitRegistrySemantics`, `ensureUnitReferenceSemantics`)
- `conformance/draft/rfc-0003/measurements/verify-unit-references.mjs` (the check against UCUM and QUDT, run outside the repository validation)

### Compatibility

Additive. Every v0.3 to v1.0 fixture gives the same result as before. A v1.0 producer is unaffected. A v1.0 consumer that validates against the v1.0 enum will reject a record that uses one of the 26 new kinds, which is the normal effect of widening an enum in a minor release.

### Examples and validation

- valid: `observation-transformer-load-apparent-power-normalized.json`, `observation-motor-current-ampere-normalized.json`, `unit-registry-extract-pressure-and-length.json`
- invalid: `observation-apparent-power-with-active-power-unit.json`, `observation-quantity-kind-not-in-registry.json`, `unit-registry-length-unit-listed-for-pressure.json`, `unit-registry-unit-without-reference-identifier.json`, `unit-registry-reference-code-differs-from-ucum.json`
- validation: registry equals enum, no repeated codes, every kind has a unit, every unit has a reference code, an identifier or a stated reason for none, and a dimension its kinds allow

### Alternatives considered

- Reference QUDT or UCUM directly and drop the enum. Rejected for now: the enum is what makes a v1.0 record checkable offline, and RFC-0002 section 13 lists unit alignment as an open question that this registry narrows without closing.
- Carry only one of UCUM and QUDT. Rejected: UCUM has no quantity kinds and no identifiers; QUDT's identifiers are not what devices and files carry. Each also serves as a check on the other.
- Leave the kinds to each domain profile. Rejected: power, frequency, mass flow and humidity are not specific to one industry.

### Sources

- UCUM: `ucum-essence.xml` from the UCUM organisation's public repository (public file, read).
- QUDT: units and quantity kinds vocabularies from the QUDT public repository, CC BY 4.0 (public files, read).
- The UN/CEFACT codes are as listed in the QUDT file (public file, read); the UNECE list itself was not read.

### Open points

- The check against UCUM and QUDT needs the two QUDT files and a UCUM parser, so it is not part of `npm run validate`. The draft harness checks the internal consistency of the registry only. Whether the outside check becomes part of the repository build is a question for the maintainers.
- QUDT is versioned by release. The registry records the repository commit that was read, not a numbered release.
- Whether `concentration` is split, and where the reference conditions of a standard or normal volume are carried.

## C2. Signal behaviour

**Kind of change:** core model (optional fields on the existing `signalContext`).

### Motivation

`signalContext` says what a signal measures and in what unit. It does not say how to read a value of it. Four everyday cases have no named field in v1.0:

- an enumerated state (breaker open or closed) has no list of allowed states and no mapping from the source code;
- a running total (an energy or flow register) cannot be told from an instantaneous value, and a fall from 99,999,871 to 43 cannot be told from a fault;
- a setpoint or a command that is its own series can only be recognised by the wording of the free-text `metric`;
- a point that reports only on change (DNP3 events, BACnet change of value, IEC 61850 `dchg`, historian exception reporting) cannot state its deadband, so a silence cannot be read as "unchanged within the deadband". `docs/source-system-mapping-guidance-v0.9.json` records that historian compression semantics are not standardized.

### Scope

Six optional properties on `signalContext`. No new record kind.

### Semantic change

1. `signal_role` states whether the series is `measured`, a `setpoint`, a `command` or `calculated` at the source. A `command` series is evidence that an instruction was issued. It is never an instruction to a device (RFC-0002 section 2.2).
2. `value_kind` states whether a value is `instantaneous`, an `accumulating_counter`, an `interval` value or a `state`.
3. `state_set` lists the allowed states and, for each, the source value that means it. When `value_kind` is `state`, the Observation `value` MUST be one of the listed states, or null when `quality.status` is `bad` or `missing`.
4. `counter` carries `rollover_modulus` and `reset_behaviour`. The Observation `value` of a running total is a non-negative number, or null when `quality.status` is `bad` or `missing`. When a running total is lower than the previous value of the same series, the Observation MUST carry `counter.discontinuity` (`rollover`, `reset` or `source_replaced`). A consumer computes the consumption across a `rollover` as `value + rollover_modulus - previous`. Across a `reset` or `source_replaced` it MUST NOT assume continuity.
5. `reporting` carries `mode`, `expected_interval`, `deadband` and `heartbeat_interval`. With `mode` `report_by_exception`, the absence of a value between two reports means the value stayed within the deadband of the earlier report, for no longer than `heartbeat_interval`. Silence longer than `heartbeat_interval` is missing data.
6. A deadband states its `basis`: `absolute`, `percent_of_range` or `percent_of_value`. A deadband given as a percentage of range requires the range on the signal.
7. `instrument_range` (the span the instrument can report) is added beside the v1.0 `engineering_range` (the span the point is expected to take in normal operation). `engineering_range` keeps its v1.0 definition.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`signalRole`, `signalValueKind`, `counterBehaviour`, `reportingBehaviour`, `stateSet`, `valueRange`; six optional properties and two conditional requirements on `signalContext`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureSignalBehaviourSemantics`, `ensureCounterSeriesSemantics`, `ensureSignalRangeSemantics`)

### Compatibility

Additive. All properties are optional and no earlier fixture uses these names. The two conditional requirements apply only when the new `value_kind` is present.

### Examples and validation

- valid: `observation-breaker-position-enumerated-state.json`, `observation-breaker-position-no-value-bad-quality.json`, `observation-pump-speed-setpoint-series.json`, `observation-pump-run-command-series.json`, `observation-recloser-current-report-by-exception-deadband.json`, `observation-recloser-current-deadband-percent-of-range.json`, `signal-behaviour-bundle-energy-register-rollover.json`, `observation-energy-register-no-value-bad-quality.json`
- invalid: `observation-breaker-position-state-not-in-state-set.json`, `observation-breaker-position-no-value-good-quality.json`, `observation-energy-register-no-value-good-quality.json`, `signal-behaviour-bundle-counter-fall-without-discontinuity.json`, `observation-report-by-exception-without-deadband.json`, `observation-deadband-percent-of-range-without-range.json`

### Alternatives considered

- A State Transition for every state point. Kept as it is for transitions; it does not replace a polled state value or list the allowed states.
- A separate record for counters. Rejected: a counter reading is an Observation; only its reading rule differs.
- Leave deadband to protocol mapping guidance. Rejected: the meaning of silence is semantic, and it is the same in every protocol.

### Alignment with published models

| Addition | Published model it follows | Basis |
|---|---|---|
| deadband `basis` | OPC UA core NodeSet, `ExceptionDeviationFormat` (AbsoluteValue, PercentOfValue, PercentOfRange, PercentOfEURange) | public file, read |
| `engineering_range`, `instrument_range` | OPC UA core NodeSet, `BaseAnalogType` (EURange, InstrumentRange); DMTF Redfish `Sensor` (ReadingRangeMin, ReadingRangeMax) | public files, read |
| state set with source values | OPC UA `MultiStateDiscreteType` and `TwoStateDiscreteType` name the states of a discrete item | public file, read |

## C3. Signal record and source binding

**Kind of change:** core model (one new record kind, one optional reference on Observation, eleven identifier roles).

**Depends on:** nothing. Uses C2 fields when present.

### Motivation

v1.0 holds the definition of a measurement point only as `signal_context`, embedded in each Observation. Three things follow.

1. The same context is repeated on every reading. The v0.6 pressure fixture is about 3.8 kB of JSON for one number.
2. There is no SSOM record that says "source point X is this metric of this asset, from this date to that date". The protocol examples of the coverage review show that Sparkplug B, Modbus, DNP3 and IEC 61850 supply a point address and never an asset. The binding is where the meaning is added, and it has no home.
3. `identifierRole` names OPC UA, historian, SCADA and BMS identifiers, and has no value for a Sparkplug metric, a Modbus register, a DNP3 point or an IEC 61850 object reference.

### Scope

A Signal record, an optional `signal_ref` on Observation, and eleven identifier roles. `signal_context` on an Observation stays valid.

### Semantic change

1. A **Signal** is the standing definition of one series of Observations on one subject. It carries `subject_ref`, `metric`, the existing `signalContext`, optional `calibration_context`, and its validity in `state_lineage`.
2. A Signal carries `source_identifier_assignments`: existing `identifierAssignment` entries that bind a source point address to the Signal over a validity period. The existing rule that one identifier cannot be held by two holders at once applies to source points.
3. An Observation MAY carry `signal_ref`. Its measurement context is then the Signal's context. `signal_ref` satisfies the measurement-safety requirement for signal semantics. The Observation's `subject_ref` and `metric` MUST equal the Signal's, and its `event_time` MUST fall inside the Signal's validity.
4. A change in what a point means (sensor replaced, range changed, register re-used) is a new Signal that supersedes the old one. Readings taken before the change keep the old Signal.
5. A source point whose asset is not yet known is bound to a Signal on an unclassified logical asset with low confidence. Its readings are kept as raw, non-comparable evidence with `quality.validation_status` `partial`. When the asset is identified, a new Signal supersedes the provisional one. Nothing is rewritten.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/signal.json` (new)
- `schemas/draft/rfc-0003/jsonschema/observation.json` (`signal_ref`)
- `schemas/draft/rfc-0003/jsonschema/common.json` (`identifierRole` gains `sparkplug_metric`, `mqtt_topic`, `modbus_register`, `dnp3_point`, `iec61850_object_reference`, `bacnet_object_identifier`, `ethernet_ip_tag`, `s7_address`, `reference_designation`, `cim_mrid`, `aas_global_asset_id`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureSignalBindingSemantics`; `validateMeasurementObservation` accepts `signal_ref` as signal semantics)

### Compatibility

Additive. An Observation without `signal_ref` is read exactly as in v1.0. A v1.0 consumer that receives an Observation with `signal_ref` and no `signal_context` still validates it against `observation.json`, and loses the context unless it resolves the reference.

### Examples and validation

- valid: `signal-binding-bundle-transformer-top-oil-sensor-replaced.json`, `observation-top-oil-by-signal-reference.json`, `signal-binding-bundle-source-point-not-yet-identified.json`
- invalid: `signal-binding-bundle-observation-outside-signal-validity.json`, `signal-binding-bundle-source-point-claimed-by-two-signals.json`

### Alternatives considered

- Model each measurement point as an Asset with `device_roles`. Rejected: a point is not a thing that is installed or replaced; a transmitter with four outputs is one asset and four signals.
- Keep the binding in a mapping package outside SSOM (`provenance.mapping_package_id`). Rejected: the binding decides which asset a reading belongs to, and that is the semantic fact SSOM exists to hold.

### Alignment with published models

| Addition | Published model it follows | Basis |
|---|---|---|
| identifier role `cim_mrid` | CIM `IdentifiedObject.mRID`, as carried by an open-source class library for CGMES 2.4.15 | public file, read; the IEC 61970 text is sold and was not read |
| identifier role `aas_global_asset_id` | Asset Administration Shell `globalAssetId`, as used in the IDTA submodel templates | public file, read |
| identifier role `reference_designation` | IEC 81346 reference designations and the power-plant designation systems built on them | recalled, to be verified; the texts are sold |
| Signal as the thing that is measured at one place on an asset | the measurement location of MIMOSA CCOM | public file, read; stated at the level of concepts only |

## C4. Observation interval and sample series

**Kind of change:** core model (two optional properties on Observation).

### Motivation

An Observation has one `event_time`. Two kinds of value do not fit one instant.

- An interval value (energy over 15 minutes, a daily flow total, an hourly average). `signal_context.sampling_interval` and `aggregation_method` say the value spans 15 minutes. Nothing says whether `event_time` is the start or the end. Metering systems use both conventions, so two correct implementers produce series that are one interval apart.
- A waveform, a spectrum or a profile. `value` is untyped, so an array is accepted, but no named field holds the sample spacing, the number of samples, whether the axis is time or frequency, or a pointer to a block too large to inline. The published schemas have no field for a waveform or a spectrum.

### Scope

`observation_interval` and `sample_series` on Observation. A sample series is still one Observation of one signal. This proposal does not define a file format for the referenced payload.

### Semantic change

1. `observation_interval` carries `start` and `end`. When present, `event_time` MUST equal `end`. A mapping from a start-stamped source moves the stamp and keeps the source stamp in `original_measurement.source_timestamp`.
2. `sample_series` declares `axis` (`time`, `frequency`, `order`, `distance`, `index`), `sample_count`, `axis_start`, `axis_step` and `axis_unit`. With `axis_scale` `linear` (the default), sample *n* lies at `axis_start + n * axis_step`. With `axis_scale` `log10` or `ln`, the logarithm of the axis value advances by `axis_step`, which carries constant-percentage-band spectra such as third-octave bands; `axis_start` MUST then be above zero.
3. With `encoding` `inline`, `value` is an array of exactly `sample_count` numbers. With `encoding` `reference`, `value` is null and `payload_ref` plus `payload_hash` identify the block. The unit of the samples is the unit of the Observation.
4. A time-axis series also carries `observation_interval` for the capture window.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`observationInterval`, `sampleSeries`)
- `schemas/draft/rfc-0003/jsonschema/observation.json` (`observation_interval`, `sample_series`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureObservationExtentSemantics`, `ensureSampleAxisSemantics`)

### Compatibility

Additive. Both properties are optional. A v1.0 consumer reads an interval Observation as a point value at the interval end, which is the most common existing convention.

### Examples and validation

- valid: `observation-energy-interval-15-minutes.json`, `observation-vibration-waveform-inline-sample-series.json`, `observation-vibration-spectrum-referenced-sample-series.json`, `observation-vibration-third-octave-band-spectrum.json`
- invalid: `observation-interval-event-time-not-at-interval-end.json`, `observation-sample-series-count-mismatch.json`, `observation-referenced-sample-series-without-payload-reference.json`, `observation-logarithmic-axis-starting-at-zero.json`

### Alternatives considered

- One Observation per sample. Rejected: a 65,536-sample capture at 25.6 kHz is one measurement, and per-sample provenance would be 65,536 copies of the same statement.
- A `time_label` flag (start or end) in place of explicit ends. Rejected: explicit ends also cover irregular intervals such as a billing month.
- Irregular series (unequal spacing). Not covered. No evidence yet that it is needed.

### Alignment with published models

| Addition | Published model it follows | Basis |
|---|---|---|
| `axis_scale` | OPC UA core NodeSet, `AxisScaleEnumeration` (Linear, Log, Ln) | public file, read |
| band spectrum as a sample series | MIMOSA CCOM and OSA-CBM each treat a constant-percentage-band spectrum as its own kind of data | public files, read; stated at the level of concepts only |
| interval with explicit start and end | W3C SOSA and OGC SensorThings `phenomenonTime`, which may be an interval | public files, read |

## C5. Limits, timed rules and suppression kinds

**Kind of change:** core model (six optional properties on the existing `thresholdReference`, one on `signalContext`, one on Condition, two on the existing `suppressionContext`).

**Depends on:** C3 for a limit set that is held once on a Signal. Without C3 the limit set sits in each Observation's `signal_context`.

### Motivation

- A limit exists before any alarm. v1.0 has `thresholdReference` only inside an Alarm that has already been raised, and `signal_context.alarm_threshold`, which is one value with no level. Warning and breach limits, and the dates between which each value applied, have no named home. The coverage examples could only carry them as generic Source Assertions with invented property names.
- A rule such as "above 115 degC for 10 minutes" has a value and a duration. `thresholdReference` has no duration, so the "for 10 minutes" can only be written inside a free-text reference.
- A Condition records when it was detected. It can be marked `resolved`, with no field for when.
- A suppressed or shelved alarm states one free-text reason. Whether the operator shelved it for a time, shelved it until it next clears, the design suppresses it, or it is out of service is not named.

### Scope

Limits on a signal, the duration part of a threshold rule, the clearing behaviour of a limit, the end time of a Condition, and the kind of an alarm suppression. Rule logic beyond one threshold with a duration (compound rules, expressions, workflows) stays outside SSOM.

### Semantic change

1. `thresholdReference` gains `limit_id`, `persistence_duration`, `clear_delay_duration`, `hysteresis`, `valid_from` and `valid_to`. `persistence_duration` is how long a value must stay beyond the limit before the alarm is raised. `clear_delay_duration` is how long it must stay back inside before the alarm clears. `hysteresis` is how far inside the limit it must return.
2. `signalContext` gains `limits`, a list of thresholds that each carry a `limit_id`. Warning and breach levels use the existing `threshold_type` values: `high` and `low` for the warning level, `high_high` and `low_low` for the breach level.
3. Two limits of the same level on one signal MUST NOT overlap in validity. Where both apply, a `high` limit MUST lie below the `high_high` limit and a `low_low` limit below the `low` limit. A changed limit is a new entry with a new validity. The earlier entry is kept.
4. An Alarm whose `threshold` carries `persistence_duration` MUST cite, on its `raised` transition, the first and last breaching Observations. They MUST lie beyond the threshold and span at least the duration, and `raised_at` MUST NOT be earlier than the first breaching Observation plus the duration.
5. A Condition MAY carry `resolved_at`. It MUST NOT be earlier than `detected_at`, and it requires `lifecycle_state` `resolved` or `closed`.
6. `suppression_context` gains `suppression_kind` (`shelved_timed`, `shelved_one_shot`, `suppressed_by_design`, `out_of_service`) and `max_time_shelved`. A shelved alarm carries a shelving kind, a suppressed alarm a suppression kind, and a timed shelving MUST NOT last longer than `max_time_shelved`.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`thresholdReference`, `signalContext.limits`, `suppressionContext`)
- `schemas/draft/rfc-0003/jsonschema/condition.json` (`resolved_at`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureLimitSetSemantics`, `ensureTimedRuleSemantics`, `ensureAlarmSuppressionKindSemantics`)

### Compatibility

Additive. All new properties are optional. The v0.8 event and alarm fixtures give the same result.

### Examples and validation

- valid: `timed-rule-bundle-hot-spot-above-limit-for-ten-minutes.json`, `signal-limits-warning-and-breach-with-succession.json`, `signal-limits-with-hysteresis-and-clear-delay.json`, `alarm-shelved-timed-within-longest-time.json`, `alarm-suppressed-by-design-while-pump-stopped.json`
- invalid: `timed-rule-bundle-alarm-raised-before-persistence-elapsed.json`, `timed-rule-bundle-condition-resolved-before-detected.json`, `signal-limits-same-level-overlapping-validity.json`, `signal-limits-warning-above-breach.json`, `signal-limit-with-negative-hysteresis.json`, `alarm-shelved-with-design-suppression-kind.json`, `alarm-shelved-longer-than-longest-time.json`, `alarm-suppression-kind-not-listed.json`

### Alternatives considered

- A separate Limit record kind. Rejected as larger than needed: a limit belongs to one signal and `thresholdReference` already describes it.
- A named `level` property with values warning and breach. Rejected: `threshold_type` already separates the two levels in the way alarm practice does.
- Carry the rule in a private rule engine and keep only the fired Alarm in SSOM. Rejected for the limit and its duration, because a reader of the Alarm must be able to check why it fired. Accepted for everything more complex than that.

### Alignment with published models

| Addition | Published model it follows | Basis |
|---|---|---|
| `persistence_duration`, `clear_delay_duration`, `hysteresis` | OPC UA Part 9 online reference and NodeSet: `OnDelay`, `OffDelay`, and the limit deadbands of `LimitAlarmType`. DMTF Redfish `Threshold` (DwellTime, HysteresisReading, HysteresisDuration). MIMOSA CCOM has corresponding concepts for its alarm regions. | public pages and files, read; MIMOSA stated at the level of concepts only |
| `suppression_kind`, `max_time_shelved` | OPC UA Part 9 online reference and NodeSet: `ShelvedStateMachineType` (TimedShelved, OneShotShelved, Unshelved), `SuppressedState`, `OutOfServiceState`, `MaxTimeShelved`. OPC UA Part 9 section 4.8 refers to the alarm model defined in ISA 18.2; no other statement of the relation was found in the pages read. | public pages and file, read |

`persistence_duration` is the same thing as the OPC UA `OnDelay`.

### What was not taken, and why

- **The ISA-18.2 / IEC 62682 text itself.** It is sold and was not read. The three ways of suppressing an alarm (shelving, suppression by design, out of service) are recalled from it and are confirmed here only through the OPC UA public model. The terms and their definitions must be checked against the standard before this proposal is accepted.
- **Alarm class and priority vocabularies.** OPC UA lists condition classes (process, maintenance, system, safety, highly managed, and others). SSOM v1.0 carries `alarm_type`, `severity` and `priority` as it stands. No change is proposed until the standard has been read.
- **Latching, silencing, re-alarm time.** They describe the operator display, not the plant fact.

### Known gap

SSOM v1.0 requires an end time on every suppressed or shelved alarm. A one-shot shelving has no end time until the alarm clears. A faithful record of an open one-shot shelving is therefore not valid v1.0. This draft does not relax the v1.0 rule, because a published negative fixture depends on it. It is an open question for the maintainers.

## C6. Attribute assertions and references to published dictionaries and hierarchies

**Kind of change:** core model (one optional list on Asset and on Equipment Model, one optional property on Functional Location).

**Depends on:** C1 for the unit check.

### Motivation

An Asset carries identity, classification and a reference to its model. A rating (50 MVA), a design voltage, a vector group, a cooling configuration, a firmware version and an in-service date have no named field. `asset.json` offers only `context`, a free object. These values are read with telemetry all the time: "load is 98 % of rating" needs the rating, with its unit, as of the date of the reading. A replacement that raises the rating of a unit from 25 MVA to 50 MVA changes the answer.

Two related gaps concern published references. A nameplate property often has an entry in a published property dictionary, and v1.0 has no field for the identifier of that entry. A place often has a level in a published equipment hierarchy, and v1.0 has only the free `location_type`.

### Scope

A list of attribute assertions on Asset and on Equipment Model, an optional reference from an attribute to a published dictionary entry, and an optional hierarchy level on Functional Location. No attribute dictionary and no hierarchy are defined here; those belong to domain profiles.

### Semantic change

1. `attribute_assertions` is a list of standing facts. Each has an `attribute_code`, a `value`, an optional `unit` and `quantity_kind`, who asserted it, and `valid_from` and `valid_to`. The shape mirrors the existing `classification_assertions`.
2. A fact that is true of every unit of a model is asserted on the Equipment Model. A fact that is true of one unit (firmware, in-service date, a field modification) is asserted on the Asset. An Asset assertion overrides the model's for the same code.
3. Two values of one attribute on one holder MUST NOT be valid at the same time. A changed value is a new assertion. The earlier one is kept with its `valid_to`.
4. When `quantity_kind` is given, the value is numeric and the unit MUST be registered for that kind.
5. An attribute assertion MAY carry a `dictionary_reference` with a `scheme`, an `identifier` and an optional `dictionary_version`. SSOM carries the identifier of the entry and never the entry. One dictionary entry MUST NOT be given to two different attributes of one holder. With scheme `irdi` the identifier MUST have the shape of an international registration data identifier.
6. A Functional Location MAY carry a `hierarchy_level` with a `scheme` and a `level`. One scheme is listed, `iec62264_role_based_equipment`. Where a place and its parent use the same scheme, the place MUST NOT sit under a place of a lower level.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`attributeAssertion`, `dictionaryReference`, `hierarchyLevel`)
- `schemas/draft/rfc-0003/jsonschema/asset.json`, `schemas/draft/rfc-0003/jsonschema/equipment-model.json` (`attribute_assertions`)
- `schemas/draft/rfc-0003/jsonschema/functional-location.json` (`hierarchy_level`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureAttributeAssertionSemantics`, `ensureDictionaryReferenceSemantics`, `ensureHierarchyLevelSemantics`)

### Compatibility

Additive. The property is optional.

### Examples and validation

- valid: `asset-transformer-t4-attribute-assertions.json`, `equipment-model-transformer-rated-attributes.json`, `equipment-model-nameplate-attributes-with-dictionary-references.json`, `functional-location-set-with-hierarchy-levels.json`
- invalid: `asset-attribute-two-firmware-versions-at-once.json`, `equipment-model-rated-power-in-temperature-unit.json`, `equipment-model-attribute-with-malformed-irdi.json`, `equipment-model-one-dictionary-entry-for-two-attributes.json`, `functional-location-set-cell-under-unit.json`, `functional-location-set-level-not-in-scheme.json`

### Alternatives considered

- A Source Assertion per fact. Valid in v1.0 and shown in the coverage examples (P19b). Rejected as the main route: the property name, the value shape and the unit are all free, so two implementers will not agree, and every nameplate read needs a search over assertions.
- Use `classification_assertions`. Rejected: a classification places an asset in a category; it has no value or unit.

### Alignment with published models

| Addition | Published model it follows | Basis |
|---|---|---|
| `dictionary_reference` | The IDTA Digital Nameplate submodel template 3.0.2 gives each nameplate property an identifier of the IEC Common Data Dictionary (an IRDI). | public file, read. The fixtures use placeholder identifiers of the right shape; no dictionary identifier is reproduced. |
| `hierarchy_level`, scheme `iec62264_role_based_equipment` | The level names are the values of `EquipmentLevel` in the B2MML V0701 schema. | public file, read. The order of the levels is recalled from ISA-95 Part 1 and must be checked against the standard. |

The Business To Manufacturing Markup Language (B2MML) is used courtesy of MESA International.

### What was not taken, and why

- **A hierarchy in the core.** The repository's own migration note says a full ISA-95 hierarchy is profile work. The level is therefore an optional, scheme-qualified field, and the nesting check runs only where both a place and its parent use the same scheme.
- **Property dictionaries copied into SSOM.** IEC CDD and ECLASS content is licensed. SSOM carries the identifier of the entry and never the entry.
- **Reference data of other models.** MIMOSA CCOM publishes reference data. It is a candidate vocabulary to map to, under MIMOSA's terms. None of it is copied here.

## C7. Operational context record and references

**Kind of change:** core model (one new record kind, one optional reference list on five record kinds).

### Motivation

RFC-0002 section 5.9 defines Operational Context in two sentences and says it "MUST use references or declared extensions". v1.0 ships no schema for it and no property on any record that refers to one. The only named hook is `signal_context.operating_mode_context`, a free string. So a reading cannot say which batch, lot, phase, production order, shift, trip or test it was taken in. `docs/profile-applicability-matrix-v0.9.json` states the consequence for one industry: "No batch or recipe schema family is yet present."

The need is not limited to batch plants. A haul cycle, a train trip, a vessel call, a generator test run and a maintenance window are the same shape: a named span of time on one or more assets, inside which readings mean something different.

### Scope

An Operational Context record and a list of references on Observation, Event, Alarm, Condition and Derived Assertion. Recipes, procedures and schedules as such stay outside the core (see profile P1).

### Semantic change

1. An **Operational Context** is a bounded period of operation on one or more subjects, with a type, a validity period, optional identifiers in named schemes, and an optional parent.
2. A child context MUST lie inside its parent's validity.
3. A record MAY carry `operational_context_refs`. Each referenced context MUST cover the record's subject and MUST be valid at the record's time.
4. Contexts are facts in their own right and are corrected by supersession, like other records. Stamping a record with a context does not copy the context's content into the record.
5. An Operational Context MUST NOT carry workflow, user, or control state (RFC-0002 section 5.9).

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/operational-context.json` (new)
- `schemas/draft/rfc-0003/jsonschema/common.json` (`operationalContextRefs`)
- `schemas/draft/rfc-0003/jsonschema/observation.json`, `schemas/draft/rfc-0003/jsonschema/event.json`, `schemas/draft/rfc-0003/jsonschema/alarm.json`, `schemas/draft/rfc-0003/jsonschema/condition.json`, `schemas/draft/rfc-0003/jsonschema/derived-assertion.json` (`operational_context_refs`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureOperationalContextSemantics`)

### Compatibility

Additive. The property is optional on every record.

### Examples and validation

- valid: `operational-context-bundle-bioreactor-batch-and-phase.json`
- invalid: `operational-context-bundle-observation-after-batch-end.json`, `operational-context-bundle-phase-outside-batch.json`

### Alternatives considered

- Derive the context at query time from the context's validity and subject, and store no reference on the reading. Semantically equivalent and cheaper to store. Kept as an allowed storage choice: the reference list is then a projection, and the Operational Context record remains the source. The reference on the record is needed when two contexts of one type can overlap on one subject.
- A batch-specific record. Rejected for the core: see profile P1.

## C8. Unit state and named comparability

**Kind of change:** core model (one optional property on `originalMeasurement`, one optional property on Observation, one requirement made conditional).

### Motivation

`originalMeasurement` always requires `source_unit`. Two truthful statements are therefore impossible.

- "The source gave a number and no unit." A Modbus register and a Sparkplug metric carry no unit. The coverage examples had to invent a unit code (`UNIT_NOT_STATED` in vocabulary `none`) to pass the schema (example P21a). RFC-0002 section 5.5.2 says SSOM must not guess a unit; an invented placeholder is a small guess.
- "This value is a state and has no unit." `source_representation` offers `boolean_state` and `string_state`, and the same object then demands a unit.

Separately, the marker that keeps unknown-unit evidence out of comparable views is `extensions.measurement_comparability`. It is enforced by the validation harness and defined in no schema, and it does not use the extension namespace RFC-0002 section 7.1 requires.

### Scope

How the absence of a unit is stated, and where the non-comparable marker lives.

### Semantic change

1. `original_measurement.source_unit_state` is `stated` (the default when absent), `not_stated`, or `not_applicable`. `source_unit` is required when the state is `stated` and MUST be absent otherwise.
2. `not_applicable` is allowed only when `source_representation` is `boolean_state` or `string_state`.
3. An Observation whose unit is `not_stated` MUST NOT carry a canonical measurement and MUST be marked non-comparable.
4. `comparability` is a named property of Observation with `comparable`, `comparable_view_eligible` and `reason`. The draft harness accepts the named property or the v1.0 extension. `comparable` may be true only with a canonical measurement.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`originalMeasurement`, `comparability`)
- `schemas/draft/rfc-0003/jsonschema/observation.json` (`comparability`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`validateMeasurementObservation`)

### Compatibility

Additive for data: every v0.3 to v1.0 fixture gives the same result, including the v0.6 negative fixture that expects a missing `source_unit` to be rejected. The requirement on `source_unit` is relaxed only when the new `source_unit_state` is present. A v1.0 consumer rejects an `original_measurement` without `source_unit`; a producer that must serve v1.0 consumers keeps the v1.0 form.

### Examples and validation

- valid: `observation-modbus-register-unit-not-stated.json`, `observation-breaker-position-state-unit-not-applicable.json`
- invalid: `observation-unit-not-stated-without-non-comparable-marker.json`, `observation-numeric-value-with-unit-not-applicable.json`

### Alternatives considered

- Register a unit code that means "none". Rejected: it puts a non-unit in the unit registry and every consumer must special-case it.
- Omit `original_measurement` for such readings. Allowed in v1.0, and it drops the measurement-safety checks for exactly the readings that need them.

## C9. Derived measurement and derivation window

**Kind of change:** core model (three optional properties on Derived Assertion).

**Depends on:** C1 for the unit check.

### Motivation

A Derived Assertion names its method and its evidence (RFC-0002 section 5.4.3). Its `asserted_value` is untyped and it has no unit, no quantity kind and no statement of the period it summarises. A maximum temperature over an incident, an average load over a day, a time above a limit, and an aging factor are numbers operators compare, and each is derived. In v1.0 the unit and the period live only in the wording of `asserted_property`. A derived value is therefore less comparable than the measurements it came from.

### Scope

The numeric value of a Derived Assertion and the period of evidence it covers. The catalogue of derivation methods stays outside the core.

### Semantic change

1. `asserted_measurement` carries `quantity_kind`, `value` and `unit`. The unit MUST be registered for the quantity kind.
2. When `asserted_measurement` is present, `asserted_value` MUST equal its `value`, so a v1.0 consumer reads the same number.
3. `derivation_window` states the `start` and `end` of the evidence summarised. The window MUST NOT end after `derived_at`.
4. A derived value remains a Derived Assertion. It is never rewritten as an Observation (RFC-0002 section 5.4.1 rules 3 and 10).
5. A derived value from condition monitoring MAY name the `processing_block` that produced it: `data_manipulation`, `state_detection`, `health_assessment` or `prognostic_assessment`. Advisory generation is a Recommendation and is never a Derived Assertion.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/common.json` (`derivedMeasurement`, `derivationWindow`)
- `schemas/draft/rfc-0003/jsonschema/derived-assertion.json` (`asserted_measurement`, `derivation_window`, `processing_block`)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureDerivedMeasurementSemantics`)

### Compatibility

Additive. The properties are optional. Every v0.3 to v1.0 fixture gives the same result. A v1.0 consumer ignores the new properties and still reads `asserted_value`.

### Examples and validation

- valid: `derived-assertion-aging-acceleration-factor-with-unit.json`, `derived-assertion-peak-temperature-over-window.json`, `derived-assertion-with-condition-monitoring-block.json`
- invalid: `derived-assertion-peak-temperature-in-power-unit.json`, `derived-assertion-value-differs-from-measurement.json`, `derived-assertion-window-ends-after-derivation.json`, `derived-assertion-block-advisory-generation.json`

### Alternatives considered

- Store a derived series as Observations on a Signal whose role is `calculated` (C2). Right for a value the source device calculates. Wrong for a value computed downstream of the source: RFC-0002 requires a derived object to stay distinguishable from an Observation and to name its evidence.
- Put the unit in `asserted_value` as `{value, unit}`. Valid v1.0 and ungoverned: two implementers choose two shapes.

### Alignment with published models

The six processing blocks of a condition-monitoring system, as named by MIMOSA on its public OSA-CBM page (public page, read; the statement that they are the blocks of ISO 13374 rests on that page, not on the ISO text, which is sold and was not read), map to SSOM records as follows.

| Block | SSOM record | Note |
|---|---|---|
| Data acquisition | Observation | already v1.0 |
| Data manipulation | Derived Assertion, `processing_block: data_manipulation` | a computed descriptor such as an RMS value or a spectrum |
| State detection | Derived Assertion, `processing_block: state_detection`; Condition; Alarm | which region of operation the value is in |
| Health assessment | Diagnostic; Condition; Derived Assertion, `processing_block: health_assessment` | already v1.0 objects |
| Prognostic assessment | Prognostic; Prediction | already v1.0 objects |
| Advisory generation | Recommendation | already v1.0; never a Derived Assertion |

No new record type is needed for condition monitoring.

## C10. Vocabulary growth: provisional terms, mappings as evidence, governed acceptance

**Kind of change:** core model (one new record type, one optional field on Decision authority, optional fields on registry entries).

**Depends on:** C1 (registry), C3 (signal record), C8 (comparability). Uses v1.0 Source Assertion, Inference, Decision, `provenance.mapping_package_id`, `provenance.mapping_version`, and `state_lineage.correction_of_ref` unchanged.

### Motivation

A shared model of industrial assets meets things it has never seen: an asset class from a new industry, a vendor point with no unit, a model one organisation names differently from another. SSOM v1.0 can hold the unknown thing (an untyped metric, an ungoverned unit, a class under a private scheme). It has no record of the step from "unknown" to "means the same as". Without that record, a reading either stays unusable for ever or is given a meaning nobody can trace. Both are failures for a standard.

### Scope

How an unknown term is kept, how a mapping to a registered term is proposed and recorded, who makes it effective, how it is corrected, and how the registry itself moves from one version to the next. How a suggestion is computed is out of scope.

### Two rules this RFC proposes

1. A machine may suggest a meaning. Only a named person or team accepts it.
2. Until a standards group exists for SSOM, the proposer of this RFC, Last Mile, acts as the shared vocabulary authority: it takes the Decisions that accept a mapping with `across_companies` reach, and it releases the shared registry. When such a group exists, the role passes to it.

The sections below state how each rule is recorded and checked.

### Semantic change

**1. Capture at once, as provisional.** A record whose asset class, model, metric, quantity kind or unit is not registered is accepted as it stands:

| Unknown thing | How it is held, using existing constructs |
|---|---|
| asset class | an Asset Class record under the organisation's own `class_scheme` (`urn:ssom:ext:<company>:...`) |
| equipment model | an Equipment Model record with the maker and model exactly as the source gives them |
| point | a Signal with the source's own `metric` and no `quantity_kind` (C3) |
| quantity kind | no `canonical_measurement`; the value is kept in `original_measurement` |
| unit | `source_unit` under the source's own `vocabulary_id`, or `source_unit_state: not_stated` (C8) |

Such a reading carries `comparability.comparable: false` with a reason code. It is never refused and its meaning is never guessed.

**2. A mapping is a record, and it is evidence.** A Vocabulary Mapping states that a local term (in the scope of an organisation, a source system or a vendor product) means a registered term, is close to it, or is broader or narrower. It names its `method`:

| `method` | Evidence the mapping MUST cite |
|---|---|
| `machine_suggestion` | the Inference that suggested it (model, version, method, confidence) |
| `person` | that person's Source Assertion |
| `rule` | the rule and its version (`rule_ref`), and whatever the rule rests on |

A mapping whose target is not yet in a registry is a `proposed_new_term`. It can name outside references (for example a QUDT unit) so the registry authority can judge it.

**3. The line.** A mapping has a `mapping_status`. Only `accepted` gives a reading a governed meaning. A mapping becomes `accepted` only by citing an approved Decision, taken by a person or a team, that names the mapping or the rule that produced it.

- A machine may capture and may suggest. A machine may not accept.
- A `proposed`, `rejected` or `withdrawn` mapping has `comparability_scope: none`. A reading MUST NOT carry a `canonical_measurement` under it.
- The line is drawn at the Decision because that is the first point at which a named party is answerable for the meaning. Everything before it is reversible at no cost. Everything after it changes what other parties conclude from the data.

**4. Who may accept, and how far it reaches.** `comparability_scope` says how far an accepted mapping makes values comparable.

- `within_company`: accepted by an authority whose `authority_scope` is `company`. The values are comparable inside that organisation only.
- `across_companies`: accepted by an authority whose `authority_scope` is `shared_vocabulary`. An organisation's own steward cannot make its term comparable with another organisation's.

**5. Joining two names without rewriting either.** Two organisations that name one thing differently each get their own mapping to the same registered term. Neither organisation's record is changed. The join exists only in the two mappings.

**6. Correcting a wrong mapping.** A mapping is never edited. A wrong mapping is marked `superseded`, closed with `valid_to`, and points at its successor, which keeps the `mapping_package_id` and takes a new `mapping_version`. Every record read under a mapping carries that package and version in its provenance (v1.0 fields), so the affected records can be listed exactly. Each affected reading keeps its original row and gets a successor row under the corrected mapping (`state_lineage.correction_of_ref`).

**7. `valid_from` is not the decision time.** A mapping applies to readings from its `valid_from` (for example the day a device was commissioned), which may be long before it was decided. Readings already stored from that time on may be given a successor row under the mapping. Their original rows stay.

**8. A unit supplied by a mapping.** SSOM v1.0 gives a reading a canonical measurement only when the source stated a governed unit, and C8 forbids one when the unit is `not_stated`. Both rules stay. This proposal adds one unit state, `supplied_by_mapping`: the source gave a number and no unit, and an accepted mapping with a `value_transform` supplies the scale and the unit. Such a reading keeps the raw source value, carries no `source_unit`, names the mapping package and version in its provenance and in its conversion lineage, and may then carry a canonical measurement. This widens a v1.0 rule and is therefore called out: the unit of such a reading rests on a Decision, not on the source.

**9. The registry is versioned by succession.** A registry version names the version it follows. It may add a term and may deprecate a term. It MUST NOT remove a term, change what a unit means, narrow what a quantity kind means, or give a new term an earlier `introduced_in`. A deprecated term names its replacement where there is one.

### Draft artifacts

- `schemas/draft/rfc-0003/jsonschema/vocabulary-mapping.json` (new)
- `schemas/draft/rfc-0003/jsonschema/common.json` (`decisionAuthority.authority_scope`; `originalMeasurement.source_unit_state` gains `supplied_by_mapping`)
- `schemas/draft/rfc-0003/jsonschema/quantity-kind-unit-registry.json` (`status`, `deprecated_in`, `replaced_by`, `previous_registry_version`, `introduced_in` on units)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureVocabularyGrowthSemantics`, `ensureMappingSuppliedUnitSemantics`, `ensureRegistrySuccessionSemantics`; one early branch in `ensureMeasurementObservationSemantics` for the new unit state)

### Compatibility

Additive. No v1.0 record changes. Every earlier fixture gives the same result.

### Examples and validation

Three worked examples, each valid, each with planted faults that are rejected:

| Example | Valid fixture | Planted faults rejected |
|---|---|---|
| An operator in an industry outside the thirteen reviewed (aquaculture): a tank class and a salinity reading in a unit the registry does not have | `vocabulary-growth-bundle-new-industry-quantity-kind-proposed.json` | accepted with no Decision; provisional reading marked comparable (already rejected by the v1.0 measurement rule); proposed mapping made comparable |
| A vendor register with no unit: a drive holding register, read raw, then explained by the vendor's register table | `vocabulary-growth-bundle-vendor-register-without-unit.json` | organisation decision claimed for all organisations; reading normalised before acceptance; value that does not follow the transform; unit taken from a mapping that is not named; acceptance by a machine |
| Two organisations name one pump model differently; one mapping was first made wrongly from a name match and then corrected from the nameplate | `vocabulary-growth-bundle-two-companies-one-pump-model-corrected.json` | reading under the wrong mapping with no successor; wrong mapping left open; evidence that does not exist |
| Registry succession | `unit-registry-extract-next-version-adds-and-deprecates.json` | removes a unit; redefines a unit; backdates a new unit |

The maker and model names in the examples are invented.

### Alternatives considered

- **Open the quantity kind list to any namespaced code.** The relationship vocabulary does this. For quantity kinds it would let an ungoverned kind sit in `canonical_measurement`, which is the one place a consumer trusts. Rejected: the provisional value stays in `original_measurement` until a registry version carries the kind.
- **Let an approved rule accept mappings by itself.** Partly allowed: a Decision may name a rule and its version instead of each mapping. The Decision is still taken by a person or a team, and the rule version is fixed by it.
- **Rewrite stored readings when a mapping changes.** Rejected: RFC-0002 forbids overwriting; a successor row keeps both the old reading and the corrected one.

### Open points

- A new quantity kind still needs a new registry version, and the list of kinds in `common.json` is generated from the registry. How often the registry may be released, and whether a consumer must accept a newer registry version than the one it was built against, is a question for the maintainers.
- Whether an accepted `close`, `broader` or `narrower` mapping may make values comparable across organisations, or only `exact`, is not decided here. The examples accept `narrower` for a model revision.
- Shared registers for asset classes and equipment models do not exist in this repository. The third example names one (`ssom-shared-equipment-model-register`) to show the mechanism. Its content is a question for the maintainers; its authority is the shared vocabulary authority named above.

## P1. Batch production context profile

**Kind of change:** domain profile. No core schema change.

**Depends on:** C7.

### Motivation

Pharmaceutical, food, speciality chemical and other batch producers read every measurement against a batch, a lot and a step of a procedure. C7 gives the core a generic Operational Context. A batch plant needs more agreement than that: which identifier is the batch number, and how procedure, unit procedure, operation and phase nest.

### Scope and semantic invariants

- A `batch` context carries exactly one identifier in scheme `batch_id`. Product code, master recipe and lot numbers are further identifiers.
- A `procedural_element` context declares its level in the declared extension `urn:ssom:ext:ssom:batch:procedural_level` (`procedure`, `unit_procedure`, `operation`, `phase`), sits below its parent's level, and has a chain of parents that reaches a batch.
- Readings, events, alarms and conditions refer to the batch and to the innermost procedural element in force.

Out of scope: recipes and formulas as such, electronic batch records, signatures, and release decisions. These are records of the producing system that refer to the batch context by id.

### Required schemas, fixtures and validation

- schema: `operational-context.json` (C7); no new schema
- valid: `batch-profile-bundle-bioreactor-batch-and-phase.json`
- invalid: `batch-profile-bundle-phase-without-batch.json`, `batch-profile-bundle-batch-without-batch-id.json`
- validation: `ensureBatchContextProfileSemantics`

### Claim boundary

The profile lets a consumer answer "which batch and phase was this reading taken in". It does not claim conformance to ISA-88, ISA-95 or any regulatory record-keeping rule. The four level names equal the values of `EquipmentProceduralElementType` in the BatchML V0701 schema (public file, read; BatchML is used courtesy of MESA International). The ISA-88 text is sold and was not read.

### Compatibility

None on the core. The profile uses one namespaced extension, as RFC-0002 section 7.1 provides.

### Alternatives considered

- A batch record kind in the core. Rejected: C7 already gives the core a generic bounded period, and a haul cycle or a test run has the same shape as a batch.
- Carry a BatchML or B2MML document as the record. Rejected: SSOM holds the context a reading is read against, by reference. Exchange of the batch record itself is the business of those formats, and a mapping to them belongs in the crosswalk.
- Free nesting of procedural elements with no levels. Rejected: without the four levels two producers cannot agree which element is a phase.

## P2. Mobile asset geographic position profile

**Kind of change:** domain profile. No core schema change.

### Motivation

Haul trucks, locomotives, vessels, straddle carriers and service vehicles report where they are. v1.0 can hold a latitude and a longitude only as two unrelated scalar Observations. Nothing ties them into one fix, names the coordinate reference system, or states the accuracy. The `position` quantity kind is a linear position along an axis and does not cover a place on the earth.

### Scope and semantic invariants

- One fix is one Observation with `metric` `geographic_position` and a structured `value`: `latitude`, `longitude`, `crs`, and optionally altitude, horizontal accuracy, heading and fix type.
- Where the answer is a named place (a berth, a track section, a loading bay), the existing time-bounded relationship to a Functional Location is used instead, and needs no profile. The coverage examples validate this against v1.0 (example P14b).
- Speed, payload and other scalars remain ordinary Observations.

### Required schemas, fixtures and validation

- schema: `profile-geographic-position-observation.json`
- valid: `position-profile-observation-haul-truck-fix.json`
- invalid: `position-profile-observation-without-coordinate-reference-system.json`, `position-profile-observation-latitude-out-of-range.json`

### Claim boundary

The profile fixes the shape of a position fix. It does not define geofences, routes, or map matching. A coordinate identifies a site. A position Observation is therefore never part of a de-identified contribution (profile P4 rejects it).

### Compatibility

None on the core. `value` is untyped in v1.0, so a profile Observation is a valid v1.0 Observation.

### Alternatives considered

- Two scalar Observations, one for latitude and one for longitude. This is what v1.0 allows and what coverage example P14a shows. Rejected: nothing ties the two into one fix, and neither carries the coordinate reference system or the accuracy.
- A `geographic_position` quantity kind in the core registry. Rejected: a position is not one number with one unit, and the measurement-safety rules assume it is.
- A GeoJSON geometry as the value. Not chosen for this draft: it fixes the coordinate reference system by convention and has no place for accuracy or fix type. It could be added as a second encoding.

## P3. Data completeness profile

**Kind of change:** domain profile over the existing Derived Assertion. No core schema change.

**Depends on:** C2 (`reporting.expected_interval`), C3 (Signal).

### Motivation

Operators are shown statements such as "96 of 96 readings". v1.0 can hold one as a Derived Assertion with a free-form value. The expected number has no source in SSOM, because v1.0 has no expected reporting interval for a point, so the statement cannot be checked.

### Scope and semantic invariants

- A completeness statement is a Derived Assertion of type `data_completeness` about one Signal and one window.
- `expected_count` MUST equal the window divided by the Signal's `reporting.expected_interval`.
- `received_count` counts expected intervals that hold at least one accepted Observation. It never exceeds `expected_count`. Quarantined and late values are counted separately.
- A completeness statement is defined only for a `periodic` signal. A report-by-exception signal has no expected count; its health is stated by its heartbeat (C2).

### Required schemas, fixtures and validation

- schema: `profile-data-completeness-assertion.json`
- valid: `data-completeness-bundle-96-of-96.json`
- invalid: `data-completeness-bundle-expected-count-does-not-match-window.json`, `data-completeness-bundle-on-report-by-exception-signal.json`
- validation: `ensureDataCompletenessSemantics`

### Claim boundary

The profile makes a completeness number reproducible from SSOM records. It says nothing about whether the values received were correct.

### Compatibility

None on the core. A profile assertion is a valid v1.0 Derived Assertion.

### Alternatives considered

- A free-form Derived Assertion. This is what v1.0 allows and what coverage example P18 shows. Rejected: the expected count cannot be traced to any record.
- A completeness field on each Observation. Rejected: completeness is a property of a window of a signal, not of one reading.
- Completeness for report-by-exception signals as well. Rejected: such a signal has no expected count. Its health is its heartbeat (C2).

## P4. De-identified contribution profile

**Kind of change:** domain profile. No core schema change.

**Depends on:** C3 (`signal_ref`), C4, C6, C8 for the optional blocks it allows.

**Relationship to the published proprietary profile.** `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md` describes a proprietary profile that is distinct from portable SSOM Core. That profile does not permit raw historian samples, high-frequency telemetry or raw OPC UA payloads to become cross-tenant shared surfaces, and limits cross-tenant learning inputs to policy-cleared comparable views. P4 is a separate, portable profile. It does not amend that profile. A deployment that claims that profile cannot also send individual P4 records across the tenant boundary unless that profile is amended through the profile-approval process in `governance.md`. Aggregate-only sharing remains available and needs neither P4 nor P6.

### Motivation

SSOM v1.0 has no rule for a record whose owner's identity has been removed. RFC-0002 section 13 lists a "privacy-preserving benchmark profile" as an open question. The repository contains no mention of de-identification, anonymization, or tokens. Two v1.0 requirements also force identifying content: `asset.json` requires `display_name`, and `provenance` requires `source_authority_id` and `source_reference` as free strings.

### Scope and semantic invariants

- A de-identified Observation and a de-identified Asset are ordinary SSOM records that also satisfy a closed schema.
- Every reference (record, asset, signal, source, point, frame, cohort, decision) is a token of the form `urn:ssom:<kind>:tok:<hex>`. The profile does not define how tokens are made. It requires that they cannot be reversed by the receiver.
- Every other string is a governed code (lower snake case), a version string, a unit code, or a time. No display name, description, free text, reason sentence, address, or coordinate can be expressed. A value is a number, a boolean, null, or a governed state code.
- Required v1.0 fields that would identify are filled with tokens: `display_name` equals the asset token.
- Unknown properties are rejected. `extensions` is not allowed.
- Each record carries a `contribution` block naming the cohort, the policy decision that allowed the contribution, and the tokenization version.

### Required schemas, fixtures and validation

- schemas: `profile-deidentified-observation.json`, `profile-deidentified-asset.json`
- valid: `deidentified-contribution-bundle-transformer.json`
- invalid: `deidentified-contribution-bundle-private-label-as-metric.json`, `deidentified-contribution-bundle-unknown-property.json`, `deidentified-contribution-bundle-coordinate-value.json`, `deidentified-contribution-bundle-asset-display-name.json`

### Claim boundary

The profile is a structural gate. It proves that a record has no place to put a name, a sentence, an address, or a coordinate. It does not prove that the owner cannot be re-identified from the numbers, the timestamps, the model, or the cohort size. That is a statistical question. The reserve options of profile P6 address part of it, and P6 states what it leaves open.

### Compatibility

None on the core. Every profile record is a valid SSOM record.

### Alternatives considered

- Rely on policy alone and keep the open schemas. Rejected: every v1.0 core schema accepts unknown properties, so a name or an address can travel in a field nobody reviews.
- Replace identifiers with tokens and leave the free strings. Rejected: `metric`, `display_name`, reasons and descriptions carry site names as readily as identifiers do.
- Share aggregates only. This remains the safer default, and it is consistent with the published proprietary profile, which keeps raw evidence off cross-tenant shared surfaces. P4 is for the case where individual records are shared.

## P5. Columnar binding

**Kind of change:** binding profile. No core schema change. RFC-0002 section 13 lists "Protobuf and Avro bindings" as an open question; this is the same kind of artifact for columnar files.

**Depends on:** C3 (`signal_ref`, Signal), C8 (named comparability and unit state). Uses C1, C2, C4 and C7 where the row has those columns.

### Motivation

A full measurement-safe Observation is about 2.2 kB of JSON (see the storage measurement in the coverage review, on a synthetic sample). Most of it is the same on every reading of a signal. RFC-0002 section 2.3 says SSOM is a semantic model and not a required database, and `docs/IMPLEMENTATION-BOUNDARY-GUIDANCE.md` separates semantic facts from the store that holds them. Neither says when a store that is not JSON may claim that its rows are SSOM Observations. The BigQuery reference table in this repository is described as an example; it has no column for delivery classification, receive time, or lineage id, so a row of it cannot be turned back into a valid Observation.

### Scope and semantic invariants

- A **row** holds only what varies from reading to reading: the signal reference, the times, the value, the quality fields, the delivery and ordering classification, the pointer to the raw source message, the record version, and optional interval start and operational contexts.
- **Context records** hold everything else once: the SSOM Signal (subject, metric, unit, quantity kind, behaviour, calibration, source binding) and a processing context (adapter, mapping and conversion versions, canonical unit per quantity kind).
- A fixed list of **rules** fills fields that are equal to another field by definition of the binding (for example `provenance.ingest_time` equals `temporal_integrity.receive_time`).
- **Conformance test.** A store conforms when, for every row: (1) the row has no column the binding does not declare; (2) the row and its context project to an Observation that passes `observation.json` and the measurement-safety checks; (3) the row extracted back from that Observation equals the stored row, so nothing in the row is left over; (4) projecting the extracted row gives the same Observation, so nothing in the Observation is invented.
- `record_id` is computed from the signal, the event time and the record version. A correction is a new row with the next version and a pointer to the version it corrects.

### Required schemas, fixtures and validation

- schema: `columnar-observation-row.json`
- valid: `columnar-binding-bundle-five-rows.json` (a converted analog value, a state, a register with no stated unit, a bad reading with no value, a correction)
- invalid: `columnar-binding-bundle-row-with-undeclared-column.json`, `columnar-binding-bundle-canonical-value-without-unit.json`, `columnar-binding-bundle-row-with-unknown-signal.json`, `columnar-binding-bundle-expected-observation-not-reproducible.json`
- validation: `projectColumnarObservation`, `extractColumnarRow`, `ensureColumnarBindingLossless`

### Claim boundary

The binding proves that a stored row is an SSOM Observation in substance. It does not prescribe Parquet, a table format, partitioning, sort order, or compression. It covers Observations only. Events, Alarms, Conditions and assertions are low-volume and can be stored as the JSON records they are.

### Compatibility

None on the core. The binding fixes several optional choices (signal reference in place of embedded context, one source assignment per signal version, ingest time equal to receive time). A producer that needs other choices needs another binding.

### Alternatives considered

- Leave storage out of the standard entirely. Rejected: without a test, any table can be called an SSOM store, and RFC-0002 gives a reader no way to tell whether a row can be turned back into a valid Observation.
- Prescribe one file or table format. Rejected: RFC-0002 section 2.3 says SSOM is not a required database. The binding fixes what a row means, not how it is stored.
- A Protobuf or Avro binding instead. Complementary, not an alternative: those are message bindings, and RFC-0002 section 13 lists them as open. The same conformance test (project, validate, extract, compare) would apply.

## P6. Origin-free release profile

**Kind of change:** domain profile. No core schema change.

**Depends on:** C10 (a term is shared before it is released), P4 (tokens and governed codes).

**Relationship to the published proprietary profile.** As stated under P4. P6 is a separate, portable profile and does not amend the proprietary profile described in `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`.

**Status of the numbers.** Every number in the fixtures is a placeholder that shows the mechanism. None is a recommended value. Where a reserve option is applied in the fixtures, the placeholders are five contributing parties, a largest share of 40 %, and a label window of twelve months.

### Motivation

A party that receives contributions from many operators may release individual records onward, so that the behaviour of a make, model and version of equipment can be studied across operators. Two different things can then point back at a source.

The first is a field or a token that names, locates or directly groups by source: a platform, a host, an address, a path, a tag, a serial number, a site, the software version of the source system, a transport time, a region of arrival, a list of contributors, a token shared by all assets of one source. Such a field has no engineering use to the receiver of a release. P4 proves that a record has no place for a name, a sentence, an address or a coordinate, and it keeps several of the others because the party that receives a contribution needs them.

The second is what remains after every such field is gone: the plant facts themselves. A model that few parties run, an exact time that equals a public event, a series that follows the local weather or the shared electricity network, the unit and rounding habit of the source, the shape of a set of related assets, one asset followed over years. None of these names a source. A reader who holds enough outside knowledge could combine several of them and infer one. These same facts are the engineering content of the release.

The profile therefore has two conformance levels. The base level removes the first kind completely and keeps the plant facts. The reserve level is a set of separately declared options, each of which removes or blurs one kind of plant fact. A releasing party applies a reserve option when its own risk assessment, a contract, a regulator or an auditor requires it.

### Scope and semantic invariants

A release is a set of Asset, Relationship and Observation records plus one release statement, the release manifest. The manifest is the statement of the party that releases, here called the releasing party. It names no contributing party.

#### Conformance levels

| Level | Meaning | Stated in the manifest as |
|---|---|---|
| Base (required) | Every base rule below holds. No reserve option is applied. | `conformance_level: base` |
| Reserve (optional) | Every base rule holds, and at least one reserve option is applied. | `conformance_level: reserve` |

A release at base level is a conforming release. The manifest states, for each of the seven reserve options by name, whether it is applied and with what setting. An option that is not applied states no setting. The stated level MUST match the options applied.

#### Base level

**B1. What a released record may carry.** An Asset carries a token, a class, a lifecycle state, at most a registered model, and exactly the properties of its release group. A Relationship carries a registered relationship type and two asset tokens of the same release. An Observation carries tokens, a registered metric, an event time, a quality status, and either a state code or one canonical measurement with its original measurement. Unknown properties are rejected.

**B2. What a released record may not carry.** No source platform, source system, host, address, path, tag or serial number. No clock source. No receive, ingest or processing time of the source: those required fields carry the release time. No adapter or software version of the source system. No mapping package of an organisation: the only mapping named is the shared vocabulary and its version. No person reference. No free text. No extension block. No token that groups the assets of one source. No record that stands for a site, an area or an owner. The manifest lists no contributing party and records no region or channel of arrival.

**B3. Shared vocabulary only.** Every class, model, metric, quantity kind, unit and property code is a term of the shared vocabulary named in the manifest. A term is shared before it is released (C10).

**B4. The plant facts are kept.** At base level a release keeps the make, model and exact version of an asset, the true event time of every reading, the full history under one token, every kind of reading, and the value and unit as measured. The original measurement keeps the value and unit the source gave, with the conversion to the canonical unit. The conversion lineage names the release, the profile version and the release time in place of the source's own conversion service, version and time.

**B5. Holding window and pull-back.** A record is released only after the holding window stated in the manifest. A contribution withdrawn within the holding window is not released, and the manifest states so.

**B6. Tokens.** A token cannot be reversed by the receiver and is used for nothing else. At base level a token is stable across releases, so the history of one asset can be followed.

**B7. Facts recorded so that a reserve option can act later.** The manifest lists every release group: a class, an optional model, a version detail (`exact`, `major`, `withheld`) and properties. An asset MUST equal exactly one group. Each group states the number of independent contributing parties behind it in this release and to date, the largest share of one party, and its asset count. No party is named. The manifest also lists every released metric and states its `origin_coupling`: `none`, `environment` (it follows the weather or the daylight), `shared_network` (it follows a quantity common to everyone on one network, such as the frequency of an electricity grid), `position`, or `not_assessed`. The classification is a governed property of the shared term and is made by the acceptance step of C10. A new term is `not_assessed` until that step. At base level a metric of any classification is released.

#### Reserve level

Each option is declared by name in the manifest, and is enforced on every record of the release when declared.

| Option | What it requires when applied | Setting stated |
|---|---|---|
| `group_threshold` | A release group is released only at or above a stated number of independent contributing parties, at or below a stated largest share of one party, and at or above a stated asset count. An asset of a group that fails is generalised (version, then model, then property bands) until it joins a group that passes, or it is withheld. | `minimum_contributing_parties` (never fewer than 3), `maximum_party_share` (never more than 0.5), `minimum_assets_per_group` |
| `time_grid_and_shift` | Every event time is on a stated grid. Every structure (the assets joined by released relationships) is moved into the past by one amount drawn from a stated range and kept by no one. Order and intervals inside a structure are kept. | `time_grid_seconds`, `minimum_shift_days`, `maximum_shift_days` |
| `label_renewal` | Tokens are renewed. With `per_release` scope no token appears in two releases. With `bounded_window` scope an asset token continues across releases for at most a stated number of days. | `token_scope`, and `linkage_window_days` for a bounded window |
| `coupled_series_withheld` | Only a metric whose `origin_coupling` is `none` is released as a series. A metric that follows the environment, a shared network or a position, or that has not been assessed, is withheld. | none |
| `rounding_and_source_measurement_removal` | Every numeric value is a multiple of the resolution stated for its metric. The original measurement restates the released value and unit in place of the value and unit the source gave. | `resolution` on each numeric metric of the release statement |
| `structure_size_cap` | A released structure joins at most a stated number of assets. | `maximum_assets_per_structure` |
| `reidentification_test` | The release statement records a re-identification test: who performed it, against which version of the controls, which kinds of attack, how many weak cases were planted and how many were found, and how many records were attributed. The option is met only by an independent tester, every planted case found, and no record attributed. | the test record |

When `rounding_and_source_measurement_removal` is applied, the required original-measurement and conversion-lineage blocks are filled with the released value, the released unit and the released time, and the draft harness checks that they are equal. The record stays a valid SSOM record, and the block says nothing about the source. Open point for the maintainers: a core state "original withheld by the releasing party" would say the same thing more plainly, at the cost of relaxing a v1.0 rule.

#### Applying a reserve option later

A reserve option may be applied to a later release, or by a holder to records already released to it. The base level records what each option needs for that.

| Option | What it needs from the base level | How it acts on records already released |
|---|---|---|
| `group_threshold` | the contributor count of the release and to date, and the largest share, of every release group (base level) | A holder can find and withhold every group below the setting from the release statements alone. Generalising a group in place of withholding it needs a new group statement from the releasing party, which alone can count the contributors of the coarser group. |
| `time_grid_and_shift` | nothing beyond the records | A holder can apply the grid and one shift per structure to the records it holds. |
| `label_renewal` | the release time, which every record carries (base level) | A holder can replace the tokens of the records it holds, release by release or window by window. |
| `coupled_series_withheld` | what each metric follows (base level) | A holder can remove every series whose metric follows something outside the asset, or has not been assessed. |
| `rounding_and_source_measurement_removal` | the unit of each metric (base level) and a resolution chosen when the option is applied | A holder can round the values it holds and overwrite the original-measurement block. |
| `structure_size_cap` | nothing beyond the records | A holder can withhold relationships until every structure is within the setting. |
| `reidentification_test` | nothing beyond the records | A test can be run on a release at any time after it. |

A control applied later reaches only the copies whose holders apply it. It cannot reach a copy already released onward.

### What validation can and cannot check

The draft harness checks the shape of every record at both levels, the release time in place of every transport time, the holding window against the released times, that every asset equals one stated group, that every group states its counts and every metric what it follows, and that the stated level matches the options applied. For each declared option it checks the group arithmetic, the grid, the resolution, token reuse against a supplied list, the linkage span, the coupled series, the restated original measurement, the structure size, and that a test record with a passing result is present.

It cannot check that a token cannot be reversed, that the party counts are true, that parties are independent of each other, that a withdrawn contribution was left out, that an origin-coupling classification is right, that a shift was applied, or that a test was performed well. Those rest on the releasing party and, where a test is declared, on the tester. The refusal of identifying property codes and grouping classes is by name; a shared vocabulary that registers such a term under another name defeats it, which is why B3 puts the vocabulary under the governed acceptance of C10.

### Required schemas, fixtures and validation

- schemas: `profile-origin-free-observation.json`, `profile-origin-free-asset.json`, `profile-origin-free-relationship.json`, `profile-origin-free-release-manifest.json`
- valid, base level: `origin-free-release-base-level-pump-set.json`
- valid, reserve level: `origin-free-release-pump-set.json`, `origin-free-release-pump-set-bounded-linkage-window.json`, `origin-free-release-one-reserve-option-coupled-series-withheld.json`
- invalid, base level, a field or token that names, locates or groups by source (13): `origin-free-release-base-level-host-name-on-a-reading.json`, `origin-free-release-base-level-clock-source-named.json`, `origin-free-release-base-level-software-version-on-a-reading.json`, `origin-free-release-base-level-transport-time-kept.json`, `origin-free-release-base-level-organisation-mapping-named.json`, `origin-free-release-base-level-free-text-as-a-state.json`, `origin-free-release-base-level-person-reference-on-a-reading.json`, `origin-free-release-base-level-grouping-token-on-an-asset.json`, `origin-free-release-base-level-serial-number-on-an-asset.json`, `origin-free-release-base-level-site-record-joins-the-assets.json`, `origin-free-release-base-level-contributing-parties-named.json`, `origin-free-release-base-level-arrival-region-recorded.json`, `origin-free-release-base-level-relationship-to-an-asset-outside-the-release.json`
- invalid, base level, a recorded fact missing or a base rule broken (11): `origin-free-release-base-level-group-without-contributor-count.json`, `origin-free-release-base-level-group-without-contributor-count-to-date.json`, `origin-free-release-base-level-contributor-count-to-date-below-this-release.json`, `origin-free-release-base-level-group-without-largest-share.json`, `origin-free-release-base-level-metric-without-origin-coupling.json`, `origin-free-release-base-level-reading-of-an-unlisted-metric.json`, `origin-free-release-base-level-asset-outside-every-release-group.json`, `origin-free-release-base-level-reading-inside-the-holding-window.json`, `origin-free-release-base-level-withdrawn-contribution-not-excluded.json`, `origin-free-release-base-level-token-reversible-by-the-receiver.json`, `origin-free-release-base-level-reserve-option-not-stated.json`
- invalid, the stated level or a declared option is not borne out by the release (13): `origin-free-release-level-reserve-with-no-option-applied.json`, `origin-free-release-level-base-with-an-option-applied.json`, `origin-free-release-declares-group-threshold-and-releases-a-two-party-group.json`, `origin-free-release-declares-time-grid-and-keeps-true-times.json`, `origin-free-release-declares-label-renewal-and-keeps-an-earlier-token.json`, `origin-free-release-declares-coupled-series-withheld-and-releases-one.json`, `origin-free-release-declares-source-measurement-removal-and-keeps-the-source-value.json`, `origin-free-release-declares-structure-size-cap-and-releases-a-larger-structure.json`, `origin-free-release-declares-a-test-without-a-test-record.json`, `origin-free-release-declares-an-option-without-its-setting.json`, `origin-free-release-states-a-setting-for-an-option-not-applied.json`, `origin-free-release-states-a-resolution-while-rounding-is-not-applied.json`, `origin-free-release-declares-rounding-without-a-resolution.json`
- invalid, reserve level, each option enforced when declared (17): `origin-free-release-group-below-minimum-parties.json`, `origin-free-release-group-dominated-by-one-party.json`, `origin-free-release-minimum-parties-set-to-two.json`, `origin-free-release-exact-version-where-major-is-released.json`, `origin-free-release-time-off-the-grid.json`, `origin-free-release-shift-not-drawn-from-a-range.json`, `origin-free-release-token-reused-from-an-earlier-release.json`, `origin-free-release-readings-beyond-the-linkage-window.json`, `origin-free-release-weather-following-series.json`, `origin-free-release-metric-not-assessed.json`, `origin-free-release-source-unit-and-value-kept.json`, `origin-free-release-value-finer-than-resolution.json`, `origin-free-release-structure-larger-than-the-maximum.json`, `origin-free-release-test-by-the-releasing-party.json`, `origin-free-release-test-missed-a-planted-case.json`, `origin-free-release-test-attributed-records.json`, `origin-free-release-host-name-on-a-reading.json`

The 54 invalid fixtures are each rejected for a stated reason. Validation is by `validateOriginFreeRelease` in the draft harness.

### Known gaps

- The profile covers Asset, Relationship and Observation. Alarm, Event, Failure Event, Work and Outcome records are not yet drafted in origin-free form.
- A sample series (C4), a counter reading with its rollover behaviour (C2) and a batch context (P1) are not allowed by the closed Observation schema of this draft.
- The contributor count of a group is stated per release and to date. How independent parties are counted, for example two organisations under one owner, is not defined here.
- With `coupled_series_withheld` applied, a form that keeps the use of a weather-following or network-following reading without its time axis is not drafted.
- With `time_grid_and_shift` applied, a constant shift keeps the intervals between events. `label_renewal` and the grid limit what can be recognised from them; they do not remove it.
- Nothing here states what number of parties, what grid, what shift range or what resolution is enough. The manifest states the settings used.

### Claim boundary

A release that passes the base level has no field that names or locates its source, uses shared vocabulary only, was held for the stated window, and states the facts a reserve option needs. A release that passes the reserve level states in addition which options were applied and with what settings.

The profile makes no legal claim that a release is anonymous or anonymised in the meaning of any law. Removing identifying fields does not by itself prevent tracing by combination of the facts that remain. The reserve options exist for that, and each has a cost in engineering content that the releasing party weighs. A control applied later cannot reach a copy already released onward.

The published guidance consulted for this profile (the Article 29 Working Party opinion 05/2014, a public file, read; the NIST SP 800-188 publication page and the UK ICO anonymisation guidance, public pages, read) is about data on people; applying its methods to an organisation as the subject is a proposal of this draft.

### Compatibility

None on the core. Every profile record is a valid SSOM record. P4 is unchanged. P4 governs a contribution to the party that will release; P6 governs what that party releases onward.

### Alternatives considered

- P4 alone. Rejected: P4 keeps fields the receiving party needs and a receiver of a release does not, among them the source platform, the transport times, the adapter version and the token that groups one source's assets.
- One level with every control required. This was the earlier form of this draft. Rejected: it removes the make, model, version, true time and exact value from every release, which are the facts an analysis of equipment behaviour needs, whether or not the risk they answer is present.
- Keep the token that groups one source's assets, and let the receiver count contributors. Rejected: the token's only content is "same source", which is the direct grouping the base level removes. The receiver gets the contributor counts as stated numbers instead. The cost is that a receiver cannot weight or de-duplicate by source itself.
- Release aggregates only (counts, distributions, fitted parameters). It remains available and needs no profile. P6 is for the case where a consumer needs individual series.
- Add random noise to values in place of a resolution grid. Not drafted: noise large enough to hide a rounding habit also changes engineering conclusions, and that trade-off has not been measured.
- A formal privacy guarantee such as differential privacy. Not drafted: no result is known to this draft for long, correlated engineering time series at a usefulness an engineer would accept. It is an open question for reviewers with that expertise.

## Supporting artifact: standards crosswalk with a stated basis

**Kind of change:** a new standards-mapping artifact and one validation rule. No record schema change. The v0.9 crosswalk is not edited by this RFC. This section is not one of the sixteen proposals; it is the evidence the alignment subsections above rest on, and it can be accepted or declined on its own.

### Motivation

As published with v1.0.0, the v0.9 crosswalk covers 13 standards areas with 16 mappings. It cites each source at the level of a landing page, a catalogue page or a catalogue search; it cites no schema file and no numbered section. In that state four mappings claim `maps_to` and nine claim `fixture_backed`, including for standards whose text is sold. A reader cannot tell which statements rest on a text that was read. `governance.md` asks that standards-mapping text remain qualified unless field-level mapping evidence or a published crosswalk artifact exists.

### Proposed change

`docs/standards-crosswalk-matrix-rfc-0003-draft.json` uses the existing artifact schema unchanged. It covers 28 areas and 75 mappings for the constructs of this RFC. Three conventions are added and checked:

1. Every source states its basis at the start of its `note`: `public_file_read` (with a digest or a commit), `public_page_read`, or `recalled_to_be_verified`.
2. Every mapping states the basis of its statement about the standard at the start of `known_limitation`.
3. A mapping that is recalled and not yet verified MUST NOT claim `maps_to`, MUST NOT claim `fixture_backed` or `schema_backed`, and MUST NOT claim a loss risk of `none` or `low`.

Of the 75 mappings, 62 rest on a public file that was read, 6 on a public page of the body, and 7 are recalled and to be verified. No sold text is quoted anywhere in this RFC or its artifacts.

### Draft artifacts

- `docs/standards-crosswalk-matrix-rfc-0003-draft.json` (new)
- `conformance/draft/rfc-0003/validate-draft.mjs` (`ensureDraftCrosswalkSemantics`)

### Examples and validation

- invalid: `standards-crosswalk-unread-standard-claims-exact-mapping.json`, `standards-crosswalk-source-without-basis.json`, `standards-crosswalk-names-a-fixture-that-does-not-exist.json`

### Findings about the claims published with v1.0.0

- `iso14224-failure-work-outcome` in `docs/standards-crosswalk-matrix-v0.9.json`, as published with v1.0.0, claims `maps_to`, low loss, fixture backed. No fixture in the repository carries an ISO 14224 code, and the standard is sold and was not read for this RFC. Under rule 3 that claim would be rejected. The first invalid fixture is that claim.
- `isa18-alarm-lifecycle-context`, as published with v1.0.0, claims `maps_to`, low loss, fixture backed, citing a landing page. The shelving and suppression part can now rest on the public OPC UA text. The alarm state model cannot.
- `isa95-equipment-hierarchy-boundaries`, as published with v1.0.0, claims `maps_to`. The level names can rest on the public B2MML schema. The level order cannot.
- The three OPC UA mappings stand, and can now cite the public node set and online reference instead of an overview page.
- The MIMOSA mappings can now cite the public CCOM and OSA-CBM schemas.
- The README sentence that SSOM is "designed to align with and preserve relevant semantics" is a statement of intent and is accurate as such. It should not be read as a tested mapping for any standard marked as recalled here.

A separate change that accompanies this draft lowers the two claims in the first two findings in `docs/standards-crosswalk-matrix-v0.9.json` and `docs/standards-mapping-v0.9.md`. That change is not part of this RFC and can be accepted or declined on its own.

### Compatibility

None. This section leaves the v0.9 artifacts and their checks unchanged.

### Alternatives considered

- Edit the v0.9 crosswalk in place as part of this section. Rejected: the v0.9 artifacts are part of the v1.0.0 release surface, and a change to them is a separate decision for the maintainers.
- Keep the basis in prose only. Rejected: a stated basis that a program can read is what lets rule 3 be checked.

### Non-goals

No certification, compliance, or equivalence with any standard is claimed. `docs/standards-claims-matrix-v0.9.json` already lists such claims as never safe.

## Draft conformance checklist

`conformance/draft/rfc-0003/checklist-rfc-0003-draft.md` holds the checklist lines that would apply to each proposal if it were accepted. It does not alter `conformance/checklist-v1.0.md`, which remains the authoritative release checklist.

## Changelog entry

`CHANGELOG.md` carries one entry under an "Unreleased / draft" heading that lists the draft material. No released entry is changed.

## Open questions for reviewers

1. Are the sixteen proposals the right cut between core and profile? In particular, should the hierarchy level (C6) and the suppression kinds (C5) be profiles?
2. `concentration` is one v1.0 quantity kind and several kinds in QUDT. Should it be split, and how is a v1.0 record then read (C1)?
3. Where should the reference conditions of a standard or normal gas volume be carried (C1)?
4. SSOM v1.0 requires an end time on a shelved alarm, and a one-shot shelving has none until the alarm clears. Should the v1.0 rule be relaxed (C5)?
5. May an accepted `close`, `broader` or `narrower` mapping make values comparable across organisations, or only `exact` (C10)?
6. Is the interim shared vocabulary authority proposed in C10 acceptable, which group should take the role over, and how often may the registry be released?
7. The terms taken from ISA-18.2, ISA-88, ISA-95, IEC 81346, IEC 61850, IEC 61970, ISO 13374 and ISO 14224 are recalled or reached through a public model that cites them. Reviewers who hold those texts are asked to confirm or correct each statement marked as recalled.
8. Is the conformance test of the columnar binding (project, validate, extract, compare) the right test for other bindings (P5)?
9. Is the cut between the base level and the reserve level of P6 right? For each reserve option, what setting is enough? Is there a formal guarantee that fits long, correlated engineering time series?
10. Should a core state "original measurement withheld by the releasing party" replace the way P6 fills the required original-measurement block when the reserve option `rounding_and_source_measurement_removal` is applied?

## Third-party material

- UCUM codes appear in the draft registry, unchanged, beside the registry's own unit keys. The copyright notice, the reference to the UCUM License and its disclaimer are in `schemas/draft/rfc-0003/THIRD-PARTY-NOTICES.md`, with one open reading of that licence stated there.
- QUDT identifiers and dimension vectors appear in the draft registry. QUDT is by QUDT.org and is licensed under CC BY 4.0; the attribution, the commit read and the changes made are in the same file.
- The Business To Manufacturing Markup Language (B2MML) is used courtesy of MESA International. The Batch Markup Language (BatchML) is used courtesy of MESA International. Only the names of enumeration values are cited.
- Names of types and properties of OPC UA, DMTF Redfish, W3C SOSA, OGC SensorThings and the IDTA submodel templates are cited as names. No file of any of them is redistributed. The licence stated in each public source that was read is listed in the same file.
- MIMOSA CCOM and OSA-CBM are described at the level of concepts only, in this draft's own words. No file, element name, reference-data entry or text of those packages is reproduced.
- No text of a sold standard is reproduced.
