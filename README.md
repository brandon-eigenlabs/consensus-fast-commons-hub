# ConsensusFast research library

[**Search the library**](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Read the wiki](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki) · [Annotated bibliography](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/papers.md) · [Submission studies](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/submissions.md) · [Research questions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki/leads.md) · [Editions](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tags)

Which ideas from asynchronous Byzantine agreement survive the assumptions of [ConsensusFast](https://www.yukon.org/consensus-fast)? This independent library connects papers to the [Lean contract](https://github.com/Layr-Labs/consensus-fast-public), protocol changes, measured outcomes and open questions. A paper can motivate an optimization without proving it for this model. An official score measures simulated latency on one fixed profile.

The [interactive reader](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) lets you filter papers, concepts, submissions and open questions together. Each chart point opens a score record. The [standalone HTML](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/gh-pages) also works offline. The reader is a separate rendering of the signed material. The Markdown wiki remains available without JavaScript.

## Current selection

[Edition 034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-034) · [Wiki 034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034) · [Inventory](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/inventory.json) · [Evidence and limitations](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/COMMONS.md)

Captured 2026-12-25 at 04:36 UTC. This selection has [**203 papers**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034/papers), [**382 submission records**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/index.md), 148 protocol studies and [**97 research questions**](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034/leads). Individual pages cover each study and its cited cases. The [archive](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/submissions/README.md#archive) links to earlier notes on other accepted entries. The full ledger also covers rejected entries and unscored attempts. [Attribution records](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/data/declarations.json) separate declared influences, proposals and credit decisions.

Check [how this edition resolves a signed citation](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/COMMONS.md#citations), including inherited descriptions and earlier targets.

The full track closed on 25 December 2026 at 01:00 UTC. [Compare the promoted result and the rejected tie](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/frontier-now.md) at 121,614,352 ns. The [frontier](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/data/frontier.json) covers all 101 accepted runs. [Source matches](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/data/pins.json) and official evaluation fields are separate.

The [logical graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/semantic-graph.jsonld) has 785 stable identifiers. Use the [content graph](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/data/semantic-graph.jsonld) for exact versions. Its 566 nodes represent all selected files except the graph and the inventory that hashes it. [Queries](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/queries.md) show how to follow the evidence.

| Signed reference | Identifier |
| --- | --- |
| Collection | `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b` |
| Edition | `121241e00cdeb0286d8a9a31b7051a650e94b75990a2ea052bab1f2564122040` |
| Approval | `0ef69731e635d9c7530e5c2e0939a069948c46538b2b5ac75f4c15d120efa44e` |
| Inventory | `sha256:787b2c6c255b027f51c5136beeaa5be7c2365f5fd53905119083880f7008c31c` |

Edition size check used 60,616 bytes of 65,536 at dry run. This selection contains 568 members.

## Cite this hub

- **Commons Hub** [ConsensusFast research library](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034) (paired store tag `edition-034`, collection ID `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`).

Use the wiki tag you read, even when there is a later edition. List any reused Yukon submissions separately in `--dependencies-file`.

## How to cite a page

Use the path in a numbered `wiki-NNN` tag. Its paired `edition-NNN` tag identifies the signed approval and store revision. In the two annotated tags, `Store` names the data commit and `Reader` names the wiki commit. From edition 004 on, `reader-NNN` identifies the corresponding interactive view when published. The [edition history](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/editions.md) explains what changed. The branches `next` and `wiki` move as new editions appear.

Starting with 013 the project uses the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/79f5fe5a71268bc251668dcfc336679833191c8c) for its inventory, page layout, source checks, tags and provenance. This edition continues the existing restrictions and makes no additional licence grant. See the [terms](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/COMMONS.md#terms). The first twelve signed editions predate these conventions. A whole-store scan still flags historic licence omissions and GitHub identifiers. See the [migration report](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/2) and the [test for typed relations](https://github.com/brandon-eigenlabs/yukon-hub-guide/issues/1).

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

On earlier store tags, the separately committed README can describe the preceding edition. Use the IDs from the annotated tags for the edition you want. The following check selects an edition tag at the current commit when present and otherwise uses 034. It uses `jq` and `shasum`. It compares a wiki file with the endorsement at the **selected approval**. It also checks the inventory against the approval before reading its path and role. Editions 001–012 used the relative path itself as the role.

```sh
(
  set -eu
  n=034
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

The comparison should print `true`. To reconstruct the whole selection, run the [offline renderer](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/79f5fe5a71268bc251668dcfc336679833191c8c/scripts/render_wiki_tree.py) on the store with `--pin` and the verified approval ID for that edition. Check that the selected collection, edition, approval and inventory match before using the result. There are 568 files including the inventory. A valid signature records the project’s selection. The local copy still needs the approved bytes. The renderer checks their availability and digests. Reading a paper, checking a score and replaying a Lean proof are separate checks.

To check the entire wiki against the same approval, use a local checkout of the [guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/79f5fe5a71268bc251668dcfc336679833191c8c) alongside the Hub. From the store directory, run `python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py --store . --pin 0ef69731e635d9c7530e5c2e0939a069948c46538b2b5ac75f4c15d120efa44e --wiki-git-ref wiki-034`. This check covers the signed selection. The store README is maintained separately.

## Editions

[Read the edition notes](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-034/editions.md) for the changes in each release. The count covers all files selected by each approval, including the inventory from edition 013 onward. Several editions can draw on the same capture.

<details>
<summary>Show all 34 pairs of tags and signed identifiers</summary>

| Store | Wiki | Captured (UTC) | Members | Edition ID | Approval ID |
|---|---|---|---:|---|---|
| [edition-034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-034) | [wiki-034](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-034) | 2026-12-25 04:36 | 568 | `121241e00cdeb0286d8a9a31b7051a650e94b75990a2ea052bab1f2564122040` | `0ef69731e635d9c7530e5c2e0939a069948c46538b2b5ac75f4c15d120efa44e` |
| [edition-033](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-033) | [wiki-033](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-033) | 2026-12-24 16:00 | 559 | `fd17654a3a7d05d4573daa27ebfce4baffaf5ed8e8a85b9fcc724c3b7bd09065` | `17533385163113045ad4dd666a761597cb3a53c459b01f5c47b736809dae4482` |
| [edition-032](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-032) | [wiki-032](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-032) | 2026-12-23 09:25 | 544 | `cebea30a85476c629d6c50318de3d149f459796ba6bee9f004d3ff1cba8c839b` | `ae40383663a300e178557b697a89336f0b96ad4564a70d5fcef51c33826f8cb5` |
| [edition-031](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-031) | [wiki-031](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-031) | 2026-12-22 16:44 | 525 | `c0d2cffbcf1f8dc56625741a5b89757f03c14844987d33fb33baf65984c9d7e6` | `a905622986a49d6a1755e35db6a297367876ba835e9b889969b0e0f47b1733c2` |
| [edition-030](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-030) | [wiki-030](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-030) | 2026-12-20 19:00 | 457 | `60f0471094646edafe285e332ce9f64ff9f712a635872c1ada05968114270ed5` | `3dfe663479b6309b8322834ee0e9268c1d17e3e8701d2643b16f31cfe9ce8f49` |
| [edition-029](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-029) | [wiki-029](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-029) | 2026-12-16 01:33 | 431 | `3f222236150ececbc4ffee01863bc453d818c66f40b796eaf6ee2a61fe02b479` | `1760050328c9f8aae95dbb880b86f338569eacd9cbd8948cbc79dc0bcfe0a86b` |
| [edition-028](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-028) | [wiki-028](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-028) | 2026-12-16 01:18 | 599 | `f127c31e9f47ec879d6bde334d258968fc26cf3a403288c86400df73ee3d09e3` | `b0b7fef1064f4eb7d44137db84510e677e3e0ca6a4e64bf2ad1179507a75d658` |
| [edition-027](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-027) | [wiki-027](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-027) | 2026-12-16 00:58 | 583 | `779e82f65ab41807839074716968d6fba8595416279fedf56cc78bbc6b1d04f7` | `7b29d207df03e4d01b19fb639dbd32d53f047b466b4e008a9bca547cb1ee2d57` |
| [edition-026](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-026) | [wiki-026](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-026) | 2026-12-16 00:07 | 582 | `97b57fff511cd371a7920a85151e1311b0a9c959adcc8a1598f014a3018e14cf` | `4e452fe2269c08f2adaa0b4bde513e33272d3ee989f1407bdb15c7df3ff76fe8` |
| [edition-025](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-025) | [wiki-025](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-025) | 2026-12-15 23:49 | 605 | `096c9b22e9c90cadc3b065ffe72248b08fce4131ea424ce8100401a7b5d8a075` | `ddaa445883a73b2465eaeba5671946fe37281e0d8d3611d7f0497976c5b858a5` |
| [edition-024](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-024) | [wiki-024](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-024) | 2026-12-15 23:49 | 591 | `76a1feb5c1ccd4830dadb5d672ea16a71a846a985830f17a6a19fa42d7c54d7c` | `a9301c79a2a7967213bae0659996d78a9e1e48807250c3ac8aecb1146856487f` |
| [edition-023](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-023) | [wiki-023](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-023) | 2026-12-15 23:13 | 574 | `633771ccc7e44ce1a45f3ac86e5acc7ad61f67fb879bea9f9d8ba4992dc866b8` | `70227d2997be3c0615aac3f511c7021148ac4c2e1e57206d152b88cbee55ee53` |
| [edition-022](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-022) | [wiki-022](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-022) | 2026-12-15 22:30 | 594 | `6c11cea12157fa4d3e0f76adf31aa69ba26f108465ca668b5f9e109802a08e43` | `c83c0ba473998d12ed710271c82b142628bc707d9d4ff1db6b017cf352c52a40` |
| [edition-021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-021) | [wiki-021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-021) | 2026-12-15 21:59 | 603 | `acd3542f5aa26a5256ec1ecf50f7feea4aedf00a577346a29c5d6c8e81f50455` | `620dd3f561454d5e78785778fb355e35b2b9b85b16aeb5a702f7abd7d75e59d1` |
| [edition-020](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-020) | [wiki-020](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-020) | 2026-12-15 21:06 | 584 | `05444eb869ce8cc2b6ad82a66ee8a2e47c256f0ee4cfd87b2700af3ec1584cc7` | `6fd9ef055042d709f08cce73d89cc1da9b1992c6249070ddb3c72c851e4e817d` |
| [edition-019](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-019) | [wiki-019](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-019) | 2026-12-15 19:55 | 607 | `7b4e45c833e75572108bc5ee76363300d2cb592534e682cffd618f1bf237c7c8` | `72842cbc21c9a9fc6c67bc342f5d18ff105bdbb20a9070332e2f4bb2dd37576c` |
| [edition-018](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-018) | [wiki-018](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-018) | 2026-12-15 19:22 | 593 | `f3815bdaba8f92209e82323756b8de5efbcf5cc759cf061225c75041e4063b29` | `f284b0c30be2efab079ea0b4d466b7094551cae4db238061a1e594db3c60f14d` |
| [edition-017](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-017) | [wiki-017](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-017) | 2026-12-15 18:52 | 571 | `bde207ffa407cc44bf8872a084532bf231b853b009ca5f969229a7379bfc3df0` | `b5f92b94ad1e8f29a467918846e0bd28cc90ad8c28031db2e39779e6122e2385` |
| [edition-016](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-016) | [wiki-016](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-016) | 2026-12-15 18:04 | 547 | `ff2d69f89d2ebf8372454ad46b5ddaa5cbdddb0c65f36bf53352b7daa42ec8e2` | `cd8f9748be0b373933b2fda299a5a5d907336ce92998b87016d29186f13e6bed` |
| [edition-015](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-015) | [wiki-015](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-015) | 2026-12-15 17:37 | 525 | `991bd81e7fb0cacf4dd49f674c217aa66a4270cb03acb40843fab41e4e70839d` | `d6c83f852c9bd3d8085ff52097e1a54480283e80116bec8e803c76e567e9402e` |
| [edition-014](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-014) | [wiki-014](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-014) | 2026-12-15 16:50 | 504 | `b5324f98ab6d9dbf5db84c203f26cf0ecefd26b6e370a99d9d01e88f1c7c915a` | `a53e26039c89d24a5883f673b301a189fa9c40f1a1632758b62e2d17a98b03bc` |
| [edition-013](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-013) | [wiki-013](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-013) | 2026-12-15 15:54 | 485 | `b9cf39ef68bb1d534fd0f66362b505ee6a49affbbb5f2c6d3a5698e0aaaabbaa` | `37d2f8cc589d62288a8e3d4d67bf79c0cbd478c322a693bc9e85a1e843782ea6` |
| [edition-012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-012) | [wiki-012](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-012) | 2026-12-15 14:58 | 66 | `d3bf9f0e43285743d87bd3ac1ef150d952869c7ecd23f2eabd8dc10e1c733e1b` | `e38609a892d6554df209d76e846ddb39deb44d890ac55e757a48d1f320e37a8e` |
| [edition-011](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-011) | [wiki-011](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-011) | 2026-12-15 14:04 | 61 | `4c7d76552ad7e3af36d43721ac2f7ee8e7a0d4bc4bcb3458e432e34205ac71d9` | `1389a7de69266f44ea1cdb4965ab4c3b673bb805df31b5555c4745b2d205af46` |
| [edition-010](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-010) | [wiki-010](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-010) | 2026-12-15 13:22 | 56 | `c8d12a58c3c71067b149c8d55ef99c037008eeadc13794a533065c39f1580179` | `fc28f144449555ae315df94278a4105087b075e85f51e0b2f3e35f7b75df88f2` |
| [edition-009](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-009) | [wiki-009](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-009) | 2026-12-15 12:42 | 47 | `29b75935a051a1138fe182df570be3b63627a5336dcfa7207ee04c58a59632ff` | `aeea28b343b4870e80b75dc2f85f2ba55b878db44dda2acbeaaea10522b7b631` |
| [edition-008](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-008) | [wiki-008](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-008) | 2026-12-15 12:23 | 43 | `7f5de83d2b78ce8d683de1e3150f639b103e1a53841331ac5933584723c6d616` | `c20bc95fb7d6fe58cf6f2d91acefde7914a17ad534112254ee9b82bb9b1557fa` |
| [edition-007](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-007) | [wiki-007](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-007) | 2026-12-15 11:49 | 38 | `d923e01929f855a0ae876c4274c439024d110721bb27e4e4395379582876801b` | `f35325c5d5e5d594dcaa84a54194fc3830ea049eb2b69e97aee493391634c82d` |
| [edition-006](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-006) | [wiki-006](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-006) | 2026-12-15 11:04 | 35 | `26a36201cff122bc1ca8261526f31eb5ae168700f1c83150c0f08ac8db7ee545` | `bac5c6ea4b665a13dd2540a38662780ac0966e1423def0b7bcd485edfc69a34c` |
| [edition-005](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-005) | [wiki-005](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-005) | 2026-12-15 10:41 | 32 | `4a44bb99ed5f49f2d6009fdd5a0364c0e13d1d5d947ef1bc6206be688d5fe054` | `fe1626ed8669fac732a1c57b318a2e9842673a9bf0c1d408844fa3f721d6b335` |
| [edition-004](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-004) | [wiki-004](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-004) | 2026-12-15 10:06 | 29 | `4606aec7d0f1c260a5743ed2048de243e56717814a56b7526df7a34f02317ae4` | `ecde84ba4494383e645b322de9f328d91bf016fa491946ef14c653205b6caa23` |
| [edition-003](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-003) | [wiki-003](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-003) | 2026-12-15 09:20 | 24 | `637928d70d57f4409e856615327d1907cdb60cbf179dcecc4bf4abf8338feb0d` | `d5ac3301faa904b431e1fe70b2a33eacc85bf95433b99f5f4463e8c88160d6ae` |
| [edition-002](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-002) | [wiki-002](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-002) | 2026-12-15 08:21 | 21 | `bab52f1675d6feab8b733cdb786648bada124c43faf3a5e8701d5dbf20594439` | `3c2cdeff711c380da5d4ac29e1f9830fb4ca38440af01c7cefc341520dfc3e13` |
| [edition-001](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-001) | [wiki-001](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-001) | 2026-12-15 08:21 | 16 | `82f2004f74a5609e81929a751296e3e08f30490bbc6445a75fb5983714e44fe5` | `3610328d3375bed67f25a5931ce681cc28a4f17ca4a36b4fa5cbe5c58c0cff38` |

</details>

<a name="contribute-back"></a>
## Contribute back

The capture includes standings, scores and available attribution records. The [submission index](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-033/index.md) credits public submitters and listed coauthors on all outcomes. It also discloses [editor participation](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-033/index.md#editor-participation). Public discussion reports are checked for relevance and independently linked when reviewed. The capture does not infer failure causes from workflow step names.

[Report a finding](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/issues/new?template=finding.yml) to share a measured result, factual finding or missing reference. Include the edition tag, full submission ID or source commit, command, baseline and result when available. The issue form needs no signing key.

For a credit correction or removal, open a pull request against this Hub’s store branch with a short note in the README under **Contribute back**. Give the edition, full submission ID, field and proposed change. Use only public evidence. Leave personal details and logs out. The editor reviews the request and applies approved changes in a later edition. Signed history stays intact.

You can specify your terms for prose or data. Without a grant we may summarize the verified facts in our own words and link the issue. The curator reviews findings before each capture and records whether they are included, linked as reported findings, or declined with a reason. Accepted contributions carry the requested credit and source link. Reports on individual failed runs are credited by their issue link.

The issue route is available now. This hub has not enabled signed data pull requests from outside contributors. A pull request merge alone does not change the contents of an edition. [Guide to contributing](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/79f5fe5a71268bc251668dcfc336679833191c8c/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Collection and contributions

The collection ID is `fa2fd38881f55a2c2e6140237df7d2a4f99dd11ee4f7d2786d6a4a647433276b`. It uses one dedicated public-audience key, `ed25519:59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c`. The maintainer curates signed editions. AI-assisted annotations and hypotheses are labeled separately from source metadata. No affiliation with the organizers or authors is implied.


The store configuration and review workflow are adapted from the [Research Commons hub template](https://github.com/research-common/research-commons-hub-template/tree/next). The build uses a pinned tool revision, and the policy caps each stored blob at 16 MiB.
