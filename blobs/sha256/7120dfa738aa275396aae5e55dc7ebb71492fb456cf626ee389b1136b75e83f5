# Does saving a byte save time?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider [the frame from sender 3](tolerance.md#trace). At 73 bytes it waits behind the vote that 0 needs. At 72 bytes it moves ahead. Which assumption would make shorter messages a reliable guide to faster decisions?

An initial check is whether shortening a message changes any order of service. If all dependencies, service orders and required messages stay fixed, finishing any one task earlier cannot delay completion in a model where each task starts as soon as its predecessors finish. Once the order can change, the argument needs another step.

<a name="order"></a>
## Which task gets the free processor?

[R. L. Graham, Example 6, pp. 1573–1575](https://mathweb.ucsd.edu/~ronspubs/66_04_multiprocessing.pdf#page=11) gives a small scheduling example. Take three identical processors. At each choice use the first available job in numerical order. A running job keeps its processor until it finishes.

| Jobs | Duration | Prerequisites |
| --- | ---: | --- |
| 1, 2, 3 | 0.2 each | None |
| 4, 5, 6 | 1 each | All of 1, 2 and 3 |
| 7 | 2 | All of 4, 5 and 6 |
| 8, 9 | 2 each | None |

All three processors originally become free together at 0.2. Jobs 4–6 finish at 1.2. Jobs 7–9 finish at **3.2**.

Now shorten jobs 1 and 2 to 0.1 each. The two processors are free at 0.1. Job 3 is still running, so they start 8 and 9. The remaining processor runs 4 and 5 in sequence from 0.2 to 2.2. At 2.1 another processor can finally start 6. Job 7 runs from 3.1 to **5.1**.

The dependency list stayed the same. The available jobs at the first choice changed. In the [vote example](tolerance.md#trace), the change happens at the moment the receiver chooses among simultaneous arrivals. **Experiment.** Reverse just the tie between 3 and 5. Check whether the extra callback is still ahead of the required vote. A latency bound for three processors does not transfer to receivers that can emit new packets.

<a name="paired"></a>
## What should be shared between two simulations?

[Glasserman and Yao, pp. 884–885 and 904](https://business.columbia.edu/sites/default/files-efs/pubfiles/4261/glasserman_yao_guidelines.pdf#page=2) examine common random numbers. Suppose two runs have scores A and B. The variance of their difference is the sum of their variances minus twice their covariance. Aligning comparable inputs helps when the scores move together.

Our [replay](tolerance.md#repeat) generates the entire trial before running either policy. In the 8,000 pairs the sample correlation of Selective and Uniform scores is about 0.985. Their sample variances sum to 6,417,150 ns². The sample variance of the differences is 93,505 ns². Pairing sharply narrows the estimate here. It would have the opposite effect if the scores were negatively correlated.

**Experiment.** Compute the variance of the differences again after cyclically shifting the second list by one position. The mean difference stays fixed. Explain why those new pairs cannot support a claim about which policy won a given workload. The same numeric seed can also fail to pair comparable events when one policy requests a fresh random number during a branch that the other policy skips.

<a name="profile"></a>
## How often is each method close to the best?

[Dolan and Moré, §2](https://arxiv.org/pdf/cs/0102001#page=3) use a performance ratio. Divide a method’s time by the best time among the compared methods on that problem. For each factor, report the fraction of problems whose ratio is at most that factor. At a factor of one every method tied for best qualifies.

The [interactive comparison](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/026/#tolerance) uses an **absolute** allowance in nanoseconds. In each pair the smaller score is the reference. A 100 ns delay counts the same for a 1,000 ns task as for a 1,000,000 ns task. The ratio test treats those delays as 10% and 0.01%, respectively.

**Experiment.** Set the gap to 96 ns and then to 112 ns. Which method has the higher coverage each time? Next add a third method that ties Selective on every trial. Its introduction leaves the minimum unchanged. An even faster third method could lower the minimum and change both coverage curves. [See the paired counts](tolerance.md#count).

<a name="last"></a>
## Which reply actually matters?

[Dean and Barroso, p. 76 and Table 1](https://cs.brown.edu/courses/csci2950-u/s18/papers/p74-dean.pdf#page=3) distinguish a single subrequest from waiting for many replies. For a practical illustration, suppose each of 100 independent replies has a 1% chance of being late. The probability that at least one is late is 1 − 0.99¹⁰⁰, about 63.4%. Shared bottlenecks can destroy independence.

Competition latency has two further levels. One receiver may gather enough evidence before every peer replies. Yet the last required honest participant can still set the execution time, and one execution can set an entire behavior’s maximum. The model improved 3,605 individual split executions by ending one hint sequence earlier. In this sample that change alone improved **zero** weighted scores.

**Experiment.** Starting at the last return in trial 6,437, work backward to the first acknowledgment entering that receiver’s queue. Then go back one more hop to the vote that released it. Identify one change that only saves transmitted bytes and one that changes the release. A proposed rule to return with fewer replies also needs an argument against conflicting decisions. [Check the recovery evidence](experiments-recovery.md#part-recovery-sets) and [compare the three-reply example](relay-facts.md#three).

The four papers motivate checks on the models. The [competition ledger](index.md) and [submission studies](submissions.md) record which implementations actually reached the verifier.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
