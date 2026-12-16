# Recovering a six-vote decision

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

**[Try five reports](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/022/#recover).** A disagreement can justify waiting for another report, even when silence alone would give no reason to expect one. If a receiver saw the primary advertise x and another participant reports an affirmative vote for y, at least one of those two is faulty under the voting rule below. This information can justify waiting for another honest reporter even when the receiver cannot tell which sender was faulty.

This is an exercise about the contents of reports. An earlier quorum may have existed without anyone having returned. A candidate that could explain a prior decision still needs an agreement protocol, proposal evidence and local validation before return.

<a name="scope"></a>
## Assumptions

* Seven participants have fixed identities. At most two are Byzantine. Each message identifies its immediate sender. A claim about another sender needs its own proof.
* A possible prior decision needs six distinct votes for the same value in one slot. Honest voters may vote for at most one value. An affirmative report preserves that vote. An explicit dash rules out a vote from that honest party for the relevant decision. A missing report says nothing.
* The vote must already be fixed or irrevocably ruled out when an honest party reports. A repair that hides a first vote, or a negative report followed by a new vote in the same slot, can invalidate this analysis.
* Any argument about waiting for more reports assumes every honest nonprimary eventually reports, even after a return or an abstention. Network fairness alone cannot make an honest party send a message its code never emits.

<a name="threshold"></a>
## What counts alone establish

Start without a primary restriction. Let q be the number of earlier matching votes and d the number of faults already established among the two identities absent from the five reports. Of q voters at most two are missing. At most 2 − d more can misreport. At least q − 4 + d of the five reports must therefore agree with the old decision. A rival can receive at most 5 − (q − 4 + d) reports.

The bound is exact for this evidence. Assign the two hidden identities to the proposed quorum, allow up to 2 − d visible faults to conceal votes and use matching visible votes for the rest. Any additional matching votes can lie outside the selected quorum. Each row below counts report strings that can explain either value under two different static fault assignments. The alphabet is x, y and an explicit dash. There are 243 strings per cell. The counts are possibilities, with no assumed probability distribution.

| Earlier votes | No established fault outside | One outside | Two outside |
| --- | ---: | ---: | ---: |
| 7 | 0 | 0 | 0 |
| 6 | 50 | 0 | 0 |
| 5 | 180 | 50 | 0 |

A threshold of three separates the earlier value from every rival precisely when d ≥ 7 − q. A fault known to be among the five can still conceal a vote. For example, let 0 through 4 report y, x, x, y, y. A prior x quorum can use 0,1,2,3,5,6 with faults 0,3. A prior y quorum can use 0,1,3,4,5,6 with faults 0,1. Both explain the five reports even if 0 is known faulty. Now take the five reports from 1 through 5, with a known fault at 0. At most one fault can be among these reporters, so three matching reports are necessary for a prior decision. In these two histories, honest 5 supplies the distinguishing vote. Compare [a group omitting the primary](submissions.md#s-36d15460).

<a name="direct"></a>
## A receiver that heard the primary

Now assume honest 0 advertises just one value, and every affirmative vote by an honest nonprimary requires a matching direct advertisement from 0. Let a be a value the receiver actually obtained from 0. A report from someone else about 0 does not supply this premise. Fix q = 6.

1. Gather reports from four distinct nonprimary parties. If none affirm a rival to a, any earlier six-vote decision must equal a. Among the four, at most one could have been outside the old quorum and at most two can lie. At least one genuine old vote must be visible.
2. If any reporter affirms a rival, either 0 or that reporter is faulty. At most one further fault can be outside these five identities. At least one of the two remaining nonprimary parties is honest, so a fifth report will arrive under the reporting assumption.
3. Among five nonprimary reports, take a value with three matches if present. Otherwise retain a as the only possible old value. If 0 is faulty, at most one reporter is faulty and at most one missed the quorum, leaving at least three genuine matches. If 0 is honest, an old value must equal a and at most two reports can support any rival.

This conservative rule can name a value even when no earlier quorum is possible. To check actual possibilities, write r for the number of nonprimary reports, either four or five. Let c(u) count reports for u. Ignoring the observer’s own additional information, take the union of two sets.

* If 0 is faulty, include every u with c(u) ≥ r − 2. One nonprimary can be faulty and one can have missed the old quorum.
* If 0 is honest, include a only when c(a) ≥ r − 3 and at most two affirmative reports differ from a. At most two reporters can have lied and one honest voter can have missed the old quorum.

For sufficiency in this projection, assign the available faults first to incompatible affirmative reports in the honest-primary case. Use any remaining fault budget on nonmatching reports. At most one honest nonvoter then remains. With a faulty primary, any nonmatching report may use the available fault and a second one may be the voter outside the quorum. Fill the unobserved votes with the candidate. Local knowledge about the observer or restrictions on which groups may vote can narrow the set.

| Nonprimary reports | Affirmative values available | No possible prior value | One possible value | Two possible values |
| --- | ---: | ---: | ---: | ---: |
| 4 | 2 | 5 | 58 | 18 |
| 5 | 2 | 71 | 172 | 0 |
| 4 | 3 | 21 | 193 | 42 |
| 5 | 3 | 516 | 508 | 0 |

The direct advertisement is fixed to one available value. A dash is an additional report choice. Every ambiguous four-report string contains an actual disagreement that justifies the wait.

<a name="absent"></a>
## A receiver that never heard the primary

Let honest 5 supply an irrevocable dash and count itself among five nonprimary reports. No direct advertisement reached 5. The other four reports can explain a six-vote decision for u exactly when at least two name u. Necessity follows because 5 missed the quorum, so every other honest participant must have voted for u. For sufficiency choose an honest primary advertising u, classify up to two contrary reporters as faulty and include unseen 6 in the old quorum. The primary’s delivery to 5 can be delayed.

A split of two x and two y is the only ambiguity. This happens for six of the 81 strings over x, y and a dash, or eighteen of the 256 strings with a third affirmative value. If 5 instead knows its own dash and hears from all five *other* nonprimary parties, three matches are necessary and sufficient. Waiting unconditionally for that extra response can prevent progress.

| Execution | Faults | Public reports from 1,2,3,4,5 at receiver 5 | What can be hidden from 5 |
| --- | --- | --- | --- |
| X | 3,4 | x x y y – | Honest 0 advertises x. The two faulty senders also vote x toward 0. All except 5 can supply x to 0. |
| M | 0,6 | x x y y – | Faulty 0 tells 1 and 2 x, tells 3 and 4 y and tells 5 nothing. Neither 0 nor 6 supplies a further report. |
| Y | 1,2 | x x y y – | Honest 0 advertises y. The two faulty senders also vote y toward 0. All except 5 can supply y to 0. |

In M both missing identities can remain silent. No honest reporter is left to wait for. In X, 0 and 6 can be honest and late to 5, as they can in Y. The existence of these three static assignments rules out relying solely on a sixth report or an advertisement from 0 for progress in M.

The stronger replay uses [the earlier six-response argument](six-response.md) with the last two identities exchanged. Assume compatible first sends and supported histories where 0 can already return x in X and y in Y without a response from 5. Arrange the corresponding first-wave histories of 1 and 2 in M as in X, and of 3 and 4 as in Y. Faulty 6 may reproduce any needed independent opening before falling silent. Extend M fairly and take a supported finite return at 5. To replay that prefix in X, faulty 3 and 4 imitate M toward the visible parties and X toward 0. Postpone all extra deliveries from 0 and 6 to the visible parties. Reverse the roles in Y. If these are reachable prefixes, agreement forces the same return at 5 to equal both x and y.

Only the indistinguishability argument uses full histories. The report enumeration alone cannot establish that these prefixes exist. Check the [replay assumptions](wave-assumptions.md) for the actual first sends, local validations, oracle calls, supported random outcomes, any relayed response from 5 and the fair continuation in M. An unforgeable receipt or a restriction that already rules out one old quorum can defeat the replay.

<a name="when-validation-can-be-delayed"></a>
## When validation can be delayed

Assume an honest primary advertises its own proposal and each honest affirmative requires local validation. With a direct advertisement and five nonprimary reports, any possible prior value has a source of eventual validation. Three matching reports include an honest witness. With just two matches for the advertised value, either 0 honestly proposed it or at most one reporter can be faulty.

With four nonprimary reports, the same inference can fail even for a unique candidate.

* **One match for a.** With reports a, –, –, – and direct advertisement a, an earlier decision for a is possible if 0 is honest and two abstentions are false. In another assignment 0 and the sole matching reporter are both faulty. No honest participant need have validated a.
* **Two matches against a.** With reports b, b, –, – and advertisement a, only b can explain a prior quorum. Yet 0 could actually be honest and both b reporters faulty. This assignment permits no prior quorum and may never supply validation of b.

In each example a receiver can wait for either its validation or a fifth nonprimary report. If every apparent source of validation is faulty, both failures are inside the visible group, leaving honest senders outside. If a source is honest, [validation eventually spreads](https://github.com/Layr-Labs/consensus-fast-public/blob/7a4601688c8bc3511b0196e2d10d45011b8b2362/Consensus/Requirements/Inputs.lean#L8-L12). Recompute the candidate set on new evidence. A party without any direct advertisement and a unique twice-reported candidate can similarly wait for the advertisement or validation, provided an honest 0 eventually advertises. The split case still has two possible prior values.

These tests establish only which old decisions a fallback must preserve and when some evidence should arrive. A full protocol must still coordinate when no earlier decision exists, justify proposal membership, require each returning party’s own validation and prove termination under the frozen fairness and probability assumptions.

### Count the exceptions

Fix a direct advertisement x and four nonprimary reports from x, y, z and a dash. Of the 193 strings with exactly one possible earlier value, **64** still admit a history in which that value has no honest source of validation under these premises.

* For x, both 0 and the only reporter of x could be faulty. Its position has four choices. The remaining three reports may have no rival, a single rival in six ways, or one y and one z in six ways. Repeating a rival would also make it a possible prior value. The total is 4 × (1 + 6 + 6) = 52.
* For y or z to lack an honest source, 0 must be honest and the two faulty reporters must both claim the rival. A further rival would contradict honesty and a single x would make x possible too. This leaves two dashes. Two choices of rival and six choices of positions give 12.

These are counts across alternative histories. No history with an actual six-vote quorum can lack an honest vote for its value under this fault bound.


## Try the five reports

[Open the exercise](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/022/#recover). Each row of the first table shows one group that could have cast the earlier votes. An underlined voter is faulty in that row and can tell two parties different things.

1. **No word from 0.** Parties 1 and 2 report x. Parties 3 and 4 report y. Honest 5 knows it did not vote. Both x and y can explain an earlier quorum of six. Select **Late x** to give 6 a vote for x. Only x remains possible. Now return to **Split vote**. If both 0 and 6 are faulty, 5 could wait forever for that extra report.
2. **0 sent x.** Use only a direct advertisement and the editable reports. Leave 6 unknown. Any affirmative y report means either the reporter or 0 is faulty. Of 5 and 6, at least one must be honest. A fifth report follows if all honest parties eventually report. Select **Two y**. Only y can explain a prior quorum, yet both y reporters could be faulty in a history with no such quorum. Waiting solely for y to validate can block.
3. **Counts only.** The reports from 0 through 4 are y, x, x, y, y. A six-vote quorum for x can hide behind faults 0 and 3. A quorum for y can hide behind faults 0 and 1. Knowing that 0 is faulty leaves both possibilities. Select **One fault outside**. With a fault established among 5 and 6, only one of the five reporters could lie. At least three must now match the earlier value.

A dash binds an honest party to having cast no vote. A question mark says nothing about the vote. The exercise counts distinct report patterns and shows one compatible fault assignment per possible value. To turn one into an execution, check [what each participant actually hears](two-flights.md) and [when the receiver can validate](recovery-reading.md).

<a name="repeat"></a>
## Reproduce the counts

The [reading notes](recovery-reading.md) explain which assumptions come from earlier papers. The [two-flight comparison](two-flights.md) gives a separate replay test. The following Python checks need no packages and make no network calls. Leave assertions enabled.

### Five reports alone

Save this block as `counts.py`. Compare `python3 -B counts.py` with [the exact results](COMMONS.md#file-counts.json).


~~~python
"""Static recovery evidence only. Python 3.9+, no network, no protocol execution."""
from itertools import combinations, product
from collections import Counter
import json

PEOPLE=frozenset(range(7))
words=[''.join(w) for w in product('xy-',repeat=5)]
def choose(group,n):
    return [frozenset(s) for s in combinations(sorted(group),n)]
def label(group):
    return ''.join(map(str,sorted(group)))
def check(q,d):
    known=frozenset(range(d))
    responders=tuple(range(d,d+5)) # no known faulty identity is included
    possibilities={v:set() for v in 'xy'}
    # A mask represents the honest old voters who must report their votes.
    masks=set()
    for f in range(3-d):
        for extra in choose(PEOPLE-known,f):
            for votes in choose(PEOPLE,q):
                masks.add(tuple(j for j,i in enumerate(responders) if i in votes-known-extra))
    for w in words:
        for v in 'xy':
            if any(all(w[j]==v for j in mask) for mask in masks):
                possibilities[v].add(w)
    x=possibilities['x']; y=possibilities['y']
    guaranteed=min(w.count('x') for w in x)
    rival=max(w.count('y') for w in x)
    good=[k for k in range(1,6) if all(w.count('x')>=k and w.count('y')<k for w in x)]
    assert guaranteed==q-4+d and rival==5-guaranteed
    assert x=={w for w in words if w.count('x')>=guaranteed}
    assert y=={w for w in words if w.count('y')>=guaranteed}
    assert bool(good)==(3 in good)==(d>=7-q)==(not x&y)
    return dict(old_votes=q,excluded_known_faults=d,minimum_true=guaranteed,maximum_rival=rival,
                separating_thresholds=good,ambiguous_reports=len(x&y),first_ambiguous=min(x&y,default=None))

def witness(v,faults,votes):
    observed="yxxyy"
    assert len(votes)==6 and len(faults)==2 and 0 in faults and not {2,4}&faults
    assert all(observed[i]==v for i in (votes-faults)&set(range(5)))
    return dict(earlier=v,faults=label(faults),earlier_voters=label(votes))
def main():
    cases=[check(7-t,d) for t in range(3) for d in range(3)]
    sample=dict(responders="01234",reports="yxxyy",hypotheses=[
        witness('x',{0,3},{0,1,2,3,5,6}),
        witness('y',{0,1},{0,1,3,4,5,6})])
    return dict(words_per_case=len(words),cases=cases,same_reports=sample)
if __name__=='__main__':print(json.dumps(main(),indent=2))
~~~

### Direct and missing advertisements

Save this block as `primary.py`. Compare `python3 -B primary.py` with [the second table of results](COMMONS.md#file-primary.json). This check includes possible old quorums and static fault assignments. It leaves out ordering and message delivery.


~~~python
"""Seven identities. Exhaustive evidence check, no protocol-state or trace reachability claims."""
from itertools import combinations,product
from collections import Counter
import json

U = frozenset(range(7))
QUORUMS = [U-{i} for i in U]
FAULTS = [frozenset(s) for n in range(3) for s in combinations(sorted(U),n)]
FIRST = (1,2,3,4)
FIVE = FIRST + (5,)

def letters(values,n):
    return [''.join(s) for s in product(values+'-',repeat=n)]

def inventory(w,F,ad):
    """Enumerate old values consistent with these reports and one static fault assignment.
    ad is the value the primary sends if honest, and a possible local ad otherwise.
    An honest nonprimary can abstain. An honest vote needs a matching direct ad.
    """
    if 0 not in F and any(w[i] not in ('-',ad) for i in w if i not in F):
        return None
    possible = set()
    for Q in QUORUMS:
        constrained = {w[i] for i in w if i in Q-F}
        if 0 not in F:
            # Every Q has honest nonprimary voters who could only have voted ad.
            constrained.add(ad)
        assert constrained   # even four received reports meet Q in an honest reporter
        if len(constrained)==1 and '-' not in constrained:
            possible |= constrained
    return possible

def direct(values):
    # Symmetry fixes first four nonprimary reporters to 1..4, extra one to 5.
    # We permit every static faulty set, even if the observer would rule it out locally.
    cases=Counter()
    for n in (4,5):
      for word in letters(values,n):
        w=dict(enumerate(word,1))
        for ad in values:
          conflict=any(v not in (ad,'-') for v in word[:4])
          if n==5 and not conflict: continue
          majority=[v for v in values if word.count(v)>=3]
          assert len(majority)<=1
          result=majority[0] if n==5 and majority else ad
          for F in FAULTS:
            fits=inventory(w,F,ad)
            if fits is None:continue
            if conflict:
                # If 0 is honest a discrepant report requires a Byzantine reporter.
                assert F & {0,*FIRST}
                assert {5,6}-F
            if n==4 and conflict:
                cases['fifth_nonprimary_available_if_honest_report']+=1
                continue
            label='four_suffice' if n==4 else ('majority_three' if majority else 'default_to_ad')
            assert fits <= {result},(F,w,ad,fits,result)
            cases[label]+=1
            if fits: cases[label+'_old_possible']+=1
    return dict(cases)

def classify(values):
    # Hold one direct advertisement a fixed by renaming. Reporters are 1..r.
    # The projection forgets the observer's identity, own old vote and any extra messages.
    ad=values[0]
    result={}
    for r in (4,5):
        counts=Counter()
        for word in letters(values,r):
            w=dict(enumerate(word,1))
            feasible=[set(),set()]
            for F in FAULTS:
                feasible[int(0 in F)] |= inventory(w,F,ad) or set()
            opponents=sum(v not in ('-',ad) for v in word)
            if_honest={ad} if word.count(ad)>=r-3 and opponents<=2 else set()
            if_faulty={v for v in values if word.count(v)>=r-2}
            assert feasible==[if_honest,if_faulty],(word,feasible)
            possible=if_honest|if_faulty
            assert len(possible)<=2
            if len(possible)>1:
                assert r==4 and opponents
            counts[len(possible)]+=1
            # For a unique candidate, identify either a source of validation spread,
            # or another event that an honest party must eventually supply.
            if len(possible)==1:
                v=next(iter(possible))
                for F in FAULTS:
                    if inventory(w,F,ad) is None:continue
                    origin=(0 not in F and v==ad)
                    witness=any(i not in F and w[i]==v for i in w)
                    if not (origin or witness):
                        assert r==4,(F,word,v)
                        if v==ad:
                            assert word.count(v)==1 and 0 in F
                        else:
                            assert word.count(v)==2 and 0 not in F
                            assert opponents==2 and word.count(ad)==0
                        assert len(F)==2
                        assert {5,6}-F
        result[r]={('none','unique','ambiguous')[n]:counts[n] for n in (0,1,2)}
    return result

def absent(values,observer):
    # No direct ad at the honest observer. Its binding no-vote is always counted
    # as known to itself, including when it lies outside the five reports.
    assert observer in (5,6)
    cases=Counter()
    for word in letters(values,4 if observer==5 else 5):
        w=dict(enumerate(word,1))
        w[observer]='-'
        possible=set()
        for ad in values:
            for F in FAULTS:
                if observer in F: continue
                matches=inventory(w,F,ad)
                if matches is None:continue
                possible |= matches
                for v in values:
                    if word.count(v)>=2:
                        # An honest 0 eventually sends an ad. If 0 is faulty,
                        # at least one of any two matching endorsements is honest.
                        assert 0 not in F or any(i not in F and w[i]==v for i in w)
        threshold=2 if observer==5 else 3
        assert possible=={v for v in values if word.count(v)>=threshold},(w,possible)
        cases[len(possible)]+=1
        assert (len(possible)>1)==(observer==5 and sorted(Counter(word).values())==[2,2] and '-' not in word)
    return {('none','unique','ambiguous')[n]:cases[n] for n in (0,1,2)}

def split():
    w={1:'x',2:'x',3:'y',4:'y',5:'-'}
    outputs=[]
    for label,F,ad in [('X',{3,4},'x'),('M',{0,6},None),('Y',{1,2},'y')]:
        fits=inventory(w,F,ad)
        assert fits==({ad} if ad else set())
        assert (bool({0,6}-F))==(label!='M')
        outputs.append(dict(label=label,faults=sorted(F),ad_if_honest=ad,
            possible_old=sorted(fits),honest_among_missing=sorted({0,6}-F)))
    return outputs

if __name__=='__main__':
 print(json.dumps(dict(
    with_direct_ad_3_values=direct('xyz'),
    candidate_counts={v:classify(v) for v in ('xy','xyz')},
    observer_among_five={v:absent(v,5) for v in ('xy','xyz')},
    observer_outside_five={v:absent(v,6) for v in ('xy','xyz')},
    same_reports_xxyy_dash=split()),indent=2))
~~~

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
