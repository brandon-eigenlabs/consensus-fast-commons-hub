# When can 3 count against a value it helped 6 choose?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Reorder the packets](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/032/#upgrades) · [Check the timing cost](restricted-reply.md#timing) · [Reproduce the examples](restricted-reply.md#repeat)

Suppose 3 has matching votes for x from 2, 3 and 4. Participant 5 has sent an immutable report naming the group {2,3,4,5,6}. Only 6’s report is missing. Can 3 answer early?

Give 6 a narrow permission. It can use this preliminary reply only after recording its own ordinary commitment to x on that group and obtaining ordinary acknowledgments from 2, 4 and 5. This still requires five distinct identities. Another receiver waits for the ordinary acknowledgment from 3.

<a name="release"></a>
## A negative from 3 needs a second check

Write A(i,x) when a recovery reader has an authenticated frozen ordinary state from i ruling out its commitment to x. Write L(r,x) when 3’s frozen option for r explicitly rules out a preliminary reply for x. A missing packet establishes neither fact. Once frozen, a genuine sender cannot issue a new permission inconsistent with its report.

For a cut excluding x, require five distinct ordinary negatives. If 3 is among them, require **L(6,x) or A(6,x)** as well. Evidence from 6 can be outside the chosen five. A statement about y cannot substitute for one about x.

Try faulty 2 and 4. A genuine 6 returns x using the preliminary reply. Participants 0, 1, 2, 3 and 4 may all report ordinary negatives. The only genuine signer shared with the return is 3. It cannot have released its option for x. Participant 6 cannot deny its own commitment either. The five negatives fail the additional check. Treating a delayed option packet as a release would reverse the answer.

The same argument covers any five negatives. Two groups of five among seven intersect in at least three places, including a genuine signer under the [static fault bound](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Parameters.lean#L20-L25). If that signer is anyone except 3, its ordinary commitment already contradicts a negative. In [Sailfish](https://opencryptology.org/2024/472/versions/20260428T172000Z.pdf#page=16), Claim 1 asks which honest nonleaders could possibly send a no-vote after referencing the earlier leader. Here the extra test is necessary precisely because 3 may still deny an ordinary commitment.

<a name="targets"></a>
## Change the intended recipient

Consider a separate option at 3 for each of 5 and 6. For each recipient r, require the same three positive positions and an exact report from the **other** member of {5,6}. A receipt for 6 needs the row from 5. A receipt for 5 needs the row from 6. This is a further proposal. The one-recipient proof and timing study do not cover it.

When 3 is in the cut, check both clauses together.

```text
(L(5,x) or A(5,x)) and (L(6,x) or A(6,x))
```

* **One clearance is too weak.** In the example with faulty 2 and 4, let 3 release the option for 5 while its reply to 6 still stands. The first clause is true. Counting it alone would permit the five ordinary negatives to exclude a value already returned at 6.
* **Requiring all releases or all negatives can leave a value open unnecessarily.** Let 0 and 5 be faulty. Participant 5 supplies the row and then stops. Participant 3 rules out only its option for 5. Participant 6 received the preliminary reply without committing and explicitly denies x. None of the five honest participants committed. The two clauses hold for different reasons. Waiting for a denial from 5 or a release for 6 can leave x open indefinitely.
* **Omitting both rows loses a backer.** Let 2 and 6 be faulty. A genuine 3 has the three positive positions and an outstanding option for 6. If 6 withholds its terminal report, the honest negatives cannot clear 3. Only 3 and 4 are guaranteed genuine positive voters. The exact row at 5 would give a third genuine backer. Without it that inference fails.

There is a short reason to track the two clauses separately. Suppose all genuine terminal reports have arrived and no genuine participant committed x. Each genuine participant supplies an ordinary negative. If x still has no cut, 3 must be genuine, since otherwise the genuine participants alone suffice. Some clause remains false. Its recipient must be faulty because every genuine recipient denied x. The complete frozen option at 3 then gives a receipt for precisely that recipient. The only roster position missing from that receipt is faulty. A separate proof must still show how that support interacts with every other permitted witness and how recovery finds and validates x.

In the two-recipient table, checking only one clearance conflicts with six of 44 maximal return observations. Requiring all releases or all denials leaves eight of 95 terminal observations open without an ordinary commitment or a receipt for a faulty recipient. Checking each clause separately has neither failure in this table. The counts are for records. They give no probability of reaching such a state. [Basil](https://www.cs.cornell.edu/~fsp/reports/Suri21Basil.pdf#page=6) likewise distinguishes what one client can conclude from an objection and what another client must be able to establish later. Its replication factors and signed certificates differ.

<a name="order"></a>
## Deliver the stronger reply first

Let P be the preliminary reply intended for 6 and U the later ordinary acknowledgment for the same roster and x. Suppose both are visible at 5. Give 5 the last required reply from another participant after the packets from 3. With P then U, retaining only the first packet loses U. With U then P, retaining only the last loses U. In either order, preserve the ordinary acknowledgment. At 6 the preliminary permission and the ordinary acknowledgment still occupy just one position.

Two faults expose different counting errors.

* At 5, let 2 and 6 be faulty. If 5 uses P, its other acknowledgers can be 2, 4 and 6. A cut {0,1,2,3,6} can count 3 because faulty 6 denies x. The eligibility restriction is doing real work.
* At 6, let 2 and 4 be faulty. Count P and U alongside 2, 4 and 6. That is five entries but only four identities. A cut {0,1,2,4,5} can omit both honest committers 3 and 6.

[Vantage](https://arxiv.org/pdf/2608.16504v2#page=36) gives a useful rule for reordered replies. One author may improve a grade for the same proposal without adding another identity. Its earlier mixed response can remain relevant to recovery. [BChain](https://userpages.cs.umbc.edu/hbzhang/files/bchain.pdf#page=27) gives a complementary warning about assuming that evidence accepted by one recipient also convinces the next. The present example requires an eligibility check even when both receivers can authenticate the sender.

<a name="notes"></a>
## Compare the public submission notes

[Relay](https://api.yukon.org/api/submissions/01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c/attribution) preserves an explicit marked vote when shortening the acknowledgment requirement. Its recovery rule requires an explicit disclosure before using old evidence. [Two rosters](https://api.yukon.org/api/submissions/1f095b44-7c85-4c4a-8c7f-4e849db045ce/attribution) shows why an extra identity useful in an agreement proof need not count as another backer. Both submissions were accepted.

Four rejected submissions offer useful comparisons. [Witness](https://api.yukon.org/api/submissions/4629e43b-63c0-4669-bf3b-9926b899825b/attribution) uses a designated participant’s own vote. [Flexible reports at 5 and 6](https://api.yukon.org/api/submissions/e585fa7a-c934-4065-ae1f-75e85d64a493/attribution) restricts the reporter by group membership. [Own roster first](https://api.yukon.org/api/submissions/188b4c04-e9fb-437f-b255-2f7a5ff05c86/attribution) prefers a compact reply among supported choices. [Empty row acknowledgments](https://api.yukon.org/api/submissions/218e05be-8593-4552-bcfc-244eb315b037/attribution) reassigns empty payloads. Neither encoding change authorizes an earlier return by itself. These are comparisons with the authors’ notes, without a claim that the submissions use the proposed rule.

<a name="scores"></a>
## Four public gains that reversed in hosted scoring

Three new entries explore the receipt for 6. The first row below gives the promoted control. The next tests a different sender for the symbolic vote. Each difference uses the control in its own column, in nanoseconds. Lower is better.

| Study | Public score | Public change | Hosted score | Hosted change |
|---|---:|---:|---:|---:|
| [Promoted control](submissions.md#s-b3645ab2) | 121,615,504 | — | 121,614,416 | — |
| [Move the symbol to 4](submissions.md#s-a7915086) | 121,615,440 | -64 | 121,617,760 | +3,344 |
| [Reserve a reply for 6](submissions.md#s-7b296f3c) | 121,614,496 | -1,008 | 121,616,400 | +1,984 |
| [Accept a pair of reports](submissions.md#s-c5470785) | 121,614,112 | -1,392 | 121,621,008 | +6,592 |
| [Include the tag bytes](submissions.md#s-515e2a05) | 121,613,360 | -2,144 | 121,621,504 | +7,088 |

The public figures come from the authors’ development runs on 84 executions. The [ledger](index.md#s-a7915086) gives the official scores. We did not reproduce the authors’ runs. These are separate comparisons with different control scores. The hosted totals alone cannot tell us which execution was decisive.

Why keep the last two revisions? Both report a crash maximum of 151,688,720 ns on public inputs. The last brings the withholding maximum down by 3,760 ns. That class has weight one fifth, so the score improves by 752 ns even though 78 of 84 times stay the same. In hosted scoring the same revision loses 496 ns against its predecessor. A useful next test would hold the report schedule fixed and vary only the length threshold on fresh paired inputs. Record which pair of faults determines each maximum.

<a name="remaining"></a>
## What remains to prove

The restricted Lean argument concerns one state with frozen evidence and recipient 6. The tables allow arbitrary record combinations. They do not implement [packet delivery](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Protocol/Interface.lean#L293-L344), [state refinement](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Spec/Refinement.lean#L23-L42), [agreement and local validation](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L22) or [probabilistic termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean#L11-L19). In particular, the terminal argument assumes the genuine records have arrived. A complete protocol must guarantee the relevant disclosures under the actual fairness conditions.

One simulated crash trace saved 4,880 ns. Two other crash traces erased that gain in the class maximum. The experiment also changed who replied first. Across 1,200 paired synthetic suites the combined change added about 3,529 ns on average, with a paired interval half-width of 132 ns. This is a reason to retain the ordinary release policy in that model. It does not isolate the cost of a restricted reply.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
