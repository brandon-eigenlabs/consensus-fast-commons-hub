---
id: "cheap-paxos"
title: "Cheap Paxos"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: motivates, target: leads/local-signer.md }
---

# Cheap Paxos

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Leslie Lamport, Mike Massa · 2004 · DSN 2004

[Primary source](https://lamport.azurewebsites.net/pubs/web-dsn-submission.pdf#page=4) · [DOI 10.1109/DSN.2004.1311900](https://doi.org/10.1109/DSN.2004.1311900) · Source checked 2026-12-15

## Result

A learner can use a quorum of matching acknowledgments if at least one carries the full command and the others carry its hash. A later leader might know only the hash. To preserve recovery, the leader waits for all working main processors to acknowledge the full command before sending hashes to auxiliaries.

## Where to check

Observation O4 in §2.1 on author p. 3 (PDF p. 4). The end of §3.1 on author pp. 6–7 (PDF pp. 7–8). The proceedings article spans pp. 307–314.

## Application to ConsensusFast

In 36d15460 an indication from 1 can precede its explicit vote. For each use, identify which sender already supplied the value and what binds it to this indication. If 1 and 4 could both reuse neutral reports, requiring an explicit vote from 4 excludes the case where both honest senders supply only rows.

## Limits of the comparison

A hash binds a specific command up to collision risk. A roster alone can fit either value. Cheap Paxos treats processor failures as crashes, so its one full copy rule gives no guarantee of an honest positive under two Byzantine faults.

## Questions using this paper

- [Which participant can rely on its own vote?](../leads/local-signer.md)

## Concepts

[Retaining evidence across stages](../concepts/retained-evidence.md) · [Neutral reports](../concepts/neutral-report.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Causal paths](../concepts/causal-paths.md) · [Required explicit vote](../concepts/required-vote.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
