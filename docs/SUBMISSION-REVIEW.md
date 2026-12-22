# Submission review for each edition

Capture the full public standings before deciding what to study. Keep one dated record per submission and review the linked failed runs while the host retains their logs. Keep raw notes and full logs with the private capture. Publish original summaries, public evidence links and reviewed diagnostic excerpts under the Hub's existing redistribution terms.

The build requires a study or a triage row for each captured entry. Parallel review is easiest by date range or full submission UUID. For each row, record the candidate's change, the closest supported comparison when known, and the evidence behind the disposition. Use the same decision rules for accepted and unaccepted entries.

- Expand a distinct mechanism when its public evidence supports a concrete explanation and a next test.
- Expand a useful negative when it distinguishes a measurable effect, refutes a specific prediction or links an observed failure to a tested change. Keep reported measurements, official scores and confirmed log diagnostics distinct.
- Group repeat attempts and grader infrastructure failures. A cancellation is a distinct outcome that supplies no timing verdict. Preserve each submission record and source link.
- State the evidence gap for a candidate whose mechanism or outcome is unclear. A score tie or workflow step alone supplies no causal account.

For the next capture, rerun the edition workflow's `capture` and `triage` phases against production with `yukon-test-prod`. The triage phase lists new or changed submissions. Carrying forward an unchanged review preserves its original edition number. Record review results by full UUID and rerun `stage`. Staging stops if a required review is missing or duplicated.

Before signing, check the published triage dataset against the complete index, confirm that every selected study has a current page, and test the reader's per-submission links. Earlier pages use approved edition tags. Run links come from the signed outcome ledger, with an explicit distinction between a reviewed log and an available run link.
