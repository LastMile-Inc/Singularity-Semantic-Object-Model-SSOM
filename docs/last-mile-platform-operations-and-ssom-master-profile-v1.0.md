# Last Mile Platform Operations And SSOM Master Profile v1.0

**One vendor's profile.** This is the profile of one vendor, Last Mile. It is optional and outside the portable SSOM Core, and it is kept in this repository as an example of a profile. `governance.md` states the rule for vendor profiles. Where this paper says "audited", it refers to the maintainer's own release audit, which is a self-assessment and not an independent audit.

## Purpose

This profile defines a proprietary Last Mile operating layer that depends on SSOM Core semantics without redefining them.

SSOM Core remains the portable semantic contract for asset identity, evidence, truth-state, relationships, work, outcome, safety, cybersecurity, and workflow-facing projections. The Last Mile platform-operations profile adds product-private control-plane, rights, master-learning, tenant-isolation, observability, and agent orchestration rules that are intentionally outside portable SSOM Core.

## What this profile covers

- multi-tenant control-plane organization;
- tenant and regional isolation domains;
- rights-management and master-learning planes;
- platform-observability and agent surfaces;
- governed bindings from proprietary operating layers to SSOM profile outputs; and
- workflow-facing control-plane rules for curated projections.

## What this profile must not do

- redefine SSOM Asset, Observation, Condition, Recommendation, Action, Outcome, or Relationship semantics;
- treat ServiceNow, control-plane state, or observability-agent state as the canonical SSOM evidence layer;
- permit raw historian samples, high-frequency telemetry, or raw OPC UA payloads to become cross-tenant shared surfaces;
- treat master-learning artifacts as portable SSOM Core semantics; or
- erase tenant boundaries merely because benchmark or AI workloads exist.

## Control-plane boundary

Tenant control planes may consume curated SSOM projections and policy-cleared benchmark outputs, but they do not replace the canonical SSOM evidence layer. Control-plane state remains proprietary product behavior.

## Rights and master-learning boundary

Rights-management and master-learning planes may govern who can view or promote benchmark, feature, or recommendation outputs. They must not inject new normative SSOM Core object definitions. Cross-tenant learning inputs require explicit approval references and may only use policy-cleared comparable views rather than raw evidence.

## Observability and agent boundary

Observability agents may expose job health, projection freshness, anomaly summaries, and curated workflow context. They must not mirror raw high-frequency evidence into shared agent surfaces.

## Fixtures and validation

- Schema: `schemas/jsonschema/last-mile-platform-operations-profile.json`
- Valid fixtures:
  - `conformance/fixtures/v1.0/valid/last-mile-platform-profile-multi-tenant-control-plane.json`
  - `conformance/fixtures/v1.0/valid/last-mile-platform-profile-master-learning-observability.json`
- Invalid fixtures:
  - `conformance/fixtures/v1.0/invalid/last-mile-platform-profile-cross-tenant-shared-raw-evidence.json`
  - `conformance/fixtures/v1.0/invalid/last-mile-platform-profile-master-learning-unapproved-inputs.json`
  - `conformance/fixtures/v1.0/invalid/last-mile-platform-profile-agent-raw-evidence-mirror.json`
  - `conformance/fixtures/v1.0/invalid/last-mile-platform-profile-binding-unknown-tenant.json`

## Boundary statement

This profile is proprietary and optional. In the audited repository state represented by the final v1.0 release gate, it is designated as `Last Mile Platform Operations and SSOM Master Profile v1.0.0` because it remains explicitly distinct from portable SSOM Core and its tenant, learning, and observability controls stay validator-backed and non-normative to the SSOM Core specification.

## Proposed amendment (draft, not in force): origin-free releases as a cross-tenant learning input

**Status:** DRAFT, open for comment. This section is a proposal under the profile-approval process in `governance.md`. It is not part of `Last Mile Platform Operations and SSOM Master Profile v1.0.0`. Every rule above remains in force as written, and the schema and fixtures listed above are unchanged. The amendment depends on proposal P6 (origin-free release profile) of `RFC-0003-SSOM-Telemetry-Coverage-and-Extensions.md`, which is itself a draft. It cannot be approved before P6 is.

### Motivation

This profile limits cross-tenant learning inputs to policy-cleared comparable views and keeps raw evidence off cross-tenant shared surfaces. Individual readings are raw evidence under that rule, so a master-learning plane cannot receive them under the profile as written. RFC-0003 P6 drafts a portable release with two conformance levels. At the base level a released record has no field or token that names, locates or directly groups by source, and it keeps the plant facts: the make, model and version of an asset, true times, full history, every kind of reading, and values as measured. The reserve level is a set of separately declared options, each of which removes or blurs one kind of plant fact. This amendment would admit a release that conforms to P6 as a second kind of cross-tenant learning input.

### Scope

- Individual readings may reach a master-learning plane, and only through a release that conforms to RFC-0003 P6 at base level or at reserve level.
- A field or token that names, locates or directly groups by source never crosses the tenant boundary. That is the base level of P6, and it applies to every release.
- The reserve options of P6 are available, and none is applied by default. An option is applied when a risk assessment, a contract, a regulator or an auditor requires it. The release manifest states, for each option, whether it is applied and with what setting.
- Policy-cleared comparable views remain available as an input.
- The amendment does not change what a tenant control plane, or any other surface named in this profile, may carry.
- The amendment does not admit a raw OPC UA payload, any other source payload, or a sample series. The draft P6 Observation schema is closed and has no place for them.
- The amendment does not admit a record of RFC-0003 P4 (de-identified contribution) on its own. P4 keeps fields that the base level of P6 removes.

### Proposed rule text

In "What this profile must not do", the third item would read:

> permit raw historian samples, high-frequency telemetry, or raw OPC UA payloads to become cross-tenant shared surfaces; a reading released in an origin-free release that satisfies the semantic invariants of this profile is not raw evidence in the sense of this item;

In "Rights and master-learning boundary", the last sentence would read:

> Cross-tenant learning inputs require explicit approval references and may only use policy-cleared comparable views, or origin-free releases that satisfy the semantic invariants of this profile, rather than raw evidence.

### Required schemas

- Draft, in this repository: `schemas/draft/rfc-0003/jsonschema/profile-origin-free-observation.json`, `profile-origin-free-asset.json`, `profile-origin-free-relationship.json`, and `profile-origin-free-release-manifest.json`.
- Not drafted: a change to `schemas/jsonschema/last-mile-platform-operations-profile.json` that lets a master-learning plane name an origin-free release as an input.

### Required fixtures

- Draft, in this repository: the valid base-level fixture `origin-free-release-base-level-pump-set.json`, the 3 valid reserve-level fixtures, and the 54 invalid fixtures named `origin-free-release-*.json`, under `conformance/draft/rfc-0003/fixtures/`.
- Not drafted: a valid profile fixture in which a master-learning plane takes an origin-free release as an input, and invalid profile fixtures in which it takes a P4 record alone, a release with no approval reference, or a release that carries an identifying field.

### Semantic invariants

1. Every record of the release passes the RFC-0003 P6 schemas and the base-level checks, and the release has exactly one manifest, which states its conformance level.
2. The release carries an explicit approval reference, as every cross-tenant learning input does under this profile.
3. No tenant identifier, tenant-scoped token, token that groups the assets of one source, source identifier, or source transport time crosses the tenant boundary with the release.
4. The manifest states, for every release group, the number of independent contributing parties behind it in the release and to date and the largest share of one party, with no party named, and, for every metric, what it follows outside the asset. These are recorded from the first release so that a reserve option can be applied later to releases already admitted.
5. The manifest states, for each reserve option, whether it is applied and with what setting. No option is applied by default. An option that is declared is enforced on every record of the release.
6. A record is released only after the holding window, and a contribution withdrawn within the window is not released.
7. The receiving plane does not join an origin-free release with tenant-scoped data, control-plane state, or any other source in order to recover its origin. Validation cannot check this invariant. It rests on the operator of the receiving plane.
8. A release that fails any invariant is not admitted in part. It stays under the rules for raw evidence above.

### Claim boundary

- In the terms of `governance.md`, support for this amendment is projected support only: it is documentation, with no profile fixture and no implementation evidence.
- The amendment and P6 are drafts. No part of either has been exercised on data from a real installation, and neither has had review from outside the repository.
- Every number in the P6 fixtures is a placeholder. None is a recommended value.
- A release that satisfies these invariants has no field that names or locates its source. The amendment makes no legal claim that such a release is anonymous or anonymised in the meaning of any law. Removing identifying fields does not by itself prevent tracing by combination of the facts that remain; the reserve options exist for that. A reserve option applied later cannot reach a copy already passed on.
- The schema and fixture changes marked "not drafted" above are required before this amendment can be approved under `governance.md`.
