# When can the first acknowledgment go out?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A replica has seen four positive votes out of the five it needs. It can wait for a fifth, consuming one more handler before its reply starts across the network. Or it can reply now, with a condition. If the fifth vote never comes, what may a different replica safely do?

There are two separate results here. We checked a [set of Lean lemmas](COMMONS.md#file-conditional-ack.json) for **one fixed primary**. A superficially similar rule for **a backup when that primary is absent** admits a [conflict with unanimous decisions](experiments-recovery.md#part-absent-primary) under explicit scheduling assumptions. Both are research exercises. The competition submission [Multi](submissions.md#s-66b5ac53) retains the ordinary acknowledgment rule.

## What the early reply means

Assume seven participants with at most two Byzantine identities. The primary may acknowledge a value after four positives for it, including its own. The early reply names this support. A receiver still needs five acknowledgers to return on this path. They are the original four and one additional member. Every other honest signer has its own ordinary evidence from five positive ballots, including the primary’s. Different signers can have different sets of five.

A delayed participant considers a **cut**, a group of five frozen disclosures. A disclosure must say everything the honest sender might use to authorize a decision, even one observed later. The reader checks each cut for consistency. For example, a claimed ordinary commitment requires support from at least three in the cut. An early claim constrains every named supporter who is present. A ballot cannot support two different values. A row may admit several.

The selector then proceeds in priority order.

1. Prefer an eligible primary claim for x when at most one identity in the cut discloses a conflicting strong commitment.
2. If there is no such claim, prefer a value with three positive votes in the cut.
3. If neither applies, use the ordinary recovery rule with its existing checks.

The candidate must pass validation. Missing validation at a higher priority stops this cut from supplying a lower-priority answer. The reader can wait or try another cut. The two groups of three that would support different positive majorities cannot fit disjointly into one cut. The more interesting case involves two different cuts and someone who could already have returned.

## Which theorem to check

| File stem in the [source bundle](COMMONS.md#file-conditional-ack.json) | What to inspect |
|---|---|
| `ConditionalAck` | `hybrid_forces`, `ordinary_forces` and `unanimous_forces` each show that a choice equals a direct decision under that branch’s hypotheses. The hypotheses are given as structures next to the predicates. |
| `ConditionalAckVariants` | A marking relaxation for unanimity still requires all seven positive votes. |
| `ConditionalAckProgress` | Conditions for consistency and availability in a cut of honest participants. |
| `ConditionalAckRecovery` | The executable recovery search over disclosures, including `checkEarly`, `firstValue` and `tryCut`. |
| `ConditionalAckChecks` and `ConditionalAckSelection` | How successful Boolean checks and selection imply the logical predicates. |
| `ConditionalAckAdapters` and `ConditionalAckSnapshots` | `recovery_cut` and `recovery_ready` connect the selection and availability claims to the standard committee. |

If no direct return is possible, two cuts may yield different proposals. That is why a full protocol still needs a consensus fallback. In particular the proofs assume that honest disclosures are authentic, complete, irrevocable and consistent with any later direct decision. They also assume the old candidate is safe where invoked. The availability results require delivery, validation and the stated completeness conditions. Joining this code to a sender, packet parser, lock, fallback and probabilistic liveness proof is an open task.

In a separate comparison on 2,771 synthetic workloads the fixed-primary shortcut did not improve the modeled weighted latency of the newer opening. The sender can save work without changing the last required decision.

## Reproduce the proof check

Use the [pinned challenge revision](https://github.com/Layr-Labs/consensus-fast-public/tree/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2) in a fresh checkout on supported Linux x86-64 with Docker. Review the [official isolation guidance](https://github.com/Layr-Labs/consensus-fast-public/blob/1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2/docs/submitting.md). The [bundle](COMMONS.md#file-conditional-ack.json) stores eight UTF-8 sources as JSON strings and their SHA-256 digests. Read them as untrusted data. Use the organizer’s isolated verifier for elaboration.

Set `BUNDLE` to the absolute path of the downloaded JSON. From the benchmark root the following recipe uses Bash, jq and the organizer’s scripts. It copies the candidate to a fresh directory and adds only the named modules and two imports.

```text
set -eu
test "$(git rev-parse HEAD)" = 1d1956da8b65b4d05249d88ce4ccd3fe0199b7b2
bash scripts/setup.sh
export PATH="$HOME/.elan/bin:$PATH"
work="$(mktemp -d)"
cp -R submission "$work/candidate"
specs="$work/candidate/ConsensusCandidate/Specs"
for part in '' Adapters Checks Progress Recovery Selection Snapshots Variants
do
  file="ConditionalAck$part.lean"
  jq -erj --arg f "$file" '.sources[$f]' "$BUNDLE" > "$specs/$file"
  digest="$(jq -er --arg f "$file" '.sha256[$f]' "$BUNDLE")"
  test "$(sha256sum "$specs/$file" | cut -d ' ' -f 1)" = "$digest"
done
proofs="$work/candidate/ConsensusCandidate/Proofs.lean"
{
  echo 'import ConsensusCandidate.Specs.ConditionalAckVariants'
  echo 'import ConsensusCandidate.Specs.ConditionalAckSnapshots'
  cat "$proofs"
} > "$work/with-imports.lean"
mv "$work/with-imports.lean" "$proofs"
bash verifier/check.sh --local "$work/candidate" --work .work/conditional-ack-1
```

Use a new work name for a repeat. A successful run checks the additional declarations alongside the unchanged protocol and its existing certificate. Our smaller eight-file build passed this check. The kernel replay accepted 8,126 declarations in the combined project. The audit covered 3,961 compiled functions. The digest of the augmented candidate was `92940c18e6bcf7ba70d528168fc1959fe47a6c5404a7d89d60f927d78677b561`. The recovery selector remains outside the protocol being certified.

## Further reading

[PBFT](papers.md#pbft-recovery) gives the preparation fact behind an ordinary commitment. [Zyzzyva](papers.md#zyzzyva) and the later [view-change analysis](papers.md#revisiting-recovery) illustrate the danger of trusting incomplete evidence after speculation. [Proof-of-Execution](papers.md#proof-of-execution) and [HotStuff-1](papers.md#hotstuff-one) attach distinct conditions to an early reply. To test the limits of an inference, compare [local knowledge](concepts.md#local-knowledge), [chains of reports](papers.md#disjoint-belief) and the [backup counterexample](experiments-recovery.md#part-absent-primary).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
