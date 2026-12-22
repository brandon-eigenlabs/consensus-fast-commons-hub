# Can three hidden votes leave just one candidate?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Change the senders](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/031/#replay) · [See the price of a second symbol](second-reply.md#price) · [Reproduce the counts](second-reply.md#repeat)

A symbol says that its sender voted for a value from the primary. Each recipient still needs a reason to identify that value. [Symbol](https://api.yukon.org/api/submissions/505094bd-b3fb-4253-8398-f8b06f015c7c/attribution) allows one such sender and requires explicit marked votes from the remaining followers. [Two rosters](https://api.yukon.org/api/submissions/1f095b44-7c85-4c4a-8c7f-4e849db045ce/attribution) uses another fact about the sender’s own action. Honest 1 excludes its frozen advertisement when choosing the hidden vote. This fact says nothing about a rival value advertised by 4.

<a name="delete"></a>
## Two possible outcomes

Let 0 be the primary and 6 the observer. In a middle history both are faulty. Let 6 stay silent. The primary tells 1, 2 and 3 about x, and 4 and 5 about y. All five vote for the values they see. A symbolic voter keeps its true vote, sends a symbol and can later restore the value. Its candidate set lists what the symbol could mean. The exercise fixes each honest sender’s set across histories. Every set also contains a private alternative unique to its sender, omitted below.

Try two symbols from 1 and 2. Both sets admit x and y. Ask what 6 could see before the votes are restored.

| Outside history | Faulty pair | Votes at 6 from 3, 4, 5 and 6 | Other advertisement seen at 6 | After deleting advertised rivals |
| --- | --- | --- | --- | --- |
| X | 4, 5 | x, x, x, x | 4 advertises y | x |
| Y | 0, 3 | y, y, y, y | 3 advertises x | y |

In X the primary is honest. In Y the two genuine hidden votes are still x. Each faulty sender imitates the middle history toward the participants who must recover. A detector that trusts the extra advertisement has discarded one explanation on the word of someone who could be faulty. [Kosut and Tong](https://arxiv.org/pdf/0710.4905#page=7) consider the union of the groups that might be honest. [Anilkumar and coauthors](https://arxiv.org/pdf/2503.01522#page=3) ask whether a decoder can recover the desired function or identify a faulty source. Here the two outside pairs are disjoint. Nobody can be named as faulty in both.

<a name="third"></a>
## Add a third symbol

Require exactly one shared candidate **before** deleting anything. This blocks the two-symbol example. Senders 3, 4 and 5 must each be faulty in at least one outside history to give opposite explicit votes at 6. At least one primary must also be faulty. Otherwise a voter honest in both histories would have to cast two different votes while keeping its middle history. There is such a voter because four fault positions cannot cover five reporters. All four positions are now used up. Both symbolic senders must be honest in both histories. Their fixed sets cannot share only x in one and only y in the other.

Now let 3 also send a symbol. In X keep 4 and 5 faulty. In Y change the faulty pair to 0 and 1. Only 4 and 5 must give explicit votes to 6 besides its own. Keep the same actual middle votes as before.

| Sets seen by 6 | Sender 1 | Sender 2 | Sender 3 | Intersection |
| --- | --- | --- | --- | --- |
| X | x | x, y | x, y | x |
| Y | y | x, y | x, y | y |

Faulty 1 changes its set only toward 6. The raw intersection is unique in each history. The other two sets still allow both answers.

For each fixed choice of roles the exercise tries 225 ordered pairs of outside fault sets and 32 binary middle vote vectors. It then varies candidate sets and the sets shown by faulty senders. Two symbols give six compatible rows and no raw singletons on both sides. Three symbols give 120 rows from 72 underlying assignments of votes, sets and faults. Of the 120, 108 allow a unique answer on each side when a faulty explicit advertiser may hide a rival, and 18 do so without any deletion. These are possibilities in the record model. They carry no probabilities.

**Test every pair.** With three symbolic senders, two explicit senders and the primary consume at least three of the four outside fault positions. At least two symbolic senders are honest on both sides. Each of their sets must admit both x and y, so checking every pair blocks this replay. Yet take faulty 0 and 5 in a single history. Let honest 1, 2 and 3 each vote for a different value zᵢ from 0 and present the set {x, zᵢ}. Let 4, 5 and 6 support x. Every pair uniquely admits x, although no honest symbolic sender voted for x. Even the stronger check cannot supply a missing positive vote.

<a name="return"></a>
## What a proof would still require

The same participant 6 sees different evidence in the two outside histories. The common observation belongs to a recovering participant, for example 2. One fixed return v at 2 must be reproducible in both outside histories. Finding one branch where 2 can return x and another where it can return y does not suffice.

[Goren, Moses and Spiegelman](https://arxiv.org/pdf/2011.04719#page=8) compare entire distributions of local histories. For an agreement contradiction one shared finite returning branch can suffice. [Blum and coauthors](https://crypto-test.ethz.ch/publications/files/BKLL20.pdf#page=21) show how to track simulated and genuine sends separately. Their construction uses adaptive corruption. Here each history needs a [fixed faulty pair](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Parameters.lean#L20-L25).

1. Construct a [fair middle trace](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Fairness.lean#L68-L101) and a related abstract trace with all honest proposals and bounded validation spread. Match real return events by [forward simulation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Spec/Refinement.lean#L23-L42).
2. Pick an all-proposed entry of weight w greater than zero. With ε = 1/2, [termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean#L11-L19) gives a finite horizon with at least [w/2 of the descendant mass](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Model/SegmentTrace.lean#L392-L397) on all-returned states. Follow one such positive branch back to the return at 2.
3. Reproduce the required history of 2 in each outside execution. Check each [delivery, local outcome and oracle observation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Protocol/Interface.lean#L293-L344). On that same path 6 must be able to return its early answer before a restoration blocks it. [Agreement](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L22) would force v to equal x in X and y in Y.

Check the same dependency when shortening [a relay](https://api.yukon.org/api/submissions/01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c/attribution). Its switcher may skip 6’s acknowledgment while still needing 6’s direct marked vote. An attempted replay that removes both has lost a required input. The experiment here supplies records only. It establishes neither their reachability nor any timing bound or flaw in a submitted protocol.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
