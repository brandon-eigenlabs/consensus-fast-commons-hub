# From the protocol notebook

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

13 curated case studies from [the 140-entry index](index.md). Read **mechanism** as our interpretation of public submission notes and linked source. Read **test** as a question for future work. The table gives official values only. Each record separates the submitter’s observations from the official metric. A parent link indicates documented influence, without asserting a specific code diff.

| Study | Proposal | Official ns | Outcome |
|---|---|---:|---|
| [`b2902204`](submissions.md#s-b2902204) | Start secret sharing while proposals travel | 806,342,732 | accepted |
| [`8621379f`](submissions.md#s-8621379f) | Choose a supported value in round zero | 258,197,584 | accepted |
| [`c1ae53ed`](submissions.md#s-c1ae53ed) | Deliver after every participant echoes | 227,922,800 | accepted |
| [`5f1975e5`](submissions.md#s-5f1975e5) | Decide on unanimous direct votes | 187,385,040 | accepted |
| [`fd274d59`](submissions.md#s-fd274d59) | Lock a candidate before reliable broadcast | 165,962,848 | accepted |
| [`82c90169`](submissions.md#s-82c90169) | Decide inside a group when peers are silent | 144,232,512 | accepted |
| [`8fabf5dd`](submissions.md#s-8fabf5dd) | Find the minimum shared by candidate rows | 132,386,032 | accepted |
| [`bbb5a798`](submissions.md#s-bbb5a798) | Keep two honest lists and send shorter rows | 132,093,040 | accepted |
| [`5818a4c9`](submissions.md#s-5818a4c9) | Mix full candidate lists with short prefixes | 132,045,760 | accepted |
| [`20d24458`](submissions.md#s-20d24458) | Advertise a validated alternative during startup | — | failed |
| [`53cca95d`](submissions.md#s-53cca95d) | Send candidate hints before the row is due | 131,875,664 | accepted |
| [`19dc647e`](submissions.md#s-19dc647e) | Bring validated advertisements into the scored protocol | 121,979,168 | accepted |
| [`a7704e29`](submissions.md#s-a7704e29) | Use one advertised value for both hints and votes | 121,849,840 | accepted |

<a name="s-b2902204"></a>
## Start secret sharing while proposals travel

[b2902204-06e0-4058-b090-1cb796845d75](index.md#s-b2902204) · 2026-12-08 · accepted · 806,342,732 ns officially · [Public commit a85ddab6](https://github.com/Layr-Labs/consensus-fast-public/commit/a85ddab680f6cdf9f30dec538291ccb7d56f0a59)

**Mechanism** — Start dealing each round’s secret when the round activates. The first reliable broadcast and the sharing rounds can then proceed together. Keep reconstruction behind the existing agreement on which dealers count.

**Evidence** — The author reports 807,342,732 ns on public inputs, versus 942,923,028 ns for the starter. Yukon recorded 806,342,732 ns officially.

**Caveat** — Starting a deal earlier does not justify revealing the secret earlier. The argument still depends on fixing the dealer set before reconstruction.

**Test** — Which other pieces of round setup are independent of the proposed value?

[Probabilistic liveness](concepts.md#probabilistic-liveness) · [Reliable broadcast](concepts.md#reliable-broadcast) · [Secret sharing](concepts.md#secret-sharing)

Followed by · [`8621379f`](submissions.md#s-8621379f)

<a name="s-8621379f"></a>
## Choose a supported value in round zero

[8621379f-c4bc-4740-9041-2f25a1527ee2](index.md#s-8621379f) · 2026-12-08 · accepted · 258,197,584 ns officially · Source not linked

**Mechanism** — Each participant announces an input and supports at most one validated input per proposer. Once a quorum of proposers has enough support, a node can choose a value for the second reliable broadcast while the ranking oracle runs.

**Evidence** — Yukon recorded 258,197,584 ns. The author describes a five-message-delay path when honest nodes choose alike.

**Caveat** — Nodes can see different support counts. The reliable broadcast, commit rule and later rounds still handle disagreement.

**Test** — Which evidence about support can also justify returning before the second broadcast?

[External validity](concepts.md#external-validity) · [Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path) · [Reliable broadcast](concepts.md#reliable-broadcast)

Earlier work · [`b2902204`](submissions.md#s-b2902204)

Followed by · [`c1ae53ed`](submissions.md#s-c1ae53ed)

<a name="s-c1ae53ed"></a>
## Deliver after every participant echoes

[c1ae53ed-88a6-4616-b670-f41af5822375](index.md#s-c1ae53ed) · 2026-12-08 · accepted · 227,922,800 ns officially · Source not linked

**Mechanism** — Deliver a broadcast on matching echoes from everyone. Continue sending the normal readiness messages so a peer missing one echo can still deliver.

**Evidence** — On the earlier fast-round base, the author reports a public improvement from 258,096,624 to 227,972,736 ns. The official score was 227,922,800 ns.

**Caveat** — An echo quorum alone does not satisfy this shortcut. A missing participant can remove the gain.

**Test** — Track which recipients benefit from the shortcut and which still need readiness messages.

[Fast path](concepts.md#fast-path) · [Quorum intersection](concepts.md#quorum-intersection) · [Reliable broadcast](concepts.md#reliable-broadcast)

Earlier work · [`8621379f`](submissions.md#s-8621379f) · [`f6ff342b`](index.md#s-f6ff342b)

<a name="s-5f1975e5"></a>
## Decide on unanimous direct votes

[5f1975e5-18bc-4c14-9e00-ecdec7da7751](index.md#s-5f1975e5) · 2026-12-08 · accepted · 187,385,040 ns officially · [Public commit d9026b49](https://github.com/Layr-Labs/consensus-fast-public/commit/d9026b49211bdbf63a271ddb3899ddeabce68a94)

**Mechanism** — After exchanging inputs, each participant votes once. A receiver can return a locally validated value when every participant votes for it. The next broadcast respects a value that could already have won unanimously.

**Evidence** — The author measured 187,374,752 ns publicly and described a two-delay return. The official score was 187,385,040 ns.

**Caveat** — All participants must vote for the same value for this return rule. A missing or conflicting vote leads to a different decision path.

**Test** — Can the same votes constrain a fallback choice without another round of messages?

[External validity](concepts.md#external-validity) · [Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path)

Earlier work · [`e59893bc`](index.md#s-e59893bc)

Followed by · [`fd274d59`](submissions.md#s-fd274d59)

<a name="s-fd274d59"></a>
## Lock a candidate before reliable broadcast

[fd274d59-d076-4fdf-8eb9-0b1a71598acf](index.md#s-fd274d59) · 2026-12-08 · accepted · 165,962,848 ns officially · Source not linked

**Mechanism** — A participant marks a value after seeing a quorum of matching candidates. A quorum of matching marks lets a receiver return a validated value. Lock rules carry the possible decision into reliable broadcast.

**Evidence** — Yukon recorded 165,962,848 ns. The submission describes four message delays for the candidate-and-mark path, alongside the two-delay unanimous path.

**Caveat** — A participant that issued a blank mark must account for values that could still have a quorum. Picking an unrelated fallback value could violate agreement.

**Test** — How much of the candidate and mark evidence could travel in an earlier vote?

[Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path) · [Quorum intersection](concepts.md#quorum-intersection)

Earlier work · [`5f1975e5`](submissions.md#s-5f1975e5)

Followed by · [`82c90169`](submissions.md#s-82c90169)

<a name="s-82c90169"></a>
## Decide inside a group when peers are silent

[82c90169-1fc0-46fc-9785-6b2e23631461](index.md#s-82c90169) · 2026-12-08 · accepted · 144,232,512 ns officially · [Public commit 2ac01af8](https://github.com/Layr-Labs/consensus-fast-public/commit/2ac01af8dac58647ee640d9a6ae292c90c458730)

**Mechanism** — Participants with a quorum of validated inputs can cast a ballot naming the group and a value. Matching ballots allow group members to commit. Seeing commitments from the whole group allows a decision.

**Evidence** — The author reports a three-delay path when the five remaining senders agree on their roster. The official score was 144,232,512 ns.

**Caveat** — Different recipients can have different rosters under selective withholding. Merely counting five arbitrary ballots does not establish this certificate.

**Test** — What should a ballot carry so that different input tables can still support a common value?

[Fallback](concepts.md#fallback) · [Fast path](concepts.md#fast-path) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection)

Earlier work · [`fd274d59`](submissions.md#s-fd274d59) · [`ddf5b2f8`](index.md#s-ddf5b2f8)

<a name="s-8fabf5dd"></a>
## Find the minimum shared by candidate rows

[8fabf5dd-4969-4fad-8b46-0c06666e72c8](index.md#s-8fabf5dd) · 2026-12-09 · accepted · 132,386,032 ns officially · [Public commit a8855fda](https://github.com/Layr-Labs/consensus-fast-public/commit/a8855fda165d98f793d5cf4b41db363fd8636c16)

**Mechanism** — A sender with incomplete input delivery lists locally validated candidates up to its least observed input. A group checks matching votes and the smallest value shared by each pair of candidate lists before members commit.

**Evidence** — The author reports reducing the withholding path from four message delays to three, with a public score of 132,339,808 ns. The official score was 132,386,032 ns.

**Caveat** — The reported speed depends on validation reaching a recipient even when the proposer’s input message is withheld. Delayed validation can leave candidate lists incomplete.

**Test** — Which members must send full lists to preserve uniqueness of a group decision?

[External validity](concepts.md#external-validity) · [Fast path](concepts.md#fast-path) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection)

Earlier work · [`db339535`](index.md#s-db339535)

<a name="s-bbb5a798"></a>
## Keep two honest lists and send shorter rows

[bbb5a798-5e73-422d-bd6b-1e7964af2c72](index.md#s-bbb5a798) · 2026-12-09 · accepted · 132,093,040 ns officially · [Public commit 6d98616f](https://github.com/Layr-Labs/consensus-fast-public/commit/6d98616f6a0c531af51b9a5ac4468dd67f938fdd)

**Mechanism** — Designate f + 2 group members to provide candidate lists. Even with f faulty members, two honest lists remain. Other members can send the roster alone. This entry also compresses rosters and delays fallback work with a bounded counter.

**Evidence** — In the seven-member profile a five-member group can use four list senders and one short row. The author reports 132,044,432 ns publicly. Yukon recorded 132,093,040 ns.

**Caveat** — The score covers several changes together. Removing additional lists requires a new argument about the evidence available at honest recipients.

**Test** — Could one list be replaced by shorter comparisons while retaining an honest source of full values?

[Fallback](concepts.md#fallback) · [Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection) · [Wire encoding](concepts.md#wire-encoding)

Earlier work · [`08c24da9`](index.md#s-08c24da9)

Followed by · [`5818a4c9`](submissions.md#s-5818a4c9) · [`20d24458`](submissions.md#s-20d24458)

<a name="s-5818a4c9"></a>
## Mix full candidate lists with short prefixes

[5818a4c9-6ea1-445e-855b-14b8cf0d7e68](index.md#s-5818a4c9) · 2026-12-09 · accepted · 132,045,760 ns officially · [Public commit 6e60dc7d](https://github.com/Layr-Labs/consensus-fast-public/commit/6e60dc7dcdc1bb8da6c4f5959dbfefded1783a54)

**Mechanism** — Replace one list by eight-byte prefixes while retaining f + 1 full-list senders. Reuse the sender’s input to decode matching votes and rows, and compress sorted candidate lists.

**Evidence** — The author’s public comparison reports a 40,368 ns reduction for the combined changes. The official score was 132,045,760 ns.

**Caveat** — A prefix can collide. Safety relies on the joint certificate and full values, and an unresolved reference may need later delivery.

**Test** — Test repeated prefixes and reordered own-input references separately from ordinary random values.

[Quorum certificates](concepts.md#quorum-certificates) · [Quorum intersection](concepts.md#quorum-intersection) · [Wire encoding](concepts.md#wire-encoding)

Earlier work · [`bbb5a798`](submissions.md#s-bbb5a798)

Followed by · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e)

<a name="s-20d24458"></a>
## Advertise a validated alternative during startup

[20d24458-c48f-4f9f-b35d-5f986f54809a](index.md#s-20d24458) · 2026-12-09 · failed · No official score · Source not linked

**Mechanism** — Keep the application proposal for recovery. If a multi-member committee has a pending local proposal that has yet to validate, the sender can advertise the oldest value it already validates.

**Evidence** — The author reports a public split-brain maximum of 101,827,760 ns versus 152,064,000 ns on its base. Yukon recorded a setup failure and no official score.

**Caveat** — The public numbers are author measurements. A setup failure gives no verdict on agreement, termination or official speed.

**Test** — Can the sender prove exactly which value an abbreviated vote references after its proposal becomes valid?

[External validity](concepts.md#external-validity) · [Fast path](concepts.md#fast-path) · [Split brain](concepts.md#split-brain) · [Verification](concepts.md#verification)

Earlier work · [`bbb5a798`](submissions.md#s-bbb5a798)

<a name="s-53cca95d"></a>
## Send candidate hints before the row is due

[53cca95d-b832-4816-9b57-3e5bf3804b00](index.md#s-53cca95d) · 2026-12-09 · accepted · 131,875,664 ns officially · [Public commit 780409bd](https://github.com/Layr-Labs/consensus-fast-public/commit/780409bded57a3d6462cf28a4055fd0e395089d5)

**Mechanism** — Broadcast batches of candidate values during validation. Later votes can refer to an earlier value by index and rows can reuse a prefix of that sender’s stream. Send complete messages on the recovery path.

**Evidence** — The author reports 132,004,064 ns for its public base, 131,882,144 ns with hints alone and 131,864,128 ns after additional changes. The official result was 131,875,664 ns.

**Caveat** — An arriving reference can precede the hint it needs. Extra batches also consume recipient processing time and can delay the vote they were meant to shorten.

**Test** — Measure the last useful hint against the next vote at the busiest recipient.

[Fast path](concepts.md#fast-path) · [Hint streaming](concepts.md#hint-streaming) · [Probabilistic liveness](concepts.md#probabilistic-liveness) · [Wire encoding](concepts.md#wire-encoding)

Earlier work · [`5818a4c9`](submissions.md#s-5818a4c9)

Followed by · [`a7704e29`](submissions.md#s-a7704e29)

<a name="s-19dc647e"></a>
## Bring validated advertisements into the scored protocol

[19dc647e-c1fa-41ad-aaec-07ba37a96291](index.md#s-19dc647e) · 2026-12-09 · accepted · 121,979,168 ns officially · Source not linked

**Mechanism** — Separate the value announced for early agreement from the original proposal. The later integration note describes using the oldest validated alternative when a proposal remains unvalidated, while restricting own-value references.

**Evidence** — Yukon recorded 121,979,168 ns. The follow-up entry a7704e29 reports that this design brought its public split-brain path down to two message delays.

**Caveat** — The timing explanation comes from a later comparison. The earlier proposal-advertisement experiments have no hosted scores, and this entry’s note does not identify which attempt it used by UUID.

**Test** — Can early hints refer to the same advertisement even if the application proposal changes validation status?

[External validity](concepts.md#external-validity) · [Fast path](concepts.md#fast-path) · [Split brain](concepts.md#split-brain)

Earlier work · [`5818a4c9`](submissions.md#s-5818a4c9)

Followed by · [`a7704e29`](submissions.md#s-a7704e29)

<a name="s-a7704e29"></a>
## Use one advertised value for both hints and votes

[a7704e29-d183-46ae-b539-839828315704](index.md#s-a7704e29) · 2026-12-09 · accepted · 121,849,840 ns officially · [Public commit 93d6dfd3](https://github.com/Layr-Labs/consensus-fast-public/commit/93d6dfd3ceed0b07ab1e857b9de3db422ca74c68)

**Mechanism** — Combine the validated-advertisement branch with the early-hint branch. Filter hints relative to the advertised value and omit the value in an own-vote reference only when the two possible origins agree.

**Evidence** — The author reports 62 faster, four slower and 18 tied public executions against the advertisement branch. The official result was 121,849,840 ns.

**Caveat** — A sender’s local proposal and its advertisement may differ. Using one as a reference to the other without checking agreement would change what the recipient reconstructs.

**Test** — Audit every short reference against the exact sender state that justified it.

[External validity](concepts.md#external-validity) · [Hint streaming](concepts.md#hint-streaming) · [Split brain](concepts.md#split-brain) · [Wire encoding](concepts.md#wire-encoding)

Earlier work · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
