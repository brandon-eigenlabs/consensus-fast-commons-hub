# How many backup voters can change sides?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Consider seven participants with at most two fixed Byzantine identities. The rules below are research proposals separate from [the evaluated protocol](experiments-scoring.md#part-settlement). An honest reporter either casts an ordinary positive P(y), a backup report L(x), or a separate roster-bound row. Its report is immutable. A switch means that a participant who sent L(x) acknowledges y after receiving suitable evidence. It keeps the original L(x) report.

The question has two parts. Can two genuine senders commit to different values? If commitments are only tentative, can a delayed participant still recover after another participant returns? A direct intersection argument can answer the first question and leave the second open.

[Inspect the support pairs](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/011/#switches) or use the [standalone data and Python check](COMMONS.md#file-switches.json).

## One backup voter

Let a backup roster consist of five participants excluding 0. Require all five L(x), or four L(x) with a single eligible flexible stub. A switch on another such roster requires four ordinary P(y) and one L of any value.

Any two of these rosters overlap in at least four identities, including two honest. In a comparison involving a switch, one genuine common member lies outside its sole L position. Its ordinary positive determines y, or contradicts a backup certificate that requires a row. In a comparison between two backup certificates, a common honest member other than the first designated stub sender has a fixed L(x). That member cannot also be a flexible stub, so both values agree.

In comparisons with older ordinary certificates, a genuine L has a separate empty roster label. No ordinary certificate can credit it as a positive, as a nonempty roster-bound row or as a flexible stub. If a genuine shared flexible stub is the only apparent overlap with a standard certificate, the stub’s checked family supplies three additional common identities after removing that stub. At least one is honest, and a second genuine stub for the same roster is forbidden. This uses the ordinary rule requiring the full credited roster in its support whenever the designated stub is essential.

An empty-label L(x) carries the full list [x], hence an honest backup report supplies a validated value. For a switch, four ordinary positives contain at least two genuine votes. Both certificates give five backers under the existing recovery rule, which counts a row as backing either value. An acknowledgment carrying only a roster can contribute to the acknowledgment quorum. The receiver can bind that quorum to its own genuine local commitment using the agreement proof for all commitment types.

### Scope of the local proof experiment

The local verifier replayed 7,959 Lean declarations for a branch extending [Bridge](experiments-scoring.md#part-settlement) with the one-switch receiving rule. Its submission source digest was `dc9a15915cc0810eb829fdf93583a160959bf2577ae88f35016b12a978d6ead5`. That version retained the earlier sender. The check covers the new receiving code, invariants and recovery in that version. It leaves open whether an honest sender can usefully and promptly generate the new reports. We have no official timing result for it.

## Two unrestricted switches

Let X = {1, 2, 3, 4, 5} and Y = {1, 2, 3, 4, 6}. Suppose 3 and 4 are faulty. Participants 1, 2 and 5 report L(x), and 6 reports P(y), with x different from y. The faulty pair supplies L(x) to 5 and P(y) to 1 and 2. Now 5 has all five L(x) reports in X. Each of 1 and 2 can make an unrestricted double switch in Y using the same two L(x) reports and three ordinary P(y).

This already violates the stronger invariant that genuine commitments are unique. By itself it does not show two completed decisions. Requiring the eventual decision to have three ordinary acknowledgments and two tentative ones creates a further recovery problem.

## A delayed recovery witness

The [model checks](wave-assumptions.md) describe what can be replayed across different executions. A participant can be honest in one and Byzantine in another. Within any one execution the faulty identities stay fixed.

Consider these two proposed completion rules.

* X may return x after five L(x) reports and five matching acknowledgments from X.
* Y may return y after two tentative acknowledgments from 1 and 2 and three ordinary acknowledgments from 3, 4 and 6. The ordinary acknowledgers may use a separate support {0, 3, 4, 5, 6} of five matching P(y). The tentative acknowledgers need the initial reports in Y, with no later confirmation from 0 or 5.

Assume compatible initial sends, locally supported choices, valid x and y, and a fair continuation with a finite supported return in Middle. In particular the independent openings from 3 and 4 must be compatible with either kind of subsequent report. Participants 1, 2, 5 and 6 can send their reports without first learning whether 3 and 4 will report P(y) or L(x). Initial advertisements can be delayed independently of later deliveries in the abstract schedule. The [model checks](model.md) give the oracle and fairness assumptions.

| Execution | Faults | Required prefix |
| --- | --- | --- |
| Middle | 3, 4 | Honest 0 and 6 report P(y). Honest 1, 2 and 5 report L(x). Give 1 and 2 the P(y) reports from 3, 4 and 6. Give 5 the L(x) reports from 1 through 5. |
| Left | 5, 6 | Honest 3 and 4 report P(y), see five ordinary positives from {0, 3, 4, 5, 6}, and acknowledge y. The faulty 6 supplies the third ordinary acknowledgment. Honest 1 and 2 supply their two tentative acknowledgments for Y. |
| Right | 1, 2 | Honest 3 and 4 report L(x) along with 5. The faulty 1 and 2 supply L(x) and acknowledgments for X to 3 and 4. Honest 5 supplies its acknowledgment for X. |

In Middle, 3 and 4 send the indicated reports only to the recipients who require them, then stop. Let 1 and 2 issue their tentative acknowledgments, and let 5 commit x. Continue to a supported finite return v at 0. In Left the faulty 5 and 6 reproduce their Middle histories toward 0, 1 and 2. The genuine 3 and 4 have already supplied the needed reports to 1 and 2. Delay their remaining traffic to 0, 1 and 2 through v. Participant 3 can return y. In Right the faulty 1 and 2 imitate Middle toward 0, 5 and 6. The genuine 3 and 4 supply L(x) to 5, while their further traffic to 0, 5 and 6 is delayed through v. Participant 3 can return x. Agreement in the two separate executions would force x = v = y.

This argument assumes that the two tentative acknowledgers in Left can be used without hearing any further message that depends on y from 0 or 5. It allows the ordinary acknowledgments in Y to name their exact supporting roster. It does not apply when the protocol requires another check that prevents one of the specified local histories.

## A compatible restriction

Distinguish L₁(x) and L₂(x) immutably. A normal backup may use L₁ when 0 is absent. Any backup using L₂ must have the exact roster {2, 3, 4, 5, 6}. Allow a single L₁ switch when 0 is absent, a single L₂ switch when 1 is absent, and two L₂ switches only on that exact roster.

If two rosters share a genuine switching L, both omit the same identity dictated by its label. They therefore have a second honest common member. That suffices when one certificate is a single switch. If a backup and a double switch share a genuine L₂, or if two double switches do, the rosters coincide. At least three members are honest, so one genuine ordinary vote lies outside the double switch’s two L₂ positions. The vote fixes the value in the other certificate or rules out the all-row backup. The label needs to be authenticated and recoverable. A local guess about which participant was missing cannot substitute for it.

<a name="switch-recovery"></a>
## Four ordinary positives without a separate backup label

A different construction keeps the switch signer’s own positive x. It can acknowledge y on four other genuine-or-faulty positive reports in a five-member support omitting 0. With no further checks, take {1, 2, 3, 4, 5} switching at 1 and {0, 1, 2, 3, 6} supporting x. Faulty 2 and 3 equivocate. Genuine 1 votes x, while 4 and 5 vote y. Genuine 0 and 6 vote x. Both certificates are possible at the evidence level.

One sufficient additional restriction binds at least three of the four y votes to the exact advertisement by 0. Each marked honest voter endorses the advertisement it actually received. If 0 is honest, it advertises a unique value and can be counted in an ordinary competing support only through its positive for that same value.

* When 0 is honest, every switch value equals that advertisement. An ordinary competing support containing 0 agrees directly. A support omitting 0 shares two genuine reporters with the switch, hence at least one ordinary positive.
* When 0 is faulty, at most one other identity is faulty. Any competing ordinary support shares at least two genuine reporters with the switch. Two switch supports both omit 0 and share at least three genuine identities, leaving one outside their two switching positions.

This addresses commitment agreement. Recovery also needs three genuine backers. Count a switch issuer’s actual full commitment to y in addition to ordinary votes and rows. When an honest switch issuer’s original vote was different, its eventual full state supplies the missing honest backer. A genuine full commitment always has an honest vote or row witness for its value. Never infer that the issuer committed x merely from its old positive x plus a roster-only acknowledgment. A matching value-bound acknowledgment, a full state or the recipient’s own genuine commitment can establish that link.

## Reproduce the finite checks

Download [switches.json](COMMONS.md#file-switches.json). The `source` field contains the enumerator. Check its SHA-256 against `sha256` and review the source before running it locally with Python 3. Compare the result with `output`. The program considers all two-fault assignments. It counts unordered pairs of distinct support descriptions, allowing a flexible stub to agree with another stub even without checking their family. It also checks the raw-report dependencies of the three histories above. These finite checks treat signatures, receipt and reports as abstract claims. They do not execute the candidate or establish reachability in Lean.


| Rule | Different support descriptions | Pairs with a fixed fault set | Potential conflicts |
|---|---:|---:|---:|
| One switch | 42 | 18,081 | 0 |
| Unrestricted second switch | 102 | 108,171 | 378 |
| Two labels and a fixed roster | 128 | 170,688 | 0 |

For each row with m descriptions, the middle count is 21 × m × (m − 1) / 2. The 378 conflicts comprise 288 backup versus double switch and 90 double switch versus double switch. These counts concern support descriptions. They do not measure the frequency of a reachable execution or include general asynchronous recovery.

**Continue** · [Try the paired-support view](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/011/#switches) · [What a recovery witness must show](leads.md#switch-witness) · [Compare quorum systems](papers.md#probabilistic-quorums)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
