# How much can an acknowledgment tell us?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

[Try the three replies](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/023/#relay) or follow [the proof for any switcher](three-relays.md#general).

A participant can acknowledge a commitment and, by choosing a particular encoding, also reveal something about what it heard. The receiver has to account for every honest way the same bytes could have been sent.

[An earlier submission with empty acknowledgments](submissions.md#s-dd0de7e3) uses a prior report to recover the value. [Strict](submissions.md#s-36d15460) permits a voter to switch, so an acknowledgment naming a group can concern a different value from the original positive. [Witness](submissions.md#s-4629e43b) lets a designated voter use its own vote to check a report. Another participant receiving a copy of that report lacks the same local premise.

<a name="sender"></a>
## Which branch sent the reply?

Consider a receiver that voted for y and then committed to x. It has four explicit positive votes for x with corresponding marks, from the four other followers outside 0 and 1. Three of those followers have sent compact acknowledgments. For one such sender j, assume j is honest and work through the possible explanations.

1. An honest sender with a matching row can use the compact acknowledgment. Its row requires a blank vote. The receiver’s actual positive from j excludes this explanation.
2. An honest voter with a matching positive can use the compact acknowledgment. The extra check for marked followers would be vacuous at an unmarked voter. The receiver’s mark from j excludes that possibility.
3. A marked follower can use this form with its matching vote only after receiving 0’s explicit positive for x and either a mark or a deferred endorsement from 1.

The receiver has evidence that **at least one** of the three met those checks. It may be unable to say which one. [Count the possible honest witnesses](relay-facts.md) under the additional hypothesis that a slower participant can rule out the commitment. This hypothesis forces 0 and 1 honest in the example. Only then can the proof use a common primary advertisement to interpret 1’s endorsement. The final recovery argument must still prevent the receiver’s original y vote from being counted after its switch.

<a name="readings"></a>
## Four ways to check the argument

[Halpern and Zuck, Theorems 3.2 and 3.3](https://www.cs.cornell.edu/info/people/halpern/papers/little_knowledge.pdf#page=13) compare an index with a parity bit. The parity proof needs preserved message order. Try the opposite delivery order here. If the acknowledgment arrives first, the receiver can record it and wait for the mark and matching vote. The proof needs those observations together before return.

[Bonomi and coauthors, Algorithm 3](https://arxiv.org/pdf/2104.03673v2#page=7) combine a forwarded ECHO with a new READY. The recipient maintains distinct path evidence for the two roles. In our example there is no separately transferable vote from 0 inside the acknowledgment. The reasoning about 0 depends on the honest sender’s local test and a further argument about faults.

[Fagin and coauthors, Example 4.1](https://www.cs.cornell.edu/home/halpern/papers/kbp.pdf#page=15) show how a guard about a future action can permit both immediate action and indefinite waiting. A practical test should name facts already present at send time. Its safety proof should say what follows from success. A separate progress proof should cover executions in which the test never succeeds.

[Van der Meyden, §8](https://link.springer.com/content/pdf/10.1007/s00446-026-00514-1.pdf#page=18) gives an example where deciding early replaces a useful report with a heartbeat. The model uses synchronous rounds and sending omissions. For the asynchronous switch rule, [trace the full disclosure after a fast return](leads.md#send-after-return). A slower participant can use an earlier raw vote only with a definitive disclosure of no commitment. A disclosure of a commitment supplies its own value. A message that never arrives supplies neither.

<a name="proof"></a>
## Read the executable checks

In the three-relay design, `Fast.fix` has two ways to send a compact acknowledgment. `Fast.relayReady` controls the positive-vote branch. On the receiving side, `Fast.relay` tests the marks and votes again alongside the acknowledgment set. `step_relay_positive` preserves the sender’s evidence through later steps. `relay_anchor` and `relay_votes` make the conditional argument in the presence of a contrary recovery witness. `das_cand_of_relay` rules out a competing honest candidate.

For the slower participant, `Node.setReturned` changes the returned flag. The implementation’s send transition still calls `Node.fastSend`. After the round-zero fallback output is available, `Fast.fix` can send a full state for an earlier commitment whose disclosure is still pending. In `phase_lock`, the proof uses the message invariants from `groupNet_of_valid`, the delivery premise and preservation of received states to establish `hss`. That gives `das_candInput_ne_none` its full-state premise for every honest participant.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
