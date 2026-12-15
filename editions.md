# What changed in the library

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Each dated selection has two Git tags. The `edition-NNN` tag names the signed Research Commons store. The `wiki-NNN` tag reproduces every file in that selection under its readable name. A score is the official result recorded at the stated cutoff. New work can change the ranking between editions.

## Edition 004 · What does recovery have to remember?

Follow an early endorsement through a [seven-member example](recovery.md), or examine a [timing prediction that broke](queues.md). These are independent tests of the logic and the performance assumptions of an optimization.

- This edition adds seven [literature notes](papers.md), six [submission studies](submissions.md) and three [research questions](leads.md). The newest two promoted entries change the meaning of an empty message and the size of the last hint. The [index](index.md) covers 325 submissions as of December 15 at 10:06 UTC.
- The new [cross-reference table](cross-references.md) connects 986 pairs of entries by textual mentions in public notes. [Graph queries](queries.md) distinguish these from reviewed influences and find papers that address the same question.
- Bibliography exports now include the article-specific page ranges for the LIPIcs papers. We added issue and article identifiers where available.

## Edition 003 · Two choices for the first vote

[Open the third edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-003) or [inspect its store](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-003). The [priority timing study](timing-margin.md) compares two new submissions. It includes an example where the same sender’s vote can arrive on either side of a checkpoint. [Two exercises on compact messages](proof-experiments.md) explain why reordering and sender identity matter even when a message is one byte long. Neither exercise proves an end-to-end bound.

- The [bibliography](papers.md) adds eight papers on binding, graded agreement, dispersal, lattice agreement, verification and scheduling.
- The [case studies](submissions.md) add four earlier proposals and three new results, including [the reserve’s early choice](submissions.md#s-5be852ee). The [index](index.md) now covers 322 entries through December 15 at 09:20 UTC.
- The [timing margin](concepts.md#timing-margin) connects [the proposed experiment](leads.md#trailer-window) with a paper that makes its scheduling model explicit.
- The [evidence discussion](evidence.md) now points to exact Lean definitions and uses authenticated acknowledgements in the hypothetical quorum examples. A message attributed to a sender on its own channel need not be transferable evidence for a third party.

## Edition 002 · Queueing and proof obligations

[Read the second edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-002) or [inspect its store](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-002). It introduced a history of the first 319 entries, 15 new studies, 15 more papers and a paired synthetic experiment on the timing of the last hint. Of the 21 member names, five were new, 15 changed contents and one stayed byte-identical.

## Edition 001 · Overview and worked example

[Read the first edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-001) or [inspect its store](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-001). It covers eight papers, thirteen case studies from the first 140 entries and four testable questions. The [worked score](example.json) has the same content digest across the first four editions. Its surrounding commentary has evolved.

## Checking a citation

Follow the [reader instructions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/accd836d0eb0bda82ae805f127d5dcac6db35e4f/README.md) to compare a page’s file hash with the signed member at its edition. For an exact selection, check the approval recorded on the annotated tag. A current store contains historical files as well.

Three reader questions came out of these releases. The [file lookup report](https://github.com/research-common/research-commons/issues/324) reproduces differences between the CLI help and actual listings. The [membership question](https://github.com/research-common/research-commons/issues/325) distinguishes a pinned edition from the current resource view. The [comparison request](https://github.com/research-common/research-commons/issues/326) shows why it helps to list changed filenames as well as the new statement approving them. These are reports to the project maintainers. They imply no commitment to a particular resolution.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
