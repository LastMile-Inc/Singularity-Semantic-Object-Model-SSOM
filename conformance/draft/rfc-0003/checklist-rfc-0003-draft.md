# RFC-0003 Draft Conformance Checklist

Status: DRAFT. Not part of the standard. Open for comment.

These lines would apply only if the matching section of `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md` were accepted. This file does not alter `conformance/checklist-v1.0.md`, which remains the authoritative release checklist. A v1.0 implementation is not asked to meet any line below.

## Core Compatibility

- [ ] Every published fixture from v0.3 through v1.0 gives the same result under the draft schemas as under the published schemas.
- [ ] No published schema, registry, fixture, or checklist is edited by the draft.

## C1. Quantity Kind And Unit Registry

- [ ] The draft registry validates against `quantity-kind-unit-registry.json`.
- [ ] The registry and the `quantityKind` enum in `common.json` list the same quantity kinds.
- [ ] Every quantity kind has at least one governed unit.
- [ ] Every unit carries a UCUM code, and the registry names the UCUM version it was checked against.
- [ ] Every unit carries a reference unit identifier, or says why none exists.
- [ ] Every unit has a dimension that each of its quantity kinds allows.
- [ ] Every quantity kind names a reference quantity kind and how closely it fits, or says why none fits.
- [ ] A canonical measurement is accepted only when its source unit and its canonical unit are registered for its quantity kind.
- [ ] A reading whose unit is not in the registry is still preserved as non-comparable raw evidence and is never normalized.

## C2. Signal Behaviour

- [ ] A series that is a setpoint, a command, or a source calculation says so in `signal_context.signal_role`, not in the metric name.
- [ ] A state series lists its states in `state_set`, and every value is one of them, or null under `bad` or `missing` quality.
- [ ] A running total is marked `accumulating_counter`, and any fall in the total carries a declared discontinuity.
- [ ] A running total with no value carries `bad` or `missing` quality.
- [ ] Consumption is never computed across a `reset` or `source_replaced` discontinuity as if the total were continuous.
- [ ] A report-by-exception series states its deadband, and silence longer than the heartbeat interval is treated as missing data.
- [ ] A deadband given as a percentage of range is accompanied by the range.

## C3. Signal Record And Source Binding

- [ ] Every series has a Signal, and each Observation either embeds `signal_context` or carries a `signal_ref` that resolves.
- [ ] An Observation's subject and metric equal those of its Signal, and its event time falls inside the Signal's validity.
- [ ] A source point address is bound to at most one Signal at any time.
- [ ] A change in the meaning of a point creates a superseding Signal; earlier Observations keep the earlier Signal.
- [ ] A source point whose asset is not yet known is held on a provisional Signal, and its readings are non-comparable raw evidence, not discarded and not guessed.

## C4. Observation Interval And Sample Series

- [ ] A value that belongs to a span of time carries `observation_interval`, and its `event_time` equals the interval end.
- [ ] A waveform, spectrum, or profile carries `sample_series` with axis, spacing, and sample count.
- [ ] An inline sample series carries exactly `sample_count` samples.
- [ ] A referenced sample series carries a payload reference and a payload hash, and the payload is retained as long as the Observation is.
- [ ] A sample series on a logarithmic axis says so and starts above zero.

## C5. Limits, Timed Rules And Suppression Kinds

- [ ] Each limit on a signal has a stable `limit_id`, a level, a value, and a validity period.
- [ ] Two limits of the same level on one signal never overlap in validity, and a warning limit lies inside its breach limit.
- [ ] A changed limit is a new entry; the earlier entry and its validity are retained.
- [ ] A limit states its clear delay and hysteresis where the source has them.
- [ ] An Alarm raised by a timed rule names the limit, carries the persistence duration, and cites breaching Observations that span it.
- [ ] A resolved Condition carries `resolved_at`.
- [ ] A suppressed or shelved alarm says which kind of suppression it is.
- [ ] A shelved alarm does not stay shelved past its longest shelving time.

## C6. Attribute Assertions And References To Published Dictionaries And Hierarchies

- [ ] Ratings and design values are asserted with a unit and a quantity kind, on the Equipment Model when they hold for every unit and on the Asset when they hold for one.
- [ ] One attribute never has two values valid at the same time on one holder.
- [ ] A changed attribute value is a new assertion; the earlier value and its validity are retained.
- [ ] An attribute that has an entry in a published dictionary carries the identifier of that entry, and never the entry.
- [ ] One dictionary entry is not given to two different attributes of one model or asset.
- [ ] A place that declares a hierarchy level does not sit under a place of a lower level in the same scheme.

## C7. Operational Context

- [ ] A batch, lot, procedure step, order, shift, mode, trip, maintenance window, or test run that readings are read against exists as an Operational Context record.
- [ ] Each referenced context covers the subject of the referring record and is valid at its time.
- [ ] A child context lies inside its parent.
- [ ] No workflow, user, or control state is stored in an Operational Context.

## C8. Unit State And Named Comparability

- [ ] A reading whose source states no unit says `not_stated`; no placeholder unit code is invented.
- [ ] A state value says `not_applicable`; a numeric value never does.
- [ ] A reading with no stated unit carries no canonical measurement and is marked non-comparable in the named `comparability` property.

## C9. Derived Measurement And Derivation Window

- [ ] A derived number that has a unit carries `asserted_measurement` with a quantity kind and a registered unit.
- [ ] `asserted_value` equals the derived measurement value.
- [ ] A value that summarises a period states the period, and the period does not end after the value was derived.
- [ ] A derived value from condition monitoring that names a processing block names one of the listed blocks; advice is a Recommendation.

## C10. Vocabulary Growth

- [ ] A record with an unregistered class, model, point, quantity kind, or unit is accepted and kept, with `comparable: false` and a reason.
- [ ] A mapping names its method and cites the Inference, Source Assertion, or rule it rests on.
- [ ] A reading is given a governed meaning only under an accepted mapping, and carries the mapping package and version.
- [ ] A reading whose unit comes from a mapping says so, keeps the raw source value, and names the mapping in its conversion lineage.
- [ ] A mapping is accepted only by an approved Decision taken by a person or a team.
- [ ] A mapping is comparable across organisations only when the shared vocabulary authority accepted it.
- [ ] A wrong mapping is superseded and closed; every reading read under it has a successor row; no row is edited.
- [ ] A registry version adds or deprecates terms; it never removes, redefines, or backdates one.

## P1. Batch Production Context Profile

- [ ] Every batch context carries exactly one `batch_id`.
- [ ] Every procedural element declares its level and has a chain of parents that reaches a batch.
- [ ] Recipes, batch records, signatures, and release decisions are held outside SSOM and refer to the batch context by id.

## P2. Mobile Asset Geographic Position Profile

- [ ] One position fix is one Observation; latitude and longitude are never split across records.
- [ ] Every fix names its coordinate reference system.
- [ ] No position Observation is part of a de-identified contribution.

## P3. Data Completeness Profile

- [ ] Every completeness statement names one Signal and one window.
- [ ] The expected count equals the window divided by the Signal's expected interval.
- [ ] No completeness statement is made for a report-by-exception signal.

## P4. De-identified Contribution Profile

- [ ] Every contributed record validates against the closed profile schema and against the core schema.
- [ ] Every reference in a contributed record is a token; no source identifier, name, description, or coordinate is present.
- [ ] Every contributed record names its cohort, the policy decision that allowed it, and the tokenization version.
- [ ] A record with an unknown property is rejected, not stripped.
- [ ] No claim is made that a contributed record cannot be re-identified.

## P5. Columnar Binding

- [ ] Every stored row validates against `columnar-observation-row.json`; a row with an undeclared column is rejected.
- [ ] Every stored row, with its referenced Signal and processing context, projects to an Observation that passes the core schema and the measurement-safety checks.
- [ ] The row extracted back from the projected Observation equals the stored row.
- [ ] Every referenced Signal is a valid SSOM Signal and is retained for as long as any row refers to it.
- [ ] A correction is a new row with the next record version; no stored row is rewritten.

## P6. Origin-free Release Profile

### Base level (required of every release)

- [ ] Every released record is a valid SSOM record and also passes the closed profile schema.
- [ ] No source system, host, address, path, tag, serial number, clock source, transport time, software version of the source system, organisation-specific mapping, person reference, grouping token, site record, or extension block is present.
- [ ] The release manifest names no contributing party and records no region or channel of arrival.
- [ ] Every record is older than the holding window, and every contribution withdrawn within the window is left out.
- [ ] Every asset equals exactly one release group, and every group states the number of independent contributing parties in this release and to date, and the largest share of one party.
- [ ] Every metric states what it follows outside the asset (`origin_coupling`).
- [ ] The release manifest states, for every reserve option, whether it is applied, and its conformance level matches: `base` when none is applied, `reserve` when at least one is.
- [ ] No claim is made that a release is anonymous or anonymised in the meaning of any law.

### Reserve level (optional; each option is declared separately and is off unless declared)

- [ ] `group_threshold`, when declared: every group meets the stated party minimum, party share, and asset count.
- [ ] `time_grid_and_shift`, when declared: every event time is on the stated grid, and the shift is drawn from a range.
- [ ] `label_renewal`, when declared: no token of a per-release scope appears in an earlier release; no bounded token spans more than its window.
- [ ] `coupled_series_withheld`, when declared: only metrics that follow nothing outside the asset are released as series.
- [ ] `rounding_and_source_measurement_removal`, when declared: every numeric value is a multiple of the stated resolution of its metric, and the original measurement restates the released value and unit.
- [ ] `structure_size_cap`, when declared: no released structure is larger than the stated maximum.
- [ ] `reidentification_test`, when declared: the manifest records a passing test by an independent party that found every planted case.
- [ ] An option that is declared is applied to every record of the release, and an option that is not declared states no setting.

## Standards Crosswalk With A Stated Basis

- [ ] Every source states whether it is a public file that was read, a public page that was read, or recalled and to be verified.
- [ ] Every mapping states the basis of its statement about the standard.
- [ ] No mapping that is recalled and not yet verified claims an exact mapping, a low loss, or fixture backing.
- [ ] Every fixture a mapping names exists.
