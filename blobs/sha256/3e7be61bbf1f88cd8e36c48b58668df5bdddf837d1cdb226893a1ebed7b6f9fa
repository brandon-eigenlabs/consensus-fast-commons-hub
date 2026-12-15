# Can five active participants decide after two message delays?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A five-party clique can agree on exactly what the first five advertisements say and still lack enough evidence to return. The obstacle is recovery at participants who never saw that clique. Even precommitting to a deterministic function of the entire second-wave validation lists leaves this issue unresolved.

Here is a conditional indistinguishability argument for seven participants and two static Byzantine identities. It covers silence from the start and does not assume unanimity validity, a designated primary or honest ownership of the output. It is an argument about a class of protocol executions. A formal theorem would require the [additional proof steps](wave-assumptions.md) below. The argument gives no numerical latency bound on the simulator.

For a concrete protocol, begin with [unanimous votes](submissions.md#s-5f1975e5) and [group decisions](submissions.md#s-82c90169). Follow the [research question](leads.md#two-waves) for a checklist.

## What has to be replayable

* The protocol uses authenticated channels. A faulty sender can send two different payloads under its own name. Delivery to one recipient can be delayed independently of delivery to another. There is no transferable proof that a third party supplied a message. A finite prefix need only be reachable for the agreement check.
* First-wave behavior consists of the sender's local history before information from other participants becomes available. It includes its own proposal, its initial validation, any independent random choices and locally available callbacks. In the profiles under comparison, any chosen three active parties can keep the same first-wave behavior while the other inputs change. We do not assume that the remaining validation lists are equal.
* Every second-wave packet used by a fast observer can depend on first-wave packets and that sender's own new validation deliveries. It cannot depend on another participant's second-wave packet. The observer can of course combine any number of both waves. Arbitrary reorderings, repeated advertisements and partial validation lists are allowed.
* The finite histories being combined have compatible, reproducible oracle assignments and supported local choices. An honest process can be fed its assigned validation prefix before additional honest validations propagate. The middle execution below has a fair extension with a finite positive-probability return after all honest proposals. The [model notes](wave-assumptions.md) spell out these conditions.

These hypotheses permit pre-binding any local validator data available at the time of sending. They would need revision for non-equivocating hardware, transferable proofs of prior receipts, or a trusted oracle that already certified a common input.

## One active set already suffices

Fix the active set A = {1, 2, 3, 5, 6}. Participants 0 and 4 are silent in both reference executions. Pick any two successful two-wave executions P and Q for A with identical first-wave histories at 1, 2 and 3. Let x and y be the values returned by participant 5. They must coincide.

| Execution | Faults | Relevant behavior |
| --- | --- | --- |
| M | 5, 6 | The two faulty parties send the P first wave to 1 and 2, and the Q first wave to 3. Then they send no more protocol messages. |
| X | 3, 4 | Give 5 its P transcript. Faulty 3 behaves as in P toward 5, and as in M toward 0, 1 and 2. Faulty 4 also replays M to those three. |
| Y | 1, 2 | Give 5 its Q transcript. Faulty 1 and 2 behave as in Q toward 5, and as in M toward 0, 3 and 4. |

At the beginning of M, delay traffic from 0 and 4 to 1, 2 and 3. Give 1 and 2 the first-wave deliveries, validation batches and local choices of P through their relevant second sends. Give 3 the corresponding events of Q. This works because 1, 2 and 3 originated the same first wave in both references. Neither side has to receive a second-wave packet from the other side before making these sends.

Let M proceed fairly among its five honest participants, including all necessary validation propagation. Fix a finite supported return v at 0. Its existence follows from the stated progress premise, using any error tolerance strictly below one. No common deadline across executions is needed.

In X, honest 1 and 2 supply the second-wave responses required by P. Honest 5 and 6 can exchange their own messages and get P's first waves from 1, 2 and the imitating 3. Delay additional traffic from 5 and 6 to 0, 1 and 2 through the chosen M prefix. Participant 0 returns v while 5 can return x. Agreement gives x = v. In Y only 3 has to supply a genuine response from the triple to 5. The two faulty identities supply the other two, and 0 again returns v. Thus y = v as well. No honest process changes its identity or its proposal within an execution.

We can relabel this argument for **any triple of A**. If the whole clique returns within two waves, choose either of the other two active parties to play the role of 5. For every fixed triple's initial behavior, all such successful executions have the same result.

## Why external validity still matters

The [frozen requirement](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Safety.lean) requires validation at the honest returner. For positive f a Byzantine proposer may propose arbitrary values. No honest-origin or unanimity premise is needed here.

Suppose all five could return in two waves on every fresh input profile. Change one proposal at a time from one profile to another with disjoint early validation sets. At each change at least three active initial states remain fixed. Later validation lists can change at every party. Keep the independent first-wave choices of the fixed triple. The equality just proved makes every output along the chain identical. The endpoints have no common valid return. This refutes the universal claim even for this single A.

There is also a quantitative version under a separate ideal sampling assumption. Suppose the seven initial values are sampled uniformly without replacement from a set of N values. Initial local choices reveal no information about absent values beyond the party's own input. The five early validation sets intersect in exactly those seven values, as they would with disjoint private additions. For each input position j choose a triple T of A omitting j. Condition on that triple's initial behavior, including its own inputs. If fast success is possible at all, the argument fixes its value to one value g(T) on this conditional sample space. Fast selection of input j implies that it equals g(T), with probability at most 1/(N − 3). A union bound gives

**Pr[all five return in two waves] ≤ 7/(N − 3).**

The denominator concerns fresh independent value choices. It has no implication for any fixed public or hosted workload. The implication also requires pairwise compatible histories across the conditional sample space. A weaker sample model would need its own bound on predictability from each triple.

## What could still work

If all five already have the same validated, irrevocable choice before any remote exchange, they can send the ordinary votes immediately and issue the normal acknowledgments after a vote quorum. The two transmissions then suffice on that favorable input, assuming the recovery proof of the surrounding protocol. The [profile](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md) starts each participant with only its own value. A validator list that becomes common after the first wave arrives too late to justify this premise.

Five matching authenticated votes on a common first-wave roster can rule out two simultaneous conflicting ordinary certificates through one honest intersection. The construction asks whether a live participant can distinguish two different executions in which a fast decision may be hidden. That is a separate recovery obligation. For a proposed earlier third hop, see the [cross-clique test](three-waves.md).

## Research context

The [reading list](papers.md#dgv-best-case) records each result with its scope. The [comparison of input histories](papers.md#network-agnostic-validity) is especially useful for testing the external validity assumption.

* [Dutta, Guerraoui and Vukolić, Section 4.2, Proposition L.4](https://lpdwww.epfl.ch/upload/documents/publications/567931850DGV-feb-05.pdf#page=19) compare favorable executions with indistinguishable problem cases under a privileged proposer and eventual synchrony.
* [Kuznetsov, Tonkikh and Zhang, Sections 4.1–4.2](https://arxiv.org/pdf/2102.12825#page=6) use an influential input and two failure sets. Their Section 4 executions let the faulty processes behave honestly for the first round and require weak unanimity validity. Substituting their numerical threshold would omit the distinctions at issue here.
* [Abraham, Nayak, Ren and Xiang, Theorem 7](https://arxiv.org/pdf/2102.07240#page=11) give five related executions for authenticated partially synchronous broadcast. [Shrestha, Kate and Nayak, Theorem 3](https://www.usenix.org/system/files/usenixsecurity26-shrestha.pdf#page=6) study mixed crash and Byzantine budgets. Both use designated-broadcaster validity in the lower-bound task.
* [Constantinescu, Dufay, Ghinea and Wattenhofer, Definition 12 and Lemma 13](https://drops.dagstuhl.de/storage/00lipics/lipics-vol356-disc2025/LIPIcs.DISC.2025.24/LIPIcs.DISC.2025.24.pdf#page=15) use intersections of allowed outputs over similar input configurations. Here validation is an evolving local history. The triple argument and the probability estimate above are specific to the stated hypotheses.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
