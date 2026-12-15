# ConsensusFast research library

[**Search the library**](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Read the wiki](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

The [interactive reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) lets you filter papers, concepts, submissions and open questions together. Each chart point opens a score record. The [standalone HTML](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/gh-pages) also works offline. The reader is a separate rendering of the signed material. The Markdown wiki remains available without JavaScript.

## Current selection

[Edition 014](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-014) · [Wiki 014](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-014) · [Inventory](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/inventory.json) · [Evidence and limitations](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/COMMONS.md)

[Try two changes that fail together](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/014/#rows) or [trace why a 25,040 ns change saved 64 ns](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/symbol.md).

Captured 2026-12-15 at 16:50 UTC. This selection has [**108 papers**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-014/papers), [**342 submission records**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/index.md), 78 protocol studies and [**48 research questions**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-014/leads). Each accepted entry has an individual page. The full ledger also covers rejected entries and unscored attempts. [Attribution records](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/data/declarations.json) separate declared influences, proposals and credit decisions.

The [logical graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/semantic-graph.jsonld) has 548 stable identifiers. Use the [content graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/data/semantic-graph.jsonld) for exact versions. Its 502 nodes represent all selected files except the graph and the inventory that hashes it. [Queries](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/queries.md) show how to follow the evidence.

| Signed reference | Identifier |
| --- | --- |
| Collection | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Edition | `b5324f98ab6d9dbf5db84c203f26cf0ecefd26b6e370a99d9d01e88f1c7c915a` |
| Approval | `a53e26039c89d24a5883f673b301a189fa9c40f1a1632758b62e2d17a98b03bc` |
| Inventory | `sha256:a7fe0de4ef6a3ac8a27f6c5f33d9c3ffe02e3f8fbce13d1b054ec408413f663a` |

## How to cite a page

Use the path in a numbered `wiki-NNN` tag. Its paired `edition-NNN` tag identifies the signed approval and store revision. From edition 004 on, `reader-NNN` identifies the corresponding interactive view when published. The [edition history](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/editions.md) explains what changed. The branches `next` and `wiki` move as new editions appear.

Starting with 013 the project uses the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/d123f2bcba75c6ee6099fe33a21051561e56c98b) for its inventory, page layout, source checks, tags and provenance. This edition continues the existing restrictions and makes no additional licence grant. The four corresponding data schemas use [documented local variants](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-014/COMMONS.md#terms). The first twelve signed editions predate these conventions. A whole-store scan still flags historic licence omissions and GitHub identifiers. See the [migration report](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/2) and the [test for typed relations](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/1).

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
  n=014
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

The comparison should print `true`. To reconstruct the whole selection, run the [offline renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/d123f2bcba75c6ee6099fe33a21051561e56c98b/scripts/render_wiki_tree.py) on the store with the inventory digest from the tags. There are 504 files including the inventory. The signature records the project’s selection. Reading a paper, checking a score and replaying a Lean proof are separate checks.

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.

Please [open an issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with a paper identifier, submission UUID or counterexample and name the affected edition. Include the precise assumptions and an accessible source. Keep private inputs, credentials and unpublished notes out of issues. For signed contributions, follow the [1.0 hub guide](https://github.com/research-common/research-commons/blob/60eab7694d0139f4589a48de874fce1e8c75d974/GETTING-STARTED.md) and send new data separately from policy changes. The [curation notes](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/COMMONS.md) explain the evidence boundaries.

The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 16 MiB.
