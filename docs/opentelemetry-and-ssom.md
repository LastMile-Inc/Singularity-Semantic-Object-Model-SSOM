# OpenTelemetry and SSOM: where the two meet

- **Status:** Study paper. Not part of the standard. It changes no schema and proposes no field. It works out the three editor's rulings DD-47 to DD-49 of the [design decision register](design-decision-register.md) and is a first study for the planned item DD-50. Open for comment.
- **License:** Apache-2.0

## What is used today and what is only proposed

| | Standing |
|---|---|
| No schema, fixture or check in this repository uses an OpenTelemetry name or carries a trace identifier. | Fact, today |
| SSOM's draft unit registry holds a UCUM code for every unit (DD-09). OpenTelemetry's metric unit string also follows UCUM. This is the one point the two share today. | Fact, today |
| SSOM defines no vocabulary for the health of the programs that carry its records, and refers to OpenTelemetry for it (DD-47). | Editor's ruling. Guidance only; no check can test it |
| A plant reading is an SSOM Observation and is not reduced to an OpenTelemetry metric point (DD-48). | Editor's ruling |
| Programs and hosts are named with OpenTelemetry resource attribute names, and the path of a reading is a trace context (DD-49). | Editor's ruling. No field is drafted |
| Where trace context is carried (section 2). | Proposed in this paper |
| A link in both directions between an Observation and a metric point (section 3). | Studied in this paper. Not drafted, not built, not promised (DD-50) |

**Basis.** Public files of the OpenTelemetry project, fetched on 2026-12-03 and read in the parts this paper relies on, all under Apache-2.0: the metrics, logs and resource messages of the protocol definition (repository `opentelemetry-proto`, commit `0836b74`); the metrics data model, the resource data model, the trace API, the propagators API and the baggage API (repository `opentelemetry-specification`, commit `4e6e200`); the general metric conventions and the resource and host attribute pages (repository `semantic-conventions`, commit `51efc1d`). Names of fields are cited as names, and no file is reproduced. The resource data model and the host attributes are marked as in development there. The W3C Trace Context recommendation was not read for this paper; what is said of it is what the OpenTelemetry propagators page says of it. A reader who knows OpenTelemetry better may find a defined place that this reading missed; each statement is written so that it can be disputed on its own.

## 1. Two descriptions that must not be mixed

Two kinds of thing are present whenever a reading moves.

| | The plant | The carriers |
|---|---|---|
| What it is | A pump, a motor, a transformer, a sensor, the point that is measured | The programs and machines that read, forward, convert and store the reading |
| Described by | SSOM: Asset, Relationship, Signal, Observation | OpenTelemetry: a resource, which is a set of attributes such as `service.name`, `service.version`, `service.instance.id`, `host.name` |
| Identity | Canonical, and kept through a replaced device and a reused tag (RFC-0002; identity lifecycle) | The attributes themselves. A restarted program is a new instance |
| Lifetime | Years to decades | Minutes to months |
| Who needs it | Anyone who reads the value, inside the organisation and, after release, outside it | Whoever operates the software |
| Changes when | The plant changes | The software is deployed, moved or scaled |

The two must be kept apart for four reasons.

1. **The carrier is not the subject.** A reading of discharge pressure is about a pump. The program that forwarded it is a fact about the reading's path. If the pump is written as a resource, or the program as an Asset the reading is about, a consumer can no longer ask either question cleanly.
2. **Their identities behave differently.** An SSOM series must stay one series when the software that carries it is replaced. A resource changes on every deployment. A series keyed by a resource would break each time, and a resource keyed by an asset would claim a stability it does not have.
3. **One of them must not cross a boundary.** The names of an organisation's programs and hosts describe its systems. A de-identified contribution (RFC-0003 P4) and an origin-free release (P6) remove exactly that. If carrier attributes were mixed into the description of an asset, removing them would mean taking the asset's description apart.
4. **A reading must not be re-aggregated.** DD-48 gives the reasons a reading is not a metric point. They are not repeated here.

Some equipment sits on both sides, and the paper does not hide it. An edge gateway is an SSOM Asset, because it is installed, maintained and replaced like other plant equipment, and it is also a host that runs programs. It then has two descriptions that refer to each other and are not merged: an Asset, and a resource. The join is a statement that this Asset hosts that program, and SSOM has no drafted field for it. The one place SSOM already names a carrier is in provenance and conversion lineage (an adapter version, a conversion service). DD-49 rules that such a place uses the OpenTelemetry attribute names; it remains a statement about the path, on the reading's provenance, and not about the subject.

## 2. Following one reading: trace context beside the reading, never inside it

**What is to be followed.** One reading passes through several programs: it is received, decoded, checked, converted and stored. When a stored value is wrong or late, an operator of the software wants to see that path. OpenTelemetry's answer is a trace: every step is a span, and the steps share a trace identifier. Between programs the identifiers travel as a trace context, in the W3C form of a `traceparent` and an optional `tracestate` value.

**The proposal.** The trace context travels beside the reading and is stored beside it. It is not a field of the SSOM record.

- **In transit**, it is carried where the transport carries its own metadata, such as a message header or property, and not in the body that holds the reading. Where a transport has no such place, the trace starts at the first program that has one.
- **At rest**, it is kept with the record of the source message. DD-32 already keeps the untouched source message as evidence, and each reading points to it. A trace identifier kept there serves every reading of the message, and the reading's row carries nothing more.
- **For a message that holds many readings**, the path is one trace for the message, not one for each reading. Where readings from several messages are processed together, the trace API's links between spans join the steps.
- **At a plant source, nothing is asked.** A listener starts the trace when it receives. It does not ask a device to carry or return a context. SSOM does not cover control logic or actuation (RFC-0002 section 2.2), and a listener stays passive (DD-33, ruling 6).

**Why not inside the record.** There are five reasons.

1. **It would break "stored once".** In the draft binding the record id is computed from the reading (DD-31), and a reading sent again is recognised because it is the same. A trace identifier differs on every attempt. As a field of the record it would make two deliveries of one reading into two different records.
2. **It is not a fact about the reading.** It names one passage through one set of programs. A reading that is replayed or backfilled has a second path and is still the same reading.
3. **It is a grouping token.** Every reading that shares a trace identifier came through the same message and the same systems. That is the direct grouping by source that the origin-free profile removes at base level (P6 rule B2, DD-39), and it is a key into the source's own monitoring store.
4. **It costs more than the reading.** A trace identifier is sixteen bytes. The row of the draft binding measured in the review is 6.04 bytes for each reading (DD-49).
5. **It may not exist.** A trace can be sampled, so a path is recorded for some readings and not others. A field that is sometimes empty for a reason unrelated to the plant invites wrong conclusions.

**At the boundary of an organisation.** A trace context, the resource attributes of the source's programs, and any baggage do not cross. The closed schemas of P4 and P6 already have no place for them: an unknown property is rejected. Two cautions follow for an implementer.

- The path ends at the boundary. The party that receives a contribution starts a new trace. Nothing links the two, and that is intended.
- OpenTelemetry's baggage travels with the context. Where a baggage propagator is configured, its entries are sent on to whatever the program calls next, and the baggage API provides a way to clear them before a call to a process that is not trusted. An asset name, a tag or a site put into baggage inside one organisation could therefore leave it. Plant identifiers do not belong in baggage.

**What remains undecided.** No field is drafted for the trace identifier on the record of a source message. What a transport without message metadata should do beyond starting the trace late is not said. Whether a sampled trace is enough for an operator who must explain one late reading has not been tested.

## 3. A two-way link: an Observation as a metric point, and back

DD-48 says a plant reading is not reduced to a metric point. A link is still worth studying for two cases. A team may want to see readings in the tools it already uses for OpenTelemetry. And a source may already emit OpenTelemetry, such as equipment in a data hall. The question for both is what survives.

### From an Observation to a metric point

The target is a gauge: a metric with a name and a unit string, and a number point with attributes, a time, a value that is a double or a 64-bit integer, and flags.

| Part of the Observation | In the metric point | Result |
|---|---|---|
| Metric code | Metric name | Survives as a string. The naming rules of the two differ |
| Canonical value, a number | Point value | Survives |
| Canonical unit | Unit string, as the UCUM code the draft registry holds for the unit | Survives |
| Event time | Point time | The instant survives. The written form does not |
| Asset and Signal | Point attributes under invented keys | By private convention only. No such keys are defined by either side. They become part of the identity of the stream |
| A state, text or boolean value | No place. The value is a number | Lost, or a number by private convention |
| A reading with no value and a stated reason | The flag for "no recorded value" | The absence survives. The reason is lost |
| Quality status, validation status, reasons | No place | Lost. As an attribute it would split one series into several (DD-48) |
| Original value and unit, conversion lineage | No place for each point | Lost |
| Receive and processing times, live or late or replayed | No place. The point's start time means something else | Lost |
| Provenance: source system, source point, lineage | No place on the point | Lost |
| Truth state: observed, derived, predicted | No place | Lost. Every point reads as a measurement |
| Corrections and succession | No place. A second point for the same stream and time is an overlap, and which one a receiver keeps is not specified | Lost |
| Comparability | No place | Lost |
| Interval of an interval reading (RFC-0003 C4) | A sum with delta temporality has a start time and a time | Partly: the two ends survive for a total; not for an average or a peak |
| Accumulating counter (C2) | A cumulative, monotonic sum | Partly: the running total survives. The stated rollover value does not |
| Sample series (C4) | No place | Lost |
| The path of the reading | An exemplar on the point has a trace identifier and a span identifier | A defined place exists, should a view want it |

### From a metric point to an Observation

| Part of the metric point | In the Observation | Result |
|---|---|---|
| Value, time | Value, event time | Survive |
| Unit string | A unit of the registry | Survives where the registry holds that UCUM code. Otherwise the reading is kept with its unit as given and is not comparable |
| Metric name | A metric of a governed vocabulary | Needs a mapping. Until one is accepted the reading is provisional (RFC-0003 C10) |
| Resource and point attributes | The source point of a Signal (C3), and the provenance | Survive as source identifiers. They identify the emitter, and say nothing about which Asset the value is about |
| The Asset | Nothing in the point states it | Must be supplied by a mapping that a person accepts |
| Quality | Nothing in the point states it, apart from "no recorded value" | The Observation must state a quality. The mapping has to choose, and the honest choice is not `good` |
| What kind of value it is | A gauge is the last sample of a reporting interval, and a point may have been aggregated on the way | The Observation cannot say it is one raw reading. It should say the value was calculated at the source |
| Histogram and summary points | No Observation form | Not mapped |

### The round trip

An Observation sent out as a metric point and read back returns four things: the metric name, the number, the unit, and the instant. Whatever else the second Observation holds is a new statement by the program that built it. It is not the first Observation recovered, and it must not carry the first one's record id.

In the other direction, a metric point taken into SSOM and sent out again returns the name, the number, the unit and the instant, plus its attributes if the mapping kept them as source identifiers. Its place in a stream with one writer, its aggregation temporality and its exemplars return only if the mapping stores them as evidence.

### What the study concludes

1. **Outward, a metric point is a view and never the record.** It can serve a dashboard. Nothing may be stored from it as an SSOM record, and no decision that needs quality, provenance or truth state may rest on it.
2. **Inward, a mapping is possible for sources that already emit OpenTelemetry, with the loss stated.** It needs the C3 binding for the stream, the C10 process for the name, and a person for the Asset.
3. **Neither direction is lossless, so "two-way" must not be read as "equivalent".** A crosswalk row for OpenTelemetry would be marked partial in both directions.
4. **The attribute keys are the hard part.** Any outward view needs keys for the Asset and the Signal. Defining them in SSOM would create the private convention DD-48 warns of. Proposing them to the OpenTelemetry semantic conventions is the other path, and it is not this project's alone to take.

Nothing in this section is drafted as a profile, and nothing was built. The study gives DD-50 its first content. It does not discharge it.

## Open questions

1. Should the join between an Asset that is a host and the resource that describes its programs be a drafted Relationship, an identifier assignment, or left to the implementation?
2. Should the record of a source message have a drafted, optional place for a trace identifier, or is that an implementation matter outside SSOM?
3. Is an outward view worth a profile at all, given what it loses, or is a one-line statement that such a view is not an SSOM record enough?
4. For the inward direction, which quality should a mapped point state, and should the quality vocabulary gain a value for "not stated by the source"?
5. Are attribute keys for an asset and a measured point a matter to raise with the OpenTelemetry project?
