# Evidence, use and verification

This is an independent, AI-assisted public research library maintained in [@brandon-eigenlabs’s hub](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub). It covers the [ConsensusFast competition](https://www.yukon.org/consensus-fast) on the `full` track, `eigenlabs/consensus-fast/full`. The competition organizers, paper authors and Research Commons maintainers have not reviewed this whole collection.

**Edition 034** records a production snapshot taken at **2026-12-25T04:36:22Z**. The [source tree](https://github.com/Layr-Labs/consensus-fast-public/tree/4324f3d69b5fc155594e0782e3b9340a6e58491a) records the revision at capture. The immutable harness files there specify the verifier and the public profile. The [contract walkthrough](overview/00-contract-and-thresholds.md) explains the correctness and cost questions separately.

| Identity | Value |
| --- | --- |
| Challenge | `53838a52-da35-4cd9-833d-1e92d4097d4c` |
| Benchmark | `406d22e1-3fcb-4fdf-bb30-eb1df902a546` |
| Collection genesis | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Controller | `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c` |
| Source | [Research Commons on next](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) |
| Conventions | [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/79f5fe5a71268bc251668dcfc336679833191c8c) |

## What the records establish

| Material | How to use it | Limits |
| --- | --- | --- |
| [Bibliography](data/bibliography.json), [BibTeX](data/bibliography.bib), [CSL JSON](data/bibliography.csl.json) | 203 annotated works. Follow the original publication, DOI, theorem or section locator. | Publication dates and assumptions can vary by version. Metadata and summaries cannot replace the source. |
| [Frontier](data/frontier.json) | 101 digest-matched accepted records from 101 accepted entries. Every time is in integer nanoseconds. | Both superseded results now have digest matches. Use [source pins](data/pins.json) for reproduction. Yukon leaves the evaluated commit blank. |
| [Lineage](data/submissions.json) | 62 studies with matching source. Off-branch archives can become unavailable. Each affected study carries its check time and digest. `verified_parents` records dependencies confirmed in Yukon’s attribution output. `editorial_related` records additional comparisons. | A declared dependency may still await judgment. It proves neither direct Git ancestry nor an award of contribution credit. |
| [Full listing](scores.json), [index](index.md), [studies](studies.json) | 382 public records including failures and ties. 148 studies explain mechanisms and caveats. | `official_ns` is a direct copy of the API’s `officialScore` field. A timing on a rejected record is a measured comparison only. A promotion requires its own positive status. Null means no score was returned. |
| [Research leads](data/leads.json), [negative results](negatives/README.md) | 97 questions give tests, proof obligations and stopping criteria. Counterexamples state what they refute. | A finite search, a reported experiment and a checked Lean theorem support different claims. A counterexample for a particular rule does not imply an unrestricted lower bound. |
| [Public runs](#file-stagger.json), [four controls](experiments-recovery.md#part-report-timing) | 336 extracted executions and 1,680 required-node times on the public profile, plus separate synthetic comparisons. | The keyed service uses different inputs. No private traces are included. An approximate event model covers only the modeled paths. |
| [Content graph](data/semantic-graph.jsonld), [topic graph](semantic-graph.jsonld) | A content URN pins a particular file. A logical URN names a topic, paper, submission or question across editions. [Query examples](queries.md) run on the topic graph. | A mention of a submission UUID is weaker than an editorial credit or a recorded dependency. No automatic entailment is claimed. |

<a name="source-and-reproduction"></a>
## Source and reproduction

The track closed at 01:00 UTC on 25 December 2026. The production capture contains 382 submission records (101 accepted, 3 cancelled, 42 failed, 236 rejected). The [unaccepted ledger](data/unaccepted.json) includes every row without acceptance and carries reviewed diagnostic excerpts for linked failed runs.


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

The [frontier](data/frontier.json) and [studied lineage](data/submissions.json) use version 2. The Hub normalized these `authored` datasets from the production listing and checked the source fields against signed-out responses. Use `tracks[].source_ref` for the benchmark at capture and the four revision fields on each row for the corresponding public Yukon fields. The service supplied neither `evaluatedCommitSha` nor `evaluationSourceRef` for these records. Both fields remain null. In older editions a digest match could occupy `evaluated_commit`. To compare across that change, join [pins](data/pins.json) on full UUID.

Of the 101 accepted results, 87 have a direct match at the submission revision in the pins table. For the other 14 the table retains the matching promoted revision. The submitted and promoted commit IDs differ in those 14 cases. The editor checked all 14 pairs and found the same Git tree and `submission/` subtree on each side. This identifies matching source content. The evaluator environment and private seed list remain outside that check.

The editor downloaded five archives outside the default branch history. Two are superseded accepted runs and three are rejected runs already documented in edition 033. Each one matched its published submission digest. For the three rejections the anonymous listing omits the submission revision. Their archive references come from the previous edition. Look for `source_provenance` in [scores.json](scores.json) and in the corresponding [studies](studies.json) where present. Availability can change.

To repeat a match, read the candidate revision from [the source pins](data/pins.json). Use only its clean submission/ subtree. The [verifier](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/verifier/verify.py#L190-L197) checks this directory. Follow [digest_paths](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/scripts/common.py#L28-L50) with that directory as root. Reject symlinks and special files. Iterate over regular files sorted by relative path components as in Python pathlib. Feed one SHA-256 hash the UTF-8 relative path with forward slashes and then the raw file contents for each file. Prefix each of those two byte strings separately with its byte length as an unsigned eight-byte big-endian integer. Compare the final hex digest with submission_sha256. The Git archive itself has a different digest. These checks identify source content only. They cannot recover the evaluator environment or private seed list.

Our own checks compared the promoted Git tree, the Lean submission digest, the frozen contract and profile and the dated service result. The public and service builds produced different archive digests. Compare the certified source and the stated build environment before interpreting binary identity. The project did not re-run all other solvers’ programs. This is a reading collection without a claimed executable workflow or offline reproduction grade.

The [cross-reference list](cross-references.md) and [underlying pairs](mentions.json) derive from textual matches of earlier submission IDs. These add `schema:mentions` links to the graph. A mention may be a comparison or a warning. Consult [the query guide](queries.md) for examples and the definitions of the numeric and status fields.

The bibliography uses Crossref and DataCite metadata for DOI checks and page ranges when available. Standalone preprints use the year of their first submission to arXiv. In particular [OciorMVBA](papers.md#ocior) was submitted on December 31, 2024. Its identifier and DataCite publication year refer to January 2025. Preprint revisions are identified in the reading notes when they affect a citation.

The [intersection counts](#file-intersections.json) record a finite enumeration of [families of groups](rosters.md) and [honest overlap](fragments.md). The counts include comparisons of a group with itself. These are exact set calculations under stated assumptions. They do not describe the frequency of events in a protocol or substitute for a Lean proof.

The [timing data](#file-opening.json) include local public runs, distributions from a separate exploratory model and a first-wave sensitivity test. The [guide](opening.md) explains how to reproduce the arithmetic. The [conditional reply bundle](#file-conditional-ack.json) contains our eight Lean source files encoded as data. The [verification exercise](acknowledgments.md) distinguishes the implications proved from the wire protocol and liveness obligations that remain. Verify the edition hashes first and elaborate Lean only in the organizer’s isolated checker.

[The declaration extract](data/declarations.json) records 190 query results for 190 accepted or studied entries. It lists any missing records separately. The attribution queries ran independently of the standings capture.

<a name="selection"></a>
### Which submissions have their own pages?

The [index](index.md) preserves all 382 entries. Each of the 148 studies has a current [individual page](submissions/README.md). There are 171 current pages in total. We retain the first and best accepted entries, records needed by the overview and research questions, and cases with missing source pins. We move unchanged records with the fewest editorial references first.

The [archive](submissions/README.md#archive) links 38 individual pages in earlier approved editions. The other 173 entries have ledger records without a separate page here. Check the [current declarations](data/declarations.json) for dependencies. Historical links describe the evidence available at the time.

The individual pages link 158 bare references to their [ledger rows](index.md). The [mention data](mentions.json) records the exact pairs. The [cross-reference table](cross-references.md), [scores](scores.json) and [logical graph](semantic-graph.jsonld) retain the full set of identifiers.

This selection keeps the approval within Research Commons’ 65,536-byte statement limit. The earlier [edition 019](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-019/submissions) includes earlier individual pages. Cite the specific version when referring to a page.

<a name="submission-triage"></a>
## Submission triage

The [triage register](data/submission-triage.json) records 287 submissions reviewed beyond the original editorial studies. It preserves a review disposition, short evidence summary, comparison when available, and whether a current written study is present. This edition has 148 current studies.

New entries and changes to submission evidence require review before an edition can be built. Unchanged reviews retain their original edition number. We expand distinct ideas and useful negatives when evidence supports a study. Infrastructure failures remain grouped in the [outcome ledger](data/unaccepted.json). A public note reports its author's proposal. A log or official score establishes the outcome at the level shown by that source.

| Disposition | Reviews |
| --- | ---: |
| Distinct idea | 25 |
| Useful negative result | 46 |
| Incremental or repeated change | 175 |
| Evaluation infrastructure | 40 |
| Evidence limited | 1 |

<a name="citations"></a>
## Which edition does this citation describe?

Select the edition you want to read before resolving its links. A signed description always names the original target digests. If a paper note stays the same while a cited table changes, the same note can have a different destination in a later edition. Starting with edition 024 the [content graph](data/semantic-graph.jsonld) can record that mapping. The selected approval covers the graph and the [inventory](inventory.json).

1. Find the node whose `rc:path` names the page. A direct description contains links to the selected edition’s inventory and current targets. If the node has `rc:carriedDescription`, open its `@value`.
2. Its `origin` names the precise earlier collection, edition, approval, inventory and tag. The `statement` identifies the earlier signed description. At the original store tag, verify that statement and the approval. At each intervening tag, check the predecessor and the identical carried record. The source file keeps the same path, bytes, title, role and terms.
3. Resolve the `template` twice. Replace every internal link’s `path` with the corresponding inventory entry’s `content`. For `inventory.json` itself use the inventory digest from the selected approval. Keep link order, relations, URLs and the collection unchanged. With the earlier inventory the whole body must match the original signed description. With the selected inventory the same paths give this edition’s references.

For example, a link with `rel` equal to `describedby` and `path` equal to `COMMONS.md` identifies the evidence policy in each edition. Restoring an older edition restores its own policy and table digests. Use that edition’s tagged inventory even if you have a newer copy. For an offline audit, keep both release tags for the selected edition, every intervening edition and the original one. The mapping is a convention of this library. A generic Research Commons reader can display the original signed description.

<a name="cite-this-hub"></a>
## Cite this hub

- **Commons Hub** [ConsensusFast research library](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034) (paired store tag `edition-034`, collection ID `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`).

<a name="contribute-back"></a>
## Contribute back

[Report a finding](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues/new?template=finding.yml) · [Contribution process](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/next/README.md#contribute-back)

For a credit correction or removal, open a pull request against this Hub’s store branch with a short note in the README under **Contribute back**. Give the edition, full submission ID, field and proposed change. Use only public evidence. Leave personal details and logs out. The editor reviews the request and applies approved changes in a later edition. Signed history stays intact.

The issue route covers results, factual findings and missing references. The [unaccepted ledger](data/unaccepted.json) preserves every captured unaccepted row, including cancelled and failed runs. The [public credits](data/submission-credits.json) identify the submitter and listed coauthors using the same capture and full submission IDs. For accepted runs the [triage register](data/submission-triage.json) carries `accepted_credits`, keyed by full ID. This is an additive field in the version 1 triage register. The [index](index.md) and reader combine these sources across all statuses. See [editor participation](index.md#editor-participation) before interpreting the studies. The `submission_url_template` in the unaccepted ledger points to the public Yukon submission record (JSON), as do the linked submission IDs in the index and outcome tables. Use the [declaration extract](data/declarations.json) for attribution data. A dash in either credit field indicates an empty or unavailable value. A citation, dependency or diagnosis is a separate contribution. The linked workflow reasons identify where each evaluation stopped. The [log review](negatives/README.md) records the diagnostic excerpts separately.

### Taken into this edition

No external contribution was selected for this edition. The hub had no issues or pull requests at capture. Yukon reported that Discussions were disabled for the full track.

<a name="historical-reading"></a>
### Which version of a paper am I reading?

The [current annotated bibliography](papers.md) and its [machine-readable records](data/bibliography.json) include every work. A link marked “Earlier note” opens the original standalone article at an exact reader commit. There are 183 such articles in the [index of approved sources](paper-history.json). Each was approved in its own edition. The current approval covers the complete bibliography and index. Newly written and revised notes are still individual current files.

Use the selected inventory to read the current annotation and its original publication locator. Use the earlier inventory to verify an archived note’s original bytes, statement ID and source links. The public store retains the original signed statement. The current graph places each new citation at the work’s stable paper identifier and records the earlier page as a source. A fresh relationship to a concept or question belongs to the current graph.

| Original selection | Standalone notes used | Approval | Inventory |
| --- | ---: | --- | --- |
| [edition-028](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/9ddd2d315e1314153a6e0128bf9dc39e07f4bb08) | 183 | `b0b7fef1064f4eb7d44137db84510e677e3e0ca6a4e64bf2ad1179507a75d658` | [`sha256:df9e0ee8ccdc76834cf262d950be5405338a2b102ef1b5af72b4c76dbdc15aca`](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/inventory.json) |

<a name="experiment-files"></a>
### Reading the supporting data

The files below have the same source bytes as the [original inventory](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-022/inventory.json) in [approved edition 022](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-022). The current inventory lists each combined report or dataset. Revised files and newer experiments keep separate paths. The original approval is `c83c0ba473998d12ed710271c82b142628bc707d9d4ff1db6b017cf352c52a40`. Its inventory digest is `sha256:8195850e096051dd0e9f988ef49b51263779b39da45781dfac83d8fb718d3318`.

[Time, prediction and packet size](experiments-latency.md#contents) · [Evidence and recovery in a short opening](experiments-recovery.md#contents) · [Experimental comparisons and scoring](experiments-scoring.md#contents)

Chapters keep the original text and examples with new headings and destinations. Their original files remain available at the pinned tag. To recover one offline, look up its filename in the original inventory and read that digest under `blobs/sha256/` in the restored store. Verify both the digest and the earlier approval.

The original JSON files are embedded as complete values. Their offsets and lengths count UTF-8 bytes. To run an earlier example, copy the listed datasets into an empty directory and run this Python snippet there. It checks and restores the data. It executes no experiment programs.

```python
from pathlib import Path
import hashlib, json, re

for group in ('results-evidence.json', 'results-models.json', 'results-runs.json'):
    data = Path(group).read_bytes()
    for name, item in json.loads(data)["files"].items():
        if not re.fullmatch("[a-z0-9-]+[.]json", name):
            raise ValueError(name)
        start = item["offset"]
        raw = data[start:start + item["size"]]
        if hashlib.sha256(raw).hexdigest() != item["sha256"] or json.loads(raw) != item["value"]:
            raise ValueError(name)
        with Path(name).open("xb") as output:
            output.write(raw)
```

| Original filename | Signed dataset | Bytes | Original SHA-256 |
| --- | --- | ---: | --- |
| <a name="file-binding.json"></a>`binding.json` | [results-evidence.json](results-evidence.json) | 7,350 | `1db33127991b31280a05757f3d0f2ea3066c26ffc8ac7538ebe29c6e20d1a473` |
| <a name="file-bridge-runs.json"></a>`bridge-runs.json` | [results-runs.json](results-runs.json) | 103,058 | `94593dd30aedb92efd78e4acce806e7a93ea1e3d5e0f567b841cc61b4764c312` |
| <a name="file-clipped.json"></a>`clipped.json` | [results-evidence.json](results-evidence.json) | 463 | `29828eb35772a8b6c77db94bbd5121db9c45c1b307d0048da0415014af65462c` |
| <a name="file-comparison.json"></a>`comparison.json` | [results-models.json](results-models.json) | 169,198 | `d9deececc09bbbfea40c7a506629af069d729b836d65e339d12615330631502a` |
| <a name="file-conditional-ack.json"></a>`conditional-ack.json` | [results-evidence.json](results-evidence.json) | 59,192 | `4a3d8f92c3faee184bbbbcba872d01786a147084ef541aef561e3f3b546a1a5f` |
| <a name="file-counts.json"></a>`counts.json` | [results-evidence.json](results-evidence.json) | 2,484 | `a624502333dfaf5349506dd001ab284ae05a7ae642df43a0c222709d9f897d65` |
| <a name="file-covers.json"></a>`covers.json` | [results-evidence.json](results-evidence.json) | 1,840 | `50a9110aa2797dd0c4a0f811ec47263e050a45fb83a328c29e954547fcbd7d30` |
| <a name="file-deferred.json"></a>`deferred.json` | [results-evidence.json](results-evidence.json) | 19,276 | `0509dca99ca5deef8abc6bf0fb8aec2cc9cef6bd8ee5a8711986932cc41abcbb` |
| <a name="file-early.json"></a>`early.json` | [results-models.json](results-models.json) | 14,102 | `313a3cf0580105ff0e0251281e3bb5e3af700898f04dd5c73f090028f69e3679` |
| <a name="file-example.json"></a>`example.json` | [results-models.json](results-models.json) | 12,260 | `0034567eebd50791585eab8ba1d4d93f127896b696bb9c643392983b4da1c6ed` |
| <a name="file-four-acks.json"></a>`four-acks.json` | [results-evidence.json](results-evidence.json) | 6,638 | `c98a3be0e7e71db328a2f0928661c2e63fc8d7fcc7400ee42e100f46f0cf132d` |
| <a name="file-guard.json"></a>`guard.json` | [results-evidence.json](results-evidence.json) | 2,603 | `92578082d9bcbec1d180b5d8d36249d057b096fe0cbe7006b954b1294cd5127a` |
| <a name="file-hint-model.json"></a>`hint-model.json` | [results-models.json](results-models.json) | 267,148 | `dcfa372b277bc440299d86360a1de5d47f08d75cc5b2667b1d28f3cbe1ca8aae` |
| <a name="file-intersections.json"></a>`intersections.json` | [results-evidence.json](results-evidence.json) | 4,249 | `ab53c7477d6a0dd06f16e75c267f3b44da19d11ea79d3b43402b0f273b57e3b6` |
| <a name="file-mixed.json"></a>`mixed.json` | [results-runs.json](results-runs.json) | 40,750 | `58bc0c1adbb83c232d9070bb18f98b0319852a16913a7c7616991af3d8066b53` |
| <a name="file-opening.json"></a>`opening.json` | [results-models.json](results-models.json) | 216,657 | `5ddef6aae718e7ade39103131d36d1e3c9b1cabda4952dbfd801f6016c963fb4` |
| <a name="file-orders.json"></a>`orders.json` | [results-evidence.json](results-evidence.json) | 723 | `e0acc551bbb89361bdaa2e402f3f61d93bd4e0c33ae686eef8e9f543e7ac82ef` |
| <a name="file-packet-costs.json"></a>`packet-costs.json` | [results-models.json](results-models.json) | 2,517 | `1c6b19ccb21d0e75748ad11785d9816c87885717934cca958ca5549faf27c0d2` |
| <a name="file-pair-counts.json"></a>`pair-counts.json` | [results-runs.json](results-runs.json) | 147,556 | `bb4b6482fe1705eeb01de2efb9a8feb3262aff13a6831377b569fd995724013e` |
| <a name="file-paired.json"></a>`paired.json` | [results-runs.json](results-runs.json) | 37,408 | `e1130f215fb2ba3e87373e0c92c538448b5f80a4c1270fccf80f81a5ce74dc05` |
| <a name="file-phase.json"></a>`phase.json` | [results-models.json](results-models.json) | 14,010 | `65dc5b0da57d3f20a88de1fceef32aea566d5371f331358b40ea1af5f86c99e4` |
| <a name="file-prefix-runs.json"></a>`prefix-runs.json` | [results-runs.json](results-runs.json) | 123,348 | `b1dc13faebfc12b25bc35353056f18989800aada5745c04d307923a245700be6` |
| <a name="file-primary.json"></a>`primary.json` | [results-evidence.json](results-evidence.json) | 1,727 | `2ea8ed7410708d052ad26b83d492043c8b0246dc46ceb9f93a94f3dfd3b362f8` |
| <a name="file-priority.json"></a>`priority.json` | [results-models.json](results-models.json) | 1,177 | `1283c77307a3cadf75687c1a30a52d44abcd42e6efe3a3d0ad448a8ff9629793` |
| <a name="file-quorum-counts.json"></a>`quorum-counts.json` | [results-evidence.json](results-evidence.json) | 4,067 | `f5d6205fad36f29057edab31decb0fda10bd1e122a464e1449045a36c55a2dac` |
| <a name="file-race.json"></a>`race.json` | [results-models.json](results-models.json) | 1,204 | `e4b8b40c5d8df2d5a251d1bd00535697bdb36774358e57f8395ab88e03fbcf69` |
| <a name="file-reference-example.json"></a>`reference-example.json` | [results-models.json](results-models.json) | 1,315 | `73181507ba4fd3f1849fc63561c16ce594ade108d5f19abb1b701c22c1ea3aff` |
| <a name="file-relay-floor.json"></a>`relay-floor.json` | [results-models.json](results-models.json) | 4,269 | `7b38bcf7fe823b5efd0810b60ff6c4c398ce96b0117f204ec532b8f71603cdd0` |
| <a name="file-schedules.json"></a>`schedules.json` | [results-runs.json](results-runs.json) | 125,776 | `40e01fb37ac9c9bb448ec20023bbdc33e5c8ae34eaeaf26594b2e8cf1c83a32b` |
| <a name="file-stagger.json"></a>`stagger.json` | [results-runs.json](results-runs.json) | 129,240 | `af8a3e6d80a71916b673d1140f402b901dda377dfc7a8134e0efe979f24a0f6c` |
| <a name="file-strict.json"></a>`strict.json` | [results-evidence.json](results-evidence.json) | 54,673 | `3d816a5a948d6607cbd4f98cdb8de0cae7acd8008482be90621726cd96b71b71` |
| <a name="file-switches.json"></a>`switches.json` | [results-evidence.json](results-evidence.json) | 89,731 | `a8b40ac2d8d19dd35cfc32148df0bcae7141601ac389d237241e2797bceae5ab` |
| <a name="file-symbol.json"></a>`symbol.json` | [results-runs.json](results-runs.json) | 112,427 | `56bacb7ea7a00652e8b72b277fd574c599a84eee43937bb5db5a72194f24aa69` |
| <a name="file-tentative.json"></a>`tentative.json` | [results-evidence.json](results-evidence.json) | 31,397 | `e777db12fce736ff9c153626128580b0900b61fbd43ece246c6fb79dbcd2a8ac` |
| <a name="file-two-flights.json"></a>`two-flights.json` | [results-evidence.json](results-evidence.json) | 958 | `35667580ade91225223edf2f96c2e170ae6f49eea35378e2b82c0512c1329033` |
| <a name="file-voter.json"></a>`voter.json` | [results-evidence.json](results-evidence.json) | 666 | `b6d09efd848826beb6a6d1600f69d4155223e8189aea94cc8a32c52457e3a0e8` |
| <a name="file-voters.json"></a>`voters.json` | [results-evidence.json](results-evidence.json) | 977 | `af5cfbfcf76e5b5b0f76b98b39b7d6ec076aa39f252ed4b82e8f20dcfdc9cc38` |
| <a name="file-wire-runs.json"></a>`wire-runs.json` | [results-runs.json](results-runs.json) | 96,376 | `71078c56f6cb2f8d6efa9844f14c6fa67f5dda33307fa71819c90b909c67a5c5` |
| <a name="file-witnesses.json"></a>`witnesses.json` | [results-evidence.json](results-evidence.json) | 3,829 | `002b3b2d0f213dd2a2af930ffe217916c560be73f16a13809807e8baa634d4f4` |

## Signing, corrections and recovery

One dedicated Ed25519 signing key controls the collection under the genesis rule. The key stays outside the repositories and is used only for this public project. There is no other controller or delegated signing arrangement. Losing the key would end the ability to continue this chain. A replacement collection would need a new genesis, explicit notice and a reference to the last verifiable edition. To report an error, [open a hub issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with the tag, path, digest and correction. Please omit personal details, secrets and unpublished traces.

Original contributions follow the [terms below](#terms) from edition 013. The first twelve signed editions predate this convention. Their 264 original authored statements omit a licence and declare restricted redistribution. No earlier signatures were modified. This is a permanent exception in a historical scan of the full store. The current inventory states the terms for each file in this selection.

## Verify one edition

1. Read both annotated tags [edition-034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-034) and [wiki-034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034). Match the collection, edition, approval, inventory, store and reader fields. Confirm the controller against a trusted copy of its public key.
2. At the store tag, run `commons fsck` and `commons verify` with the edition ID and again with its approval ID. Check the exact approved membership. Use the [inventory](inventory.json) to resolve relative paths. The inventory omits itself so that it can be hashed. The signed approval includes it along with every listed member. Multiple members may have the same semantic role.
3. The wiki branch must contain exactly the inventoried paths plus `inventory.json`. For each path, hash the original bytes and compare to its entry and the stored blob. [The guide’s renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/79f5fe5a71268bc251668dcfc336679833191c8c/scripts/render_wiki_tree.py) can reconstruct the tree offline. For annotations, require the same collection and the signed content digest. For editions 017 through 023, require every page’s signed `describedby` link to point to that edition’s inventory. Starting with 024, check [inherited citations](#citations) against the original statement and the selected inventory. Direct descriptions keep the current inventory link. This distinction addresses [stale citation digests](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/3). For editions 013 through 016, use the inventory and the graph to resolve current targets. Older signed annotations may still point to an earlier version. The indexed graphs and frontmatter pin the relations for this edition.
4. The search site on `gh-pages` and the offline HTML are convenience views. The signed Markdown and datasets are the references for checking their contents. Earlier releases used the relative filename as the role. [Edition 012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-012/annotations.json) also has its own signed annotation manifest.

<a name="terms"></a>
## Terms

`LicenseRef-No-Additional-Grant` means that this library makes no additional licence grant. The current disclosures continue the existing restricted redistribution policy. Readers can link to the public editions. This project has not applied the guide’s recommended open licence split.

The current guide schemas accept an explicit licence field. Earlier editions retain their recorded schema versions and terms.

Authors and publishers retain the rights to the papers, public competition notes, source code and other external materials cited here. The library links to those works and supplies original annotations and factual records. This edition omits raw service replies, full texts, private traces, credentials and account identifiers other than the public names used for credit.

## Review against the guide

| Check | Treatment |
| --- | --- |
| R1 · Kind | Curated datasets, syntheses and reports carry explicit types. |
| R2 · Referent | The collection makes no exact-response observation claim. |
| R3 · Capture | Time and source are recorded. The timestamp is asserted by the curator. |
| R4 · Finality | The track closed before capture. Recheck the dated results and source availability within seven days of capture or on a correction. |
| R5 · Provenance | The evidence links to primary sources. Editorial material makes no executable reproduction claim. |
| R6 · Licence | The current inventory explicitly records the existing restrictions. See the terms above. |
| R7 · Availability | The hub stores the selected bytes in `blobs/sha256/`. Each current declaration records availability. |
| R8 · Privacy | Only public credit fields, source links and selected measurements are distributed. |
| R9 · Growth | Separate pages allow reuse across editions. The store caps each blob at 16 MiB. A signed statement has a 65,536-byte limit. Every study has a current page. The ledger covers all entries, with links from the archive to earlier approved pages. |
| R10 · Disclosures | Attribution, media type and replication are recorded. The literature has a 365-day review interval. |
| R11 · Data quality | The full listing preserves missing results and separates promotion from acceptance. |
| R12 · Determinism | Repeated captures can differ. The tagged wiki is byte-reproducible from the store. |
| R13 · Control | A separate controller signs for this hub. There is no automatic recovery if the key is lost. |
| R14 · Gaps | The [upstream tracker](https://github.com/research-common/research-commons/issues) records Research Commons questions and feature requests. |

[Library](README.md) · [Edition history](editions.md) · [Field notes](experiments-recovery.md#part-evidence)
