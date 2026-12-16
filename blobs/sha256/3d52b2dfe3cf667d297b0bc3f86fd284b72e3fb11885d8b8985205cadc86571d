# Acknowledging after reports from different rosters

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

In a seven-participant run, suppose 2 has already voted for x. It receives the same positive vote from 0 and 6. Participant 4 sends a row naming {0, 2, 3, 4, 6}. Participant 5 sends a different row naming {2, 3, 4, 5, 6}. A check confined to one roster can still be waiting for a fifth report. Can 2 acknowledge x using exactly these five senders?

Here is a sufficient condition in the protocol studied here. It assumes authenticated channels, two static faults, an irrevocable report per honest sender and an existing safety proof for the other certificate types. A row is a report mutually exclusive with a positive vote. Its body may be a prefix list or a full list. The new check uses its authenticated sender and roster label, with no inference from a prefix match. A flexible stub is a special row whose sender can be credited to another roster. Exclude those rows here.

## Local check

Let i be the signer, V the distinct positive voters for i’s own value x and K(S) the four retained members of a canonical five-member roster S under the existing row rule. The rank order for the five-report certificate is 0, 1, 2, 3, 4, 6, 5. Accept a row from j naming S only if all of the following hold.

* The report is ineligible for substitution as a flexible stub.
* No other sender in the received rows names S.
* The signer belongs to K(S).
* Each member of K(S) ranked at or before i is in V.

Form Q from V and all eligible row senders, counting each identity once. Require i in V, at least three identities in V and at least five in Q. Try this check after the ordinary checks fail and at least two row messages have arrived. A successful check commits (Q, x). The final decision still requires the existing acknowledgment quorum or another independently justified decision rule.

In the example the retained sets are {0, 2, 3, 4} and {2, 3, 4, 5}. The required positive prefixes for signer 2 are {0, 2} and {2}. Both are available. The certificate is ({0, 2, 4, 5, 6}, x). This example would fail for signer 3 without a positive from 2.

## Why the value is unique

Any two five-member supports have a common honest reporter. An honest positive fixes the value immediately. An honest row is immutable and excludes a positive from that sender. A standard competing certificate crediting a shared eligible row must name its original roster S, since that row is ineligible for substitution. The competitor therefore accounts for every retained member, including i. The honest i voted x and cannot supply a row. This fixes the competing value to x.

When another certificate of the new type shares an honest ordinary row, both signers belong to its retained set. The later signer must have seen the earlier signer’s vote. The earlier signer is honest, so both values coincide.

For the existing five-report mixed rule, an honest common row again fixes the roster. Its three alternative tests can be checked separately.

1. If the competing signer is positive and covers its retained rank prefix with votes or rows, compare the two signers by rank. The earlier signer’s genuine positive cannot be a row.
2. If the competing certificate has the first three retained positives, i either belongs to that triple or has seen all three as positives. In the second case at least one of the three is honest.
3. If only one retained member can be a row and all others are positive, i cannot be the row sender. Its vote fixes the value.

The six-report mixed rule intersects Q in at least four identities, at least two honest. If neither shared honest report is positive, both must be ordinary rows naming the same competing roster. Their distinct identities contradict the uniqueness check for that roster.

There is also a recovery obligation. A quorum Q of genuine-or-faulty backers is the same kind of evidence used by the ordinary recovery argument. The three positive voters contain an honest positive for the committed value. The new branch needs both facts. A single shared ballot does not by itself prove eventual recovery. Our Lean proof carries the positive voter set through the group invariant until the global validity assumptions are available.

## Verification status

We added this alternative to our experimental branch of [Multi](submissions.md#s-66b5ac53). The local verifier replayed 7,894 declarations and accepted the certificate and its identity with the executable protocol. The executable audit covered 4,169 compiled functions. The full submission source digest was `f65b547acb2739688e774412bcb389d91a584f5c13bc37aed2cfc913968c360b`. The proof includes other changes to hint encoding and timing. The service subsequently verified the same submission source. [Bridge lost on score](experiments-scoring.md#part-settlement) by 1,136 ns to Multi.

## Timing experiment

In a local synthetic withhold example, 1 and 5 send to every participant except 6. Participant 2 can send the acknowledgment at 101,504,800 ns instead of 101,544,800 ns. Participant 6 remains last to return. Its time including initialization falls from 151,754,560 to 151,725,360 ns. The difference is less than a full handler because another message limits the final queue.

Across 10,000 independently generated suites using seed 634587, the mixed check improved the maximum withhold time in 844 suites and raised it in none. The mean improvement was 1,228.720 ns for that scenario, or 245.744 ns after applying its one-fifth weight. A separate implementation measured 293.3 ns weighted across 8,000 suites with a different seed. These are paired projections with fixed opening traces and the same synthetic inputs on both sides. They are not grader measurements. The local model focuses on the positive, standard and five-report paths active in the sampled executions. Our [paired model and results](mixed.md) include the 8,000-suite run. The model omits full recovery.

## Remaining question

A flexible stub from j can support several rosters. A possible extension permits at most one such row and requires the new support Q to be in its checked family. If the competitor also relies on the same honest j, the two credited rosters then overlap in at least three members after removing j. A second honest common report can force agreement as above. This direction needs its own proof for every competing rule and every admissible roster. An exploratory model projected a further 55 ns weighted across 2,500 suites. That estimate depends on the timing of the earlier reports.


**Continue** · [Try the mixed rule](mixed.md) · [Compare the proof obligations](leads.md#row-combination) · [When a relay lacks a vote](experiments-recovery.md#part-relay-floor).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
