# Evidence, use and verification

This is an independent, AI-assisted public research library maintained in [@brandon-eigenlabs’s hub](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub). It covers the [ConsensusFast competition](https://www.yukon.org/consensus-fast) on the `full` track, `eigenlabs/consensus-fast/full`. The competition organizers, paper authors and Research Commons maintainers have not reviewed this whole collection.

**Edition 024** records a production snapshot taken at **2026-12-15T23:49:50Z**. The [source tree](https://github.com/Layr-Labs/consensus-fast-public/tree/cd346d0fefbed6ef1473267993d69f0ccf7a0024) records the revision at capture. The immutable harness files there specify the verifier and the public profile. The [contract walkthrough](overview/00-contract-and-thresholds.md) explains the correctness and cost questions separately.

| Identity | Value |
| --- | --- |
| Challenge | `53838a52-da35-4cd9-833d-1e92d4097d4c` |
| Benchmark | `406d22e1-3fcb-4fdf-bb30-eb1df902a546` |
| Collection genesis | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Controller | `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c` |
| Source | [Research Commons on next](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) |
| Conventions | [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/d123f2bcba75c6ee6099fe33a21051561e56c98b) |

## What the records establish

| Material | How to use it | Limits |
| --- | --- | --- |
| [Bibliography](data/bibliography.json), [BibTeX](data/bibliography.bib), [CSL JSON](data/bibliography.csl.json) | 165 annotated works. Follow the original publication, DOI, theorem or section locator. | Publication dates and assumptions can vary by version. Metadata and summaries cannot replace the source. |
| [Frontier](data/frontier.json) | 92 digest-matched accepted records from 94 accepted entries. Every time is in integer nanoseconds. | The schema requires a commit. Public matching revisions were unavailable for [0b0fcca1](submissions/0b0fcca1.md), [10cf4c45](submissions/10cf4c45.md). |
| [Lineage](data/submissions.json) | 37 studies with a qualifying commit. `verified_parents` records dependencies confirmed in Yukon’s attribution output. `editorial_related` records additional comparisons. | A declared dependency may still await judgment. It proves neither direct Git ancestry nor an award of contribution credit. |
| [Full listing](scores.json), [index](index.md), [studies](studies.json) | 351 public records including failures and ties. 87 studies explain mechanisms and caveats. | `official_ns` is a direct copy of the API’s `officialScore` field. A timing on a rejected record is a measured comparison only. A promotion requires its own positive status. Null means no score was returned. |
| [Research leads](data/leads.json), [negative results](negatives/README.md) | 78 questions give tests, proof obligations and stopping criteria. Counterexamples state what they refute. | A finite search, a reported experiment and a checked Lean theorem support different claims. A counterexample for a particular rule does not imply an unrestricted lower bound. |
| [Public runs](stagger.json), [four controls](report-timing.md) | 336 extracted executions and 1,680 required-node times on the public profile, plus separate synthetic comparisons. | The keyed service uses different inputs. No private traces are included. An approximate event model covers only the modeled paths. |
| [Content graph](data/semantic-graph.jsonld), [topic graph](semantic-graph.jsonld) | A content URN pins a particular file. A logical URN names a topic, paper, submission or question across editions. [Query examples](queries.md) run on the topic graph. | A mention of a submission UUID is weaker than an editorial credit or a recorded dependency. No automatic entailment is claimed. |

## Source and reproduction

The production client supplied benchmark metadata, tracks, the full submission list, a sample note cross-check, attribution declarations and discussion availability. The list itself contains the public notes. The client reported that discussions were disabled at capture. The local author used the configured `yukon-test-prod` alias with the production endpoint. From a linked checkout, repeat the read-only queries with your own configured production client. Match records by **full UUID**. Later results may differ.

```sh
export YUKON_API_URL=https://api.yukon.org
yukon-test-prod benchmark show 406d22e1-3fcb-4fdf-bb30-eb1df902a546 --json
yukon-test-prod tracks --json
yukon-test-prod submissions --all --json
yukon-test-prod submission-note 66b5ac53-2313-4c18-bd79-2cce1374ad2d
yukon-test-prod attribution show 66b5ac53-2313-4c18-bd79-2cce1374ad2d
yukon-test-prod discussion list --json
```

The standing and lineage files are normalized `authored` datasets with a protocol for repeating the extraction. They make no claim to be exact observed HTTP responses. The service did not supply an evaluated commit for these records. In the schema-constrained exports `evaluated_commit` identifies the publicly retrievable revision whose **submission digest** matches the service receipt. 78 came from the submission commit and 14 from a different promoted revision. No such substitution is made without checking the digest. This does not establish that the evaluator ran on the identical surrounding Git tree. Consult the field-level evidence and the [complete record of selected pins](data/pins.json).

Our own checks compared the promoted Git tree, the Lean submission digest, the frozen contract and profile and the dated service result. The public and service builds produced different archive digests. Compare the certified source and the stated build environment before interpreting binary identity. The project did not re-run all other solvers’ programs. This is a reading collection without a claimed executable workflow or offline reproduction grade.

The [cross-reference list](cross-references.md) and [underlying pairs](mentions.json) derive from textual matches of earlier submission IDs. These add `schema:mentions` links to the graph. A mention may be a comparison or a warning. Consult [the query guide](queries.md) for examples and the definitions of the numeric and status fields.

The bibliography uses Crossref and DataCite metadata for DOI checks and page ranges when available. Standalone preprints use the year of their first submission to arXiv. In particular [OciorMVBA](papers.md#ocior) was submitted on December 31, 2024. Its identifier and DataCite publication year refer to January 2025. Preprint revisions are identified in the reading notes when they affect a citation.

The [intersection counts](intersections.json) record a finite enumeration of [families of groups](rosters.md) and [honest overlap](fragments.md). The counts include comparisons of a group with itself. These are exact set calculations under stated assumptions. They do not describe the frequency of events in a protocol or substitute for a Lean proof.

The [timing data](opening.json) include local public runs, distributions from a separate exploratory model and a first-wave sensitivity test. The [guide](opening.md) explains how to reproduce the arithmetic. The [conditional reply bundle](conditional-ack.json) contains our eight Lean source files encoded as data. The [verification exercise](acknowledgments.md) distinguishes the implications proved from the wire protocol and liveness obligations that remain. Verify the edition hashes first and elaborate Lean only in the organizer’s isolated checker.

[The declaration extract](data/declarations.json) records 145 query results for 145 accepted or studied entries. It lists any missing records separately. The attribution queries ran independently of the standings capture.

<a name="selection"></a>
### Which submissions have their own pages?

The [index](index.md) preserves all 351 entries. Each of the 87 studies has a current [individual page](submissions/README.md). There are 91 current pages in total. We retain the first and best accepted entries, records needed by the overview and research questions, and cases with missing source pins. We move unchanged records with the fewest editorial references first.

The [archive](submissions/README.md#archive) links 72 individual pages in earlier approved editions. The other 188 entries have ledger records without a separate page here. Check the [current declarations](data/declarations.json) for dependencies. Historical links describe the evidence available at the time.

The individual pages link 132 bare references to their [ledger rows](index.md). The [mention data](mentions.json) records the exact pairs. The [cross-reference table](cross-references.md), [scores](scores.json) and [logical graph](semantic-graph.jsonld) retain the full set of identifiers.

This selection keeps the approval within Research Commons’ 65,536-byte statement limit. The earlier [edition 019](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-019/submissions) includes earlier individual pages. Cite the specific version when referring to a page.

<a name="citations"></a>
## Which edition does this citation describe?

Select the edition you want to read before resolving its links. A signed description always names the original target digests. If a paper note stays the same while a cited table changes, the same note can have a different destination in a later edition. Starting with edition 024 the [content graph](data/semantic-graph.jsonld) can record that mapping. The selected approval covers the graph and the [inventory](inventory.json).

1. Find the node whose `rc:path` names the page. A direct description contains links to the selected edition’s inventory and current targets. If the node has `rc:carriedDescription`, open its `@value`.
2. Its `origin` names the precise earlier collection, edition, approval, inventory and tag. The `statement` identifies the earlier signed description. At the original store tag, verify that statement and the approval. At each intervening tag, check the predecessor and the identical carried record. The source file keeps the same path, bytes, title, role and terms.
3. Resolve the `template` twice. Replace every internal link’s `path` with the corresponding inventory entry’s `content`. For `inventory.json` itself use the inventory digest from the selected approval. Keep link order, relations, URLs and the collection unchanged. With the earlier inventory the whole body must match the original signed description. With the selected inventory the same paths give this edition’s references.

For example, a link with `rel` equal to `describedby` and `path` equal to `COMMONS.md` identifies the evidence policy in each edition. Restoring an older edition restores its own policy and table digests. Use that edition’s tagged inventory even if you have a newer copy. For an offline audit, keep both release tags for the selected edition, every intervening edition and the original one. The mapping is a convention of this library. A generic Research Commons reader can display the original signed description.

## Signing, corrections and recovery

One dedicated Ed25519 signing key controls the collection under the genesis rule. The key stays outside the repositories and is used only for this public project. There is no other controller or delegated signing arrangement. Losing the key would end the ability to continue this chain. A replacement collection would need a new genesis, explicit notice and a reference to the last verifiable edition. To report an error, [open a hub issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with the tag, path, digest and correction. Please omit personal details, secrets and unpublished traces.

Original contributions follow the [terms below](#terms) from edition 013. The first twelve signed editions predate this convention. Their 264 original authored statements omit a licence and declare restricted redistribution. No earlier signatures were modified. This is a permanent exception in a historical scan of the full store. The current inventory states the terms for each file in this selection.

## Verify one edition

1. Read both annotated tags [edition-024](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-024) and [wiki-024](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-024). Match the collection, edition, approval, inventory, store and reader fields. Confirm the controller against a trusted copy of its public key.
2. At the store tag, run `commons fsck` and `commons verify` with the edition ID and again with its approval ID. Check the exact approved membership. Use the [inventory](inventory.json) to resolve relative paths. The inventory omits itself so that it can be hashed. The signed approval includes it along with every listed member. Multiple members may have the same semantic role.
3. The wiki branch must contain exactly the inventoried paths plus `inventory.json`. For each path, hash the original bytes and compare to its entry and the stored blob. [The guide’s renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/d123f2bcba75c6ee6099fe33a21051561e56c98b/scripts/render_wiki_tree.py) can reconstruct the tree offline. For annotations, require the same collection and the signed content digest. For editions 017 through 023, require every page’s signed `describedby` link to point to that edition’s inventory. Starting with 024, check [inherited citations](#citations) against the original statement and the selected inventory. Direct descriptions keep the current inventory link. This distinction addresses [stale citation digests](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/3). For editions 013 through 016, use the inventory and the graph to resolve current targets. Older signed annotations may still point to an earlier version. The indexed graphs and frontmatter pin the relations for this edition.
4. The search site on `gh-pages` and the offline HTML are convenience views. The signed Markdown and datasets are the references for checking their contents. Earlier releases used the relative filename as the role. [Edition 012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-012/annotations.json) also has its own signed annotation manifest.

<a name="terms"></a>
## Terms

`LicenseRef-No-Additional-Grant` means that this library makes no additional licence grant. The current disclosures continue the existing restricted redistribution policy. Readers can link to the public editions. This project has not applied the guide’s recommended open licence split.

The bibliography, frontier, submissions and leads exports therefore use local schema variants. In the guide’s four corresponding schemas replace the value of `properties.licence.const` with `LicenseRef-No-Additional-Grant` and append `-retained` to `properties.schema.const`. All other constraints are unchanged. The inventory uses the guide schema as written.

Authors and publishers retain the rights to the papers, public competition notes, source code and other external materials cited here. The library links to those works and supplies original annotations and factual records. This edition omits raw service replies, full texts, private traces, credentials and account identifiers other than the public names used for credit.

## Review against the guide

| Check | Treatment |
| --- | --- |
| R1 · Kind | Curated datasets, syntheses and reports carry explicit types. |
| R2 · Referent | The collection makes no exact-response observation claim. |
| R3 · Capture | Time and source are recorded. The timestamp is asserted by the curator. |
| R4 · Finality | The open standings and lineage are dated snapshots with a seven-day review interval. |
| R5 · Provenance | The evidence links to primary sources. Editorial material makes no executable reproduction claim. |
| R6 · Licence | The current inventory explicitly records the existing restrictions. See the licence and schema exceptions above. |
| R7 · Availability | The hub stores the selected bytes in `blobs/sha256/`. Each current declaration records availability. |
| R8 · Privacy | Only public credit fields, source links and selected measurements are distributed. |
| R9 · Growth | Separate pages allow reuse across editions. The store caps each blob at 16 MiB. A signed statement has a 65,536-byte limit. Every study has a current page. The ledger covers all entries, with links from the archive to earlier approved pages. |
| R10 · Disclosures | Attribution, media type and replication are recorded. The literature has a 365-day review interval. |
| R11 · Data quality | The full listing preserves missing results and separates promotion from acceptance. |
| R12 · Determinism | Repeated captures can differ. The tagged wiki is byte-reproducible from the store. |
| R13 · Control | A separate controller signs for this hub. There is no automatic recovery if the key is lost. |
| R14 · Gaps | The [upstream tracker](https://github.com/research-common/research-commons/issues) records Research Commons questions and feature requests. |

[Library](README.md) · [Edition history](editions.md) · [Field notes](evidence.md)
