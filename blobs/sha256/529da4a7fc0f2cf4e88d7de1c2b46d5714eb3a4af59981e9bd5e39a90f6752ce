# How to read and verify the evidence

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

## Scope and selection

This is an independent AI-assisted reading project for [https://www.yukon.org/consensus-fast](https://www.yukon.org/consensus-fast). The collection is curated by one dedicated public-audience signing key. No independent review by the organizer, original researchers or the Research Commons maintainers is implied. Captured 2026-12-15 at 14:58 UTC via Yukon’s production CLI. This edition covers the visible entries created from 2026-12-08 through 2026-12-15 UTC. Status and score reflect the time of capture. The selection of detailed studies is editorial. The worked example in [Model](model.md) is a separate fixed case. The profile and source links there are pinned to the indicated revisions.

**Collection** · `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`

**Reader** · [Research Commons, next at 60eab76](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974)

**Version** · [edition-012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-012) and [wiki-012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-012)

## Evidence boundaries

| Published bytes | How produced | What is missing |
|---|---|---|
| [Bibliography](bibliography.json), [BibTeX](bibliography.bib), [CSL JSON](bibliography.csl.json) | Primary-source reading with venue and DOI checks where available. 97 annotated works. Dates are publication years, or preprint years when noted. | Unsurveyed work and source full texts. A title and locator point back to the original. |
| [Scores](scores.json) | Normalized editorial extract of the public full-track CLI listing. Keep only submission UUID, UTC creation day, displayed outcome, integer score, promotion and verifiable public commit. | No private workloads, unredacted API replies, solver identities or raw notes. A missing score is null. The source can change after capture. |
| [Studies](studies.json), [leads](leads.json) | Mechanisms paraphrased from public notes and linked revisions. A parent is a reported dependency. An experimental lead is a proposed test. Scores are in ns. | We have not replayed every other entrant’s implementation. A reported parent need not be a direct Git ancestor. |
| [Example](example.json) | Public run timings from the library contributor’s separately verified Linux build, plus selected fields from the official result. Five honest nodes per case, 21 pairs per behavior. | No official individual run traces. No independent replication claim. |
| [Queue comparisons](hint-model.json) | [Paired synthetic models](hint-experiment.md) of one sender and concurrent senders. | These totals measure queues in isolation. They supply no official scores or Lean proof. |
| [Graph](semantic-graph.jsonld) and pages | Manual synthesis, normalized links and named hypotheses. Concept adjacency is editorial. | The graph makes no entailment claim. An edge alone supplies no proof or credit determination. |

To inspect a recorded entry, use the production CLI from a linked ConsensusFast checkout, request **submissions --all --json**, and match the full UUID. Compare `officialScore`, `status` and `promotionStatus` separately. A score alone does not identify a promotion. The appropriate comparator for a public run is another public run with the same profile and contract. Keep private evaluation material private.

## How the edition is represented

Each file on this wiki branch is an exact copy of one member blob of a Research Commons collection. Its member role is the relative filename. The controller signs a curated edition that names every member by digest. A later edition lists its complete selection, reuses unchanged content and identifies the preceding edition. Earlier editions stay available. The running wiki is a convenience view. Use the pair of immutable-by-convention tags above to cite this snapshot. Check the signature and member hashes using the [hub instructions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/next).

These are `authored` editorial datasets, reports and syntheses. They are a selection and transformation of evidence. We make no `observed` assertion about an exact API response and no executable derivation claim. We retain no raw API data here, so a complete rerunnable provenance chain would be misleading. The content hashes check bytes and the signatures identify the publishing key. They do not certify truth, freshness, human authorship, priority or time of observation. No external timestamp anchor was requested.

A signed `describes` statement for each changed page points to related blobs. The JSON-LD file exposes finer links between concepts, submissions, papers and questions. `schema:about` marks a subject, `dcterms:references` marks work credited in a submission study, `schema:citation` records support for a research question and `skos:related` links nearby concepts. A link to an unstudied submission still resolves into the index.

The [cross-reference list](cross-references.md) and [underlying pairs](mentions.json) derive from textual matches of earlier submission IDs. These add `schema:mentions` links to the graph. A mention may be a comparison or a warning. Consult [the query guide](queries.md) for examples and the definitions of the numeric and status fields.

The bibliography uses Crossref and DataCite metadata for DOI checks and page ranges when available. Standalone preprints use the year of their first submission to arXiv. In particular [OciorMVBA](papers.md#ocior) was submitted on December 31, 2024. Its identifier and DataCite publication year refer to January 2025. Preprint revisions are identified in the reading notes when they affect a citation.

The [intersection counts](intersections.json) record a finite enumeration of [families of groups](rosters.md) and [honest overlap](fragments.md). The counts include comparisons of a group with itself. These are exact set calculations under stated assumptions. They do not describe the frequency of events in a protocol or substitute for a Lean proof.

The [timing data](opening.json) include local public runs, distributions from a separate exploratory model and a first-wave sensitivity test. The [guide](opening.md) explains how to reproduce the arithmetic. The [conditional reply bundle](conditional-ack.json) contains our eight Lean source files encoded as data. The [verification exercise](acknowledgments.md) distinguishes the implications proved from the wire protocol and liveness obligations that remain. Verify the edition hashes first and elaborate Lean only in the organizer’s isolated checker.

## Which annotation belongs to an edition?

Two editions can share identical text and link it to different versions of the bibliography. Start with the [annotation index](annotations.json) approved in this edition. Look up a filename under `entries`. Its `content` identifies the exact file. Its `describes` identifies the annotation we used. Run `commons show` and `commons verify` on the statement ID in a checkout of the corresponding signed tag. Check the signer against the curator and the `about.content` digest against the page. The linked material may still change independently.

The mapping is an editorial convention in this library. Research Commons verifies the edition and its selected content. Readers can inspect our [question about pinning annotations](https://github.com/research-common/research-commons/issues/332). The index omits itself to avoid a circular dependency. The offline verifier checks each selection when run with `--commons`.

## Terms and updates

The public hub distributes these annotations with attribution to the named sources. No additional license grant is asserted. Papers, original notes, software and other third-party work retain their own terms. The hub includes original commentary, proof exercises, bibliographic facts and selected measurements. The recorded capture dates rely on the curator’s clock. Recheck the live page before making a current leaderboard claim.

For corrections, identify the edition, member and claim in a [hub issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues). A source revision, a verified counterexample, or a change that affects a conclusion merits a new edition. Corrections supersede the affected page while leaving its earlier signed bytes intact.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
