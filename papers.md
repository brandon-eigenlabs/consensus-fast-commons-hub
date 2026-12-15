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
| [Lightweight Asynchronous Verifiable Secret Sharing with Optimal Resilience](papers.md#shoup-smart-avss) | 2024 | [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Secret sharing](concepts.md#secret-sharing) |
| [Concurrent Asynchronous Byzantine Agreement in Expected-Constant Rounds, Revisited](papers.md#oblivious-coin) | 2023 | [Common coin](concepts.md#common-coin) · [Leader election](concepts.md#leader-election) |
| [Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus](papers.md#revisiting-binary-consensus) | 2021 | [Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) |
| [Asymptotically Optimal Validated Asynchronous Byzantine Agreement](papers.md#vaba) | 2019 | [External validity](concepts.md#external-validity) · [Leader election](concepts.md#leader-election) |
| [FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time](papers.md#fin) | 2023 | [External validity](concepts.md#external-validity) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Asynchronous Agreement on a Core Set in Constant Expected Time and More Efficient Asynchronous VSS and MPC](papers.md#asynchronous-core-set) | 2024 | [Cover gather](concepts.md#cover-gather) · [External validity](concepts.md#external-validity) |
| [On the Validity of Consensus](papers.md#validity-of-consensus) | 2023 | [External validity](concepts.md#external-validity) · [Lower bounds](concepts.md#lower-bounds) |
| [Revisiting Optimal Resilience of Fast Byzantine Consensus](papers.md#fast-byzantine-consensus) | 2021 | [Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) |
| [Byzantine Reliable Broadcast with Low Communication and Time Complexity](papers.md#locher-broadcast) | 2025 | [Dispersal](concepts.md#dispersal) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Efficient Byzantine Reliable Broadcast in the Failure Case](papers.md#locher-failure) | 2026 | [Hint streaming](concepts.md#hint-streaming) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Optimistic, Signature-Free Reliable Broadcast and Its Applications](papers.md#opt-rbc) | 2025 | [Fast path](concepts.md#fast-path) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Optimistic Reliable Broadcast in Three Steps](papers.md#paired-witness-broadcast) | 2026 | [Fast path](concepts.md#fast-path) · [Reliable broadcast](concepts.md#reliable-broadcast) |
| [Subcubic Coin Tossing in Asynchrony Without PKI](papers.md#subcubic-coin) | 2026 | [Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) |
| [Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience](papers.md#reducer) | 2026 | [Dispersal](concepts.md#dispersal) · [External validity](concepts.md#external-validity) |
| [Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries](papers.md#round-rigid-verification) | 2019 | [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Verification](concepts.md#verification) |

<a name="das-setup-free"></a>
## Asynchronous Consensus without Trusted Setup or Public-Key Cryptography

Sourav Das, Sisi Duan, Shengqi Liu, Atsuki Momose, Ling Ren, Victor Shoup. ACM CCS 2024, 2024. [Source](https://eprint.iacr.org/2024/677) · [DOI 10.1145/3658644.3670327](https://doi.org/10.1145/3658644.3670327)

**Result** — An index agreement protocol combines a common core of eligible proposals with ranks that stay unpredictable until the protocol has advanced far enough. The paper constructs asynchronous secret key sharing and cover gather, then builds an asynchronous common subset protocol.

**Application** — Trace which proposals must already be eligible when a rank becomes visible. That dependency identifies broadcasts that might run concurrently while preserving the fallback’s chance of selecting a common value.

**Boundary** — ConsensusFast measures one decision. The paper’s common subset output, random-oracle construction and expected-round analysis have different obligations from the Lean certificate over ideal ASKS and CRH.

**Where to check** — Sections 5.1–5.3, Algorithms 5–6 and Lemmas 5.4 and 5.6. Section 7 discusses implementation overlap. Checked 2026-12-15. Cite as `das-setup-free`.

[Cover gather](concepts.md#cover-gather) · [Fallback](concepts.md#fallback) · [Leader election](concepts.md#leader-election) · [Rank ordering](concepts.md#rank-ordering) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="canetti-rabin"></a>
## Fast Asynchronous Byzantine Agreement with Optimal Resilience

Ran Canetti, Tal Rabin. ACM STOC 1993, 1993. [Source](https://cris.tau.ac.il/en/publications/fast-asynchronous-byzantine-agreement-with-optimal-resilience/) · [DOI 10.1145/167088.167105](https://doi.org/10.1145/167088.167105)

**Result** — An asynchronous verifiable secret sharing scheme supports agreement with fewer than one third faulty players. Completion has overwhelming probability, with constant expected time conditional on completion.

**Application** — Use the distinction between committing to a secret and reconstructing it to review when a fast path can safely trigger fallback randomness.

**Boundary** — The construction assumes private links between players. ConsensusFast exposes authenticated messages publicly and supplies secrecy only through its specified ideal functionality.

**Where to check** — Abstract, pages 42–51 of the proceedings. Checked 2026-12-15. Cite as `canetti-rabin`.

[Common coin](concepts.md#common-coin) · [Fallback](concepts.md#fallback) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="flp"></a>
## Impossibility of Distributed Consensus with One Faulty Process

Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson. Journal of the ACM 32(2), 1985. [Source](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf) · [DOI 10.1145/3149.214121](https://doi.org/10.1145/3149.214121)

**Result** — Every deterministic protocol for their nontrivial asynchronous consensus problem admits a nondeciding execution even when at most one process may stop.

**Application** — Test an optimistic branch by delaying the message that makes it decisive. Identify the randomized step that still allows progress when the branch stays inconclusive.

**Boundary** — The theorem concerns deterministic termination and a specific nontriviality condition. ConsensusFast allows randomness and states termination using probabilities at finite logical horizons.

**Where to check** — Theorem 1, page 377. Checked 2026-12-15. Cite as `flp`.

[Fallback](concepts.md#fallback) · [Lower bounds](concepts.md#lower-bounds) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`53cca95d`](submissions.md#s-53cca95d) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="bracha"></a>
## Asynchronous Byzantine Agreement Protocols

Gabriel Bracha. Information and Computation 75(2), 1987. [Source](https://doi.org/10.1016/0890-5401(87)90054-X) · [DOI 10.1016/0890-5401(87)90054-X](https://doi.org/10.1016/0890-5401(87)90054-X)

**Result** — A broadcast protocol filters the messages that can affect a process’s state. Bracha uses this constraint on Byzantine behavior to build randomized agreement for fewer than one third faulty processes.

**Application** — Separate evidence for relaying a value from evidence for delivering it. When combining a relay with a vote, check that a single delivery still forces eventual delivery to other honest nodes under the required premises.

**Boundary** — Agreement on a value broadcast by one sender is one component of multi-valued agreement. It leaves the choice among senders to a separate protocol.

**Where to check** — Abstract and article, pages 130–143. Checked 2026-12-15. Cite as `bracha`.

[Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="cachin-tessaro-avid"></a>
## Asynchronous Verifiable Information Dispersal

Christian Cachin, Stefano Tessaro. IEEE SRDS 2005, 2005. [Source](https://homes.cs.washington.edu/~tessaro/papers/dds.pdf) · [DOI 10.1109/RELDIS.2005.9](https://doi.org/10.1109/RELDIS.2005.9)

**Result** — Combining erasure coding with verifiable dispersal lets clients retrieve consistent data even in the presence of faulty servers and clients. An application reduces the communication needed to broadcast large values.

**Application** — Before sending a reference in place of a proposal, specify which parties can supply sufficient data for reconstruction and when a recipient can verify the reconstructed value.

**Boundary** — Fragment metadata and retrieval steps can cost more than a short proposal. Any proposed saving needs a measurement at the benchmark’s 64-byte input size.

**Where to check** — Author manuscript, abstract and overview on pages 1–2. Checked 2026-12-15. Cite as `cachin-tessaro-avid`.

[Dispersal](concepts.md#dispersal) · [Hint streaming](concepts.md#hint-streaming) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="abraham-ren-xiang"></a>
## Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization

Ittai Abraham, Ling Ren, Zhuolun Xiang. OPODIS 2021, LIPIcs 217, 2022. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2021.5) · [DOI 10.4230/LIPIcs.OPODIS.2021.5](https://doi.org/10.4230/LIPIcs.OPODIS.2021.5)

**Result** — For asynchronous reliable broadcast without signatures, two rounds suffice in the honest-broadcaster good case at n ≥ 4f. The tight good-case bound is three rounds when 3f + 1 ≤ n < 4f.

**Application** — At n = 7 and f = 2, ask whether a proposed two-step broadcast must succeed for every behavior of the other faulty parties or only under a stricter optimistic condition.

**Boundary** — The theorem quantifies over executions of a designated-sender broadcast primitive. It gives no nanosecond bound on one-shot agreement or on the benchmark’s four sampled behaviors.

**Where to check** — Table 1 and Theorems 9–10 in the proceedings PDF. Checked 2026-12-15. Cite as `abraham-ren-xiang`.

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="hash-ext"></a>
## Efficient Signature-Free Validated Agreement

Pierre Civit, Muhammad Ayaz Dzulfikar, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Manuel Vidigueira, Igor Zablotchi. DISC 2024, LIPIcs 319, 2024. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2024.14) · [DOI 10.4230/LIPIcs.DISC.2024.14](https://doi.org/10.4230/LIPIcs.DISC.2024.14)

**Result** — HashExt and ErrorFreeExt solve synchronous validated agreement without signatures. They trade a hash assumption against the communication cost of an error-free construction.

**Application** — Follow the chain from a compact representation to a recoverable value. Check where the returning process validates the full value and how another participant can recover it.

**Boundary** — These algorithms use synchrony and a predetermined validity predicate. ConsensusFast receives local validation events at different times, with eventual propagation as a liveness premise.

**Where to check** — Pages 14:2–14:5 of the DISC paper, including the definition of validated agreement and overview of HashExt. Checked 2026-12-15. Cite as `hash-ext`.

[Dispersal](concepts.md#dispersal) · [External validity](concepts.md#external-validity) · [Wire encoding](concepts.md#wire-encoding)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`6c890c93`](submissions.md#s-6c890c93) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`63a94a20`](submissions.md#s-63a94a20) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="approximate-coin"></a>
## Distributed Randomness from Approximate Agreement

Luciano Freitas, Petr Kuznetsov, Andrei Tonkikh. DISC 2022, LIPIcs 246, 2022. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2022.24) · [DOI 10.4230/LIPIcs.DISC.2022.24](https://doi.org/10.4230/LIPIcs.DISC.2022.24)

**Result** — The authors separate two relaxations of common randomness. One bounds how far outputs can differ. The other permits a small probability that participants fail to obtain the same number.

**Application** — For a replacement ranking step, identify the exact event needed for progress. A positive chance of a common winner can be useful even when some trials produce different local choices.

**Boundary** — ConsensusFast requires agreement for every reachable execution. A failed random trial must leave all choices safe and preserve a route to another trial.

**Where to check** — Introduction and Sections 3.2–3.5 and 4 of the DISC paper. Checked 2026-12-15. Cite as `approximate-coin`.

[Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

<a name="shoup-smart-avss"></a>
## Lightweight Asynchronous Verifiable Secret Sharing with Optimal Resilience

Victor Shoup, Nigel P. Smart. Journal of Cryptology 37, article 27, 2024. [Source](https://link.springer.com/article/10.1007/s00145-024-09505-6) · [DOI 10.1007/s00145-024-09505-6](https://doi.org/10.1007/s00145-024-09505-6)

**Result** — Once one honest party obtains a share, the protocol ensures that the other honest parties eventually obtain theirs. A dealer can batch secrets to reduce amortized communication when the parties cooperate.

**Application** — Check how delivery of one share creates an obligation to the remaining participants. Keep that condition separate from the threshold authorizing reconstruction.

**Boundary** — The underlying channels provide privacy. ConsensusFast’s network is public, and its ASKS interface reveals evaluations under specified conditions. A batch cost cannot be assumed for one ideal call.

**Where to check** — Abstract and Section 1, opening discussion of completeness and channels. Checked 2026-12-15. Cite as `shoup-smart-avss`.

[Probabilistic liveness](concepts.md#probabilistic-liveness) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

<a name="oblivious-coin"></a>
## Concurrent Asynchronous Byzantine Agreement in Expected-Constant Rounds, Revisited

Ran Cohen, Pouyan Forghani, Juan Garay, Rutvik Patel, Vassilis Zikas. TCC 2023, 2023. [Source](https://arxiv.org/abs/2312.14506) · [DOI 10.1007/978-3-031-48624-1_16](https://doi.org/10.1007/978-3-031-48624-1_16)

**Result** — A multi-valued oblivious common coin can give all parties the same random result with constant probability even though they cannot tell whether the trial succeeded. The authors also analyze concurrent agreement.

**Application** — Review leader selection by distinguishing a common outcome in the proof from an event that local code can actually detect. Require local evidence before committing.

**Boundary** — The protocol uses private authenticated links. A large-domain coin and its guarantees would need a separate implementation or reduction under ASKS.

**Where to check** — Linked full version, introduction on the communication model and oblivious coins, pages 3–5. Checked 2026-12-15. Cite as `oblivious-coin`.

[Common coin](concepts.md#common-coin) · [Leader election](concepts.md#leader-election) · [Probabilistic liveness](concepts.md#probabilistic-liveness)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

<a name="revisiting-binary-consensus"></a>
## Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus

Christian Cachin, Luca Zanolini. DISC 2021, LIPIcs 209, 2021. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2021.51) · [DOI 10.4230/LIPIcs.DISC.2021.51](https://doi.org/10.4230/LIPIcs.DISC.2021.51)

**Result** — An adversary can delay messages until learning the coin and thereby prevent progress in the original 2014 binary protocol. The repair orders messages on each link and lets the local candidate set evolve while the coin runs.

**Application** — At a proposed early reveal, list all messages the scheduler can still delay. Check that their later arrival cannot remove every candidate responsible for the claimed probability of progress.

**Boundary** — The repair relies on FIFO ordering that includes the coin traffic. Its argument addresses the earlier 2014 protocol, whose 2015 journal successor had already addressed the issue.

**Where to check** — Page 51:3, discussion immediately before Algorithm 2. Checked 2026-12-15. Cite as `revisiting-binary-consensus`.

[Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Verification](concepts.md#verification)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`663430bd`](submissions.md#s-663430bd) · [`6dcbb17a`](submissions.md#s-6dcbb17a)

<a name="vaba"></a>
## Asymptotically Optimal Validated Asynchronous Byzantine Agreement

Ittai Abraham, Dahlia Malkhi, Alexander Spiegelman. ACM PODC 2019, 2019. [Source](https://malkhi.com/files/VABA-PODC2019.pdf) · [DOI 10.1145/3293611.3331612](https://doi.org/10.1145/3293611.3331612)

**Result** — In an authenticated model, the protocol tolerates fewer than one third adaptive faults with expected quadratic word communication and constant expected running time. Participants advance proposals concurrently before electing a leader.

**Application** — Identify the information a later leader must preserve if some earlier proposal is already eligible to decide. This gives a test for changes to lock transitions.

**Boundary** — Threshold signatures allow a short proof to travel between parties. A forwarded ConsensusFast packet establishes only the identity of its immediate sender.

**Where to check** — Theorem 1, Definition 2 and the discussion of leader election in the introduction. Checked 2026-12-15. Cite as `vaba`.

[External validity](concepts.md#external-validity) · [Leader election](concepts.md#leader-election) · [Quorum certificates](concepts.md#quorum-certificates)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="fin"></a>
## FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time

Sisi Duan, Xin Wang, Haibin Zhang. ACM CCS 2023, 2023. [Source](https://eprint.iacr.org/2023/154) · [DOI 10.1145/3576915.3616633](https://doi.org/10.1145/3576915.3616633)

**Result** — FIN’s multi-valued agreement component starts parallel reliable broadcasts. It selects among the results using an expected constant number of binary agreements that support a later proposal revision.

**Application** — Track which late validation events could still enable a better candidate. Separate a revision the algorithm explicitly permits from an irreversible vote used to prove uniqueness.

**Boundary** — The analysis supplies common coins and uses a global validity predicate. ConsensusFast supplies local validation events and requires a protocol to obtain its own shared randomness.

**Where to check** — Introduction, discussion of the multi-valued agreement construction using RBC and reproposable ABA. Checked 2026-12-15. Cite as `fin`.

[Common coin](concepts.md#common-coin) · [External validity](concepts.md#external-validity) · [Fallback](concepts.md#fallback) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="asynchronous-core-set"></a>
## Asynchronous Agreement on a Core Set in Constant Expected Time and More Efficient Asynchronous VSS and MPC

Ittai Abraham, Gilad Asharov, Arpita Patra, Gilad Stern. TCC 2024, LNCS 15367, 2024. [Source](https://eprint.iacr.org/2023/1130) · [DOI 10.1007/978-3-031-78023-3_15](https://doi.org/10.1007/978-3-031-78023-3_15)

**Result** — An agreement primitive that accepts asynchronous validation helps obtain a common input set in constant expected rounds. The paper separates perfect security below one quarter faults from statistical security below one third.

**Application** — Identify a common core that remains eligible across different local validation histories. Then test whether the proof can avoid waiting for the slowest of many independent agreements.

**Boundary** — At seven parties and two faults, the perfect-security condition fails. The statistical variant and the core-set task have different requirements from the challenge’s unconditional agreement and single return value.

**Where to check** — Abstract and TCC chapter opening, pages 451–452. Checked 2026-12-15. Cite as `asynchronous-core-set`.

[Cover gather](concepts.md#cover-gather) · [External validity](concepts.md#external-validity) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

<a name="validity-of-consensus"></a>
## On the Validity of Consensus

Pierre Civit, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Manuel Vidigueira. ACM PODC 2023, 2023. [Source](https://arxiv.org/abs/2301.04920) · [DOI 10.1145/3583668.3594567](https://doi.org/10.1145/3583668.3594567)

**Result** — The paper characterizes which validity rules permit consensus in partial synchrony. Input configurations that a process cannot distinguish constrain the decisions it can safely make.

**Application** — Construct two histories with the same local observations and different honest proposals. Determine whether a proposed rule assumes honest origin or unanimity beyond the local validation required here.

**Boundary** — The paper expresses validity through input configurations. ConsensusFast uses a changing set of validation events and makes an explicit exception for the single honest participant at f = 0.

**Where to check** — Extended version, Sections 3.3–3.4 and 4. Checked 2026-12-15. Cite as `validity-of-consensus`.

[External validity](concepts.md#external-validity) · [Lower bounds](concepts.md#lower-bounds)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

<a name="fast-byzantine-consensus"></a>
## Revisiting Optimal Resilience of Fast Byzantine Consensus

Petr Kuznetsov, Andrei Tonkikh, Yan X. Zhang. ACM PODC 2021, 2021. [Source](https://arxiv.org/abs/2102.12825) · [DOI 10.1145/3465084.3467924](https://doi.org/10.1145/3465084.3467924)

**Result** — For a protocol tolerating f faults with a two-message-delay path through t faults in the authors’ fast executions, the tight size is 3f + 2t − 1 for 1 ≤ t ≤ f when proposers can also be acceptors.

**Application** — Substituting f = 2 gives seven participants for t = 1 and nine for t = 2. Examine how a later leader accounts for evidence that only a subset observed on the fast path.

**Boundary** — The construction uses signatures and a partially synchronous leader model. Neither the lower bound’s execution class nor the paper’s validity rules coincide with the frozen asynchronous challenge.

**Where to check** — Extended version, Sections 1.2, 2 and 4, especially the separate-role case in Section 4.4. Checked 2026-12-15. Cite as `fast-byzantine-consensus`.

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Quorum intersection](concepts.md#quorum-intersection)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="locher-broadcast"></a>
## Byzantine Reliable Broadcast with Low Communication and Time Complexity

Thomas Locher. OPODIS 2024, LIPIcs 324, 2025. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2024.16) · [DOI 10.4230/LIPIcs.OPODIS.2024.16](https://doi.org/10.4230/LIPIcs.OPODIS.2024.16)

**Result** — The first protocol delivers in three rounds with an honest sender using hash commitments and coded fragments. A second construction adds signature shares to obtain two rounds when the sender behaves honestly.

**Application** — Compare forwarding a fragment with sending a reference and retaining enough evidence to check the reconstructed message. Count all witness bytes and extra receive events.

**Boundary** — Only the hash-based construction is a starting point under the supplied cryptographic interfaces. The paper’s large-message overhead ratios exclude costs that can dominate a 64-byte input.

**Where to check** — Page 16:3 and Sections 3–4 of the proceedings paper. Checked 2026-12-15. Cite as `locher-broadcast`.

[Dispersal](concepts.md#dispersal) · [Reliable broadcast](concepts.md#reliable-broadcast) · [Wire encoding](concepts.md#wire-encoding)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="locher-failure"></a>
## Efficient Byzantine Reliable Broadcast in the Failure Case

Thomas Locher. OPODIS 2025, LIPIcs 361, 2026. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2025.12) · [DOI 10.4230/LIPIcs.OPODIS.2025.12](https://doi.org/10.4230/LIPIcs.OPODIS.2025.12)

**Result** — Lightweight readiness tests can gate expensive broadcast traffic when a faulty sender might otherwise consume substantial bandwidth without enabling any delivery. Six properties connect the test to the broadcast algorithm.

**Application** — Measure how much of a speculative hint stream is unused on a slow execution. Try delaying a large batch until there is evidence of demand, then prove that a necessary transfer eventually starts.

**Boundary** — These detectors have explicit correctness conditions. A timing estimate alone cannot stand in for readiness, and designs that use digital signatures require a different implementation here.

**Where to check** — Properties 1–6 and Theorem 2, especially page 12:5. Checked 2026-12-15. Cite as `locher-failure`.

[Hint streaming](concepts.md#hint-streaming) · [Progress estimation](concepts.md#progress-estimation) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6c890c93`](submissions.md#s-6c890c93) · [`63a94a20`](submissions.md#s-63a94a20) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="opt-rbc"></a>
## Optimistic, Signature-Free Reliable Broadcast and Its Applications

Nibesh Shrestha, Qianyu Yu, Aniket Kate, Giuliano Losa, Kartik Nayak, Xuechao Wang. ACM CCS 2025, 2025. [Source](https://arxiv.org/abs/2505.02761) · [DOI 10.1145/3719027.3765220](https://doi.org/10.1145/3719027.3765220)

**Result** — With seven parties and a fault budget of two, an honest broadcaster and five honest-behaving peers suffice for two-step delivery. The protocol keeps reliable broadcast correct under the full budget. The paper also studies optimistic dispersal and secret sharing.

**Application** — Write the extra participation condition for each shortcut next to its unconditional safety invariant. Try withholding just one required response and check that the slower branch can take over.

**Boundary** — The two-step promise is conditional on behavior. A general honest-broadcaster guarantee with two arbitrary faulty peers has different bounds, and one broadcast still leaves multi-valued selection open.

**Where to check** — Theorems 1–2 and Definitions 3–6 of the linked version. Checked 2026-12-15. Cite as `opt-rbc`.

[Dispersal](concepts.md#dispersal) · [Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Reliable broadcast](concepts.md#reliable-broadcast) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a)

<a name="paired-witness-broadcast"></a>
## Optimistic Reliable Broadcast in Three Steps

Nikita Polyanskii. arXiv preprint 2610.05445, 2026. [Source](https://arxiv.org/abs/2610.05445) · [DOI 10.48550/arXiv.2610.05445](https://doi.org/10.48550/arXiv.2610.05445)

**Result** — The paired-witness construction at n = 7 and f = 2 supports two-step delivery with an honest broadcaster and at most one fault, three-step delivery with an honest broadcaster at the full budget, and at most three steps from first to last honest delivery.

**Application** — Trace two witnesses through different recipients’ histories. Check whether a receiver missing one witness can still obtain enough information to finish after a peer delivers.

**Boundary** — The final three-step metric starts at first delivery. ConsensusFast starts counting at input availability. The paper is a preprint and its deterministic lower bound concerns broadcast.

**Where to check** — Theorems 1.1–1.2 and Corollary 1.3, page 2. Checked 2026-12-15. Cite as `paired-witness-broadcast`.

[Fast path](concepts.md#fast-path) · [Lower bounds](concepts.md#lower-bounds) · [Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca)

<a name="subcubic-coin"></a>
## Subcubic Coin Tossing in Asynchrony Without PKI

Mose Mizrahi, Roger Wattenhofer. DISC 2026, LIPIcs 397, 2026. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2026.39) · [DOI 10.4230/LIPIcs.DISC.2026.39](https://doi.org/10.4230/LIPIcs.DISC.2026.39)

**Result** — Overlapping committees can turn a strong binary coin into a cheaper weak one. The transformation trades some fault tolerance for lower asymptotic communication and allows a constant probability of failure.

**Application** — For concurrent trials, check the domain separation of tags and data labels. Then ask whether the success probability remains bounded under all prior observations of overlapping committees.

**Boundary** — The transformation inherits the assumptions of the underlying coin. Its resilience slack and large-network savings require fresh analysis at n = 3f + 1, especially for seven parties.

**Where to check** — Section 2, Theorem 2 and the concurrent-composition condition immediately after it. Checked 2026-12-15. Cite as `subcubic-coin`.

[Common coin](concepts.md#common-coin) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Secret sharing](concepts.md#secret-sharing)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`53cca95d`](submissions.md#s-53cca95d)

<a name="reducer"></a>
## Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience

Jovan Komatovic, Joachim Neu, Tim Roughgarden. IEEE ICDCS 2026, 2026. [Source](https://arxiv.org/abs/2410.12755) · [DOI 10.1109/2575-8411.2026.00017](https://doi.org/10.1109/2575-8411.2026.00017)

**Result** — Reducer and Reducer++ narrow the set of candidate values before reconstruction. Reducer tolerates fewer than n/4 adaptive faults. Reducer++ approaches n/3 with a fixed fractional gap and uses random-oracle hashing for progress.

**Application** — Separate an identifier’s role in binding data from the randomness used to choose among candidates. For a compact row, prove that a correct participant can recover any value needed after selection.

**Boundary** — The comparison excludes the cost of common coins. The ideal CRH interface lets the adversary choose fresh digests, so it cannot generate the unbiased choices used by Reducer++.

**Where to check** — Linked extended version under the title Toward Optimal-Complexity Hash-Based Asynchronous MVBA with Optimal Resilience, Table 1 and the protocol overview. Checked 2026-12-15. Cite as `reducer`.

[Common coin](concepts.md#common-coin) · [Dispersal](concepts.md#dispersal) · [External validity](concepts.md#external-validity) · [Rank ordering](concepts.md#rank-ordering)

Studies sharing a concept · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7)

<a name="round-rigid-verification"></a>
## Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries

Nathalie Bertrand, Igor Konnov, Marijana Lazić, Josef Widder. CONCUR 2019, LIPIcs 140, 2019. [Source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CONCUR.2019.33) · [DOI 10.4230/LIPIcs.CONCUR.2019.33](https://doi.org/10.4230/LIPIcs.CONCUR.2019.33)

**Result** — Threshold automata let the authors reason about unbounded rounds through a single-round analysis. For their liveness argument, the scheduler only advances to the next round after processes finish the previous round.

**Application** — Factor out a lemma stating exactly which one-round conditions give a positive chance of progress. Track how the argument extends across rounds, including delayed messages.

**Boundary** — A restriction to round-rigid schedules needs justification in any new model. The challenge requires a proof for its segmented fair traces, including participants progressing at different rates.

**Where to check** — Introduction, contribution statements on page 33:3 and the distinction between safety and probabilistic liveness. Checked 2026-12-15. Cite as `round-rigid-verification`.

[Fallback](concepts.md#fallback) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Verification](concepts.md#verification)

Studies sharing a concept · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`663430bd`](submissions.md#s-663430bd) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`3fda565a`](submissions.md#s-3fda565a)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
