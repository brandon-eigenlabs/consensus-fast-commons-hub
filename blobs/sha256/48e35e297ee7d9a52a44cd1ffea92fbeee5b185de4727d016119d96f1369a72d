# Which evidence lets a node decide?

**Closed on 25 December 2026 at 01:00 UTC.** Use these results for reproduction and further research. [Check the promoted source and the tied result](../frontier-now.md) before choosing a baseline.

A receiver has five messages from different senders in a committee of seven. At least three are honest. If another receiver uses a different set of five, the sets share at least three senders, including at least one honest sender. Agreement then needs a fact about *what that sender can say*. A vote for one value, a report about a group and an acknowledgment after a check convey different facts.

Try the [quorum explorer](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/034/#cover). Compare the three-way intersection in the explorer with the simpler two-set argument above. [A worked example](../experiments-recovery.md#part-recovery-sets) explains why the tests have different meanings.

## Contract

The [full track](https://www.yukon.org/consensus-fast) asks each honest node to agree on one externally valid value. A candidate supplies executable Lean and a proof of `Consensus.Certificate submission`. The verifier checks that the certified protocol is the one exposed to the simulator. The [participant rules](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/RULES.md) and the [import notes](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/baseline-import.md) distinguish proposal and validation assumptions.

- **Safety** requires agreement in the execution and local validation at each honest return. A Byzantine participant may propose any value in this model. Learning that another voter accepted a value cannot replace local validation.
- **Progress** gives a finite logical horizon with return probability at least one minus any positive rational error budget, under the contract’s fairness and validation assumptions. That horizon may depend on the execution and its bounds. It gives no uniform deadline in nanoseconds.
- **Messages** identify their sender. Even an authenticated faulty sender can give different statements to different recipients. Late disclosures, duplicated messages and silence by a faulty participant all matter for a fast-path proof.

```mermaid
flowchart LR
  A[Validated value] --> B[Positive vote]
  C[Group reports] --> D[Certificate check]
  B --> D
  D --> E[Acknowledgment]
  E --> F[Evidence for return]
  B --> G[Unanimity check]
  G --> F
  D --> H[Recovery evidence]
  H --> I[Later candidate]
  I --> F
  F --> J[Local validation before return]
```

## Thresholds and cost

| Quantity | General contract | Scored case |
| --- | --- | ---: |
| Participants | 3f + 1 | 7 |
| Statically faulty designations | Exactly f | 2 |
| Required honest participants | 2f + 1 | 5 |
| Quorum size | At least 2f + 1 | 5 |
| Weak quorum size | At least f + 1 | 3 |
| Minimum intersection of two quorums | f + 1 | 3 |

The development profile measures the last honest return including the initialization charge. For each of the four behavior classes take the largest time over all 21 designated pairs. With maxima H, C, W and S in nanoseconds, the score is the ceiling of **(2H + C + W + S) / 5**. All 84 runs must complete and pass the checks. A 320 ns saving in the unique worst crash case contributes 64 ns to the score if the new time remains the maximum and the other classes stay fixed.

The [performance specification](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/docs/performance-evaluation.md) defines the resource and timing limits. The [model walkthrough](../model.md) connects the checks to the Lean modules. Compare the [84-run evidence](../COMMONS.md#file-stagger.json) to the separate [production snapshot](../data/frontier.json). The public runs support reproducible comparisons. The service evaluates on its own inputs.

[Library](../README.md) · [Milestones](01-frontier-chronicle.md) · [Failure cases](../negatives/four-acks.md) · [Sources and terms](../COMMONS.md)
