# ConsensusFast research library

[**Read the wiki**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

## How to cite a page

Open the [edition list](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags) and choose a matching pair. `wiki-NNN` renders the files from the signed `edition-NNN` collection. Replace `wiki` with that wiki tag in a page URL for a stable citation. The annotated tags record the edition ID. The running branches are `wiki` for readers and `next` for the signed data. No script is needed to read a page.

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

To check a page, take a file from one wiki tag and compare its digest with the member of the same name in the corresponding edition. For example, for the first edition on macOS or Linux with Perl installed, run the following in the checkout.

```sh
git show wiki-001:papers.md | shasum -a 256
git tag -l --format='%(contents)' edition-001
```

Use the edition ID printed by the tag with `../commons show <edition-id>`. Check the digest and member role against that edition's contents. A signature records what the maintainer published. Evaluating a paper, reproducing the simulator and checking the Lean proof are separate tasks.

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.

Please [open an issue](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues) with a paper identifier, submission UUID or counterexample and name the affected edition. Include the precise assumptions and an accessible source. Keep private inputs, credentials and unpublished notes out of issues. For signed contributions, follow the [1.0 hub guide](https://github.com/research-common/research-commons/blob/60eab7694d0139f4589a48de874fce1e8c75d974/GETTING-STARTED.md) and send new data separately from policy changes. The [curation notes](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/COMMONS.md) explain the evidence boundaries.

The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 4 MiB.
