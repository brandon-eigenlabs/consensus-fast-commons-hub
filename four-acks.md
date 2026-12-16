# Can a five-vote committee skip one acknowledgment?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Suppose a receiver has five matching positive reports. Four of the reporters also acknowledge the full set. The omitted acknowledger d is fixed publicly. The appealing saving is one 40 μs handler at a remote receiver. There is a recovery problem even if each of the four acknowledgments names the exact five reporters.

For seven participants and two static faults, the counting argument below rules out that shortcut on all 15 five-member rosters containing d if every five-member roster without d must also support ordinary three-wave decisions on arbitrary fresh inputs. It covers a single fast receiver other than d. It assumes that the omitted sender supplies no equivalent third-wave evidence.

## Model for the comparison

A first message can depend on the sender’s own proposal, initial validation and local choices. A second message can use first messages and the sender’s later validation deliveries. A third message can use second messages. Within these stages there may be many messages, including references to earlier values. Count causal dependencies across senders. A compressed message proving receipt of another second-wave contribution is a third-wave message regardless of its name.

The proposed fast receiver needs only first and second messages from d. The other participants may provide all three stages. In particular d’s five-set vote may rely on the other four initial advertisements. The comparison assumes a successful history with the two outsiders silent. It permits arbitrary later validation orders and prefix hints. Participants shared by the two histories must be able to reproduce the same first messages. Any other early contributions needed on both sides must be reproducible as well.

The [protocol interface](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Protocol/Interface.lean#L293-L344) permits delaying individual deliveries and lets a faulty identity send different payloads under its own name. Every execution below has its own fixed faulty pair. We assume compatible oracle histories and supported local choices. We also assume a fair extension of each indicated middle prefix through a finite honest return. This last step uses [probabilistic termination](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Liveness.lean) after all honest proposals, under the specified fairness and validation-spread premises. A finite supported return suffices. No deterministic time bound is needed.

## Conflict with seven matching votes

Take d = 3 and the proposed short roster {1, 2, 3, 4, 5}. Participant 1 initially advertises x. If 0’s advertisement y reaches everyone first in another run, all seven can vote y, including participant 1. The initial advertisement need not be a vote. Let x and y be distinct values validated by the relevant receivers.

1. In the middle execution, 4 and 5 are faulty. Give 3 the first advertisements of the short roster, including 1’s advertisement x. Delay 0 and 6 to 3. Let 3 vote x. Give 0, 1, 2 and 6 the unanimous history through their votes for y. In particular 1 can send its initial advertisement before seeing 0. The two faulty participants provide any required initial packets and then stop. Let the other five continue through a supported return v at 0.
2. In the left execution, 1 and 2 are faulty. They reproduce the middle transcript toward 0, 3 and 6 while sending the x reports and acknowledgments to 4 and 5. Honest 3’s x vote is genuine. Delay any further traffic from 4 and 5 to the middle observers. The receiver 4 can obtain five x reports and the four acknowledgments from 1, 2, 4 and 5, including its own. It can return x while 0 returns v.
3. In the right execution, 2 and 3 are faulty. They reproduce the middle transcript toward 0, 1 and 6 and send y votes to 4 and 5. Those two now follow the unanimous history. Delay their later messages to the middle observers. Participant 4 can return y while 0 again returns v.

[Agreement](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L8-L16) gives x = v and y = v. The contradiction uses two decisions at the same receiver in different executions, each compared with the return of 0 in its own execution. It requires that the unanimous voters can issue their votes without seeing 4 or 5’s second-wave choices. A prior requirement that 3 itself endorse 0’s same advertisement would exclude this particular short history.

## Conflict with an ordinary five-vote, five-acknowledgment return

Now give the short path its own primary binding. Let d = 1. The short roster S = {0, 1, 2, 5, 6} votes x on 0’s advertisement. Participant 1 genuinely sees 0’s x advertisement. The ordinary roster B = {2, 3, 4, 5, 6} can return y with 0 and 1 silent. It uses all five acknowledgments. For a concrete example, let 2 initially advertise y, and let all five B members support it when 0 and 1 are absent.

| Execution | Faults | Deliveries before the relevant returns |
| --- | --- | --- |
| Middle | 5, 6 | Give 0 and 1 their short history through 1’s vote. Delay them to 2, 3 and 4. Let 2, 3 and 4 cast their ordinary reports for B. Deliver the ordinary second reports of 5 and 6 only to 2, allowing 2 to acknowledge B. |
| Left | 0, 2 | Replay the middle transcript toward 1, 3 and 4. Give 5 and 6 the S history with x votes from all five and x acknowledgments from 0, 2, 5 and 6. |
| Right | 3, 4 | Replay the middle transcript toward 0, 1 and 2. Give 5 and 6 the B history with genuine acknowledgments from 2, 5 and 6 and the other two from the imitating identities. |

In Middle the faulty participants stop after these sends. Choose a supported return v at 1. In Left, honest 1’s vote suffices and only the now-faulty 2 had received the extra reports from 5 and 6 in Middle. In Right, honest 2 can receive those reports genuinely. Delay all other traffic from 5 and 6 to the relevant middle observers through 1’s return. Participant 5 can return x in Left and y in Right. Again both would have to equal v.

Raw reports at 2, 3 or 4 in this example may be mixed rows if the ordinary branch admits such a history. The proof needs 3 and 4 to generate their reports without first seeing a second-wave message from 5 or 6. A more demanding witness that forces an additional exchange changes the argument.

## How many rosters survive this test?

Let U be the seven participants, N = U ∖ {d}, and S = {d} ∪ A, where A has four members. Suppose k in A can return after four acknowledgments. For any p in N consider the ordinary roster Bₚ = N ∖ {p}. Take an ordinary history on Bₚ that agrees on the initial behavior of A ∩ Bₚ. Pick v in A distinct from k and p, and put H = {k, v}, L = A ∖ H and O = U ∖ S. The pair H need not be contained in Bₚ. The ordinary observer v always belongs to Bₚ.

1. In Middle the faults are H. Participant d follows the short history through its vote. Members of L ∩ Bₚ follow the ordinary history through their third sends to v. Members of O ∩ Bₚ follow it only through their second sends. Any member of L outside Bₚ supplies the first messages required by d. The shared initial behavior makes all those deliveries compatible. H sends ordinary second messages only to L ∩ Bₚ, then stops. Continue through a supported return at d.
2. In Left the faults are L. They supply the short contributions to H and imitate Middle to d and O. Participant d has supplied all its required messages. Anyone in O who needed a message from H in Middle needed only a common initial message. Thus k can finish the short path while d reproduces its middle return.
3. In Right the faults are O. They imitate Middle to d and L and complete the ordinary branch toward v. Members of L ∩ Bₚ have the needed ordinary third-wave histories. If k = p, k is outside Bₚ and supplies d’s required short initial messages only. Otherwise both hidden participants can follow the ordinary history. Delay additional traffic until d’s return.

In particular the comparison works when p is the sole fast observer k. The ordinary completion is observed at a different participant v. The two values must coincide because d has the same return in all three executions.

Let P consist of the p whose ordinary roster Bₚ must finish in three waves for arbitrary fresh inputs. Assume each such roster admits changes to every value outside A ∩ Bₚ while preserving the relevant common first messages. Early validation lists can change everywhere. If the short result x is absent from the common initial inputs, choose a fresh ordinary profile where v has no early validation of x. Agreement forces v to return x, violating [local validity](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/Consensus/Requirements/Safety.lean#L17-L24).

For distinct inputs and nonempty P, the short output must therefore be the input of someone in **A ∖ P**. In particular d’s own fresh input cannot be selected if even one of these ordinary rosters has the stated guarantee. There are 15 choices of A. At most 15 − C(|P|, 4) have any remaining eligible input.

| Number of guaranteed ordinary rosters without d | Maximum short rosters containing d that pass this necessary test |
| --- | --- |
| 0–3 | 15 |
| 4 | 14 |
| 5 | 10 |
| 6 | 0 |

These counts are upper bounds. Passing the test supplies no agreement proof. A short result always bound to a particular primary in A requires that the ordinary roster excluding both d and that primary lack the universal three-wave guarantee. At most ten A contain any one fixed primary.

## Reproduce the finite checks

The [data file](COMMONS.md#file-four-acks.json) contains Python source and reference output as strings. To reproduce, review the `source` field, save its decoded text as `four_ack_witnesses.py` and run `python3 four_ack_witnesses.py` with assertions enabled on Python 3.8 or newer. It uses the standard library. Compare with `output` for both examples, 6,300 choices of d, A, k, p and v, and all 448 pairs of d with a family P.

The checker builds a graph of required sends and deliveries. It gives each action every permitted earlier incoming dependency in the abstract model and verifies that the retained honest observers acquire exactly the same early actions and deliveries on each side. It treats shared first packets as identical by assumption. It separately enumerates the eligible inputs in the counting argument. These checks cover finite identities and causal dependencies. They do not generate concrete protocol traces or establish probabilistic liveness.

## What would change the answer?

A compact, irrevocable third-wave confirmation by d changes the missing-evidence premise. So does a second-stage report by d whose contents already require other participants’ second-stage choices. Counting only the number of packets named ACK would miss both changes. A local return at d after d has enough information to acknowledge is also outside the remote-observer claim.

One can narrow the ordinary family, bind the selected value to shared early information or permit a later return in some rosters. The [scored profile](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/performance-evaluation.md#required-scenarios) uses the worst of all 21 fault pairs in each scenario. Trading a saved handler in one roster for a fourth network delay in another is therefore unattractive. Nothing here proves a numerical bound on those finite runs.

This is a conditional transcript argument. The fair extensions, oracle couplings and simulator-to-specification correspondence have not been proved in Lean. A design using independently verifiable receipts or a different ideal primitive would need its own analysis.


**Continue** · [Test the assumptions](leads.md#four-replies) · [One provisional reply](acknowledgments.md) · [What a delayed observer can know](concepts.md#local-knowledge).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
