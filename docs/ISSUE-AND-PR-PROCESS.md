# Contributing to the ConsensusFast library


## Report a finding

Use the issue form for measurements, corrections or public references. Include the edition and evidence links. Leave out credentials, private paths and third-party full text. The store README describes the intake and credit policy.

This hub currently uses the issue route for external contributions. The procedure for writing signed data below applies to the curator. Enabling external signed intake requires a separate decision and a checked ingestion path.

Use an issue to report an error or suggest a source. Include the edition tag, path and a stable public reference. For a scoring discrepancy, distinguish the public profile from the service result and include the submission UUID. Keep private values and account data out of issues. For protocol questions use the [competition](https://www.yukon.org/consensus-fast) when discussions are available.

## Signed work

A data contribution adds new files under `blobs/sha256/` and `statements/`. Keep signed history intact. A correction links new content to its predecessor. Use a dedicated signing identity whose private material stays outside the repository. Declare type, media type, attribution, licence and availability for original material. Credit other researchers with identifiers and locators. Keep the returned status separate from promotion, and use exact strings for large integers.

Run `commons fsck` and `commons hub check --base origin/next`. Check the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/26e50e4a938459ab97a59ccd441ae73bf5684336) for the data formats. The curator verifies the inventory, graph, statement chain and corresponding wiki files before tagging an edition. Report disagreements in an issue with the exact digest and version.

## Repository changes

Send documentation, policy, template and workflow changes separately from data. Research Commons checks changes against the base policy. Control changes require maintainer review. The workflow checks pushed changes and pull requests on `next` and `main` with the pinned Research Commons binary. The check refuses a missing base on an existing branch and flags unreferenced blobs, conflicting or disconnected histories, and denied or unknown identities.

The orphan `wiki` branch reproduces the endorsed reading files, including the inventory. The `gh-pages` branch contains a separate interactive rendering. Edit a source, verify the successor release and regenerate these views together.
