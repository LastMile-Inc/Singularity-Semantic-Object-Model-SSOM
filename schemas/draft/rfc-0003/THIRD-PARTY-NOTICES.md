# Third-Party Notices For The RFC-0003 Draft Material

The draft registry in `registry/core-quantity-kind-unit-vocabulary.json` refers to two published unit vocabularies. No file of either is redistributed in this repository. The registry carries codes and identifiers only.

## UCUM

The `reference_code` and `references.ucum` values in the draft registry are codes of the Unified Code for Units of Measure (UCUM), version 2.2, as given in `ucum-essence.xml` (revision date 2024-06-17). The registry names UCUM as the unit code system it refers to. Each code is carried unchanged beside the registry's own unit key. No UCUM table, definition, description or specification text is reproduced, and UCUM is not reproduced in its entirety.

> Copyright 1999-2024 Regenstrief Institute, Inc. All rights reserved. Licensed under the UCUM License, Version 1.1 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at
>
> https://unitsofmeasure.org/license
>
> Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

What the UCUM Copyright Notice and License, Version 1.1 (June 2024, read at https://ucum.org/license) asks, and what was done:

- Section 3(b) asks for a copyright notice, a notice that refers to the License, a notice that refers to the disclaimer of warranties, and the text or the URL of the License, when the Work is reproduced in its entirety. The notice above gives all four, although the Work is not reproduced in its entirety here.
- Section 3(a)(iii) and (iv) forbid changing the meaning or the content of the Work. The codes are unchanged. `conformance/draft/rfc-0003/measurements/verify-unit-references.mjs` checks every code against a published UCUM parser.
- Section 3(a)(i) and (v) forbid using the Work to develop a different standard for identifying units of measure, or to create Derivative Works. The draft registry is an index of references that names the UCUM code of each unit it accepts; RFC-0002 section 5.5.2 rule 10 already says it is not a new unit catalogue. Whether an index of this kind falls within those two clauses is a reading this draft does not settle. It is an open item for the maintainers, and it can be settled with the UCUM Organization.

## QUDT

The `references.qudt_unit` and `references.qudt_quantity_kind` identifiers, the `dimension_vector` values, and the `references.unece_rec20` cross references in the draft registry were taken from the QUDT units and quantity kinds vocabularies.

> QUDT — Quantities, Units, Dimensions and Types, by QUDT.org (https://qudt.org), main branch at commit 930f0476ca7dbf5703bb7586d0426f640582ab77 (1 December 2026), which follows release v3.5.4, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).

What the QUDT terms (the `LICENSE`, `LICENSING.md` and `CITATION.cff` files of the QUDT public repository) ask, and what was done:

- Credit QUDT.org as the creator, link to the licence, and name the release used. The attribution above does so. The files read were on the main branch after release v3.5.4, so the commit is named.
- Indicate whether changes were made. Changes made: only the identifiers, dimension vectors and cross-reference codes of the units and quantity kinds listed in the registry were taken; the dimension vectors are carried as strings; no QUDT description or definition text is reproduced.
- The UCUM codes that QUDT lists are third-party material under the UCUM License. See the UCUM section above.

## MESA B2MML And BatchML

The names of the `EquipmentLevel` values (RFC-0003 section C6) and of the `EquipmentProceduralElementType` values (section P1) equal those in the B2MML and BatchML V0701 schemas. No schema file is redistributed. The licence in those schema files grants use on condition of these statements:

> The Business To Manufacturing Markup Language (B2MML) is used courtesy of MESA International.

> The Batch Markup Language (BatchML) is used courtesy of MESA International.

## IDTA Submodel Templates

The names of properties of the Digital Nameplate submodel template are cited in the draft crosswalk. The submodel templates are published by the Industrial Digital Twin Association (IDTA); the licence file of their public repository is CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). No template file is redistributed, and no identifier of a property is reproduced.

## Other Published Models

The RFC, the draft crosswalk, and the review cite names of types, properties, and enumeration values of other published models, as names, to say which published construct a proposal follows. No file of any of them is redistributed. Where the licence file of the public source was read, it is named here:

| Source | Publisher | Licence stated in the public source that was read |
| --- | --- | --- |
| OPC UA NodeSet | OPC Foundation | OPC Foundation MIT License 1.00 |
| Sparkplug specification and `sparkplug_b.proto` | Eclipse Foundation | Eclipse Public License 2.0 |
| MTConnect schemas | MTConnect Institute | Apache License 2.0 |
| SunSpec models | SunSpec Alliance | Apache License 2.0 |
| Open-source class library for the IEC Common Information Model | its open-source project | Apache License 2.0 |
| SOSA ontology | W3C and OGC | W3C Software and Document License; OGC Software License |
| Brick schema | Brick Consortium | BSD 3-Clause |
| Redfish schemas | DMTF | DMTF copyright policy, linked from each schema file |
| EPCIS | GS1 | GS1 disclaimer and intellectual property policy, stated in the files |

For OGC SensorThings, Project Haystack and the OPC UA online reference, only names are cited and no licence is asserted here.

MIMOSA CCOM and OSA-CBM are described at the level of concepts only, in this draft's own words. No file, element name, reference-data entry or text of those packages is reproduced.

Identifiers of the IEC Common Data Dictionary are not reproduced; the fixtures use placeholder identifiers of the same shape. No text of a sold standard is reproduced.
