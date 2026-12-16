# Testing an acknowledgment shortcut across two active cliques

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Assume the [two-wave argument's model](two-waves.md) with one more exchange. A third-wave message may use second-wave inputs. The final observer can combine all three waves. A third-wave receipt cannot influence another remote packet on the way to this observer within the same budget.

This is a conditional comparison between two successful transcripts. It identifies when saving the processing of one remote message conflicts with the requirement that other active cliques also finish quickly. It does not establish a universal lower bound of four named ACKs in arbitrary protocols.

## The missing sender

Take the seven identities k, h, a, b, s, c, d. Consider the following two reference profiles.

| Profile | Active | Silent | Necessary premise |
| --- | --- | --- | --- |
| P | k, h, a, b, s | c, d | k returns x by wave three. No third-wave contribution from a is needed. |
| Q | k, h, c, d, s | a, b | k returns y by wave three. All remote contributions are allowed. |

The initial histories of **k, h and s** match across P and Q. The other parties' inputs and every later validation batch may differ. In P the condition on a is causal. No message used by k from a may require a to have processed second-wave messages. A first- or second-wave message from a may still be relayed by another actor in a third-wave packet. The rule can depend on arbitrary message contents, ranks or sender rosters.

The two profiles must give k the same result. The following construction explains why.

1. In M, let k and h be faulty. Deliver their common first-wave messages where needed. Honest a and b run the P first and second waves. Honest s, c and d run the Q first and second waves. The same first wave from s is available on both sides. Delay all cross traffic inconsistent with these local prefixes. Faulty k and h send their Q second waves only to s. Let s process the second-wave messages from k, h, c and d as in Q and generate all its third-wave contributions to k. No other honest party needs a second-wave packet from k or h. Now k and h are silent. Continue fairly among a, b, s, c and d through a finite supported return v at a.
2. In X the faults are b and s. Toward a, c and d, these two reproduce their M histories. Toward k and h they play the P clique. Honest a supplies its P first and second waves. This suffices for honest h to generate a P third wave and for k to return x. In particular h cannot require a third-wave packet from a to send a third-wave contribution to k. Withhold P traffic from k and h to a, c and d beyond the common first wave. Only s, now faulty, received the additional Q packets from k and h in M. Thus a again returns v. Agreement gives v = x.
3. In Y the faults are c and d. They play Q toward k and h and replay M to a, b and s. Honest s has its entire Q transcript through its relevant third sends, including the Q second waves from k and h. Delay all additional messages from k and h to a, b and s through a's M return. Delay a and b's traffic to k and h until after k returns y. Thus v = y as well.

The common observer a is honest in all three executions. Authentication is respected. Each imitating party speaks in its own name. A missing signed proof of a receipt cannot be manufactured, which is one reason to recheck this argument in a different primitive model.

## Consequences for a proposed schedule

Suppose P's decision value x is from identity j, distinct from the observer k. Pick a as *any* remote participant whose third-wave packet can be omitted. Of the three remaining active identities choose h and s distinct from j. This is possible even if j = a or j is silent. The two inactive parties become c and d. In Q keep k, h and s's initial inputs and first-wave behavior fixed while replacing all other data so x is never validated at k before its early decision.

If such a Q always completes in three waves, its result must both equal x by the construction and differ from x by local validity. Therefore an all-profile three-wave guarantee is inconsistent with this P shortcut. An experiment can escape this conclusion by taking longer in the corresponding Q profiles, by having additional evidence outside the model, or by restricting the fast branch to special inputs. The unconditional claim that every speedup needs exactly four syntactically named acknowledgments would go too far.

A modest strengthening permits a to depend on b's P second wave. In M, b can generate that packet from its P first-wave history. In X, faulty b can reproduce it at a. In Y, honest b can reproduce its M history because it saw only the common first wave from k, h and s before sending. The critical omissions at a are second-wave dependencies from **k, h and s**. Apply this stronger test only when the same h and s can also be chosen to avoid j.

## A check within a single clique

For fixed A, let H = {k, h} and let T = A excluding H. For each i in T, record the set C(i) consisting of i and all T origins of second-wave messages i processed before its last relevant send. Use the whole prefix, including messages the implementation might have ignored. If it sent nothing relevant, take C(i) = {i}.

For two successful profiles sharing T's first wave, suppose C(a) in P and C(c) in Q are disjoint. Repeat the [middle execution](two-waves.md) with k and h faulty. Prepare the P first and second waves at every member of C(a) and the Q waves at every member of C(c). Give a the P second packets it needs, including any from k and h. Give c the Q packets it needs. Since the two sets are disjoint no honest middle sender owes two different second waves. In X the two identities in T other than a are faulty. In Y the two identities in T other than c are faulty. The two parties outside A remain honest in both. One of them is a common returning observer. This forces the outputs to coincide.

In particular, a pattern with C(c) = {c} and c outside C(a) cannot select a fresh unrestricted value while all other initial histories vary. On a three-element T, there are six ordered choices of such a pair. A sole collector that saw all reports leaves the two noncollectors with disjoint singleton sets. Two relays who both respond after hearing the third T voter pass this necessary pairwise test. The different-clique test above can still rule out the missing third contributor if the alternative clique must also finish quickly.

## How to use the tests

Trace every remote send that influences k before a proposed return. Include indirect paths and evidence from ordinary votes, compact references, hint chunks and implicit acknowledgments. When dropping one receiver handler, identify the exact packet whose evidence is no longer present. Check whether the new path really removes its third-wave information or carries it elsewhere. Then test which compatible alternative active set would have to take the slow path. A trade that saves one handler but adds a fourth network delay to another required case may increase the worst completion time.


See also [a four-acknowledgement example](experiments-recovery.md#part-evidence), [the last-sender test](leads.md#last-sender), and the distinction between [signature evidence](papers.md#hydrozoan) and [direct observations](concepts.md#recovery-evidence).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
