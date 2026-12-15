# Annotated bibliography

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Each entry has a key that also works in [BibTeX](bibliography.bib), [CSL JSON](bibliography.csl.json) and the [annotated data](bibliography.json). The first paragraph summarizes a result. The application and boundary are our reading of its relevance. Follow the paper link and locator to check the claim against the original.

| Work | Year | Read for |
|---|---:|---|
| [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](papers.md#das-setup-free) | 2024 | [Cover gather](concepts.md#cover-gather) · [Secret sharing](concepts.md#secret-sharing) |
| [Fast Asynchronous Byzantine Agreement with Optimal Resilience](papers.md#canetti-rabin) | 1993 | [Common coin](concepts.md#common-coin) · [Secret sharing](concepts.md#secret-sharing) |
| [Impossibility of Distributed Consensus with One Faulty Process](papers.md#flp) | 1985 | [Lower bounds](concepts.md#lower-bounds) · [Probabilistic liveness](concepts.md#probabilistic-liveness) |
| [Asynchronous Byzantine Agreement Protocols](papers.md#bracha) | 1987 | [Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Asynchronous Verifiable Information Dispersal](papers.md#cachin-tessaro-avid) | 2005 | [Dispersal](concepts.md#dispersal) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](papers.md#abraham-ren-xiang) | 2022 | [Lower bounds](concepts.md#lower-bounds) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Efficient Signature-Free Validated Agreement](papers.md#hash-ext) | 2024 | [External validity](concepts.md#external-validity) · [Wire encoding](concepts.md#wire-encoding) |
| [Distributed Randomness from Approximate Agreement](papers.md#approximate-coin) | 2022 | [Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) |

<a name="das-setup-free"></a>
## Asynchronous Consensus without Trusted Setup or Public-Key Cryptography

Sourav Das, Sisi Duan, Shengqi Liu, Atsuki Momose, Ling Ren, Victor Shoup. ACM CCS 2024, 2024. [Source](https://eprint.iacr.org/2024/677) · [DOI 10.1145/3658644.3670327](https://doi.org/10.1145/3658644.3670327)

**Result** — An index agreement protocol combines a common core of eligible proposals with ranks that stay unpredictable until the protocol has advanced far enough. The paper constructs asynchronous secret key sharing and cover gather, then builds an asynchronous common subset protocol.

**Application** — Trace which proposals must already be eligible when a rank becomes visible. That dependency identifies broadcasts that might run concurrently while preserving the fallback’s chance of selecting a common value.

**Boundary** — ConsensusFast measures one decision. The paper’s common subset output, random-oracle construction and expected-round analysis have different obligations from the Lean certificate over ideal ASKS and CRH.

**Where to check** — Sections 5.1–5.3, Algorithms 5–6 and Lemmas 5.4 and 5.6. Section 7 discusses implementation overlap. Checked 2026-12-15. Cite as `das-setup-free`.

[Cover gather](concepts.md#cover-gather) · [Fallback](concepts.md#fallback) · [Leader election](concepts.md#leader-election) · [Rank ordering](concepts.md#rank-ordering) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798)

<a name="canetti-rabin"></a>
## Fast Asynchronous Byzantine Agreement with Optimal Resilience

Ran Canetti, Tal Rabin. ACM STOC 1993, 1993. [Source](https://cris.tau.ac.il/en/publications/fast-asynchronous-byzantine-agreement-with-optimal-resilience/) · [DOI 10.1145/167088.167105](https://doi.org/10.1145/167088.167105)

**Result** — An asynchronous verifiable secret sharing scheme supports agreement with fewer than one third faulty players. Completion has overwhelming probability, with constant expected time conditional on completion.

**Application** — Use the distinction between committing to a secret and reconstructing it to review when a fast path can safely trigger fallback randomness.

**Boundary** — The construction assumes private links between players. ConsensusFast exposes authenticated messages publicly and supplies secrecy only through its specified ideal functionality.

**Where to check** — Abstract, pages 42–51 of the proceedings. Checked 2026-12-15. Cite as `canetti-rabin`.

[Common coin](concepts.md#common-coin) · [Fallback](concepts.md#fallback) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798)

<a name="flp"></a>
## Impossibility of Distributed Consensus with One Faulty Process

Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson. Journal of the ACM 32(2), 1985. [Source](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf) · [DOI 10.1145/3149.214121](https://doi.org/10.1145/3149.214121)

**Result** — Every deterministic protocol for their nontrivial asynchronous consensus problem admits a nondeciding execution even when at most one process may stop.

**Application** — Test an optimistic branch by delaying the message that makes it decisive. Identify the randomized step that still allows progress when the branch stays inconclusive.

**Boundary** — The theorem concerns deterministic termination and a specific nontriviality condition. ConsensusFast allows randomness and states termination using probabilities at finite logical horizons.

**Where to check** — Theorem 1, page 377. Checked 2026-12-15. Cite as `flp`.

[Fallback](concepts.md#fallback) · [Lower bounds](concepts.md#lower-bounds) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`53cca95d`](submissions.md#s-53cca95d)

<a name="bracha"></a>
## Asynchronous Byzantine Agreement Protocols

Gabriel Bracha. Information and Computation 75(2), 1987. [Source](https://doi.org/10.1016/0890-5401(87)90054-X) · [DOI 10.1016/0890-5401(87)90054-X](https://doi.org/10.1016/0890-5401(87)90054-X)

**Result** — A broadcast protocol filters the messages that can affect a process’s state. Bracha uses this constraint on Byzantine behavior to build randomized agreement for fewer than one third faulty processes.

**Application** — Separate evidence for relaying a value from evidence for delivering it. When combining a relay with a vote, check that a single delivery still forces eventual delivery to other honest nodes under the required premises.

**Boundary** — Agreement on a value broadcast by one sender is one component of multi-valued agreement. It leaves the choice among senders to a separate protocol.

**Where to check** — Abstract and article, pages 130–143. Checked 2026-12-15. Cite as `bracha`.

[Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9)

<a name="cachin-tessaro-avid"></a>
## Asynchronous Verifiable Information Dispersal

Christian Cachin, Stefano Tessaro. IEEE SRDS 2005, 2005. [Source](https://homes.cs.washington.edu/~tessaro/papers/dds.pdf) · [DOI 10.1109/RELDIS.2005.9](https://doi.org/10.1109/RELDIS.2005.9)

**Result** — Combining erasure coding with verifiable dispersal lets clients retrieve consistent data even in the presence of faulty servers and clients. An application reduces the communication needed to broadcast large values.

**Application** — Before sending a reference in place of a proposal, specify which parties can supply sufficient data for reconstruction and when a recipient can verify the reconstructed value.

**Boundary** — Fragment metadata and retrieval steps can cost more than a short proposal. Any proposed saving needs a measurement at the benchmark’s 64-byte input size.

**Where to check** — Author manuscript, abstract and overview on pages 1–2. Checked 2026-12-15. Cite as `cachin-tessaro-avid`.

[Dispersal](concepts.md#dispersal) · [Hint streaming](concepts.md#hint-streaming) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29)

<a name="abraham-ren-xiang"></a>
## Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization

Ittai Abraham, Ling Ren, Zhuolun Xiang. OPODIS 2021, LIPIcs 217, 2022. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2021.5) · [DOI 10.4230/LIPIcs.OPODIS.2021.5](https://doi.org/10.4230/LIPIcs.OPODIS.2021.5)

**Result** — For asynchronous reliable broadcast without signatures, two rounds suffice in the honest-broadcaster good case at n ≥ 4f. The tight good-case bound is three rounds when 3f + 1 ≤ n < 4f.

**Application** — At n = 7 and f = 2, ask whether a proposed two-step broadcast must succeed for every behavior of the other faulty parties or only under a stricter optimistic condition.

**Boundary** — The theorem quantifies over executions of a designated-sender broadcast primitive. It gives no nanosecond bound on one-shot agreement or on the benchmark’s four sampled behaviors.

**Where to check** — Table 1 and Theorems 9–10 in the proceedings PDF. Checked 2026-12-15. Cite as `abraham-ren-xiang`.

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e)

<a name="hash-ext"></a>
## Efficient Signature-Free Validated Agreement

Pierre Civit, Muhammad Ayaz Dzulfikar, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Manuel Vidigueira, Igor Zablotchi. DISC 2024, LIPIcs 319, 2024. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2024.14) · [DOI 10.4230/LIPIcs.DISC.2024.14](https://doi.org/10.4230/LIPIcs.DISC.2024.14)

**Result** — HashExt and ErrorFreeExt solve synchronous validated agreement without signatures. They trade a hash assumption against the communication cost of an error-free construction.

**Application** — Follow the chain from a compact representation to a recoverable value. Check where the returning process validates the full value and how another participant can recover it.

**Boundary** — These algorithms use synchrony and a predetermined validity predicate. ConsensusFast receives local validation events at different times, with eventual propagation as a liveness premise.

**Where to check** — Pages 14:2–14:5 of the DISC paper, including the definition of validated agreement and overview of HashExt. Checked 2026-12-15. Cite as `hash-ext`.

[Dispersal](concepts.md#dispersal) · [External validity](concepts.md#external-validity) · [Wire encoding](concepts.md#wire-encoding)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29)

<a name="approximate-coin"></a>
## Distributed Randomness from Approximate Agreement

Luciano Freitas, Petr Kuznetsov, Andrei Tonkikh. DISC 2022, LIPIcs 246, 2022. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2022.24) · [DOI 10.4230/LIPIcs.DISC.2022.24](https://doi.org/10.4230/LIPIcs.DISC.2022.24)

**Result** — The authors separate two relaxations of common randomness. One bounds how far outputs can differ. The other permits a small probability that participants fail to obtain the same number.

**Application** — For a replacement ranking step, identify the exact event needed for progress. A positive chance of a common winner can be useful even when some trials produce different local choices.

**Boundary** — ConsensusFast requires agreement for every reachable execution. A failed random trial must leave all choices safe and preserve a route to another trial.

**Where to check** — Introduction and Sections 3.2–3.5 and 4 of the DISC paper. Checked 2026-12-15. Cite as `approximate-coin`.

[Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
