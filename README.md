# ConsensusFast research library

[**Search the library**](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Read the wiki](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

The [interactive reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) lets you filter papers, concepts, submissions and open questions together. Each chart point opens a score record. The [standalone HTML](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/gh-pages) also works offline. The reader is a separate rendering of the signed material. The Markdown wiki remains available without JavaScript.

## How to cite a page

Open the [edition list](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags) and choose a matching pair. `wiki-NNN` renders the files from the signed `edition-NNN` collection. Replace `wiki` with that wiki tag in a page URL for a stable citation. The annotated tags record the edition ID. The running branches are `wiki` for readers and `next` for the signed data. For interactive citations from edition 004 on, use a numbered path such as [this study in edition 004](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/004/#s/597055b7). The matching tag is `reader-004`.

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

To verify an older page, compare it with the selection in **that edition’s signed approval**. The general resource view also shows the latest membership. In a checkout with multiple editions those two lists can differ. This example uses `jq` and `shasum` to check the first bibliography. Change `n` for another numbered pair.

```sh
(
  set -eu
  n=001
  tag="edition-$n"
  ed=$(git tag -l --format='%(contents)' "$tag" | awk '$1 == "Edition" {print $2}')
  ap=$(git tag -l --format='%(contents)' "$tag" | awk '$1 == "Approval" {print $2}')
  ../commons verify "$ed"
  ../commons verify "$ap"
  file=papers.md
  git cat-file -e "wiki-$n:$file"
  hex=$(git show "wiki-$n:$file" | shasum -a 256 | awk '{print $1}')
  ../commons show "$ap" --json |
    jq -e --arg ed "$ed" --arg file "$file" --arg digest "sha256:$hex" '
      .counted == "counted" and .pinned_edition.edition == $ed and
      .body.resource == "fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b" and
      ([.body.contents.members[] | select(.role == $file) | .content] == [$digest])'
  ../commons verify "sha256:$hex"
)
```

The comparison should print `true`. A bare 64-character hex string identifies a statement or edition. Include `sha256:` for file contents. See the [reader notes](https://github.com/research-common/research-commons/issues/324) and [historical membership example](https://github.com/research-common/research-commons/issues/325). A signature records what the maintainer published. Evaluating a paper, reproducing the simulator and checking the Lean proof are separate tasks.

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.

Please [open an issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with a paper identifier, submission UUID or counterexample and name the affected edition. Include the precise assumptions and an accessible source. Keep private inputs, credentials and unpublished notes out of issues. For signed contributions, follow the [1.0 hub guide](https://github.com/research-common/research-commons/blob/60eab7694d0139f4589a48de874fce1e8c75d974/GETTING-STARTED.md) and send new data separately from policy changes. The [curation notes](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/COMMONS.md) explain the evidence boundaries.

The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 4 MiB.
