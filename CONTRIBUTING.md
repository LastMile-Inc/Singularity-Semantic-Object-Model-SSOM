# How to comment on SSOM and contribute to it

SSOM is open for public review. This page says how to comment, what a useful comment contains, and what happens to it. It is short on purpose.

## Comment period

<!-- The site build reads the next line and fills the landing page from it. If the dates change, change them here and in the one sentence of README.md that repeats the closing date. The build fails if the two differ. -->
**Comment period:** 3 December 2026 to 3 March 2027.

The period covers the released core (SSOM Core v1.0.1, specified by RFC-0002) and the draft RFC-0003. It is 90 days. Comments made after it are still read; the period fixes what is considered before the stability commitments for the released core are confirmed.

## What to comment on

- **The draft, RFC-0003.** Its ten open questions are written out, one thread each, in [docs/rfc-0003-open-questions-for-comment.md](docs/rfc-0003-open-questions-for-comment.md). Start there if you have little time.
- **The released core.** RFC-0002, the schemas under `schemas/jsonschema/`, and the test records under `conformance/fixtures/`.
- **The reasons.** [docs/design-decision-register.md](docs/design-decision-register.md) records what was decided, why, and what was set aside. A comment against a numbered decision is easy to act on.
- **How SSOM describes another standard.** [docs/why-ssom.md](docs/why-ssom.md) and the crosswalk files state a basis for each statement. If you know the standard and a statement is wrong, say so.

If you are new to SSOM, read [docs/overview.md](docs/overview.md) first. It takes ten minutes.

## How to comment

Everything is done in public, in this repository.

| You want to | Do this |
|---|---|
| Comment on a section of an RFC | Open an issue with the form "Comment on an RFC section" |
| Ask a question | Open an issue with the form "Question" |
| Propose a change in words | Open an issue with the form "Proposed change" |
| Propose exact text, a schema change or a test record | Open a pull request |
| Report that something in the repository is wrong | Open an issue with the form "Defect report" |
| Report a security concern | Do not open a public issue. Follow [SECURITY.md](SECURITY.md) |

The more specific forms that were already in the repository (semantic change, profile, vocabulary or relationship, standards mapping, release readiness) remain for those who want them.

## What a useful comment contains

1. **Where.** The document and the section, the decision number (DD-nn), the schema and field, or the test record.
2. **What is wrong, missing or unclear.** One point for each issue is easiest to answer.
3. **Why.** A case from practice, a counter-example record, or a reference to a public source. Please do not paste text from a standard that is sold.
4. **What you would do in its place,** if you have a view. An objection with no proposal is still welcome.
5. **Who is speaking.** Say whether you speak for yourself or for an organisation, and name any standards body whose work you know well, if you are willing. This helps a reader weigh the comment. It is optional.

You can test a point before you make it. `npm run validate` runs the checks of the release, `npm run validate:draft` those of the draft, and `npm run check:record -- <schema> <file>` checks one record of your own against a published schema.

## What happens to a comment

- **Who reads it.** The maintainer named in the README reads every issue and pull request. There is one maintainer today, so no reply time is promised.
- **How it is discussed.** In the issue or pull request, in public. `governance.md` describes the decision process: consensus is preferred, and the maintainer decides where it is not reached.
- **How a decision is recorded.** The outcome and the reason are written on the issue or pull request. Where a comment bears on a recorded decision, the entry in [docs/design-decision-register.md](docs/design-decision-register.md) is updated with the outcome and the reason, whether the proposal was accepted, changed or declined. An accepted change of meaning ends in an RFC update, an ADR, or both. Entries in the register are never erased.
- **After the period.** The maintainer adds to the register a dated account of what was received and what was decided, and states then which stability commitments are made for the released core.

## Contributor terms

These are in `governance.md` under "Contributor terms", and in short:

- A contribution is accepted under the licence of the repository, the Apache License 2.0. What comes in under that licence goes out under it.
- Each commit in a pull request carries a sign-off line, by which the contributor certifies the [Developer Certificate of Origin 1.1](https://developercertificate.org/). `git commit -s` adds the line.
- The licence includes a patent grant. `governance.md` quotes it.

## Conduct

Participation is covered by the [Code of Conduct](CODE_OF_CONDUCT.md).
