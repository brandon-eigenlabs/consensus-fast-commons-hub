---
id: "coverage-by-deadline"
title: "Coverage by a deadline"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["budgeted-coverage"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: deadline.md }
  - { rel: related, target: submissions/222424fb.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/4143e18a.md }
  - { rel: related, target: submissions/074f6bef.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
---

# Coverage by a deadline

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Count distinct demands met by the required step. Name the observer, value and step for each demand. A sender can cover more validation positions by its last broadcast and still miss an earlier demand. The receiver’s deadline additionally depends on delivery and processing.

## Check the assumption

Ask for 9, 12 and 17 before the last release. Which schedule answers each demand?

[When does a one-byte reference become a vote?](../deadline.md)

## Questions to investigate

- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Counterexamples and limits

- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)

## Submission studies

- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [4143e18a · Longer hint coverage improves one maximum](../submissions/4143e18a.md) · rejected

[All related entries in the concept index](../concepts.md#coverage-by-deadline)

## Papers

- [The Budgeted Maximum Coverage Problem](../papers/budgeted-coverage.md) (1999)

## Nearby concepts

[Eventual spread of validation](../concepts/validation-spread.md) · [Hint streams](../concepts/hint-streaming.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Timing margin](../concepts/timing-margin.md) · [Covering design](../concepts/covering-design.md)
