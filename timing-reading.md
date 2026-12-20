# Which delays travel with the packet?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Reproduce the timing experiment](timing.md#repeat) or [change the mix of disturbances](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/027/#timing). These five papers suggest different measurements. Each studies its own system. The numerical exercises here use a separate model.

<a name="order"></a>
## Which priority order is robust?

[Davis and Burns, §5.2](https://www-users.york.ac.uk/~rd17/papers/Davis-R-RobustPriority.pdf#page=7) exhibit two tasks whose preferred order changes with the arrival pattern of interference. The example is a useful warning when comparing [two schedules](timing.md#weights). First specify the disturbance and the quantity to protect.

**Try it.** In the trial panel, one sender’s width has two possible changes and there are seven senders. A release control also has two possible changes, with thirteen controls. For a randomly selected *control* the chance of choosing a width is 7/20. For a randomly selected *family* the chance is 1/2. Keep all the same raw counts and compare the miss fractions. The preferred schedule changes.

See the [paper record](papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) and the [research question](leads/sensitivity-mixture.md).

<a name="pacing"></a>
## What if every sender moves together?

[Aggarwal, Savage and Anderson](https://cseweb.ucsd.edu/~savage/papers/Infocom2000pacing.pdf#page=6) compare the startup and later behavior of paced TCP flows. Under equal round-trip times, many flows can reach the bottleneck at the same phase of startup. A smooth individual stream need not imply a smooth aggregate.

**Try it.** In the [26a opening at 4](timing.md#crossing), add 121 ns to the checkpoint and subtract 121 ns from the next advertisement. Their order reverses. Now add 121 ns to both. Their order stays fixed. Construct a third test in which a sender’s release floor moves but its previous transmissions still occupy the link. The effective start is the later of the floor and the previous completion, so under this condition a small advance has no effect. This is a calculation about a finite queue. It has no TCP congestion window.

See the [paper record](papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) and the [input pacing concept](concepts/input-pacing.md).

<a name="headroom"></a>
## Where did the spare time go?

[HULL, sections 4.3–4.4](https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final187.pdf#page=7) studies a trade between reserving capacity and queueing latency. Reducing one queue can increase waiting before traffic leaves a sender. The ConsensusFast replay has a fixed service rate. The comparison to HULL concerns where to measure a delay.

**Try it.** Move a 100-byte advertisement to a time 500 ns earlier on a link that needs 80 ns per byte. It still needs 8,000 ns of service. If an earlier frame held the link until 300 ns before its original release, the first 200 ns of the proposed advance fall in that busy interval. The packet leaves only 300 ns earlier. A downstream queue may absorb that entire difference.

See [HULL](papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) and [queue headroom](concepts/queue-headroom.md).

<a name="incast"></a>
## Which completion matters?

[The DCTCP measurements in Figure 8](https://people.csail.mit.edu/alizadeh/papers/dctcp-sigcomm10.pdf#page=4) examine how staggering requests changes completion times. Ask how many first replies improve and separately how long the last required reply takes. Several simultaneous transmissions to one receiver can compete even when every packet eventually arrives.

**Try it.** Suppose one reply arrives at 0 ns and two at 10 ns. A handler takes 40 ns per reply and starts immediately. The last finishes at 120 ns. Moving the last reply to 70 ns leaves the completion unchanged. Moving it to 100 ns lets the queue drain first, so it finishes at 140 ns. A lower peak queue length alone cannot settle the comparison.

See [DCTCP](papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md), [incast](concepts/incast.md) and [the experiment with two simultaneous changes](timing.md#together).

<a name="restore"></a>
## Who still needs the delayed copy?

[Wang, Joshi and Wornell, §3.1](https://sia.mit.edu/wp-content/uploads/2019/07/2019-wang-joshi-wornell-tompecs.pdf#page=6) condition the remaining time of an original task on its still being unfinished when a replica starts. Here a sender can issue a symbol followed by the full vote three 40,000 ns callbacks later. At that point some receivers might already be able to proceed.

Consider an illustrative pair of otherwise idle first-in, first-out handlers, each taking 40,000 ns per packet. Receiver A can proceed after a reference arriving at 170,000 ns. Receiver B needs a separate packet arriving at 161,000 ns. Without extra traffic they finish at 210,000 and 201,000 ns. A literal vote arriving at both at 160,000 ns resolves A’s wait at 200,000 ns. At B the same vote is redundant and delays its required packet until 240,000 ns. The first recipient gains 10,000 ns while the maximum rises by 30,000 ns. This exercise assumes both alternatives supply equivalent evidence at A.

See [the paper record](papers.md#delayed-replication) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/delayed-replication.md) and [the question about delayed restoration](leads/restoration-residual.md). Check whether a receiver can interpret a reference and whether it still needs the literal value in a later proof. A sender can use only its local evidence when choosing a release.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
