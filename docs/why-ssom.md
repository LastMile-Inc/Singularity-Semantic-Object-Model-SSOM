# Why SSOM, and how it relates to the standards you already use

This page is for a reader who knows one or more of the standards below and asks, fairly, why anything else is needed. It makes one claim, shows it with one example, and ends with the objections a sceptic will raise.

If you have five minutes, read the claim, the entry for the standard you know best, and the pump example.

## The claim, and its limits

Industry already has good standards for a machine's properties, for its place in a plant, for its live values, for its alarms, and for its failures and repairs. Each was written for its own purpose, by people who knew that purpose well.

SSOM's claim is narrow. In the public material read for this page, no one of these standards sets out, as its own subject and across industries and vendors, all three of the following:

1. one identity for a machine that joins its properties, its place, its readings, its alarms and events, and the work done on it, and that survives a replaced device and a reused tag;
2. for every value, where it came from, how far it can be trusted, and the value and unit as the source gave them;
3. a fixed line between a measurement, a claim by a source system, a value worked out by a rule, a conclusion, and a prediction.

That is a statement about what each standard set out to do. It is not a verdict on any of them. It is also a judgment made from public material, by one reader, and several of the texts are sold and were not read. A reader who knows a standard better may show a defined place this reading missed. [CONTRIBUTING.md](../CONTRIBUTING.md) says how to tell us, and a correction to this page is a welcome comment.

## How to read the entries

Each entry says what the standard does well, what SSOM takes from it or refers to, and what lies outside its stated scope. "Outside its scope" is a statement about scope only.

Each entry states its basis in the way the standards crosswalk does:

- **public file read**: a schema, model or specification file published by the standard's owner was read;
- **public page read**: a public page of the owner, such as a catalogue abstract, was read. The standard's text was not;
- **recalled, to be verified**: written from memory of the subject. Treat it as unconfirmed.

The pages were read on 3 December 2026 and are listed at the end. The row-by-row mappings, with their limits, are in [`standards-crosswalk-matrix-rfc-0003-draft.json`](standards-crosswalk-matrix-rfc-0003-draft.json) and [`standards-crosswalk-matrix-v0.9.json`](standards-crosswalk-matrix-v0.9.json).

## The standards

### ISA-95 / IEC 62264, with B2MML

- **Does well.** Models and terms for the exchange between business systems and manufacturing operations: equipment and its role-based hierarchy, physical assets, material, personnel, and operations. B2MML gives those models a machine-readable form as XML schemas, and a JSON form is also published.
- **SSOM takes or refers to.** The separation of a place in the plant from the physical asset installed in it, and the names of the hierarchy levels (draft C6).
- **Outside its scope.** IEC describes Part 1 as covering the interface between manufacturing operations and the enterprise. The single reading from a sensor, with its quality and source time, is the subject of other standards.
- **Basis.** Public page read (ISA, IEC); public file read (B2MML). The texts are sold and were not read.

### ISA-88 / IEC 61512

- **Does well.** Reference models and terms for batch control: the levels of a recipe's procedure, the physical model of a batch plant, and batch records.
- **SSOM takes or refers to.** The batch and the procedure levels as an operational context a reading can point to (draft C7 and profile P1).
- **Outside its scope.** Its subject is batch control. An asset's identity over its life and the work done on it are not.
- **Basis.** Public page read; public file read (BatchML). The texts are sold and were not read.

### ISA-18.2 / IEC 62682

- **Does well.** The management of alarm systems over their life cycle in the process industries, including what an operator should see and how alarms are shelved or suppressed.
- **SSOM takes or refers to.** Alarm and State Transition records that keep the source system's state beside a governed state, and the kinds of suppression (draft C5).
- **Outside its scope.** Its subject is how an alarm system is designed and run. SSOM does not touch that. SSOM records that an alarm occurred and what it was about.
- **Basis.** Public page read. The texts are sold and were not read. The state and suppression terms SSOM uses are recalled, to be verified; RFC-0003 asks holders of the texts to correct them (open question 7).

### OPC UA and its companion specifications

- **Does well.** Secure, platform-independent exchange with a rich information model. Its parts define data items with ranges and units, alarms and conditions, and history. More than 150 companion specifications define models for particular industries and devices; the OPC Foundation says most are written in joint working groups with the organisation for that domain.
- **SSOM takes or refers to.** The node id and namespace as identifiers of an asset or signal; the value with its status and source time as an Observation; ranges, units, limit alarms and shelving (draft C2, C3, C5).
- **Outside its scope.** The parts read define what a server exposes and how a client reads it. Joining what one server exposes to the maintenance system's record of the same machine is left to those who integrate them. Individual companion specifications may go further; they were not read one by one.
- **Basis.** Public file read (the core node set); public page read (the online reference for the parts named in the crosswalk, and the OPC Foundation's pages).

### MIMOSA CCOM and OSA-CBM, with ISO 13374

- **Does well.** CCOM is an information model for exchanging asset life-cycle information: assets, models, the places they are installed in, measurement locations, measurements, events and health. OSA-CBM is MIMOSA's implementation of the functional specification of ISO 13374, with its six blocks of processing from data acquisition to advice.
- **SSOM takes or refers to.** The asset, its model, its place and its installation history; the measurement location (draft C3); the six blocks as the processing stage of a derived value; health and remaining-life assessments.
- **Outside its scope.** Of everything on this page, CCOM comes closest to SSOM's subject, and it covers the join in claim 1. What SSOM adds is in claims 2 and 3. Whether CCOM can already express those was not checked term by term, and a reader who knows CCOM is asked to say where SSOM duplicates it.
- **Basis.** Public file read (CCOM and OSA-CBM); public page read (ISO 13374-1 abstract). The ISO text is sold and was not read.

### The Asset Administration Shell (IEC 63278)

- **Does well.** A standard digital representation of an asset as a shell with submodels. It is an IEC International Standard. The shell carries a global asset id and further specific asset ids. The IDTA publishes submodel templates, among them a digital nameplate, technical data and time series data.
- **SSOM takes or refers to.** Nameplate properties, as attributes with dictionary identifiers (draft C6); the global asset id as one of an asset's identifiers (draft C3).
- **Outside its scope.** The shell is a general container, and meaning lies in each submodel template. The parts read do not themselves separate a measurement from a derivation or a prediction. A template could. Whether a published template does was not checked beyond the list of template names.
- **Basis.** Public file read (the published JSON schema and the nameplate template); public page read (IEC, IDTA).

### O-PAS

- **Does well.** An open, interoperable and secure architecture for process automation systems, which The Open Group calls a standard of standards because it selects existing standards for its interfaces.
- **SSOM takes or refers to.** Nothing directly. SSOM meets it through the standards it selects.
- **Outside its scope.** Its subject is the control system. SSOM controls nothing.
- **Basis.** Public page read (The Open Group). That it selects OPC UA for connectivity rests on a public presentation given in 2021 by a co-chair of its Forum. The standard's text was not read.

### Sparkplug

- **Does well.** A topic namespace, a payload and session rules for MQTT in industry: a source announces what it will send, sends changes, and is known to be gone when it drops.
- **SSOM takes or refers to.** A metric as an Observation with a source binding (draft C3); the announcements and sequence numbers as evidence of data completeness (draft P3).
- **Outside its scope.** It is a message specification. What a metric name means, and which machine it belongs to beyond the group, node and device of the topic, is for the user to define.
- **Basis.** Public file read (the specification files named in the crosswalk); public page read.

### IEC 61850 and the Common Information Model (IEC 61970, 61968)

- **Does well.** IEC 61850 defines data models for power utility automation, with quality and time stamps, and is more than a communication protocol. The CIM is an abstract model of the objects of an electric utility, each with a global identifier.
- **SSOM takes or refers to.** The CIM identifier as one of an asset's identifiers; measurements and limits; the IEC 61850 quality flags as reasons for a quality status, not yet registered.
- **Outside its scope.** Both are for electric power. SSOM is meant to be used across industries, and an electric-power profile that registers their names is not written.
- **Basis.** Public page read; public file read (an open-source class library generated from the CIM, which also carries the IEC 61850 quality flags). That the IEC 61850 data model carries time stamps is recalled, to be verified. The IEC texts are sold and were not read.

### ISO 15926 and CFIHOS

- **Does well.** ISO 15926 is for the integration of life-cycle data of process plants. Its Part 2 is a generic conceptual data model designed to be used with reference data. CFIHOS gives standardised specifications for information handover, with a reference data library.
- **SSOM takes or refers to.** Classes and properties, by reference to a dictionary identifier (draft C6). No mapping to either reference data library was made.
- **Outside its scope.** The abstract of Part 2 includes operation and maintenance in its scope, so this page does not say they are outside it. The difference seen is one of kind: a generic model used with reference data, beside a small fixed set of record kinds. That is a judgment from the abstract alone.
- **Basis.** Public page read (ISO 15926-2 abstract, CFIHOS, POSC Caesar). The ISO text is sold and was not read.

### ISO 14224

- **Does well.** The collection and exchange of reliability and maintenance data for equipment in the petroleum, petrochemical and natural gas industries: equipment, failure and maintenance data.
- **SSOM takes or refers to.** Failure mode, mechanism and cause as coded references, and the failure event. A code-level mapping needs a reliability profile and has not been made.
- **Outside its scope.** Live readings and alarms, and industries other than those it names.
- **Basis.** Public page read (ISO abstract). The text is sold and was not read; the crosswalk row is recalled, to be verified.

### Project Haystack and Brick

- **Does well.** Haystack is a tag vocabulary and data model for sites, equipment and points. Brick is an ontology of the assets in buildings and the relationships between them, and uses QUDT for units.
- **SSOM takes or refers to.** The roles of a point (sensor, setpoint, command), relationships such as feeds and is-part-of, and unit references (draft C1, C2).
- **Outside its scope.** Both grew from buildings and describe what a point is. Maintenance work and its outcome are not their subject.
- **Basis.** Public file read; public page read.

### OpenTelemetry

- **Does well.** Traces, metrics and logs for software and the hosts it runs on, with semantic conventions for naming them.
- **SSOM takes or refers to.** SSOM defines nothing for the health of software and hosts and leaves that to OpenTelemetry. A binding in both directions is planned and not promised (register, DD-47 to DD-50).
- **Outside its scope.** A plant reading as SSOM defines it. The register sets out, point by point, what one reading of the public metric data model found no defined place for (DD-48), and says a reviewer may show otherwise.
- **Basis.** Public file read and public page read, as DD-47 to DD-49 state.

## One pump, five carriers

This is an illustration. It is not a survey of how plants are built, and it does not say every site looks like this.

Take a centrifugal pump with the tag `P-101`. Each of five standards can carry its part faithfully.

| Part | A standard that carries it | The pump is known there by |
|---|---|---|
| Nameplate and properties | Asset Administration Shell, digital nameplate | a global asset id and a serial number |
| Place in the plant | ISA-95 equipment hierarchy, exchanged as B2MML | an equipment id under site, area and unit |
| Live values | OPC UA | node ids in one server's namespace |
| Alarm | the control system's alarm, managed under ISA-18.2 | the alarm's source and name in that system |
| Failure and repair | maintenance records coded as ISO 14224 describes | an equipment number and a work order number |

Each identifier is right in its own system. The join between them is the hard part. Several of these standards have a place for another system's identifier: the shell's specific asset ids are one, and CCOM models the join outright. In practice, as far as this page's author can judge, the table that says which nameplate, place, node, alarm and work order are the same pump is often built project by project. When the pump is replaced and the tag `P-101` passes to a new machine, each system is updated on its own schedule, and no shared record states which machine a reading from last month belonged to.

SSOM puts that join in the record. In the repository's pump example, [`integrated-bundle-pump-p101-lifecycle.json`](../conformance/fixtures/v0.9/valid/integrated-bundle-pump-p101-lifecycle.json):

| Part | SSOM record in the fixture |
|---|---|
| The pump | Asset `urn:ssom:asset:pump-p101-v1`. Tag `P-101`, serial number `SN-P101-OLD` and location reference `Plant-2/Area-B/Unit-14` are identifier assignments on it, each with its authority and its period of validity. |
| Nameplate and properties | Equipment Model `urn:ssom:equipment-model:acme-px200`, referenced by the asset. |
| Place in the plant | Relationship `urn:ssom:relationship:p101-v1-installed-in-unit14`, from the asset to Functional Location `urn:ssom:functional-location:plant2-area-b-unit14`, valid until the replacement. |
| Live values | Four Observations whose `subject_ref` is the asset, each with its source reference. |
| Failure | Failure Event `urn:ssom:failure-event:p101-bearing-recurrence`. Its failure mode is a coded reference whose scheme is named `iso14224-like` in the fixture; it is a placeholder and not a code taken from ISO 14224. |
| Repair and result | Work Execution `urn:ssom:action:p101-bearing-work-completed` and Work Outcome `urn:ssom:outcome:p101-bearing-work-outcome`. |
| Replacement | Identity event `urn:ssom:identity-event:p101-replacement-20260704` and Asset `urn:ssom:asset:pump-p101-v2`, which takes the tag from `2026-07-04T12:00:00Z`. |

Two things the pump example does not show are in other fixtures. An alarm tied to its asset and to the reading that raised it is in `conformance/fixtures/v0.8/valid/event-alarm-bundle-high-temperature-threshold.json`, for a furnace. OPC UA node ids as identifier assignments, with one node id ending and another beginning for the same asset, are in `conformance/fixtures/v0.5/valid/identity-bundle-plc-opcua-migration.json`. [The overview](overview.md) walks through the pump's records.

All of these are hand-built test records. They show that the model can state the join. They do not show that it holds on a real plant's data.

## What SSOM does not replace

- **Transport.** OPC UA, MQTT and Sparkplug, and fieldbus protocols carry the data. SSOM begins after a value has arrived.
- **Control.** SSOM defines no command and no control logic.
- **The standards themselves.** A site that uses the Asset Administration Shell for nameplates, ISA-95 for its hierarchy or ISO 14224 for failure codes keeps using them. SSOM refers to their identifiers and terms and does not copy their text.
- **Dictionaries and unit systems.** Properties are named by reference to published dictionaries, and units by published codes.

SSOM makes no claim to conform to, be certified against, or be endorsed by any standard or body named here.

## What a sceptic will say

**"This is another standard to maintain."** Yes, and that is a real cost. SSOM tries to keep it small by referring to what exists and not redefining it. Whether what remains is worth a standard of its own is the question this review is asked to answer. If reviewers show that an existing standard already carries the three claims above, the maintainers have to record that in the register and answer it.

**"One author, one company."** That is so today. One maintainer wrote it, and one vendor's profile sits in the repository. `governance.md` states the intent to move SSOM to a neutral body, what would start that, and how the maintainer's role is limited until then. It names no body and no date, because none is agreed.

**"There is no second implementation."** Correct, and it is the largest gap. A standard is not shown to interoperate until two independent parties exchange records. The register notes one implementation by the proposer, outside this repository, whose results are not evidence here (DD-01). Nothing on this page should be read as a claim of adoption.

**"Why not extend OPC UA or the Asset Administration Shell?"** Either could carry much of this, and that may prove the better path. The reason SSOM is not written as one of them is a judgment: its records describe data after it has left its source and been joined with data from systems that are neither OPC UA servers nor shells, such as maintenance systems, historians and monitoring services. A companion specification or a set of submodel templates that carries the SSOM record kinds would be a useful binding. None is drafted. A member of either body who sees a shorter path is asked to open an issue.

## Pages read

Read on 3 December 2026. Where only a catalogue page is listed, the standard's text was not read.

- ISA: the ISA-95, ISA-88 and ISA-18 standards pages at `isa.org`. IEC webstore: the pages for IEC 62264-1:2013, IEC 61512-1:1997, IEC 62682:2022, IEC 63278-1:2023 and IEC 61970-301.
- B2MML and BatchML: the README of the public repository `MESAInternational/B2MML-BatchML`.
- OPC Foundation: <https://opcfoundation.org/about/opc-technologies/opc-ua/> and <https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/>.
- MIMOSA: <https://www.mimosa.org/mimosa-ccom/> and <https://www.mimosa.org/mimosa-osa-cbm/>. ISO: the catalogue pages for ISO 13374-1:2003, ISO 14224:2016 and ISO 15926-2:2003.
- Asset Administration Shell: the JSON schema in the public repository `admin-shell-io/aas-specs`; the IDTA's list of published submodel templates at <https://industrialdigitaltwin.org/en/>.
- The Open Group: <https://www.opengroup.org/forum/open-process-automation-forum>, and a presentation given in 2021 by a co-chair of the Open Process Automation Forum, which lists the parts of the O-PAS Standard.
- Sparkplug: <https://sparkplug.eclipse.org/>. IEC 61850: <https://iec61850.dvl.iec.ch/what-is-61850/>.
- CFIHOS: <https://www.jip36-cfihos.org/>. POSC Caesar Association: <https://posccaesar.org/>.
- Project Haystack: <https://project-haystack.org/>. Brick: <https://brickschema.org/>.
- OpenTelemetry: <https://opentelemetry.io/docs/what-is-opentelemetry/> and the pages named in the register under DD-47 to DD-49.
