# Reading the fast path against the agreement contract

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

ConsensusFast times the last honest decision in one instance of multi-valued agreement. A broadcast starts with one designated sender. A common subset returns a set. These tasks share machinery, but their latency guarantees answer different questions.

## When do two steps suffice?

At seven participants with a fault budget of two, [Abraham et al. 2022](papers.md#abraham-ren-xiang) gives a three-round bound for signature-free reliable broadcast with an honest sender and arbitrary behavior from the faulty peers. [Shrestha et al. 2025](papers.md#opt-rbc) adds a faster case when at least five of the six peers behave honestly. In the 2026 preprint [Polyanskii 2026](papers.md#paired-witness-broadcast), the three numbers 2, 3 and 3 describe different intervals. They measure optimistic delivery, delivery with an honest sender under the full fault budget, and elapsed time from the first honest delivery to the last.

For each proposed shortcut, write down who must respond before a decision. Delay one of those responses, then give different honest recipients different subsets. Look for evidence that still rules out a competing decision after the first recipient returns. The two-delay analysis in [Kuznetsov et al. 2021](papers.md#fast-byzantine-consensus) also illustrates why overlapping proposer and acceptor roles matter. Its leader and signature assumptions require a separate analysis here.

## Which information must survive compression?

[Cachin et al. 2005](papers.md#cachin-tessaro-avid) and [Locher 2025](papers.md#locher-broadcast) separate data availability from the cost of forwarding a whole proposal. [Locher 2026](papers.md#locher-failure) also counts work spent on broadcasts that never deliver. For a compact vote, test a delayed hint, two candidates with the same short identifier, and a full value arriving after its reference. Record the extra messages and receive events until the slowest participant can verify the result.

Use [Civit et al. 2023](papers.md#validity-of-consensus) to ask which decisions are admissible in indistinguishable histories. In ConsensusFast, an honest return requires local validation. For positive fault budgets the contract allows a Byzantine proposer. An honest-origin or unanimity condition would change the problem.

## What can a delayed participant still influence?

Start with [Das et al. 2024](papers.md#das-setup-free). Identify which proposals have become eligible before a random rank is visible. A deterministic ordering can prioritize traffic, and the ideal CRH can bind bytes. Neither supplies a shared unpredictable coin. [Duan et al. 2023](papers.md#fin) and [Komatovic et al. 2026](papers.md#reducer) illustrate why a protocol comparison should account separately for how randomness becomes available.

[Cachin et al. 2021](papers.md#revisiting-binary-consensus) shows how delaying a message until a coin is known can defeat progress. Test that order explicitly when overlapping work. Following [Bertrand et al. 2019](papers.md#round-rigid-verification), isolate the one-round progress argument and list its scheduling premises. Once all honest proposals are present, the challenge requires a finite logical horizon for each permitted trace and positive rational error tolerance. That proof gives no deadline in simulated nanoseconds.


[Compare the assumptions](leads.md#fast-rbc) · [Annotated bibliography](papers.md)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
