# SSOM Governance

## Purpose

This document describes how SSOM proposals, profiles, extensions, schemas, and conformance materials are discussed and maintained.

## Principles

- Vendor neutrality
- Open review
- Technical merit over commercial preference
- Compatibility and clarity
- Publicly documented decisions
- Extension without fragmentation

## Roles

- **Maintainer / Editor:** coordinates discussion, preserves the neutral scope of the standard, and documents accepted or rejected proposals.
- **Contributors:** open to public participation through issues and pull requests.
- **Reviewers:** invited or ad hoc technical reviewers who help evaluate semantics, compatibility, and conformance impact.

## Neutral home

SSOM has one maintainer today, who is also its author, and the repository belongs to one company. That is a fact a reader should weigh, and this section says what is intended about it.

**Intent.** SSOM is intended to move to a neutral body: an organisation that no single vendor controls and whose process gives those who contribute a part in its decisions. This document names no body and sets no date.

**What would start the move.** The following are candidate conditions. Any one of them is a reason to start. They are stated for comment, and which of them should count, and at what threshold, is itself open to comment.

- A second implementation, independent of the maintainer and of the maintainer's company, produces or reads records that pass the published checks.
- Contribution from outside is sustained: accepted changes come from people at more than one organisation other than the maintainer's, over a period of months and not a single event.
- An organisation of the kind described above, or a group of users, asks to host SSOM.
- A decision is needed that one party should not take alone. The shared vocabulary authority proposed in RFC-0003 (C10) is one such case; it is drafted as interim for this reason.

Starting the move means publishing here, for comment, a proposal that says where SSOM would go and on what terms. The proposal, the comments and the outcome are recorded in `docs/design-decision-register.md`.

**Until then, the maintainer's role is limited in these ways.**

- A decision that changes meaning is recorded with its reasons, the alternatives set aside and its cost, in `docs/design-decision-register.md`, an ADR, or an RFC. An entry in the register is never erased.
- Comment is public, through issues and pull requests. A comment period is announced in `CONTRIBUTING.md`.
- A proposal that is declined is declined in public, with the reason.
- The maintainer's company has no special standing in the portable core. Its profile is a vendor profile under the rule in "Vendor profiles" below.

## Decision process

- Lazy consensus is preferred when discussion is active and objections are resolved.
- Issues and pull requests are the primary public discussion mechanism.
- Maintainers resolve deadlock when consensus cannot be reached.
- Significant decisions should record rationale, compatibility impact, and any follow-up work.

## Contributor terms

These terms apply to every contribution made after they were added to this document.

**Licence in equals licence out.** The repository is licensed under the Apache License, Version 2.0; the text is in `LICENSE`. A contribution is accepted under that licence and is published under that licence. No other agreement is asked for. Section 5 of the licence reads:

> 5. Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Work by You to the Licensor shall be under the terms and conditions of this License, without any additional terms or conditions. Notwithstanding the above, nothing herein shall supersede or modify the terms of any separate license agreement you may have executed with Licensor regarding such Contributions.

**Sign-off.** Each commit in a pull request carries a line `Signed-off-by: Name <address>`. By adding it, the contributor certifies the Developer Certificate of Origin, version 1.1, published at <https://developercertificate.org/>: in short, that the contributor has the right to submit the work under the licence of the repository. `git commit -s` adds the line. The certificate is incorporated by reference and is not restated here.

**Patents.** The licence already contains a patent grant from each contributor, and a condition that ends it. Section 3 of the licence reads:

> 3. Grant of Patent License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in this section) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Work to which such Contribution(s) was submitted. If You institute patent litigation against any entity (including a cross-claim or counterclaim in a lawsuit) alleging that the Work or a Contribution incorporated within the Work constitutes direct or contributory patent infringement, then any patent licenses granted to You under this License for that Work shall terminate as of the date such litigation is filed.

**Text of other standards.** A contribution must not copy text from a standard that is sold or is otherwise not free to copy. Refer to the standard and the clause.

This section puts the terms in plain words and quotes the licence. It is not legal advice. Where the two differ, the text in `LICENSE` governs.

## RFC process

1. Propose a change through an issue or draft RFC.
2. State motivation, scope, compatibility, examples, and alternatives.
3. Allow public discussion.
4. Add test fixtures and schema changes where relevant.
5. Document maintainer decision and rationale.
6. Version the resulting specification.

## Extension process

Extensions must:
- use a unique namespace;
- identify an owner or steward;
- document semantics;
- specify versioning;
- avoid redefining SSOM core;
- include fixtures;
- state compatibility behavior.

## Relationship stewardship

- Core relationship semantics are governed by the machine-readable registry in `schemas/registry/core-relationship-vocabulary.json`.
- New core relationship proposals must document canonical code, label, inverse code, relationship family, subject and object domains, direction, cardinality guidance, temporal expectations, profile applicability, aliases, and deprecation behavior.
- Source-specific relationship names MUST be preserved through namespaced extension relationship codes plus mapping metadata when no approved core term exists.
- A namespaced extension relationship becomes a candidate core relationship only when repeated interoperable use demonstrates durable cross-source semantics rather than a product-private convenience label.
- Maintainers should reject proposals that duplicate an existing core semantic under a different surface label unless the proposal is a backward-compatibility alias with a deprecation plan.

## Controlled vocabulary stewardship

- Core vocabularies for asset forms, equipment roles, device roles, lifecycle roles, operational boundaries, and governed relationship codes are versioned semantic surfaces and must not be changed casually.
- Vocabulary proposals must identify whether they are additive, aliasing, narrowing, or deprecating changes.
- New vocabulary entries should include at least one conformance fixture and one implementation-oriented example showing intended use.
- When a vocabulary term can be expressed as a profile-level refinement instead of a core semantic, the profile route is preferred.

## Extension namespace registration

- Extensions must use a stable namespace prefix that is unlikely to collide with another implementation.
- Extension proposals should declare steward, contact point, semantic scope, and compatibility expectations.
- Namespaced extensions may preserve source semantics, but they must not silently redefine an existing core term.
- If an extension becomes widely reused, maintainers may request a core promotion proposal with migration notes and fixture evidence.

## Profile approval

- A profile proposal must define scope, required schemas, required fixtures, semantic invariants, and claim boundaries.
- Profile claims must distinguish implemented support, validated support, and projected support.
- Projected support is documentation-only unless executable fixtures or implementation evidence are also provided.
- Capability manifests should be updated when a profile is introduced, materially changed, or deprecated.

## Vendor profiles

A vendor profile is a profile written by or for one vendor's product.

- A vendor profile is optional and outside the portable SSOM Core. No rule of the core, and no claim of conformance to the core, depends on a vendor profile.
- A vendor profile says at its top that it is one vendor's profile.
- A vendor profile follows the rules of "Profile approval" above, and it must not redefine a core term.
- Any vendor may propose a profile on the same terms. The maintainer's company is held to this rule like any other.

The repository holds one vendor profile today, `docs/last-mile-platform-operations-and-ssom-master-profile-v1.0.md`, the profile of the maintainer's company. It is kept as an example of a profile, and its file stays where it is because other files refer to it by path. The repository's checker runs that profile's checks together with those of the core; that is a property of the test run and not a dependency of the core. Whether vendor profiles should be kept in this repository at all once SSOM has a neutral home is left open.

## Versioning And Compatibility

- Semantic version changes must state whether a change is additive, breaking, or mixed.
- Additive changes should preserve earlier valid fixtures unless a documented correction requires otherwise.
- Breaking changes must identify the affected schema fields, fixture families, migration path, and claim impact.
- Compatibility statements must distinguish normative schema behavior from non-normative examples, projections, and legacy artifacts.

## Deprecation Workflow

- Deprecation must identify the artifact, reason, replacement surface if any, and expected removal timing when known.
- Deprecated artifacts remain non-normative unless explicitly restated otherwise in maintained specifications.
- Placeholder compatibility markers, such as legacy XSD stubs, must clearly say they are not normative schemas.
- Conformance or capability materials should record deprecation posture when an artifact is kept only for discovery compatibility.

## ADR And Proposal Process

- Architectural decisions with cross-profile or long-lived semantic impact should be recorded as ADRs.
- ADRs should capture motivation, alternatives, compatibility consequences, and any deferred questions.
- Issues may begin the discussion, but accepted semantic direction should end in either an RFC update, an ADR, or both.
- Maintainers should avoid merging broad semantic changes without a durable rationale artifact.

## Standards-Mapping Review

- Standards-mapping text must remain qualified unless field-level mapping evidence or a published crosswalk artifact exists.
- Conceptual alignment language is acceptable when it does not imply formal interoperability, certification, or profile completeness.
- Published crosswalk claims require a concrete artifact reference and review of maintenance expectations.
- Reviewers should reject wording that implies compliance beyond what schemas, fixtures, and capability manifests actually prove.

## Security Disclosure

- Security-relevant semantic content, such as cyber-managed asset posture or exposure-oriented extensions, should be reviewed for unnecessary operational sensitivity before publication.
- Vulnerability examples should preserve semantic intent without disclosing live secrets, credentials, or production exploit detail.
- Potential security issues in repository artifacts should be reported privately to maintainers before public disclosure when coordinated handling is warranted.

## Public And Proprietary Boundaries

- SSOM standardizes semantic meaning and conformance surfaces, not proprietary operational logic, vendor scoring models, or closed workflow internals.
- Public artifacts should describe the semantic contract needed for interoperability without forcing publication of proprietary source payloads or private implementation details.
- Capability manifests may describe projected or proprietary support surfaces, but they must clearly separate repository-proven evidence from external or closed implementations.

## Conformance claims

An implementation may state that it conforms to an SSOM profile only when it can provide:
- supported profile list;
- schema-validation results;
- fixture or test results;
- extension list;
- version compatibility statement.

Implementations should also provide, when applicable:
- a capability manifest;
- deprecation posture for retained legacy artifacts;
- qualified standards-mapping language;
- projection-surface declarations when support is documented rather than executed.

## Evolution

This governance model is expected to evolve as adoption grows.
