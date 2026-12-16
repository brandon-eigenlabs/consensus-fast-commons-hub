---
id: "incast-jitter"
title: "Data Center TCP (DCTCP)"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/restoration-residual.md }
---

# Data Center TCP (DCTCP)

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mohammad Alizadeh, Albert Greenberg, David A. Maltz, Jitendra Padhye, Parveen Patel, Balaji Prabhakar, Sudipta Sengupta, Murari Sridharan · 2010 · ACM SIGCOMM 2010

[Primary source](https://people.csail.mit.edu/alizadeh/papers/dctcp-sigcomm10.pdf#page=4) · [DOI 10.1145/1851182.1851192](https://doi.org/10.1145/1851182.1851192) · Source checked 2026-12-15

## Result

In a production example, removing deliberate staggering of requests reduced the response time at the 95th percentile and below by a factor of ten while doubling it at the 99.9th percentile. Separately, the receiver design changes its acknowledgment behavior when congestion marks change, preserving information across batches.

## Where to check

ACM SIGCOMM 2010, pp. 63–74. In §2.3.2 see Figures 7–8 on PDF p. 4. In §3.1 see the receiver’s delayed acknowledgments and Figure 10 on PDF p. 5.

## Application to ConsensusFast

Test a proposal to send all replies earlier against the busiest receiver and the final required acknowledgment. Keep ordinary, crash, withholding and split maxima separate. If several acknowledgments are combined, identify exactly which transitions the recipient must still distinguish.

## Limits of the comparison

The measured tail involves transport timeouts. ConsensusFast uses a weighted combination of maxima and has its own delivery rules. Congestion marks describe network conditions and carry no evidence of a protocol commitment.

## Questions using this paper

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)
- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)

## Concepts

[Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Order of local events](../concepts/event-order.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Paired comparison](../concepts/paired-comparison.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
