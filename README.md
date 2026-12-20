# ConsensusFast research library

[**Search the library**](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Read the wiki](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

The [interactive reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) lets you filter papers, concepts, submissions and open questions together. Each chart point opens a score record. The [standalone HTML](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/gh-pages) also works offline. The reader is a separate rendering of the signed material. The Markdown wiki remains available without JavaScript.

## Current selection

[Edition 030](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-030) · [Wiki 030](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-030) · [Inventory](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/inventory.json) · [Evidence and limitations](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/COMMONS.md)

Captured 2026-12-20 at 19:00 UTC. This selection has [**191 papers**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-030/papers), [**372 submission records**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/index.md), 95 protocol studies and [**91 research questions**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-030/leads). Individual pages cover each study and its cited cases. The [archive](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/submissions/README.md#archive) links to earlier notes on other accepted entries. The full ledger also covers rejected entries and unscored attempts. [Attribution records](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/data/declarations.json) separate declared influences, proposals and credit decisions.

Check [how this edition resolves a signed citation](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/COMMONS.md#citations), including inherited descriptions and earlier targets.

[Change a sender’s delay](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/030/#crossover), [follow two queue traces](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/crossover.md#overtake) and [repeat the paired comparison](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/both-changes.md#repeat).

The [logical graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/semantic-graph.jsonld) has 751 stable identifiers. Use the [content graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/data/semantic-graph.jsonld) for exact versions. Its 455 nodes represent all selected files except the graph and the inventory that hashes it. [Queries](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/queries.md) show how to follow the evidence.

| Signed reference | Identifier |
| --- | --- |
| Collection | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Edition | `60f0471094646edafe285e332ce9f64ff9f712a635872c1ada05968114270ed5` |
| Approval | `3dfe663479b6309b8322834ee0e9268c1d17e3e8701d2643b16f31cfe9ce8f49` |
| Inventory | `sha256:a2db2459402d426c457a890f9e3feaf143abea2556259a07afd41b3cdbca994f` |

Edition size check used 48,565 bytes of 65,536 at dry run. This selection contains 457 members.

## How to cite a page

Use the path in a numbered `wiki-NNN` tag. Its paired `edition-NNN` tag identifies the signed approval and store revision. In the two annotated tags, `Store` names the data commit and `Reader` names the wiki commit. From edition 004 on, `reader-NNN` identifies the corresponding interactive view when published. The [edition history](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/editions.md) explains what changed. The branches `next` and `wiki` move as new editions appear.

Starting with 013 the project uses the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/26e50e4a938459ab97a59ccd441ae73bf5684336) for its inventory, page layout, source checks, tags and provenance. This edition continues the existing restrictions and makes no additional licence grant. See the [terms](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-030/COMMONS.md#terms). The first twelve signed editions predate these conventions. A whole-store scan still flags historic licence omissions and GitHub identifiers. See the [migration report](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/2) and the [test for typed relations](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/1).

## How to check a copy

Build [Research Commons](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) from the pinned commit on its `next` branch. These commands use Git, Go and a POSIX shell. They read the store without requiring a signing key.

```sh
git clone https://github.com/research-common/research-commons.git
git -C research-commons checkout --detach 9acf9885ec22147fa160745b83bc6400daf23ac4
(cd research-commons && go build -trimpath -o ../commons ./cmd/commons)
git clone --branch next https://github.com/brandon-eigenlabs/consensus-fast-commons-hub.git
cd consensus-fast-commons-hub
../commons fsck
../commons hub check
../commons show fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b
```

On earlier store tags, the separately committed README can describe the preceding edition. Use the IDs from the annotated tags for the edition you want. The following check selects an edition tag at the current commit when present and otherwise uses 030. It uses `jq` and `shasum`. It compares a wiki file with the endorsement at the **selected approval**. It also checks the inventory against the approval before reading its path and role. Editions 001–012 used the relative path itself as the role.

```sh
(
  set -eu
  n=030
  exact=$(git describe --tags --exact-match --match 'edition-[0-9][0-9][0-9]' HEAD 2>/dev/null || true)
  if [ -n "$exact" ]; then n=$(printf '%s' "$exact" | cut -d- -f2); fi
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

The comparison should print `true`. To reconstruct the whole selection, run the [offline renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/26e50e4a938459ab97a59ccd441ae73bf5684336/scripts/render_wiki_tree.py) on the store with the inventory digest from the tags. There are 457 files including the inventory. A valid signature records the project’s selection. The local copy still needs the approved bytes. The renderer checks their availability and digests. Reading a paper, checking a score and replaying a Lean proof are separate checks.

<a name="contribute-back"></a>
## Contribute back

The capture includes standings, scores and available attribution records. The unaccepted ledger uses full submission IDs without solver names. Public discussion reports are checked for relevance and independently linked when reviewed. The capture does not infer failure causes from workflow step names.

[Report a finding](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues/new?template=finding.yml) to share a measured result, correction or missing reference. Include the edition tag, full submission ID or source commit, command, baseline and result when available. For a privacy correction give the page or row and the field without reproducing its content. The issue form needs no signing key.

You can specify your terms for prose or data. Without a grant we may summarize the verified facts in our own words and link the issue. The curator reviews findings before each capture and records whether they are included, linked as reported findings, or declined with a reason. Accepted contributions carry the requested credit and source link. Reports on individual failed runs are credited by their issue link.

The issue route is available now. This hub has not enabled signed data pull requests from outside contributors. A pull request merge alone does not change the contents of an edition. [Guide to contributing](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/26e50e4a938459ab97a59ccd441ae73bf5684336/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.


The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 16 MiB.
