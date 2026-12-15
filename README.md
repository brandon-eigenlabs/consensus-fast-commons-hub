# ConsensusFast research library

[**Search the library**](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Read the wiki](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

The [interactive reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) lets you filter papers, concepts, submissions and open questions together. Each chart point opens a score record. The [standalone HTML](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/gh-pages) also works offline. The reader is a separate rendering of the signed material. The Markdown wiki remains available without JavaScript.

## Current selection

[Edition 016](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-016) · [Wiki 016](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-016) · [Inventory](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/inventory.json) · [Evidence and limitations](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/COMMONS.md)

Captured 2026-12-15 at 18:04 UTC. This selection has [**122 papers**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-016/papers), [**342 submission records**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/index.md), 78 protocol studies and [**55 research questions**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-016/leads). Each accepted entry has an individual page. The full ledger also covers rejected entries and unscored attempts. [Attribution records](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/data/declarations.json) separate declared influences, proposals and credit decisions.

[Can another receiver still collect five votes?](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/016/#refusals) Change the first five replies and compare the two views. [Trace a refusal through four experiments](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/witnesses.md), [reproduce the counts](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/witnesses.json) or [read how mixed rosters use votes and reports](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/submissions/0b3c1c09.md).

The [logical graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/semantic-graph.jsonld) has 577 stable identifiers. Use the [content graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/data/semantic-graph.jsonld) for exact versions. Its 545 nodes represent all selected files except the graph and the inventory that hashes it. [Queries](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/queries.md) show how to follow the evidence.

| Signed reference | Identifier |
| --- | --- |
| Collection | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Edition | `ff2d69f89d2ebf8372454ad46b5ddaa5cbdddb0c65f36bf53352b7daa42ec8e2` |
| Approval | `cd8f9748be0b373933b2fda299a5a5d907336ce92998b87016d29186f13e6bed` |
| Inventory | `sha256:7cebb259c8ac11bbef2a3264596f2c674d7ef43bc3270c9b2da90f0b808512af` |

## How to cite a page

Use the path in a numbered `wiki-NNN` tag. Its paired `edition-NNN` tag identifies the signed approval and store revision. From edition 004 on, `reader-NNN` identifies the corresponding interactive view when published. The [edition history](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/editions.md) explains what changed. The branches `next` and `wiki` move as new editions appear.

Starting with 013 the project uses the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/d123f2bcba75c6ee6099fe33a21051561e56c98b) for its inventory, page layout, source checks, tags and provenance. This edition continues the existing restrictions and makes no additional licence grant. The four corresponding data schemas use [documented local variants](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-016/COMMONS.md#terms). The first twelve signed editions predate these conventions. A whole-store scan still flags historic licence omissions and GitHub identifiers. See the [migration report](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/2) and the [test for typed relations](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/1).

## How to check a copy

Build [Research Commons](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) from the pinned commit on its `next` branch. These commands use Git, Go and a POSIX shell. They read the store without requiring a signing key.

```sh
git clone https://github.com/research-common/research-commons.git
git -C research-commons checkout --detach 60eab7694d0139f4589a48de874fce1e8c75d974
(cd research-commons && go build -trimpath -o ../commons ./cmd/commons)
git clone --branch next https://github.com/brandon-eigenlabs/consensus-fast-commons-hub.git
cd consensus-fast-commons-hub
../commons fsck
../commons hub check
../commons show fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b
```

The following check uses `jq` and `shasum`. It compares a wiki file with the endorsement at the **selected approval**. It also checks the inventory against the approval before reading its path and role. Editions 001–012 used the relative path itself as the role.

```sh
(
  set -eu
  n=016
  tag="edition-$n"
  ed=$(git tag -l --format='%(contents)' "$tag" | awk '$1 == "Edition" {print $2}')
  ap=$(git tag -l --format='%(contents)' "$tag" | awk '$1 == "Approval" {print $2}')
  inv=$(git tag -l --format='%(contents)' "$tag" | awk '$1 == "Inventory" {print $2}')
  ../commons verify "$ed"
  ../commons verify "$ap"
  file=papers.md
  git cat-file -e "wiki-$n:$file"
  hex=$(git show "wiki-$n:$file" | shasum -a 256 | awk '{print $1}')
  role=$file
  if [ -n "$inv" ]; then
    actual=$(git show "wiki-$n:inventory.json" | shasum -a 256 | awk '{print $1}')
    test "sha256:$actual" = "$inv"
    role=$(git show "wiki-$n:inventory.json" | jq -er --arg f "$file" --arg d "sha256:$hex" '
      [.files[] | select(.path == $f and .content == $d)] |
      if length == 1 then .[0].role else error("file missing or duplicated") end')
  fi
  ../commons show "$ap" --json |
    jq -e --arg ed "$ed" --arg role "$role" --arg d "sha256:$hex" --arg inv "$inv" '
      .counted == "counted" and .pinned_edition.edition == $ed and
      .body.resource == "fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b" and
      ($inv == "" or any(.body.contents.members[]; .role == "inventory" and .content == $inv)) and
      any(.body.contents.members[]; .role == $role and .content == $d)'
  ../commons verify "sha256:$hex"
)
```

The comparison should print `true`. To reconstruct the whole selection, run the [offline renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/d123f2bcba75c6ee6099fe33a21051561e56c98b/scripts/render_wiki_tree.py) on the store with the inventory digest from the tags. There are 547 files including the inventory. The signature records the project’s selection. Reading a paper, checking a score and replaying a Lean proof are separate checks.

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.

Please [open an issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with a paper identifier, submission UUID or counterexample and name the affected edition. Include the precise assumptions and an accessible source. Keep private inputs, credentials and unpublished notes out of issues. For signed contributions, follow the [1.0 hub guide](https://github.com/research-common/research-commons/blob/60eab7694d0139f4589a48de874fce1e8c75d974/GETTING-STARTED.md) and send new data separately from policy changes. The [curation notes](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/COMMONS.md) explain the evidence boundaries.

The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 16 MiB.
