# From a certificate to a latency score

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

ConsensusFast asks several participants to agree on **one value**. In [Das et al. 2024](papers.md#das-setup-free), a common subset is a larger objective. The challenge extracts a one-shot component, uses ideal services and gives each submitting protocol the same Lean statement. [The import record](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/baseline-import.md) identifies the [upstream formalization](https://github.com/CharlieQiu2017/async_lean/tree/5048ccab8a8914f4761a75a2a08fe76076e672da) and the [simulator source](https://github.com/ChunjiangChe/BFT_simulator/tree/b19354b88aaeada65bcbf0008aefb88e58be796f).

## What can be concluded from five messages?

There are `3f + 1` members with a fixed set of exactly `f` Byzantine participants. In the scored case, `f = 2`. Compare the sender sets `A = {0,1,2,3,4}` and `B = {2,3,4,5,6}`. Both contain five members. If 2 and 3 equivocate, the only shared honest witness can be 4. Safety then depends on which statements 4 can send across all phases, including recovery.

With four acknowledgments in A, remove 4. Its intersection with B contains just 2 and 3. This rules out *that intersection argument* for four. A different construction would need additional evidence. [Inspect the proposed test](leads.md#commit-bridge).

## Trace the Lean obligations

| Question | Source in the pinned checkout | What to check |
|---|---|---|
| What must be proved? | [Certificate](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Statements.lean) | Refinement, agreement, validity and probabilistic termination for every allowed environment |
| Which program runs? | [Protocol](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Protocol.lean) and [Solution](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/Solution.lean) | The exported protocol must be definitionally equal to the certified one |
| Where is the proof assembled? | [Proofs](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Proofs.lean) | Follow `fullRefinement` and `full_termination` into the component proofs |
| How is an early vote interpreted? | [Fast state machine](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/Das.lean) and [Safety](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/submission/ConsensusCandidate/Specs/DasSafety.lean) | Compare minimum choice, row certification, acknowledgment, fallback and final local validation |
| What does the kernel audit? | [Grader](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/grader.md) | Required statements, exact protocol identity and the executable boundary |

An honest return agrees with all other honest returns. It must be a proposed value that the node validated. With a Byzantine proposer, this allows values that no honest node proposed. The [ideal interfaces](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/cryptographic-model.md) include authenticated channels, ASKS and CRH. There is no transferable signature or trusted common coin. No result in this library establishes concrete post-quantum security.

Liveness uses segmented fair traces and propagation bounds. For every positive rational tolerance, a finite logical horizon gives return probability at least one minus that tolerance after honest proposals. The horizon may depend on the execution and tolerance. [FLP](papers.md#flp) is a good way to see why quantifiers and randomness matter.

## Recompute the score

The [frozen profile](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/profiles/dev/profile.json) uses seven participants and all 21 designated faulty pairs for each of four behaviors. For each execution take the last honest commit measured from input. When reading the raw run records include the profile’s 10,000 ns initialization charge once. Every execution must complete and comply. In each column take the **maximum** over pairs.

| Public run for [aa4d049d](https://github.com/Layr-Labs/consensus-fast-public/commit/3c21fee809757752b5f0a971c4dc64ce6f6a8e44) | Honest-behaving H | Crash C | Withhold W | Split-brain S |
|---|---:|---:|---:|---:|
| Worst ns | 101,751,360 | 151,814,080 | 151,802,880 | 101,678,000 |
| Weight | 40% | 20% | 20% | 20% |

The result is `ceil((2H + C + W + S) / 5) = 121,759,536 ns`. The [public run table](COMMONS.md#file-example.json) gives all 84 inputs to this calculation and the build fingerprints. Separately, Yukon recorded **121,766,720 ns** for this source on its official workload. Their source, contract and profile hashes match. Their packaged artifact hashes differ. To check the fingerprints, use [the benchmark’s digest routines](https://github.com/Layr-Labs/consensus-fast-public/blob/3c21fee809757752b5f0a971c4dc64ce6f6a8e44/scripts/common.py#L28-L73) at the linked revision. `digest_paths` hashes each sorted relative path and its contents with length prefixes. Apply it to the whole `profiles/dev` directory for the profile and `submission` for the solution. Use `contract_digest` from the repository root for the contract. A plain hash of `profile.json` covers only one file and omits the framing.

Every extra 50 ms on the critical path of one 20% maximum adds 10 ms to the score if the other maxima hold. Reducing a non-maximal run without changing its maximum saves zero. A protocol can win on public inputs and lose on the official workload. Fixed operation charges, an accounting rule for delivered bytes, ideal services and the trusted compiler, runtime and scheduler limit interpretation. These are simulated times.

## Open rule questions

Read the [rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/RULES.md) before optimizing. A valid protocol must support the general domain. It may use published costs and public parameters. It may not identify benchmark cases, infer evaluation seeds or depend on generator artifacts. [Issue 133](https://github.com/Layr-Labs/consensus-fast-public/issues/133) asks about advertising when a proposal is still invalid. [Issue 201](https://github.com/Layr-Labs/consensus-fast-public/issues/201) asks about arrival order, adversary behavior and timing assumptions. Both had no posted ruling when checked on December 15, 2026. The questions are relevant to review and confer no permission. The independent proof of agreement cannot settle an interpretation of competition rules.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
