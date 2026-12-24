# Concept guide

[Individual concept pages](concepts/README.md) · [Content graph](data/semantic-graph.jsonld)

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

Follow a concept to its papers, case studies and experiments. A shared term connects two records for comparison. Only the explicit earlier-work links in [submission studies](submissions.md) assert influence. [Graph data](semantic-graph.jsonld) includes both kinds of relation.

[A label with one possible source value](#singleton-preimage) · [Adopting a preference](#adoption) · [Asynchronous secret sharing](#secret-sharing) · [Auxiliary vote](#auxiliary-vote) · [Binding a vote](#binding) · [Blocked decoding](#blocked-decoding) · [Causal paths](#causal-paths) · [Choosing among valid quorums](#quorum-choice) · [Common randomness](#common-coin) · [Conditioning on the competing rank](#rank-conditioning) · [Confusability](#confusability) · [Context synchronization](#context-synchronization) · [Cover gather](#cover-gather) · [Coverage by a deadline](#coverage-by-deadline) · [Covering design](#covering-design) · [Critical path switch](#critical-path-switch) · [Decision evidence](#quorum-certificates) · [Decision preconditions](#decision-conditions) · [Decoding with conflicting senders](#robust-decoding) · [Deferred votes](#deferred-vote) · [Delayed correction](#delayed-correction) · [Delayed replication](#delayed-replica) · [Designated local voter](#designated-voter) · [Distributed knowledge](#distributed-knowledge) · [Document exchange](#document-exchange) · [Early deciding and early stopping](#early-stopping) · [Equivocation](#equivocation) · [Erasure coding](#erasure-coding) · [Eventual spread of validation](#validation-spread) · [Evidence carried into recovery](#recovery-evidence) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Evidence of origin](#origin-evidence) · [Evidence of receipt](#receipt-evidence) · [Excluding a known fault](#excluded-fault) · [External validity](#external-validity) · [Fallback and locks](#fallback) · [Hidden paths](#hidden-paths) · [Hidden proposal slot](#hidden-slot) · [Hint streams](#hint-streaming) · [How a decision changes later messages](#decision-dependent-communication) · [Incast](#incast) · [Independence of events](#event-independence) · [Indistinguishable histories](#indistinguishability) · [Information dispersal](#dispersal) · [Input pacing](#input-pacing) · [Instant decoding](#instant-decoding) · [Intersecting families](#intersecting-families) · [Johnson graph](#johnson-graph) · [Joint binding of vote fragments](#joint-binding) · [Leader election](#leader-election) · [Lean certificate and replay](#verification) · [Local knowledge](#local-knowledge) · [Lower bounds](#lower-bounds) · [Merging executions](#execution-merging) · [Message adversaries](#message-adversary) · [Message delays](#communication-depth) · [Network assumptions](#network-assumptions) · [Neutral reports](#neutral-report) · [Non-equivocation](#non-equivocation) · [Nullification](#nullification) · [Optimistic decisions](#fast-path) · [Order of local events](#event-order) · [Paired comparison](#paired-comparison) · [Performance profile](#performance-profile) · [Possible fault sets](#fault-sets) · [Preemption lag](#preemption-lag) · [Prefetch timeliness](#prefetch-timeliness) · [Priority among omissions](#priority-order) · [Probabilistic liveness](#probabilistic-liveness) · [Progress estimation](#progress-estimation) · [Proposal ranking](#rank-ordering) · [Protocol refinement](#protocol-refinement) · [Queue headroom](#queue-headroom) · [Quorum families](#quorum-families) · [Quorum intersection](#quorum-intersection) · [Quorum load](#quorum-load) · [Refusals and contrary votes](#refusals) · [Relay thresholds](#relay-threshold) · [Reliable broadcast](#reliable-broadcast) · [Replaying one return](#branch-replay) · [Required explicit vote](#required-vote) · [Retaining evidence across stages](#retained-evidence) · [Reusing a group report](#row-reuse) · [Sampling risk](#sampling-risk) · [Scheduling anomaly](#scheduling-anomaly) · [Selection probability bound](#selector-bound) · [Sensitivity analysis](#sensitivity-analysis) · [Side information](#side-information) · [Silence and null messages](#silence) · [Speculative replies](#speculative-replies) · [Split-brain behavior](#split-brain) · [Supporting group](#supporting-group) · [Switching a backup vote](#backup-switch) · [Tentative acknowledgment](#tentative-ack) · [Threshold for recovering a prior decision](#recovery-threshold) · [Timing margin](#timing-margin) · [Totality delay](#totality-delay) · [Value renaming](#value-renaming) · [What an acknowledgment confirms](#ack-binding) · [What an earlier certificate proves](#indirect-certificate) · [When a negative reply counts](#conditional-denial) · [Who can use an upgraded reply](#recipient-upgrade) · [Wire encoding](#wire-encoding)

<a name="singleton-preimage"></a>
## A label with one possible source value

Fix a sender, a receiver and all authenticated information needed to interpret a label. List the values an honest sender could have encoded with that label. If the only possibility is x, an honest transmission establishes the sender’s value. A receiver that cannot identify an honest sender may need several such labels from distinct identities.

Read · [Fitzi 2006](papers.md#statistical-equality) · [Civit 2023](papers.md#every-bit)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`fe1de47f`](submissions.md#s-fe1de47f)

Test · [How many matching labels force an honest sender to have voted for x?](leads.md#fragment-origin)

Nearby · [Evidence of origin](#origin-evidence) · [Binding a vote](#binding) · [Side information](#side-information) · [Hint streams](#hint-streaming) · [Joint binding of vote fragments](#joint-binding)

<a name="adoption"></a>
## Adopting a preference

A participant can carry a value into a later agreement phase even when it lacks evidence to decide immediately. Recovery needs enough evidence to protect every possible earlier decision and enough flexibility to finish when no such decision exists.

Read · [Shoup 2025](papers.md#kudzu) · [Kampa 2023](papers.md#asymmetric-bosco) · [Vos 2026](papers.md#fast-tendermint) · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Losa 2026](papers.md#signature-free-simplex) · [Lu 2022](papers.md#bolt-dumbo) · [Cachin 2001](papers.md#ckps) · [Lu 2020](papers.md#dumbo-mvba)

Inspect · [`6e19a967`](submissions.md#s-6e19a967) · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460)

Test · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [When can a party safely wait for validation of a recovered value?](leads.md#wait-for-validation)

Nearby · [Fallback and locks](#fallback) · [Optimistic decisions](#fast-path) · [Evidence carried into recovery](#recovery-evidence) · [External validity](#external-validity) · [Decision preconditions](#decision-conditions) · [Neutral reports](#neutral-report) · [Retaining evidence across stages](#retained-evidence) · [Deferred votes](#deferred-vote)

<a name="secret-sharing"></a>
## Asynchronous secret sharing

Dealing and reconstructing are different events. Moving the first earlier can overlap network work. Moving the second earlier can reveal a choice before a common set of candidates is fixed. ConsensusFast models ASKS as an ideal service.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin) · [Shoup 2024](papers.md#shoup-smart-avss) · [Abraham 2024](papers.md#asynchronous-core-set) · [Shrestha 2025](papers.md#opt-rbc) · [Mizrahi 2026](papers.md#subcubic-coin)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`e59893bc`](submissions.md#s-e59893bc) · [`3f49a92b`](submissions.md#s-3f49a92b)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Common randomness](#common-coin) · [Cover gather](#cover-gather)

<a name="auxiliary-vote"></a>
## Auxiliary vote

An extra vote can restrict the values that another process must consider. In a binary agreement round, one genuine shared sender can force its bit into another receiver’s view, even if the second receiver sees both bits. State what the sender checked and whether the message names a value, references one or leaves it unresolved.

Read · [Crain 2020](papers.md#auxiliary-views)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer) · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts)

Nearby · [Quorum intersection](#quorum-intersection) · [Binding a vote](#binding) · [Common randomness](#common-coin) · [Deferred votes](#deferred-vote) · [Evidence of receipt](#receipt-evidence)

<a name="binding"></a>
## Binding a vote

Evidence binds a vote to x when the same evidence from an honest sender could not have signaled another value to that receiver. Naming a primary can be enough for the primary to interpret its own proposal. A different receiver needs to consider conflicting proposals from a faulty primary.

Read · [Briët 2015](papers.md#promise-equality) · [Kontoyiannis 2014](papers.md#finite-lossless) · [Locher 2025](papers.md#minicast) · [Vos 2026](papers.md#fast-tendermint) · [Yin 2019](papers.md#basic-hotstuff) · [Sheng 2021](papers.md#bft-forensics) · [Losa 2026](papers.md#signature-free-simplex) · [Abraham 2021](papers.md#it-hotstuff) · [Cirisci 2023](papers.md#quorum-trees) · [Fitzi 2006](papers.md#statistical-equality) · [Liang 2011](papers.md#matching-set) · [Erbes 2025](papers.md#crusader-extension) · [Crain 2020](papers.md#auxiliary-views) · [Babel 2025](papers.md#mysticeti)

Inspect · [`a7704e29`](submissions.md#s-a7704e29) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`6e19a967`](submissions.md#s-6e19a967) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`6cdb044e`](submissions.md#s-6cdb044e) · [`fb797c53`](submissions.md#s-fb797c53) · [`505094bd`](submissions.md#s-505094bd) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452)

Test · [When can one byte bind a vote?](leads.md#final-code) · [Who supplies the missing bytes after a return?](leads.md#after-output) · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay) · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [Can a short vote count without the receiver checking the advertised value?](leads.md#binding-symbol) · [How many matching labels force an honest sender to have voted for x?](leads.md#fragment-origin)

Nearby · [Wire encoding](#wire-encoding) · [Side information](#side-information) · [Confusability](#confusability) · [Non-equivocation](#non-equivocation) · [Decision preconditions](#decision-conditions) · [Equivocation](#equivocation) · [Neutral reports](#neutral-report) · [What an acknowledgment confirms](#ack-binding) · [Retaining evidence across stages](#retained-evidence) · [Deferred votes](#deferred-vote) · [Protocol refinement](#protocol-refinement) · [Joint binding of vote fragments](#joint-binding) · [A label with one possible source value](#singleton-preimage) · [Auxiliary vote](#auxiliary-vote) · [What an earlier certificate proves](#indirect-certificate)

<a name="blocked-decoding"></a>
## Blocked decoding

An intact packet can arrive while the receiver still lacks the information required to interpret it. Record the time of arrival and the first time a unique interpretation becomes possible. An independent later message may resolve the vote while the original packet is still waiting. Validation and eligibility to count a vote remain separate checks.

Read · [Krasic 2022](papers.md#qpack) · [Lumezanu 2010](papers.md#informed-marking) · [Kaspi 2014](papers.md#instantaneous-coding) · [Etezadi 2014](papers.md#burst-recovery) · [Yu 2013](papers.md#instant-decode)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`505094bd`](submissions.md#s-505094bd) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452)

Test · [Can an earlier or later hint change which value a reference means?](leads.md#context-order) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [When can a shorter vote delay agreement?](leads.md#packet-order) · [What can a receiver use when a restoration overtakes its hint?](leads.md#restored-index)

Nearby · [Context synchronization](#context-synchronization) · [Confusability](#confusability) · [Causal paths](#causal-paths) · [Evidence carried into recovery](#recovery-evidence) · [Deferred votes](#deferred-vote) · [Order of local events](#event-order) · [Delayed replication](#delayed-replica) · [Instant decoding](#instant-decoding)

<a name="causal-paths"></a>
## Causal paths

A chain of local steps, sends and receives lets one event affect a later event. A path permits influence. Establishing that it actually communicated a fact requires checking what the participating processes knew and sent.

Read · [Kuznets 2019](papers.md#reliable-cone) · [Schlögl 2023](papers.md#disjoint-belief) · [Moses 2016](papers.md#action-preconditions) · [Nataf 2023](papers.md#null-messages) · [Castañeda 2022](papers.md#unbeatable) · [Lamport 2000](papers.md#lamport-bounds) · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Lamport 2004](papers.md#cheap-paxos) · [Fruzsa 2021](papers.md#fire) · [Zhao 2024](papers.md#bythos) · [Lumezanu 2010](papers.md#informed-marking) · [Etezadi 2014](papers.md#burst-recovery) · [Graham 1966](papers.md#list-schedules) · [Lundqvist 1999](papers.md#timing-inversion) · [Shrestha 2025](papers.md#sailfish)

Inspect · [`0dc2c432`](submissions.md#s-0dc2c432) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`505094bd`](submissions.md#s-505094bd) · [`62127452`](submissions.md#s-62127452) · [`4c5900eb`](submissions.md#s-4c5900eb) · [`a91bee44`](submissions.md#s-a91bee44)

Test · [Which earlier receipt changes the slowest receiver?](leads.md#queue-depth) · [Can a reply exclude a rival without hearing the last voter?](leads.md#backup-missing) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay) · [Which event could let 6 distinguish the two histories?](leads.md#observer-replay) · [Can a single target finish after two exchanges if two other parties withhold?](leads.md#silent-witness)

Nearby · [Hidden paths](#hidden-paths) · [Message delays](#communication-depth) · [Local knowledge](#local-knowledge) · [Order of local events](#event-order) · [Timing margin](#timing-margin) · [Silence and null messages](#silence) · [Relay thresholds](#relay-threshold) · [Merging executions](#execution-merging) · [Evidence of receipt](#receipt-evidence) · [Blocked decoding](#blocked-decoding) · [Scheduling anomaly](#scheduling-anomaly) · [Critical path switch](#critical-path-switch) · [Independence of events](#event-independence) · [Replaying one return](#branch-replay)

<a name="quorum-choice"></a>
## Choosing among valid quorums

Several groups may meet the same local commitment rule. Choosing one can change what another receiver learns from the acknowledgment, even at the same packet length. Check the evidence available at the final receiver before comparing completion times.

Read · [Gnan 2026](papers.md#adaptive-bqs) · [Merideth 2009](papers.md#wan-change)

Inspect · [`d956fac3`](submissions.md#s-d956fac3) · [`188b4c04`](submissions.md#s-188b4c04) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953)

Test · [Can changing one byte help a receiver that lacks a vote?](leads.md#last-receiver)

Nearby · [Quorum families](#quorum-families) · [Reusing a group report](#row-reuse) · [What an earlier certificate proves](#indirect-certificate) · [Wire encoding](#wire-encoding) · [Critical path switch](#critical-path-switch) · [Order of local events](#event-order)

<a name="common-coin"></a>
## Common randomness

A shared random choice can give participants a chance to converge despite adversarial scheduling. A proof must state who learns which outcome and when. If a random trial fails, safety must still hold. The challenge provides ideal secret sharing and hash interfaces, with no direct common-coin call.

Read · [Canetti 1993](papers.md#canetti-rabin) · [Freitas 2022](papers.md#approximate-coin) · [Cohen 2023](papers.md#oblivious-coin) · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Duan 2023](papers.md#fin) · [Mizrahi 2026](papers.md#subcubic-coin) · [Komatovic 2026](papers.md#reducer) · [Abraham 2022](papers.md#binding-crusader) · [Gelashvili 2022](papers.md#ditto) · [Qiu 2026](papers.md#suredistrib) · [Chen 2024](papers.md#ocior) · [Sony 2024](papers.md#prioritized) · [Amores-Sesar 2025](papers.md#black-marlin) · [Crain 2020](papers.md#auxiliary-views)

Test · [What work can precede reconstruction?](leads.md#delay-reveal)

Nearby · [Asynchronous secret sharing](#secret-sharing) · [Probabilistic liveness](#probabilistic-liveness) · [Leader election](#leader-election) · [Auxiliary vote](#auxiliary-vote)

<a name="rank-conditioning"></a>
## Conditioning on the competing rank

Hold every competing rank fixed before testing a proposal. Its chance of winning depends on the smallest eligible competitor. After a win that threshold is the second-smallest rank. Selecting the set of competitors from the same private observations can change the law of the threshold.

Read · [Cohen 2008](papers.md#bottom-k) · [Kleiner 2021](papers.md#rank-majorization) · [Vonlanthen 2024](papers.md#banyan)

Test · [Can different priority orders cover more possible winners?](leads.md#diverse-predictions)

Nearby · [Proposal ranking](#rank-ordering) · [Leader election](#leader-election) · [Sampling risk](#sampling-risk) · [Side information](#side-information) · [Selection probability bound](#selector-bound)

<a name="confusability"></a>
## Confusability

Two distinct source symbols can be consistent with the same information at a decoder. A zero-error code must give them distinguishable representations if that decoder needs to recover the source immediately. A receiver can also defer its choice.

Read · [Koulgi 2003](papers.md#zero-error-side) · [Lee 2015](papers.md#coded-index) · [Briët 2015](papers.md#promise-equality) · [Kaspi 2014](papers.md#instantaneous-coding) · [Kosut 2008](papers.md#sensor-ambiguity)

Inspect · [`fe1de47f`](submissions.md#s-fe1de47f) · [`9dbbeab7`](submissions.md#s-9dbbeab7)

Test · [Can two full votes share a short representation?](leads.md#hint-ambiguity) · [When can one byte bind a vote?](leads.md#final-code)

Nearby · [Side information](#side-information) · [Indistinguishable histories](#indistinguishability) · [External validity](#external-validity) · [Binding a vote](#binding) · [Blocked decoding](#blocked-decoding) · [Value renaming](#value-renaming) · [Decoding with conflicting senders](#robust-decoding)

<a name="context-synchronization"></a>
## Context synchronization

A sender and receiver must associate a compact reference with the same earlier data. An immutable position in a named stream can preserve that meaning across reordering. For a reusable position, identify which version the sender meant and when it is safe to discard the old one. Count a receipt only for the entries it actually confirms.

Read · [Pelletier 2006](papers.md#rohc-order) · [Krasic 2022](papers.md#qpack) · [Lumezanu 2010](papers.md#informed-marking) · [Spring 2000](papers.md#shared-cache)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6e19a967`](submissions.md#s-6e19a967) · [`cec3ed03`](submissions.md#s-cec3ed03)

Test · [Can an earlier or later hint change which value a reference means?](leads.md#context-order) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [What can a receiver use when a restoration overtakes its hint?](leads.md#restored-index)

Nearby · [Side information](#side-information) · [Hint streams](#hint-streaming) · [Evidence of receipt](#receipt-evidence) · [Retaining evidence across stages](#retained-evidence) · [Order of local events](#event-order) · [Blocked decoding](#blocked-decoding) · [Delayed replication](#delayed-replica) · [Instant decoding](#instant-decoding)

<a name="cover-gather"></a>
## Cover gather

Obtaining intersecting information over candidate dealers can make a hidden ranking useful. The key proof question is whether an eligible candidate is guaranteed to be common to enough views before ranks are revealed.

Read · [Das 2024](papers.md#das-setup-free) · [Abraham 2024](papers.md#asynchronous-core-set)

Nearby · [Leader election](#leader-election) · [Asynchronous secret sharing](#secret-sharing) · [Quorum intersection](#quorum-intersection)

<a name="coverage-by-deadline"></a>
## Coverage by a deadline

Count distinct demands met by the required step. Name the observer, value and step for each demand. A sender can cover more validation positions by its last broadcast and still miss an earlier demand. The receiver’s deadline additionally depends on delivery and processing.

Read · [Khuller 1999](papers.md#budgeted-coverage)

Inspect · [`222424fb`](submissions.md#s-222424fb) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`d956fac3`](submissions.md#s-d956fac3) · [`1f095b44`](submissions.md#s-1f095b44) · [`4143e18a`](submissions.md#s-4143e18a) · [`074f6bef`](submissions.md#s-074f6bef)

Test · [When does keeping position 17 early justify deferring position 9?](leads.md#ninth-position)

Nearby · [Eventual spread of validation](#validation-spread) · [Hint streams](#hint-streaming) · [Prefetch timeliness](#prefetch-timeliness) · [Timing margin](#timing-margin) · [Covering design](#covering-design)

<a name="covering-design"></a>
## Covering design

A family of blocks with k elements each, chosen from a universe of v elements, covers all sets of size t if every such set lies inside at least one block. One application is to count how many early dictionaries would be needed when each can decode only a limited number of final codes.

Read · [Gordon 1996](papers.md#covering-bound) · [Cover 1973](papers.md#enumerative) · [Khuller 1999](papers.md#budgeted-coverage)

Test · [When can one byte bind a vote?](leads.md#final-code)

Nearby · [Wire encoding](#wire-encoding) · [Lower bounds](#lower-bounds) · [Hint streams](#hint-streaming) · [Side information](#side-information) · [Intersecting families](#intersecting-families) · [Coverage by a deadline](#coverage-by-deadline)

<a name="critical-path-switch"></a>
## Critical path switch

An earlier callback can move one receiver off the longest chain of required work. Another chain then sets the finish time. Track the last required receiver under both schedules and also check for a change in the predecessor that held up the same receiver.

Read · [Lundqvist 1999](papers.md#timing-inversion) · [Perry 2014](papers.md#fastpass)

Inspect · [`cec3ed03`](submissions.md#s-cec3ed03) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04) · [`1f095b44`](submissions.md#s-1f095b44) · [`661eb2a3`](submissions.md#s-661eb2a3) · [`b3645ab2`](submissions.md#s-b3645ab2) · [`93797541`](submissions.md#s-93797541) · [`a7915086`](submissions.md#s-a7915086) · [`c5470785`](submissions.md#s-c5470785) · [`515e2a05`](submissions.md#s-515e2a05)

Test · [How much spacing actually reverses a pair of replies?](leads.md#callback-crossover) · [Can changing one byte help a receiver that lacks a vote?](leads.md#last-receiver)

Nearby · [Causal paths](#causal-paths) · [Scheduling anomaly](#scheduling-anomaly) · [Performance profile](#performance-profile) · [Queue headroom](#queue-headroom) · [Choosing among valid quorums](#quorum-choice)

<a name="quorum-certificates"></a>
## Decision evidence

An authenticated inbox lets a recipient count distinct senders. Protocol-specific constraints tell it what their messages imply. Ordinary authenticated messages do not become transferable signatures. A compressed acknowledgment can depend on earlier local state.

Read · [Abraham 2019](papers.md#vaba) · [Attiya 2024](papers.md#connected-consensus) · [Attiya 2026](papers.md#supported-broadcast) · [Abraham 2018](papers.md#thelma) · [Malkhi 1998](papers.md#byzantine-quorums) · [Albouy 2023](papers.md#modular-brb) · [Chen 2024](papers.md#ociorcool) · [Shrestha 2026](papers.md#hydrangea) · [Malkhi 2019](papers.md#flexible-bft) · [Castro 2002](papers.md#pbft-recovery) · [Gueta 2019](papers.md#sbft) · [Gupta 2021](papers.md#proof-of-execution) · [Shoup 2025](papers.md#kudzu) · [Yin 2019](papers.md#basic-hotstuff) · [Chou 2026](papers.md#minimmit) · [Jalalzai 2026](papers.md#accountable-monadbft) · [Rahli 2018](papers.md#velisarios) · [Vonlanthen 2024](papers.md#banyan) · [Babel 2025](papers.md#mysticeti)

Inspect · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`6b369eea`](submissions.md#s-6b369eea) · [`bbbde05c`](submissions.md#s-bbbde05c) · [`48487466`](submissions.md#s-48487466) · [`113c5b72`](submissions.md#s-113c5b72) · [`45176d76`](submissions.md#s-45176d76) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`eebb8312`](submissions.md#s-eebb8312) · [`d22f3555`](submissions.md#s-d22f3555) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`3fda565a`](submissions.md#s-3fda565a) · [`799d28ca`](submissions.md#s-799d28ca) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`6e19a967`](submissions.md#s-6e19a967) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`698c259f`](submissions.md#s-698c259f) · [`90900dcc`](submissions.md#s-90900dcc) · [`1e37d9d5`](submissions.md#s-1e37d9d5) · [`40fb452a`](submissions.md#s-40fb452a) · [`dced80e6`](submissions.md#s-dced80e6) · [`769be922`](submissions.md#s-769be922) · [`9ea4970a`](submissions.md#s-9ea4970a) · [`7b296f3c`](submissions.md#s-7b296f3c)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge) · [Can an incremental sender mask preserve every certificate choice?](leads.md#sender-mask) · [At which event does a single recovery value become inevitable?](leads.md#binding-prefix) · [When does sending a flexible report early pay for its extra byte?](leads.md#roster-release) · [Can the explicit roster itself select a safe family?](leads.md#family-tag) · [Can one positive voter combine reports from two different groups?](leads.md#row-combination)

Nearby · [Quorum intersection](#quorum-intersection) · [External validity](#external-validity) · [Optimistic decisions](#fast-path) · [Evidence carried into recovery](#recovery-evidence) · [Intersecting families](#intersecting-families) · [Reusing a group report](#row-reuse) · [What an earlier certificate proves](#indirect-certificate)

<a name="decision-conditions"></a>
## Decision preconditions

A fact that must hold before a particular action can preserve the specification. To test a proposed decision at an honest node, look for another legal history giving that node the same local view but requiring a different answer.

Read · [Moses 2016](papers.md#action-preconditions) · [Albouy 2023](papers.md#sync-early-rbc) · [Shoup 2025](papers.md#kudzu) · [Kampa 2023](papers.md#asymmetric-bosco) · [Civit 2026](papers.md#scalable-accountability) · [Lamport 2000](papers.md#lamport-bounds) · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Berkovits 2019](papers.md#threshold-decomposition) · [Cirisci 2023](papers.md#quorum-trees) · [Ryabinin 2025](papers.md#two-step-bounds) · [Monti 2026](papers.md#flutter) · [Martin 2002](papers.md#small-bqs) · [Fruzsa 2021](papers.md#fire) · [Fagin 1997](papers.md#knowledge-programs) · [Meyden 2026](papers.md#limited-exchange) · [Gray 2006](papers.md#paxos-commit)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`214b77e5`](submissions.md#s-214b77e5) · [`41fd8e9a`](submissions.md#s-41fd8e9a) · [`b94e35c4`](submissions.md#s-b94e35c4)

Test · [Which receiver can use a relay that is one report short?](leads.md#relay-target) · [Can one positive voter combine reports from two different groups?](leads.md#row-combination) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive)

Nearby · [Local knowledge](#local-knowledge) · [Indistinguishable histories](#indistinguishability) · [Evidence carried into recovery](#recovery-evidence) · [Early deciding and early stopping](#early-stopping) · [Non-equivocation](#non-equivocation) · [Switching a backup vote](#backup-switch) · [Binding a vote](#binding) · [Adopting a preference](#adoption) · [What an acknowledgment confirms](#ack-binding) · [Refusals and contrary votes](#refusals) · [Protocol refinement](#protocol-refinement) · [Tentative acknowledgment](#tentative-ack) · [Priority among omissions](#priority-order)

<a name="robust-decoding"></a>
## Decoding with conflicting senders

For each set of identities that could be faulty, list what the honest senders could have meant. A decision based on the reports must be safe under every surviving explanation. A unique answer obtained by discarding a rival can fail this test if a faulty sender could have supplied the reason for discarding it.

Read · [Kosut 2008](papers.md#sensor-ambiguity) · [Anilkumar 2025](papers.md#byzantine-functions)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Can any two symbolic reports exclude a second answer?](leads.md#third-symbol)

Nearby · [Confusability](#confusability) · [Possible fault sets](#fault-sets) · [Side information](#side-information) · [Joint binding of vote fragments](#joint-binding) · [Evidence carried into recovery](#recovery-evidence)

<a name="deferred-vote"></a>
## Deferred votes

A sender commits to a value and transmits a short indication first. An observer can count it toward a value only if the protocol limits which value the sender might mean, or if agreement still follows in every case of disagreement.

Read · [Wang 2019](papers.md#delayed-replication)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`42bb3623`](submissions.md#s-42bb3623) · [`1f095b44`](submissions.md#s-1f095b44) · [`f0068157`](submissions.md#s-f0068157) · [`12d106f3`](submissions.md#s-12d106f3) · [`f30463b5`](submissions.md#s-f30463b5) · [`c000ed94`](submissions.md#s-c000ed94)

Test · [What if the deferred voter heard another primary advertisement?](leads.md#known-outside) · [Can a short vote count without the receiver checking the advertised value?](leads.md#binding-symbol) · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [Does saving a byte now make an explicit vote arrive too late?](leads.md#restore-price) · [When do two matching fragments rule out a common dissenting vote?](leads.md#fragment-agreement) · [Can an earlier or later hint change which value a reference means?](leads.md#context-order) · [Who still benefits when the full vote is sent?](leads.md#restoration-residual) · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations) · [What can a receiver use when a restoration overtakes its hint?](leads.md#restored-index) · [Can any two symbolic reports exclude a second answer?](leads.md#third-symbol)

Nearby · [Binding a vote](#binding) · [Neutral reports](#neutral-report) · [Wire encoding](#wire-encoding) · [Adopting a preference](#adoption) · [Equivocation](#equivocation) · [Local knowledge](#local-knowledge) · [Excluding a known fault](#excluded-fault) · [Evidence of origin](#origin-evidence) · [Tentative acknowledgment](#tentative-ack) · [Joint binding of vote fragments](#joint-binding) · [Blocked decoding](#blocked-decoding) · [Delayed replication](#delayed-replica) · [Value renaming](#value-renaming) · [Auxiliary vote](#auxiliary-vote) · [Instant decoding](#instant-decoding)

<a name="delayed-correction"></a>
## Delayed correction

A later message from an honest sender can arrive after a receiver has used an earlier message. Verify what would stay safe if that receiver never learned of the correction before returning.

Read · [Guerraoui 2010](papers.md#abstract-bft) · [Monti 2026](papers.md#flutter) · [Wang 2019](papers.md#delayed-replication)

Inspect · [`505094bd`](submissions.md#s-505094bd)

Test · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive) · [Does saving a byte now make an explicit vote arrive too late?](leads.md#restore-price) · [Who still benefits when the full vote is sent?](leads.md#restoration-residual)

Nearby · [Order of local events](#event-order) · [Retaining evidence across stages](#retained-evidence) · [Tentative acknowledgment](#tentative-ack) · [Network assumptions](#network-assumptions) · [Delayed replication](#delayed-replica)

<a name="delayed-replica"></a>
## Delayed replication

Start another copy of unfinished work only after a chosen trigger. The original has already run until that trigger, so the comparison needs its remaining time conditional on still being unfinished. If the late message supplies extra evidence, account separately for recipients who needed that evidence and those who already had an equivalent route.

Read · [Wang 2019](papers.md#delayed-replication)

Inspect · [`cec3ed03`](submissions.md#s-cec3ed03) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04)

Test · [Who still benefits when the full vote is sent?](leads.md#restoration-residual)

Nearby · [Deferred votes](#deferred-vote) · [Delayed correction](#delayed-correction) · [Context synchronization](#context-synchronization) · [Blocked decoding](#blocked-decoding) · [Timing margin](#timing-margin)

<a name="designated-voter"></a>
## Designated local voter

An eligible report and its original sender determine one voter before any receiver chooses a group. Only that voter can use the report locally on the strength of its own explicit vote. Every ordinary interpretation must retain the voter in the group. A local interpretation may leave it outside.

Read · [Rahli 2018](papers.md#velisarios) · [Fruzsa 2021](papers.md#fire) · [Vukotic 2019](papers.md#asphalion)

Inspect · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44) · [`87d2cbb1`](submissions.md#s-87d2cbb1) · [`4fa05741`](submissions.md#s-4fa05741)

Test · [Which missing participant gets priority?](leads.md#guard-order) · [Which participant can rely on its own vote?](leads.md#local-signer) · [Which earlier voters must a second local voter retain?](leads.md#ordered-local-voters) · [Which packet arrived before the acknowledgment?](leads.md#vote-before-receipt) · [What survives an acknowledgment delivered out of order?](leads.md#late-upgrade) · [Which acknowledgment needs its exact roster?](leads.md#one-anchor)

Nearby · [Required explicit vote](#required-vote) · [Reusing a group report](#row-reuse) · [Local knowledge](#local-knowledge) · [Supporting group](#supporting-group) · [Non-equivocation](#non-equivocation) · [Who can use an upgraded reply](#recipient-upgrade) · [What an earlier certificate proves](#indirect-certificate)

<a name="distributed-knowledge"></a>
## Distributed knowledge

A fact follows from a group’s combined views if it holds at all points compatible with every one of those views at once. Individual processors can still lack the fact. Write down the receiver’s view before importing a sender’s private choice into a decision rule.

Read · [Halpern 1990](papers.md#joint-views)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`4629e43b`](submissions.md#s-4629e43b) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts)

Nearby · [Local knowledge](#local-knowledge) · [Indistinguishable histories](#indistinguishability) · [Evidence of receipt](#receipt-evidence) · [Side information](#side-information) · [Evidence from a sender’s choice of message](#implicit-evidence)

<a name="document-exchange"></a>
## Document exchange

One party sends a summary that lets another recover a related document. A common problem assumes a bound on the edit distance between the two strings. For a row of values, changing the order can invalidate a distance estimate based on set overlap.

Read · [Haeupler 2019](papers.md#optimal-exchange) · [Cheng 2018](papers.md#deterministic-sketch) · [Belazzougui 2015](papers.md#early-exchange)

Test · [Can a small difference between sets still need a large edit sketch?](leads.md#row-distance)

Nearby · [Side information](#side-information) · [Wire encoding](#wire-encoding) · [Erasure coding](#erasure-coding)

<a name="early-stopping"></a>
## Early deciding and early stopping

A participant can fix its answer before it stops helping others. An early stopping guarantee often depends on how many failures actually occur. When measuring an optimization, ask about the first decision, the last required decision and the last send separately.

Read · [Dolev 2013](papers.md#cost-deciding) · [Albouy 2023](papers.md#sync-early-rbc) · [Elsheimy 2026](papers.md#near-stopping) · [Cohen 2019](papers.md#randomized-round-bound) · [Castañeda 2022](papers.md#unbeatable)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`b94e35c4`](submissions.md#s-b94e35c4) · [`f131b751`](submissions.md#s-f131b751) · [`1be45381`](submissions.md#s-1be45381) · [`90900dcc`](submissions.md#s-90900dcc) · [`202ff223`](submissions.md#s-202ff223) · [`daaccf94`](submissions.md#s-daaccf94) · [`e4e7985f`](submissions.md#s-e4e7985f) · [`9c417458`](submissions.md#s-9c417458)

Test · [When does a lower mean hide more slow cases?](leads.md#paired-tail) · [Which receiver can use a relay that is one report short?](leads.md#relay-target) · [Which participant actually sets the time of the last return?](leads.md#delivery-gap) · [Who supplies the missing bytes after a return?](leads.md#after-output)

Nearby · [Message delays](#communication-depth) · [Optimistic decisions](#fast-path) · [Lower bounds](#lower-bounds) · [Decision preconditions](#decision-conditions) · [Totality delay](#totality-delay) · [Hidden paths](#hidden-paths)

<a name="equivocation"></a>
## Equivocation

A sender equivocates when it conveys incompatible statements on one subject to different recipients. Authenticated point-to-point delivery identifies the sender of each message. It still allows a faulty sender to tell two observers different things.

Read · [Ladelsky 2026](papers.md#finwhale) · [Vos 2026](papers.md#fast-tendermint) · [García-Pérez 2019](papers.md#federated-quorums) · [Sheng 2021](papers.md#bft-forensics) · [Civit 2026](papers.md#scalable-accountability) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Jalalzai 2026](papers.md#accountable-monadbft) · [Lamport 1982](papers.md#byz-generals) · [Duan 2014](papers.md#bchain)

Inspect · [`a7704e29`](submissions.md#s-a7704e29) · [`505094bd`](submissions.md#s-505094bd)

Test · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers)

Nearby · [Non-equivocation](#non-equivocation) · [Binding a vote](#binding) · [Split-brain behavior](#split-brain) · [Evidence carried into recovery](#recovery-evidence) · [Local knowledge](#local-knowledge) · [Neutral reports](#neutral-report) · [Refusals and contrary votes](#refusals) · [Deferred votes](#deferred-vote)

<a name="erasure-coding"></a>
## Erasure coding

Represent a message by indexed pieces so a sufficient subset of correct pieces recovers the original. Two receivers can each decode successfully and still disagree if they relied on different, inconsistent pieces. Count the correct coordinates the receivers must share.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Abraham 2025](papers.md#graded-dispersal) · [Abraham 2025](papers.md#abel) · [Reed 1960](papers.md#reed-solomon) · [Chen 2021](papers.md#cool) · [Alhaddad 2022](papers.md#balanced-brb) · [Chen 2024](papers.md#ociorcool) · [Chen 2025](papers.md#ocioracool) · [Wang 2026](papers.md#coded-brb-benchmark) · [Lee 2015](papers.md#coded-index) · [Cheng 2018](papers.md#deterministic-sketch) · [Kerur 2026](papers.md#elastic-quorums) · [Liang 2011](papers.md#matching-set) · [Patra 2011](papers.md#code-core) · [Civit 2023](papers.md#every-bit) · [Erbes 2025](papers.md#crusader-extension)

Inspect · [`6b369eea`](submissions.md#s-6b369eea)

Test · [How many correct coordinates must two receivers share?](leads.md#coordinate-binding) · [When does a coded broadcast reduce the last receiver’s delay?](leads.md#coded-cost) · [When do two matching fragments rule out a common dissenting vote?](leads.md#fragment-agreement)

Nearby · [Information dispersal](#dispersal) · [Wire encoding](#wire-encoding) · [Quorum intersection](#quorum-intersection) · [Document exchange](#document-exchange) · [Joint binding of vote fragments](#joint-binding)

<a name="validation-spread"></a>
## Eventual spread of validation

Under the liveness assumptions, once one honest party proposes or validates a value, all honest parties eventually validate it. A return still requires a proposal in the abstract history and validation by that specific party. A Byzantine proposal by itself need never trigger spread.

Read · [Civit 2023](papers.md#validity-of-consensus) · [Cachin 2001](papers.md#ckps) · [Lu 2020](papers.md#dumbo-mvba)

Inspect · [`28602efb`](submissions.md#s-28602efb) · [`505094bd`](submissions.md#s-505094bd) · [`05160cc5`](submissions.md#s-05160cc5) · [`22cacd0e`](submissions.md#s-22cacd0e) · [`cc2db5e9`](submissions.md#s-cc2db5e9)

Test · [When can a party safely wait for validation of a recovered value?](leads.md#wait-for-validation) · [When does keeping position 17 early justify deferring position 9?](leads.md#ninth-position)

Nearby · [External validity](#external-validity) · [Evidence of origin](#origin-evidence) · [Probabilistic liveness](#probabilistic-liveness) · [Protocol refinement](#protocol-refinement) · [Order of local events](#event-order) · [Coverage by a deadline](#coverage-by-deadline)

<a name="recovery-evidence"></a>
## Evidence carried into recovery

Information an honest node can still rely on when an optimistic step ends without a local decision. Check who sent each report, whether a receiver can reconstruct its value, and what another node might have decided from messages that are still delayed.

Read · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Abraham 2022](papers.md#binding-crusader) · [Attiya 2024](papers.md#connected-consensus) · [Abraham 2017](papers.md#revisiting-recovery) · [Abraham 2018](papers.md#thelma) · [Gelashvili 2022](papers.md#ditto) · [Malkhi 1998](papers.md#byzantine-quorums) · [Alhaddad 2022](papers.md#balanced-brb) · [Albouy 2023](papers.md#modular-brb) · [Chen 2025](papers.md#ocioracool) · [Dutta 2005](papers.md#dgv-best-case) · [Martin 2006](papers.md#fab-paxos) · [Shrestha 2026](papers.md#hydrangea) · [Yu 2026](papers.md#hydrozoan) · [Howard 2017](papers.md#flexible-paxos) · [Howard 2021](papers.md#fast-flexible) · [Howard 2022](papers.md#relaxed-paxos) · [Malkhi 2019](papers.md#flexible-bft) · [Castro 2002](papers.md#pbft-recovery) · [Kotla 2009](papers.md#zyzzyva) · [Gupta 2021](papers.md#proof-of-execution) · [Kang 2025](papers.md#hotstuff-one) · [Kuznets 2019](papers.md#reliable-cone) · [Schlögl 2023](papers.md#disjoint-belief) · [Locher 2025](papers.md#minicast) · [Mizrahi 2026](papers.md#pullcast) · [Ladelsky 2026](papers.md#finwhale) · [Shoup 2025](papers.md#kudzu) · [Yin 2019](papers.md#basic-hotstuff) · [Sheng 2021](papers.md#bft-forensics) · [Civit 2026](papers.md#scalable-accountability) · [Goren 2020](papers.md#silence) · [Goren 2019](papers.md#common-case) · [Abraham 2021](papers.md#it-hotstuff) · [Chou 2026](papers.md#minimmit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Jalalzai 2026](papers.md#accountable-monadbft) · [Lu 2022](papers.md#bolt-dumbo) · [Padon 2017](papers.md#paxos-epr) · [Losa 2020](papers.md#verified-stellar) · [Li 2023](papers.md#reconfigurable-quorums) · [Kerur 2026](papers.md#elastic-quorums) · [Lamport 2006](papers.md#fast-paxos) · [Ryabinin 2025](papers.md#two-step-bounds) · [Guerraoui 2010](papers.md#abstract-bft) · [Qian 2026](papers.md#aspen) · [Lamport 2004](papers.md#cheap-paxos) · [Vonlanthen 2024](papers.md#banyan) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Erbes 2025](papers.md#crusader-extension) · [Etezadi 2014](papers.md#burst-recovery) · [Gray 2006](papers.md#paxos-commit) · [Polyanskii 2026](papers.md#vantage) · [Suri-Payer 2021](papers.md#basil) · [Enes 2020](papers.md#atlas-fast)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`6b369eea`](submissions.md#s-6b369eea) · [`45176d76`](submissions.md#s-45176d76) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`30d31164`](submissions.md#s-30d31164) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`6e19a967`](submissions.md#s-6e19a967) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`505094bd`](submissions.md#s-505094bd) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953)

Test · [Can a revocable preference speed up a binding vote?](leads.md#provisional-recovery) · [When does sending a flexible report early pay for its extra byte?](leads.md#roster-release) · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [Can a receiver finish without a third message from one active sender?](leads.md#last-sender) · [Does recovery actually need the same honest witness?](leads.md#triple-view) · [What does a reply still permit its sender to do?](leads.md#frozen-cut) · [Can one remote observer return with only four confirmations?](leads.md#four-replies) · [Which receiver can use a relay that is one report short?](leads.md#relay-target) · [Can one positive voter combine reports from two different groups?](leads.md#row-combination) · [When can a backup voter acknowledge a different proposal?](leads.md#switch-witness) · [Who supplies the missing bytes after a return?](leads.md#after-output) · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay) · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [When can a report of silence help cancel a value?](leads.md#missing-voter) · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Which packet arrived before the acknowledgment?](leads.md#vote-before-receipt) · [What evidence replaces the sixth peer’s response?](leads.md#omitted-peer-evidence) · [Which disclosures can a slower participant still obtain after a fast return?](leads.md#send-after-return) · [When do two matching fragments rule out a common dissenting vote?](leads.md#fragment-agreement) · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer) · [Can any two symbolic reports exclude a second answer?](leads.md#third-symbol) · [Can two recipients clear their options separately?](leads.md#two-options) · [Which acknowledgment needs its exact roster?](leads.md#one-anchor)

Nearby · [Decision evidence](#quorum-certificates) · [Optimistic decisions](#fast-path) · [Fallback and locks](#fallback) · [Quorum intersection](#quorum-intersection) · [Indistinguishable histories](#indistinguishability) · [Quorum families](#quorum-families) · [Local knowledge](#local-knowledge) · [Speculative replies](#speculative-replies) · [Decision preconditions](#decision-conditions) · [Switching a backup vote](#backup-switch) · [Possible fault sets](#fault-sets) · [Equivocation](#equivocation) · [Adopting a preference](#adoption) · [Neutral reports](#neutral-report) · [What an acknowledgment confirms](#ack-binding) · [Silence and null messages](#silence) · [Refusals and contrary votes](#refusals) · [Retaining evidence across stages](#retained-evidence) · [Nullification](#nullification) · [Evidence of origin](#origin-evidence) · [Tentative acknowledgment](#tentative-ack) · [Threshold for recovering a prior decision](#recovery-threshold) · [How a decision changes later messages](#decision-dependent-communication) · [Blocked decoding](#blocked-decoding) · [Decoding with conflicting senders](#robust-decoding) · [When a negative reply counts](#conditional-denial) · [What an earlier certificate proves](#indirect-certificate)

<a name="implicit-evidence"></a>
## Evidence from a sender’s choice of message

An honest sender may use a short message only after a local check. A receiver can infer the checked fact if it rules out every other honest way to send the same message. A Byzantine sender can ignore the check. A proof that at least one sender was honest may suffice even if the receiver cannot identify that sender.

Read · [Halpern 1992](papers.md#sequence) · [Fagin 1997](papers.md#knowledge-programs) · [Bonomi 2021](papers.md#bracha-dolev) · [Gray 2006](papers.md#paxos-commit)

Inspect · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`36d15460`](submissions.md#s-36d15460) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`5f1f4099`](submissions.md#s-5f1f4099)

Test · [Must a receiver identify the honest relay?](leads.md#identify-relay)

Nearby · [What an acknowledgment confirms](#ack-binding) · [Evidence of receipt](#receipt-evidence) · [Local knowledge](#local-knowledge) · [Wire encoding](#wire-encoding) · [Relay thresholds](#relay-threshold) · [Distributed knowledge](#distributed-knowledge) · [Value renaming](#value-renaming)

<a name="origin-evidence"></a>
## Evidence of origin

A vote, an authenticated proposal and a relay of a proposal establish different facts about who supplied a value. Keep track of the exact fact an honest participant must have established, especially when counting the same report toward a group and a minimum number of origins.

Read · [Berkovits 2019](papers.md#threshold-decomposition) · [Padon 2017](papers.md#paxos-epr) · [Kerur 2026](papers.md#elastic-quorums) · [Rahli 2018](papers.md#velisarios) · [Fruzsa 2021](papers.md#fire) · [Vukotic 2019](papers.md#asphalion) · [Cachin 2001](papers.md#ckps) · [Fitzi 2006](papers.md#statistical-equality) · [Patra 2011](papers.md#code-core) · [Civit 2023](papers.md#every-bit)

Inspect · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b)

Test · [Can a short vote count without the receiver checking the advertised value?](leads.md#binding-symbol) · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [When can a party safely wait for validation of a recovered value?](leads.md#wait-for-validation) · [How many matching labels force an honest sender to have voted for x?](leads.md#fragment-origin) · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations)

Nearby · [External validity](#external-validity) · [Reusing a group report](#row-reuse) · [Neutral reports](#neutral-report) · [Relay thresholds](#relay-threshold) · [Deferred votes](#deferred-vote) · [Evidence carried into recovery](#recovery-evidence) · [Supporting group](#supporting-group) · [Required explicit vote](#required-vote) · [Evidence of receipt](#receipt-evidence) · [Eventual spread of validation](#validation-spread) · [Joint binding of vote fragments](#joint-binding) · [A label with one possible source value](#singleton-preimage)

<a name="receipt-evidence"></a>
## Evidence of receipt

A fact about which message an honest participant processed before a particular action. A send establishes that a packet existed. A later response may establish receipt of some packet from that sender. If the sender could equivocate, the proof must link the response to the particular value or label it needs.

Read · [Lamport 2004](papers.md#cheap-paxos) · [Fruzsa 2021](papers.md#fire) · [Zhao 2024](papers.md#bythos) · [Aguilera 2021](papers.md#frugal) · [Halpern 1992](papers.md#sequence) · [Bonomi 2021](papers.md#bracha-dolev) · [Liang 2011](papers.md#matching-set) · [Patra 2011](papers.md#code-core) · [Krasic 2022](papers.md#qpack) · [Halpern 1990](papers.md#joint-views) · [Gray 2006](papers.md#paxos-commit) · [Polyanskii 2026](papers.md#vantage) · [Duan 2014](papers.md#bchain)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0)

Test · [Which participant can rely on its own vote?](leads.md#local-signer) · [Which packet arrived before the acknowledgment?](leads.md#vote-before-receipt) · [What evidence replaces the sixth peer’s response?](leads.md#omitted-peer-evidence) · [Must a receiver identify the honest relay?](leads.md#identify-relay) · [Can an earlier or later hint change which value a reference means?](leads.md#context-order) · [When can a shorter vote delay agreement?](leads.md#packet-order) · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts) · [What can a receiver use when a restoration overtakes its hint?](leads.md#restored-index) · [What survives an acknowledgment delivered out of order?](leads.md#late-upgrade)

Nearby · [Order of local events](#event-order) · [Causal paths](#causal-paths) · [What an acknowledgment confirms](#ack-binding) · [Retaining evidence across stages](#retained-evidence) · [Evidence of origin](#origin-evidence) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Context synchronization](#context-synchronization) · [Distributed knowledge](#distributed-knowledge) · [Auxiliary vote](#auxiliary-vote) · [Instant decoding](#instant-decoding) · [Who can use an upgraded reply](#recipient-upgrade)

<a name="excluded-fault"></a>
## Excluding a known fault

If one of two possible faults must lie outside a group, at most one fault can remain inside. A proof can make that conditional deduction without the observer being able to identify a faulty participant when it acts.

Read · [Berkovits 2019](papers.md#threshold-decomposition) · [Sheff 2020](papers.md#heterogeneous-paxos) · [Kokoris-Kogias 2026](papers.md#orcaella)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`36d15460`](submissions.md#s-36d15460)

Test · [What if the deferred voter heard another primary advertisement?](leads.md#known-outside) · [Can five reports preserve a decision made from six votes?](leads.md#recover-six-from-five) · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer)

Nearby · [Possible fault sets](#fault-sets) · [Quorum intersection](#quorum-intersection) · [Local knowledge](#local-knowledge) · [Non-equivocation](#non-equivocation) · [Deferred votes](#deferred-vote) · [Threshold for recovering a prior decision](#recovery-threshold)

<a name="external-validity"></a>
## External validity

Before returning a value, the deciding honest node must have validated it locally. A Byzantine participant may propose an arbitrary value. Seeing a plausible short reference alone cannot meet that local condition. The fallback’s validation propagation assumption belongs to the progress proof.

Read · [Civit 2024](papers.md#hash-ext) · [Abraham 2019](papers.md#vaba) · [Duan 2023](papers.md#fin) · [Abraham 2024](papers.md#asynchronous-core-set) · [Civit 2023](papers.md#validity-of-consensus) · [Komatovic 2026](papers.md#reducer) · [Attiya 2024](papers.md#connected-consensus) · [Abraham 2025](papers.md#abel) · [Chen 2024](papers.md#ocior) · [Sony 2024](papers.md#prioritized) · [Constantinescu 2025](papers.md#network-agnostic-validity) · [Efron 2026](papers.md#lifeline) · [Kampa 2023](papers.md#asymmetric-bosco) · [Vos 2026](papers.md#fast-tendermint) · [Goren 2019](papers.md#common-case) · [Cachin 2001](papers.md#ckps) · [Lu 2020](papers.md#dumbo-mvba) · [Civit 2023](papers.md#every-bit) · [Erbes 2025](papers.md#crusader-extension)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`7f439355`](submissions.md#s-7f439355) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`b8ab603b`](submissions.md#s-b8ab603b)

Test · [What does a two-byte rank erase?](leads.md#collision) · [When does a third sender help?](leads.md#priority-coverage) · [How many correct coordinates must two receivers share?](leads.md#coordinate-binding) · [Can two full votes share a short representation?](leads.md#hint-ambiguity) · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [When can a party safely wait for validation of a recovered value?](leads.md#wait-for-validation) · [How many matching labels force an honest sender to have voted for x?](leads.md#fragment-origin)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [Wire encoding](#wire-encoding) · [Confusability](#confusability) · [Adopting a preference](#adoption) · [Evidence of origin](#origin-evidence) · [Eventual spread of validation](#validation-spread)

<a name="fallback"></a>
## Fallback and locks

If optimistic voting stalls, participants move into a path with a general termination proof. A decision made by one honest node just before this transition constrains every outcome still possible after the transition. Test the case where only one receiver saw enough votes.

Read · [Das 2024](papers.md#das-setup-free) · [Canetti 1993](papers.md#canetti-rabin) · [Fischer 1985](papers.md#flp) · [Duan 2023](papers.md#fin) · [Bertrand 2019](papers.md#round-rigid-verification) · [Abraham 2022](papers.md#binding-crusader) · [Attiya 2024](papers.md#connected-consensus) · [Abraham 2025](papers.md#abel) · [Danezis 2025](papers.md#random-asynchrony) · [Abraham 2017](papers.md#revisiting-recovery) · [Abraham 2018](papers.md#thelma) · [Gelashvili 2022](papers.md#ditto) · [Huang 2025](papers.md#chitu) · [Qiu 2026](papers.md#suredistrib) · [Chen 2025](papers.md#ocioracool) · [Song 2008](papers.md#bosco) · [Alpos 2024](papers.md#asymmetric-trust) · [Castro 2002](papers.md#pbft-recovery) · [Kampa 2023](papers.md#asymmetric-bosco) · [Vos 2026](papers.md#fast-tendermint) · [Li 2023](papers.md#quorum-subsumption) · [Goren 2019](papers.md#common-case) · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Losa 2026](papers.md#signature-free-simplex) · [Abraham 2021](papers.md#it-hotstuff) · [Lu 2022](papers.md#bolt-dumbo) · [Bertrand 2022](papers.md#holistic-verification) · [Guerraoui 2010](papers.md#abstract-bft) · [Monti 2026](papers.md#flutter)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`e4fae483`](submissions.md#s-e4fae483) · [`3fda565a`](submissions.md#s-3fda565a) · [`68086856`](submissions.md#s-68086856) · [`4c5900eb`](submissions.md#s-4c5900eb) · [`dd15b619`](submissions.md#s-dd15b619) · [`bc736549`](submissions.md#s-bc736549) · [`f131b751`](submissions.md#s-f131b751) · [`202ff223`](submissions.md#s-202ff223) · [`daaccf94`](submissions.md#s-daaccf94) · [`523e8033`](submissions.md#s-523e8033) · [`e4e7985f`](submissions.md#s-e4e7985f)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge) · [Would retaining an unresolved nomination save a full vote?](leads.md#pending-nomination) · [At which event does a single recovery value become inevitable?](leads.md#binding-prefix) · [Does a pacing rule still recover if useful arrival orders disappear?](leads.md#pace-counterfactual) · [How much queue variation can a priority vote tolerate?](leads.md#trailer-window) · [Can a revocable preference speed up a binding vote?](leads.md#provisional-recovery) · [When does a third sender help?](leads.md#priority-coverage) · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive)

Nearby · [Optimistic decisions](#fast-path) · [Probabilistic liveness](#probabilistic-liveness) · [Decision evidence](#quorum-certificates) · [Timing margin](#timing-margin) · [Evidence carried into recovery](#recovery-evidence) · [Adopting a preference](#adoption) · [Retaining evidence across stages](#retained-evidence)

<a name="hidden-paths"></a>
## Hidden paths

A participant’s observations may be compatible with a chain of messages carrying an unseen value through earlier rounds. Check whether a single admissible execution realizes all the missing links. A path that survives can rule out an early decision in some crash models.

Read · [Dolev 2013](papers.md#cost-deciding) · [Castañeda 2022](papers.md#unbeatable) · [Winkler 2023](papers.md#oblivious-adversaries)

Test · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [Can the missing reply hide a chain of earlier endorsements?](leads.md#missing-chain)

Nearby · [Indistinguishable histories](#indistinguishability) · [Early deciding and early stopping](#early-stopping) · [Possible fault sets](#fault-sets) · [Message adversaries](#message-adversary) · [Causal paths](#causal-paths)

<a name="hidden-slot"></a>
## Hidden proposal slot

After identifying the other proposals in a shuffled list, one slot holds the target and the rest are private alternatives. If changing the target slot leaves a peer’s independent actions fixed, a replay argument can limit how many assignments permit a return without that peer’s response.

Read · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Border 1991](papers.md#border) · [Bavarian 2020](papers.md#correlated-selection)

Inspect · [`e4fae483`](submissions.md#s-e4fae483) · [`28602efb`](submissions.md#s-28602efb) · [`2b99c208`](submissions.md#s-2b99c208) · [`3cefc635`](submissions.md#s-3cefc635)

Test · [Can different priority orders cover more possible winners?](leads.md#diverse-predictions) · [What evidence replaces the sixth peer’s response?](leads.md#omitted-peer-evidence)

Nearby · [Indistinguishable histories](#indistinguishability) · [Side information](#side-information) · [Merging executions](#execution-merging) · [Local knowledge](#local-knowledge) · [Selection probability bound](#selector-bound)

<a name="hint-streaming"></a>
## Hint streams

A sender transmits likely candidates before its final row is ready. A short index later refers to the receiver’s copy of that stream. Count the cost of the hint, the index and any delay before the reference becomes usable. Provide an explicit rescue path for partial delivery.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Locher 2026](papers.md#locher-failure) · [Abraham 2025](papers.md#graded-dispersal) · [Attiya 2026](papers.md#supported-broadcast) · [Gordon 1996](papers.md#covering-bound) · [Cover 1973](papers.md#enumerative) · [Krasic 2022](papers.md#qpack) · [Alizadeh 2012](papers.md#bandwidth-headroom) · [Spring 2000](papers.md#shared-cache) · [Srinath 2007](papers.md#feedback-prefetch) · [Khuller 1999](papers.md#budgeted-coverage)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`e4fae483`](submissions.md#s-e4fae483) · [`113c5b72`](submissions.md#s-113c5b72) · [`6c890c93`](submissions.md#s-6c890c93) · [`0c7db132`](submissions.md#s-0c7db132) · [`69b6e091`](submissions.md#s-69b6e091) · [`d22f3555`](submissions.md#s-d22f3555) · [`30d31164`](submissions.md#s-30d31164) · [`d197dff8`](submissions.md#s-d197dff8) · [`63a94a20`](submissions.md#s-63a94a20) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`5be852ee`](submissions.md#s-5be852ee) · [`621a7454`](submissions.md#s-621a7454) · [`597055b7`](submissions.md#s-597055b7) · [`218e05be`](submissions.md#s-218e05be) · [`c5810572`](submissions.md#s-c5810572) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`28602efb`](submissions.md#s-28602efb) · [`d63ef864`](submissions.md#s-d63ef864) · [`2b99c208`](submissions.md#s-2b99c208) · [`b8016cc3`](submissions.md#s-b8016cc3) · [`7922cfab`](submissions.md#s-7922cfab) · [`5acab2a0`](submissions.md#s-5acab2a0) · [`b77fe264`](submissions.md#s-b77fe264) · [`6e19a967`](submissions.md#s-6e19a967) · [`222424fb`](submissions.md#s-222424fb) · [`531e11b1`](submissions.md#s-531e11b1) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`1a6291d8`](submissions.md#s-1a6291d8) · [`698c259f`](submissions.md#s-698c259f) · [`030b0ad4`](submissions.md#s-030b0ad4) · [`506fd9da`](submissions.md#s-506fd9da) · [`b59d0699`](submissions.md#s-b59d0699) · [`515e2a05`](submissions.md#s-515e2a05)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even) · [How much can a delayed close save?](leads.md#one-extra-event) · [Would retaining an unresolved nomination save a full vote?](leads.md#pending-nomination) · [Which earlier receipt changes the slowest receiver?](leads.md#queue-depth) · [Can two advertisements stay in the same order under a larger shift?](leads.md#first-offset) · [Can another batch speed up the last vote?](leads.md#last-hint) · [Can a sample guide timing without weakening the agreement test?](leads.md#sampling-guard) · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [When do two matching fragments rule out a common dissenting vote?](leads.md#fragment-agreement) · [Can an earlier or later hint change which value a reference means?](leads.md#context-order) · [When does keeping position 17 early justify deferring position 9?](leads.md#ninth-position)

Nearby · [Wire encoding](#wire-encoding) · [Progress estimation](#progress-estimation) · [Order of local events](#event-order) · [Side information](#side-information) · [Covering design](#covering-design) · [A label with one possible source value](#singleton-preimage) · [Context synchronization](#context-synchronization) · [Queue headroom](#queue-headroom) · [Prefetch timeliness](#prefetch-timeliness) · [Coverage by a deadline](#coverage-by-deadline)

<a name="decision-dependent-communication"></a>
## How a decision changes later messages

An early return can affect the evidence available to a slower participant. Check whether a participant still sends its vote, recovery state and any needed correction after returning. An eventual delivery guarantee applies only to messages that someone sends.

Read · [Meyden 2026](papers.md#limited-exchange)

Inspect · [`505094bd`](submissions.md#s-505094bd)

Test · [Which disclosures can a slower participant still obtain after a fast return?](leads.md#send-after-return)

Nearby · [Order of local events](#event-order) · [Retaining evidence across stages](#retained-evidence) · [Probabilistic liveness](#probabilistic-liveness) · [Evidence carried into recovery](#recovery-evidence) · [Totality delay](#totality-delay)

<a name="incast"></a>
## Incast

Many senders respond to one receiver within a short interval. Their combined demand can exceed the capacity of a shared link or handler queue. In a finite replay identify the first busy interval and which required reply waits behind the others. The delay can arise even in a model without packet loss.

Read · [Alizadeh 2010](papers.md#incast-jitter) · [Aggarwal 2000](papers.md#pacing-synchronization) · [Perry 2014](papers.md#fastpass) · [Montazeri 2018](papers.md#homa)

Inspect · [`42bb3623`](submissions.md#s-42bb3623)

Test · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [Who still benefits when the full vote is sent?](leads.md#restoration-residual)

Nearby · [Queue headroom](#queue-headroom) · [Order of local events](#event-order) · [Quorum load](#quorum-load) · [Totality delay](#totality-delay) · [Preemption lag](#preemption-lag)

<a name="event-independence"></a>
## Independence of events

Two transitions can be independent if taking one preserves whether the other is enabled, and taking both in either order reaches the same state whenever both were enabled. Specify whether state includes the first vote, pending transmissions, clocks and measured cost before using this test to skip an order.

Read · [Flanagan 2005](papers.md#dynamic-por)

Inspect · [`0dc2c432`](submissions.md#s-0dc2c432) · [`d956fac3`](submissions.md#s-d956fac3) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Which orders can the membership test safely forget?](leads.md#checkpoint-order)

Nearby · [Order of local events](#event-order) · [Lean certificate and replay](#verification) · [Local knowledge](#local-knowledge) · [Causal paths](#causal-paths)

<a name="indistinguishability"></a>
## Indistinguishable histories

Two executions look the same at a participant when its initial state, incoming events, supported local choices and visible oracle replies are the same up to the comparison point. The other participants may have acted quite differently. Copying a history requires checking its causal dependencies. An honest sender cannot be assigned incompatible histories in the same execution.

Read · [Fischer 1985](papers.md#flp) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Abraham 2017](papers.md#revisiting-recovery) · [Dutta 2005](papers.md#dgv-best-case) · [Martin 2006](papers.md#fab-paxos) · [Abraham 2021](papers.md#authenticated-good-case) · [Constantinescu 2025](papers.md#network-agnostic-validity) · [Shrestha 2026](papers.md#hydrangea) · [Halpern 2001](papers.md#eventual-knowledge) · [Kuznets 2019](papers.md#reliable-cone) · [Moses 2016](papers.md#action-preconditions) · [Cohen 2019](papers.md#randomized-round-bound) · [Castañeda 2022](papers.md#unbeatable) · [Winkler 2023](papers.md#oblivious-adversaries) · [Lamport 1982](papers.md#byz-generals) · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Halpern 1990](papers.md#joint-views) · [Bouajjani 2018](papers.md#renaming-violations) · [Goren 2022](papers.md#probabilistic-views)

Inspect · [`fd274d59`](submissions.md#s-fd274d59) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`45176d76`](submissions.md#s-45176d76)

Test · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [Can a receiver finish without a third message from one active sender?](leads.md#last-sender) · [Does recovery actually need the same honest witness?](leads.md#triple-view) · [Can a reply exclude a rival without hearing the last voter?](leads.md#backup-missing) · [Can one remote observer return with only four confirmations?](leads.md#four-replies) · [When can a backup voter acknowledge a different proposal?](leads.md#switch-witness) · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [Can the missing reply hide a chain of earlier endorsements?](leads.md#missing-chain) · [Which event could let 6 distinguish the two histories?](leads.md#observer-replay) · [Can five reports preserve a decision made from six votes?](leads.md#recover-six-from-five) · [Can a single target finish after two exchanges if two other parties withhold?](leads.md#silent-witness) · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts)

Nearby · [Evidence carried into recovery](#recovery-evidence) · [Order of local events](#event-order) · [Lower bounds](#lower-bounds) · [Local knowledge](#local-knowledge) · [Confusability](#confusability) · [Decision preconditions](#decision-conditions) · [Possible fault sets](#fault-sets) · [Hidden paths](#hidden-paths) · [Merging executions](#execution-merging) · [Hidden proposal slot](#hidden-slot) · [Distributed knowledge](#distributed-knowledge) · [Replaying one return](#branch-replay)

<a name="dispersal"></a>
## Information dispersal

Send pieces first and retrieve a full value only when needed. The cost calculation must include the checks for consistency, retrieval messages and the sender failures the retrieval rule must tolerate. At 64 bytes the framing overhead alone can erase the gain.

Read · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Civit 2024](papers.md#hash-ext) · [Locher 2025](papers.md#locher-broadcast) · [Shrestha 2025](papers.md#opt-rbc) · [Komatovic 2026](papers.md#reducer) · [Abraham 2025](papers.md#graded-dispersal) · [Abraham 2025](papers.md#abel) · [Chen 2024](papers.md#ocior) · [Reed 1960](papers.md#reed-solomon) · [Chen 2021](papers.md#cool) · [Alhaddad 2022](papers.md#balanced-brb) · [Chen 2024](papers.md#ociorcool) · [Chen 2025](papers.md#ocioracool) · [Wang 2026](papers.md#coded-brb-benchmark) · [Albouy 2025](papers.md#message-adversary) · [Locher 2025](papers.md#minicast) · [Locher 2026](papers.md#minicast-rounds) · [Kerur 2026](papers.md#elastic-quorums) · [Lu 2020](papers.md#dumbo-mvba) · [Civit 2023](papers.md#every-bit)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even) · [How many correct coordinates must two receivers share?](leads.md#coordinate-binding) · [Who supplies the missing bytes after a return?](leads.md#after-output)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Wire encoding](#wire-encoding) · [Hint streams](#hint-streaming) · [Erasure coding](#erasure-coding)

<a name="input-pacing"></a>
## Input pacing

A sender can separate announcements by varying release work and frame length. Release work affects every destination, while a longer message also consumes service at each copy. Count both the delay and extra queue occupancy.

Read · [Danezis 2025](papers.md#random-asynchrony) · [Sony 2024](papers.md#prioritized) · [Alizadeh 2012](papers.md#bandwidth-headroom) · [Aggarwal 2000](papers.md#pacing-synchronization) · [Perry 2014](papers.md#fastpass)

Inspect · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6bf452f6`](submissions.md#s-6bf452f6) · [`113c5b72`](submissions.md#s-113c5b72) · [`6c890c93`](submissions.md#s-6c890c93) · [`eebb8312`](submissions.md#s-eebb8312) · [`28c427b2`](submissions.md#s-28c427b2) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`63a94a20`](submissions.md#s-63a94a20) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`621a7454`](submissions.md#s-621a7454) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`218e05be`](submissions.md#s-218e05be) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`d63ef864`](submissions.md#s-d63ef864) · [`7922cfab`](submissions.md#s-7922cfab) · [`1bc7fde5`](submissions.md#s-1bc7fde5) · [`214b77e5`](submissions.md#s-214b77e5) · [`6a1f3ca7`](submissions.md#s-6a1f3ca7) · [`b77fe264`](submissions.md#s-b77fe264) · [`222424fb`](submissions.md#s-222424fb) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`418b1908`](submissions.md#s-418b1908) · [`d956fac3`](submissions.md#s-d956fac3) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`719dabb7`](submissions.md#s-719dabb7) · [`22cacd0e`](submissions.md#s-22cacd0e) · [`1b5fb1be`](submissions.md#s-1b5fb1be) · [`a7915086`](submissions.md#s-a7915086) · [`515e2a05`](submissions.md#s-515e2a05)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check) · [Does a pacing rule still recover if useful arrival orders disappear?](leads.md#pace-counterfactual) · [How much queue variation can a priority vote tolerate?](leads.md#trailer-window) · [Which events can a local checkpoint order?](leads.md#callback-order) · [When does a third sender help?](leads.md#priority-coverage) · [Can two advertisements stay in the same order under a larger shift?](leads.md#first-offset) · [Can another batch speed up the last vote?](leads.md#last-hint) · [Which contested votes are worth delaying?](leads.md#useful-traffic) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [When does a different mix of timing errors reverse the ranking?](leads.md#sensitivity-mixture) · [How much spacing actually reverses a pair of replies?](leads.md#callback-crossover)

Nearby · [Progress estimation](#progress-estimation) · [Proposal ranking](#rank-ordering) · [Timing margin](#timing-margin) · [Order of local events](#event-order) · [Sensitivity analysis](#sensitivity-analysis) · [Queue headroom](#queue-headroom) · [Preemption lag](#preemption-lag)

<a name="instant-decoding"></a>
## Instant decoding

Can this receiver recover a new value from the next message and the information it already has? A valid index, a complete entry at that index and a vote backed by the right sender are separate checks. A duplicate can decode perfectly and add no evidence.

Read · [Yu 2013](papers.md#instant-decode)

Inspect · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [What can a receiver use when a restoration overtakes its hint?](leads.md#restored-index)

Nearby · [Side information](#side-information) · [Blocked decoding](#blocked-decoding) · [Context synchronization](#context-synchronization) · [Evidence of receipt](#receipt-evidence) · [Deferred votes](#deferred-vote)

<a name="intersecting-families"></a>
## Intersecting families

A family is a collection of allowed sets. With one reporter fixed, a five-person group in a committee of seven omits two of the six other people. If all allowed omitted pairs intersect each other, two eligible groups share at least three participants besides the reporter.

Read · [Erdős 1961](papers.md#erdos-ko-rado) · [Malkhi 1998](papers.md#byzantine-quorums) · [Alpos 2024](papers.md#asymmetric-trust) · [Naor 1998](papers.md#quorum-load) · [Shuldiner 2022](papers.md#johnson-cliques)

Inspect · [`48487466`](submissions.md#s-48487466) · [`113c5b72`](submissions.md#s-113c5b72) · [`45176d76`](submissions.md#s-45176d76) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`69b6e091`](submissions.md#s-69b6e091) · [`d22f3555`](submissions.md#s-d22f3555) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53)

Test · [When does sending a flexible report early pay for its extra byte?](leads.md#roster-release) · [Can the explicit roster itself select a safe family?](leads.md#family-tag) · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [When is it worth replacing a triangle with a star?](leads.md#replacement-families)

Nearby · [Quorum intersection](#quorum-intersection) · [Decision evidence](#quorum-certificates) · [Evidence carried into recovery](#recovery-evidence) · [Quorum families](#quorum-families) · [Covering design](#covering-design) · [Reusing a group report](#row-reuse) · [Johnson graph](#johnson-graph)

<a name="johnson-graph"></a>
## Johnson graph

Each vertex stands for a subset of a fixed size. An edge connects two sets that differ by replacing exactly one element. Among the pairs omitted by groups containing reporter 1, the triangle 05, 06, 56 cannot accept a fourth vertex adjacent to all three.

Read · [Erdős 1961](papers.md#erdos-ko-rado) · [Shuldiner 2022](papers.md#johnson-cliques)

Inspect · [`48487466`](submissions.md#s-48487466) · [`3cefc635`](submissions.md#s-3cefc635)

Test · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [When is it worth replacing a triangle with a star?](leads.md#replacement-families)

Nearby · [Intersecting families](#intersecting-families) · [Quorum families](#quorum-families) · [Reusing a group report](#row-reuse) · [Supporting group](#supporting-group)

<a name="joint-binding"></a>
## Joint binding of vote fragments

Suppose two honest senders encode the same vote. If their two labels together admit only that value, they bind the common vote jointly. Either label may still match several values. If the senders voted differently, a candidate can match both labels without being either sender’s vote.

Read · [Liang 2011](papers.md#matching-set) · [Patra 2011](papers.md#code-core) · [Erbes 2025](papers.md#crusader-extension) · [Anilkumar 2025](papers.md#byzantine-functions)

Inspect · [`6b369eea`](submissions.md#s-6b369eea) · [`505094bd`](submissions.md#s-505094bd)

Test · [When do two matching fragments rule out a common dissenting vote?](leads.md#fragment-agreement) · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations) · [Can any two symbolic reports exclude a second answer?](leads.md#third-symbol)

Nearby · [Binding a vote](#binding) · [Erasure coding](#erasure-coding) · [Deferred votes](#deferred-vote) · [Evidence of origin](#origin-evidence) · [A label with one possible source value](#singleton-preimage) · [Decoding with conflicting senders](#robust-decoding)

<a name="leader-election"></a>
## Leader election

A protocol can choose a candidate index by a random ranking. Agreement then needs a way to obtain and validate its associated value. A predictable ordering can help a fast path converge while supplying no probability bound against the scheduler.

Read · [Das 2024](papers.md#das-setup-free) · [Cohen 2023](papers.md#oblivious-coin) · [Abraham 2019](papers.md#vaba) · [Gelashvili 2022](papers.md#ditto) · [Sony 2024](papers.md#prioritized) · [Vonlanthen 2024](papers.md#banyan)

Inspect · [`e4fae483`](submissions.md#s-e4fae483)

Test · [When does a third sender help?](leads.md#priority-coverage)

Nearby · [Common randomness](#common-coin) · [Proposal ranking](#rank-ordering) · [Cover gather](#cover-gather) · [Conditioning on the competing rank](#rank-conditioning)

<a name="verification"></a>
## Lean certificate and replay

The verifier checks the required declarations, replays definitions and proofs, checks the certified protocol’s identity and audits the executable interface. The profile then measures a separate set of executions. Passing the first step alone gives no score.

Read · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Bertrand 2019](papers.md#round-rigid-verification) · [Attiya 2024](papers.md#connected-consensus) · [Bertrand 2026](papers.md#finite-counter-verification) · [Attiya 2026](papers.md#supported-broadcast) · [Qiu 2026](papers.md#suredistrib) · [Yu 2026](papers.md#hydrozoan) · [Howard 2022](papers.md#relaxed-paxos) · [Ben-David 2022](papers.md#compile-neq) · [Berkovits 2019](papers.md#threshold-decomposition) · [Padon 2017](papers.md#paxos-epr) · [Losa 2020](papers.md#verified-stellar) · [Bertrand 2022](papers.md#holistic-verification) · [Cirisci 2023](papers.md#quorum-trees) · [Rahli 2018](papers.md#velisarios) · [Zhao 2024](papers.md#bythos) · [Vukotic 2019](papers.md#asphalion) · [Fagin 1997](papers.md#knowledge-programs) · [Bouajjani 2018](papers.md#renaming-violations) · [Flanagan 2005](papers.md#dynamic-por)

Inspect · [`20d24458`](submissions.md#s-20d24458) · [`663430bd`](submissions.md#s-663430bd) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`430e5d7e`](submissions.md#s-430e5d7e)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check) · [Can an incremental sender mask preserve every certificate choice?](leads.md#sender-mask) · [Would retaining an unresolved nomination save a full vote?](leads.md#pending-nomination) · [Can the explicit roster itself select a safe family?](leads.md#family-tag) · [What does a reply still permit its sender to do?](leads.md#frozen-cut) · [Which orders can the membership test safely forget?](leads.md#checkpoint-order)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [External validity](#external-validity) · [Sampling risk](#sampling-risk) · [Protocol refinement](#protocol-refinement) · [Value renaming](#value-renaming) · [Independence of events](#event-independence)

<a name="local-knowledge"></a>
## Local knowledge

Consider all admissible executions that give a participant the same local history. A fact follows from that history when it holds in every one of those executions. Limiting the test to runs where the observer is honest can change the conclusion. Check the exact definition used in each paper.

Read · [Fischer 1985](papers.md#flp) · [Dutta 2005](papers.md#dgv-best-case) · [Howard 2022](papers.md#relaxed-paxos) · [Halpern 2001](papers.md#eventual-knowledge) · [Kuznets 2019](papers.md#reliable-cone) · [Schlögl 2023](papers.md#disjoint-belief) · [Moses 2016](papers.md#action-preconditions) · [Goren 2020](papers.md#silence) · [Nataf 2023](papers.md#null-messages) · [Castañeda 2022](papers.md#unbeatable) · [Abraham 2021](papers.md#it-hotstuff) · [Padon 2017](papers.md#paxos-epr) · [Lamport 1982](papers.md#byz-generals) · [Martin 2002](papers.md#small-bqs) · [Rahli 2018](papers.md#velisarios) · [Fruzsa 2021](papers.md#fire) · [Zhao 2024](papers.md#bythos) · [Aguilera 2021](papers.md#frugal) · [Vukotic 2019](papers.md#asphalion) · [Bavarian 2020](papers.md#correlated-selection) · [Halpern 1992](papers.md#sequence) · [Fagin 1997](papers.md#knowledge-programs) · [Meyden 2026](papers.md#limited-exchange) · [Halpern 1990](papers.md#joint-views) · [Flanagan 2005](papers.md#dynamic-por) · [Goren 2022](papers.md#probabilistic-views) · [Duan 2014](papers.md#bchain)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`45176d76`](submissions.md#s-45176d76) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`d63ef864`](submissions.md#s-d63ef864) · [`4629e43b`](submissions.md#s-4629e43b) · [`1f095b44`](submissions.md#s-1f095b44) · [`f131b751`](submissions.md#s-f131b751)

Test · [What does a reply still permit its sender to do?](leads.md#frozen-cut) · [Can a reply exclude a rival without hearing the last voter?](leads.md#backup-missing) · [Can two full votes share a short representation?](leads.md#hint-ambiguity) · [Can one remote observer return with only four confirmations?](leads.md#four-replies) · [Which receiver can use a relay that is one report short?](leads.md#relay-target) · [Can the missing reply hide a chain of earlier endorsements?](leads.md#missing-chain) · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers) · [What if the deferred voter heard another primary advertisement?](leads.md#known-outside) · [Which participant can rely on its own vote?](leads.md#local-signer) · [Must a receiver identify the honest relay?](leads.md#identify-relay) · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts) · [Which orders can the membership test safely forget?](leads.md#checkpoint-order) · [Can one recovery return be replayed on both sides?](leads.md#middle-branch) · [What survives an acknowledgment delivered out of order?](leads.md#late-upgrade)

Nearby · [Indistinguishable histories](#indistinguishability) · [Evidence carried into recovery](#recovery-evidence) · [Speculative replies](#speculative-replies) · [Lean certificate and replay](#verification) · [Side information](#side-information) · [Decision preconditions](#decision-conditions) · [Equivocation](#equivocation) · [Silence and null messages](#silence) · [Causal paths](#causal-paths) · [Refusals and contrary votes](#refusals) · [Deferred votes](#deferred-vote) · [Excluding a known fault](#excluded-fault) · [Designated local voter](#designated-voter) · [Hidden proposal slot](#hidden-slot) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Distributed knowledge](#distributed-knowledge) · [Independence of events](#event-independence) · [Who can use an upgraded reply](#recipient-upgrade)

<a name="lower-bounds"></a>
## Lower bounds

Before applying a bound, write down the task, synchrony, channel and fault assumptions, the success event and where the clock starts. Good-case broadcast latency, a logical termination horizon and weighted worst simulated commit latency have different quantifiers.

Read · [Fischer 1985](papers.md#flp) · [Abraham 2022](papers.md#abraham-ren-xiang) · [Civit 2023](papers.md#validity-of-consensus) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Abraham 2024](papers.md#crusader-rounds) · [Dutta 2005](papers.md#dgv-best-case) · [Martin 2006](papers.md#fab-paxos) · [Abraham 2021](papers.md#authenticated-good-case) · [Constantinescu 2025](papers.md#network-agnostic-validity) · [Shrestha 2026](papers.md#hydrangea) · [Malkhi 2000](papers.md#masking-load) · [Halpern 2001](papers.md#eventual-knowledge) · [Dolev 2013](papers.md#cost-deciding) · [Albouy 2022](papers.md#mbrb-steps) · [Ducros 2026](papers.md#strong-efficiency) · [Madsen 2020](papers.md#weak-strong) · [Briët 2015](papers.md#promise-equality) · [Gordon 1996](papers.md#covering-bound) · [Kontoyiannis 2014](papers.md#finite-lossless) · [Mizrahi 2026](papers.md#pullcast) · [Cohen 2019](papers.md#randomized-round-bound) · [Guerraoui 2010](papers.md#refined-quorums) · [Lamport 2000](papers.md#lamport-bounds) · [Winkler 2023](papers.md#oblivious-adversaries) · [Lamport 1982](papers.md#byz-generals) · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Ryabinin 2025](papers.md#two-step-bounds) · [Border 1991](papers.md#border) · [Kleiner 2021](papers.md#rank-majorization) · [Giridharan 2026](papers.md#fast-smr) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Kaspi 2014](papers.md#instantaneous-coding) · [Etezadi 2014](papers.md#burst-recovery) · [Blum 2020](papers.md#adaptive-isolation)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc) · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [When can one byte bind a vote?](leads.md#final-code)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Probabilistic liveness](#probabilistic-liveness) · [Indistinguishable histories](#indistinguishability) · [Early deciding and early stopping](#early-stopping) · [Network assumptions](#network-assumptions) · [Covering design](#covering-design) · [Selection probability bound](#selector-bound)

<a name="execution-merging"></a>
## Merging executions

Construct one execution that preserves specified observations from several others. Each delivery needs a compatible send. Each honest participant needs one legal history, and the chosen faulty identities stay fixed within that execution.

Read · [Lamport 1982](papers.md#byz-generals) · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Ryabinin 2025](papers.md#two-step-bounds) · [Giridharan 2026](papers.md#fast-smr) · [Blum 2020](papers.md#adaptive-isolation)

Inspect · [`82c90169`](submissions.md#s-82c90169)

Test · [Which event could let 6 distinguish the two histories?](leads.md#observer-replay) · [What evidence replaces the sixth peer’s response?](leads.md#omitted-peer-evidence) · [Can a single target finish after two exchanges if two other parties withhold?](leads.md#silent-witness) · [Can one recovery return be replayed on both sides?](leads.md#middle-branch)

Nearby · [Indistinguishable histories](#indistinguishability) · [Causal paths](#causal-paths) · [Possible fault sets](#fault-sets) · [Order of local events](#event-order) · [Probabilistic liveness](#probabilistic-liveness) · [Hidden proposal slot](#hidden-slot) · [Replaying one return](#branch-replay)

<a name="message-adversary"></a>
## Message adversaries

A message adversary specifies which delivery patterns are possible. For example, an oblivious adversary can choose a graph from a fixed family in every round. That choice can change over time. A rule limiting the number of faulty processes restricts different objects.

Read · [Winkler 2023](papers.md#oblivious-adversaries) · [Civit 2024](papers.md#mergeable-executions)

Test · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [Can the missing reply hide a chain of earlier endorsements?](leads.md#missing-chain)

Nearby · [Network assumptions](#network-assumptions) · [Possible fault sets](#fault-sets) · [Message delays](#communication-depth) · [Split-brain behavior](#split-brain) · [Silence and null messages](#silence) · [Hidden paths](#hidden-paths)

<a name="communication-depth"></a>
## Message delays

Count the remote transfers along the longest causal path to an observation. A message sent in the second wave can depend on first-wave packets. A reply to that message adds a third transfer. Multiple packets in one wave may still occupy different queue positions and take different times to process.

Read · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Dutta 2005](papers.md#dgv-best-case) · [Martin 2006](papers.md#fab-paxos) · [Song 2008](papers.md#bosco) · [Abraham 2021](papers.md#authenticated-good-case) · [Shrestha 2026](papers.md#hydrangea) · [Yu 2026](papers.md#hydrozoan) · [Gueta 2019](papers.md#sbft) · [Dufay 2026](papers.md#adaptive-mvba) · [Bar-Yossef 2011](papers.md#index-coding) · [Albouy 2025](papers.md#message-adversary) · [Dolev 2013](papers.md#cost-deciding) · [Albouy 2022](papers.md#mbrb-steps) · [Efron 2026](papers.md#lifeline) · [Elsheimy 2026](papers.md#near-stopping) · [Amores-Sesar 2025](papers.md#black-marlin) · [Locher 2026](papers.md#minicast-rounds) · [Civit 2026](papers.md#scalable-accountability) · [Winkler 2023](papers.md#oblivious-adversaries) · [Ryabinin 2025](papers.md#two-step-bounds) · [Monti 2026](papers.md#flutter) · [Giridharan 2026](papers.md#fast-smr)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

Test · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [Can a receiver finish without a third message from one active sender?](leads.md#last-sender) · [Which earlier receipt changes the slowest receiver?](leads.md#queue-depth) · [Which participant actually sets the time of the last return?](leads.md#delivery-gap) · [Can a single target finish after two exchanges if two other parties withhold?](leads.md#silent-witness)

Nearby · [Order of local events](#event-order) · [Lower bounds](#lower-bounds) · [Optimistic decisions](#fast-path) · [Early deciding and early stopping](#early-stopping) · [Totality delay](#totality-delay) · [Causal paths](#causal-paths) · [Message adversaries](#message-adversary)

<a name="network-assumptions"></a>
## Network assumptions

Delivery guarantees specify what a protocol can rely on. A measured 50 ms propagation delay determines a simulated cost. It gives an asynchronous node no proof that a message cannot still arrive.

Read · [Efron 2026](papers.md#lifeline) · [Ducros 2026](papers.md#strong-efficiency) · [Elsheimy 2026](papers.md#near-stopping) · [Bezerra 2025](papers.md#dynamic-brb) · [Madsen 2020](papers.md#weak-strong) · [Ben-David 2022](papers.md#compile-neq) · [Amores-Sesar 2025](papers.md#black-marlin) · [Goren 2020](papers.md#silence) · [Yu 2026](papers.md#simple-it) · [Sheff 2020](papers.md#heterogeneous-paxos) · [Li 2023](papers.md#reconfigurable-quorums) · [Lamport 1982](papers.md#byz-generals) · [Fischer 1986](papers.md#easy-proofs) · [Giridharan 2026](papers.md#fast-smr) · [Halpern 1992](papers.md#sequence) · [Meyden 2026](papers.md#limited-exchange) · [Fitzi 2006](papers.md#statistical-equality) · [Liang 2011](papers.md#matching-set) · [Civit 2023](papers.md#every-bit) · [Pelletier 2006](papers.md#rohc-order) · [Etezadi 2014](papers.md#burst-recovery) · [Blum 2020](papers.md#adaptive-isolation)

Inspect · [`1bc7fde5`](submissions.md#s-1bc7fde5) · [`214b77e5`](submissions.md#s-214b77e5)

Test · [Which contested votes are worth delaying?](leads.md#useful-traffic) · [When can a report of silence help cancel a value?](leads.md#missing-voter)

Nearby · [Order of local events](#event-order) · [Probabilistic liveness](#probabilistic-liveness) · [Lower bounds](#lower-bounds) · [Timing margin](#timing-margin) · [Non-equivocation](#non-equivocation) · [Silence and null messages](#silence) · [Message adversaries](#message-adversary) · [Nullification](#nullification) · [Delayed correction](#delayed-correction)

<a name="neutral-report"></a>
## Neutral reports

An unmarked final report states that the sender never marked its original vote as matching the primary’s advertisement. The report can help a learner rule out a conflicting fast decision. On its own it does not certify any particular value.

Read · [Ladelsky 2026](papers.md#finwhale) · [Shoup 2025](papers.md#kudzu) · [Goren 2020](papers.md#silence) · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Yu 2026](papers.md#simple-it) · [Chou 2026](papers.md#minimmit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Martin 2002](papers.md#small-bqs) · [Lamport 2004](papers.md#cheap-paxos)

Inspect · [`505094bd`](submissions.md#s-505094bd)

Test · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers) · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay) · [Which missing participant gets priority?](leads.md#guard-order)

Nearby · [Adopting a preference](#adoption) · [Equivocation](#equivocation) · [Switching a backup vote](#backup-switch) · [Evidence carried into recovery](#recovery-evidence) · [Binding a vote](#binding) · [Silence and null messages](#silence) · [Refusals and contrary votes](#refusals) · [Relay thresholds](#relay-threshold) · [Deferred votes](#deferred-vote) · [Evidence of origin](#origin-evidence) · [Required explicit vote](#required-vote)

<a name="non-equivocation"></a>
## Non-equivocation

A sender is constrained from convincing recipients of conflicting statements for one instance. Authentication alone identifies the sender. Check separately whether a sender can omit some recipients and whether a receiver can transfer the evidence.

Read · [Madsen 2020](papers.md#weak-strong) · [Ben-David 2022](papers.md#compile-neq) · [Ladelsky 2026](papers.md#finwhale) · [Vukotic 2019](papers.md#asphalion)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`28602efb`](submissions.md#s-28602efb)

Test · [When can a backup voter acknowledge a different proposal?](leads.md#switch-witness) · [Which earlier voters must a second local voter retain?](leads.md#ordered-local-voters)

Nearby · [Split-brain behavior](#split-brain) · [Network assumptions](#network-assumptions) · [Decision preconditions](#decision-conditions) · [Switching a backup vote](#backup-switch) · [Binding a vote](#binding) · [Equivocation](#equivocation) · [Nullification](#nullification) · [Excluding a known fault](#excluded-fault) · [Designated local voter](#designated-voter)

<a name="nullification"></a>
## Nullification

A protocol can admit evidence that a proposal will no longer gather enough endorsements. Whether contrary votes, explicit refusals or statements about delays suffice depends on the exact threshold, the fault bound and what each honest participant promises to do next.

Read · [Chou 2026](papers.md#minimmit) · [Jalalzai 2026](papers.md#accountable-monadbft)

Test · [When can a report of silence help cancel a value?](leads.md#missing-voter)

Nearby · [Refusals and contrary votes](#refusals) · [Evidence carried into recovery](#recovery-evidence) · [Optimistic decisions](#fast-path) · [Silence and null messages](#silence) · [Network assumptions](#network-assumptions) · [Non-equivocation](#non-equivocation)

<a name="fast-path"></a>
## Optimistic decisions

A short exchange can produce evidence of a decision before the general randomized protocol finishes. If messages arrive too late, the same state must still permit progress. Look separately at unanimous votes, row certificates and the transition to fallback.

Read · [Abraham 2022](papers.md#abraham-ren-xiang) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Abraham 2024](papers.md#crusader-rounds) · [Abraham 2017](papers.md#revisiting-recovery) · [Abraham 2018](papers.md#thelma) · [Huang 2025](papers.md#chitu) · [Dutta 2005](papers.md#dgv-best-case) · [Martin 2006](papers.md#fab-paxos) · [Song 2008](papers.md#bosco) · [Abraham 2021](papers.md#authenticated-good-case) · [Shrestha 2026](papers.md#hydrangea) · [Yu 2026](papers.md#hydrozoan) · [Howard 2021](papers.md#fast-flexible) · [Howard 2022](papers.md#relaxed-paxos) · [Kotla 2009](papers.md#zyzzyva) · [Gueta 2019](papers.md#sbft) · [Kang 2025](papers.md#hotstuff-one) · [Ladelsky 2026](papers.md#finwhale) · [Shoup 2025](papers.md#kudzu) · [Kampa 2023](papers.md#asymmetric-bosco) · [Guerraoui 2010](papers.md#refined-quorums) · [Vos 2026](papers.md#fast-tendermint) · [Goren 2019](papers.md#common-case) · [Yu 2026](papers.md#simple-it) · [Losa 2026](papers.md#signature-free-simplex) · [Chou 2026](papers.md#minimmit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Kerur 2026](papers.md#elastic-quorums) · [Lamport 2006](papers.md#fast-paxos) · [Ryabinin 2025](papers.md#two-step-bounds) · [Monti 2026](papers.md#flutter) · [Aguilera 2021](papers.md#frugal) · [Vonlanthen 2024](papers.md#banyan) · [Giridharan 2026](papers.md#fast-smr) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Babel 2025](papers.md#mysticeti)

Inspect · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`5f1975e5`](submissions.md#s-5f1975e5) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`7f439355`](submissions.md#s-7f439355) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`20d24458`](submissions.md#s-20d24458) · [`53cca95d`](submissions.md#s-53cca95d) · [`19dc647e`](submissions.md#s-19dc647e) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`eebb8312`](submissions.md#s-eebb8312) · [`28c427b2`](submissions.md#s-28c427b2) · [`c5b58667`](submissions.md#s-c5b58667) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`3fda565a`](submissions.md#s-3fda565a) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`5be852ee`](submissions.md#s-5be852ee) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`41fd8e9a`](submissions.md#s-41fd8e9a) · [`4c5900eb`](submissions.md#s-4c5900eb) · [`dd15b619`](submissions.md#s-dd15b619) · [`719dabb7`](submissions.md#s-719dabb7) · [`769be922`](submissions.md#s-769be922)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Can a local event release an already eligible row?](leads.md#quiet-check) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc) · [How much queue variation can a priority vote tolerate?](leads.md#trailer-window) · [Can a revocable preference speed up a binding vote?](leads.md#provisional-recovery) · [Can a receiver finish without a third message from one active sender?](leads.md#last-sender) · [What makes an omitted vote recoverable?](leads.md#symbolic-vote) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [What evidence replaces the sixth peer’s response?](leads.md#omitted-peer-evidence) · [Can five reports preserve a decision made from six votes?](leads.md#recover-six-from-five)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback) · [Split-brain behavior](#split-brain) · [Evidence carried into recovery](#recovery-evidence) · [Message delays](#communication-depth) · [Speculative replies](#speculative-replies) · [Early deciding and early stopping](#early-stopping) · [Adopting a preference](#adoption) · [Nullification](#nullification)

<a name="event-order"></a>
## Order of local events

Upload completion, arrival, queuing and handling are different events. A receiver can act only on what has been processed. Two local queues can make the next event depend on its type as well as its arrival time.

Read · [Danezis 2025](papers.md#random-asynchrony) · [Huang 2025](papers.md#chitu) · [Qiu 2026](papers.md#suredistrib) · [Cirisci 2023](papers.md#quorum-trees) · [Whittaker 2021](papers.md#quoracle) · [Zhao 2024](papers.md#bythos) · [Aguilera 2021](papers.md#frugal) · [Bonomi 2021](papers.md#bracha-dolev) · [Meyden 2026](papers.md#limited-exchange) · [Pelletier 2006](papers.md#rohc-order) · [Graham 1966](papers.md#list-schedules) · [Glasserman 1992](papers.md#common-random-numbers) · [Davis 2007](papers.md#interference-budget) · [Alizadeh 2010](papers.md#incast-jitter) · [Aggarwal 2000](papers.md#pacing-synchronization) · [Srinath 2007](papers.md#feedback-prefetch) · [Lundqvist 1999](papers.md#timing-inversion) · [Montazeri 2018](papers.md#homa) · [Flanagan 2005](papers.md#dynamic-por) · [Merideth 2009](papers.md#wan-change)

Inspect · [`ee5b274f`](submissions.md#s-ee5b274f) · [`bbbde05c`](submissions.md#s-bbbde05c) · [`28c427b2`](submissions.md#s-28c427b2) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`d197dff8`](submissions.md#s-d197dff8) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`c5810572`](submissions.md#s-c5810572) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`b8016cc3`](submissions.md#s-b8016cc3) · [`7922cfab`](submissions.md#s-7922cfab) · [`1bc7fde5`](submissions.md#s-1bc7fde5) · [`6a1f3ca7`](submissions.md#s-6a1f3ca7) · [`222424fb`](submissions.md#s-222424fb) · [`531e11b1`](submissions.md#s-531e11b1) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`6cdb044e`](submissions.md#s-6cdb044e) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`fb797c53`](submissions.md#s-fb797c53) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`418b1908`](submissions.md#s-418b1908) · [`d956fac3`](submissions.md#s-d956fac3) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452) · [`42bb3623`](submissions.md#s-42bb3623) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`b72b769c`](submissions.md#s-b72b769c) · [`f0068157`](submissions.md#s-f0068157) · [`661eb2a3`](submissions.md#s-661eb2a3) · [`5f1f4099`](submissions.md#s-5f1f4099) · [`b94e35c4`](submissions.md#s-b94e35c4) · [`05160cc5`](submissions.md#s-05160cc5) · [`1a6291d8`](submissions.md#s-1a6291d8) · [`030b0ad4`](submissions.md#s-030b0ad4) · [`1be45381`](submissions.md#s-1be45381) · [`d1ba083c`](submissions.md#s-d1ba083c) · [`8fd2a15c`](submissions.md#s-8fd2a15c) · [`523e8033`](submissions.md#s-523e8033) · [`9c417458`](submissions.md#s-9c417458) · [`c5470785`](submissions.md#s-c5470785)

Test · [Which events can a local checkpoint order?](leads.md#callback-order) · [Which earlier receipt changes the slowest receiver?](leads.md#queue-depth) · [When does concentrating the short role help?](leads.md#concentration) · [Can two advertisements stay in the same order under a larger shift?](leads.md#first-offset) · [Can another batch speed up the last vote?](leads.md#last-hint) · [When does a lower mean hide more slow cases?](leads.md#paired-tail) · [Which contested votes are worth delaying?](leads.md#useful-traffic) · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [Is one early report more useful than two?](leads.md#two-early-rows) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive) · [Does saving a byte now make an explicit vote arrive too late?](leads.md#restore-price) · [Which packet arrived before the acknowledgment?](leads.md#vote-before-receipt) · [Which disclosures can a slower participant still obtain after a fast return?](leads.md#send-after-return) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [When can a shorter vote delay agreement?](leads.md#packet-order) · [When does a different mix of timing errors reverse the ranking?](leads.md#sensitivity-mixture) · [Which orders can the membership test safely forget?](leads.md#checkpoint-order) · [Can changing one byte help a receiver that lacks a vote?](leads.md#last-receiver)

Nearby · [Timing margin](#timing-margin) · [Progress estimation](#progress-estimation) · [Input pacing](#input-pacing) · [Hint streams](#hint-streaming) · [Message delays](#communication-depth) · [Quorum load](#quorum-load) · [Network assumptions](#network-assumptions) · [Paired comparison](#paired-comparison) · [Causal paths](#causal-paths) · [Protocol refinement](#protocol-refinement) · [Merging executions](#execution-merging) · [Delayed correction](#delayed-correction) · [Evidence of receipt](#receipt-evidence) · [Eventual spread of validation](#validation-spread) · [How a decision changes later messages](#decision-dependent-communication) · [Context synchronization](#context-synchronization) · [Blocked decoding](#blocked-decoding) · [Scheduling anomaly](#scheduling-anomaly) · [Queue headroom](#queue-headroom) · [Incast](#incast) · [Prefetch timeliness](#prefetch-timeliness) · [Preemption lag](#preemption-lag) · [Independence of events](#event-independence) · [Choosing among valid quorums](#quorum-choice)

<a name="paired-comparison"></a>
## Paired comparison

Run two designs on the same generated inputs and audience choices. First compute each score within each suite, then subtract the control score. A single average can conceal how often a design loses or how large those losses are.

Read · [Glasserman 1992](papers.md#common-random-numbers) · [Dolan 2002](papers.md#performance-profiles) · [Wang 2019](papers.md#delayed-replication) · [Alizadeh 2010](papers.md#incast-jitter) · [Merideth 2009](papers.md#wan-change)

Inspect · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`7922cfab`](submissions.md#s-7922cfab) · [`5acab2a0`](submissions.md#s-5acab2a0) · [`6a1f3ca7`](submissions.md#s-6a1f3ca7) · [`b77fe264`](submissions.md#s-b77fe264) · [`6e19a967`](submissions.md#s-6e19a967) · [`222424fb`](submissions.md#s-222424fb) · [`531e11b1`](submissions.md#s-531e11b1) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`6cdb044e`](submissions.md#s-6cdb044e) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`fb797c53`](submissions.md#s-fb797c53) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`505094bd`](submissions.md#s-505094bd) · [`418b1908`](submissions.md#s-418b1908) · [`36d15460`](submissions.md#s-36d15460) · [`d956fac3`](submissions.md#s-d956fac3) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`1f095b44`](submissions.md#s-1f095b44) · [`3f49a92b`](submissions.md#s-3f49a92b) · [`b94e35c4`](submissions.md#s-b94e35c4) · [`f131b751`](submissions.md#s-f131b751) · [`05160cc5`](submissions.md#s-05160cc5) · [`65002f8b`](submissions.md#s-65002f8b) · [`a91bee44`](submissions.md#s-a91bee44) · [`08c24da9`](submissions.md#s-08c24da9) · [`023bf14f`](submissions.md#s-023bf14f) · [`1e8b1e07`](submissions.md#s-1e8b1e07) · [`d1ba083c`](submissions.md#s-d1ba083c) · [`202ff223`](submissions.md#s-202ff223) · [`506fd9da`](submissions.md#s-506fd9da) · [`8fd2a15c`](submissions.md#s-8fd2a15c) · [`b59d0699`](submissions.md#s-b59d0699) · [`daaccf94`](submissions.md#s-daaccf94) · [`523e8033`](submissions.md#s-523e8033) · [`e4e7985f`](submissions.md#s-e4e7985f) · [`dced80e6`](submissions.md#s-dced80e6) · [`f30463b5`](submissions.md#s-f30463b5) · [`c000ed94`](submissions.md#s-c000ed94)

Test · [When does a lower mean hide more slow cases?](leads.md#paired-tail) · [Which contested votes are worth delaying?](leads.md#useful-traffic) · [Which participant actually sets the time of the last return?](leads.md#delivery-gap) · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [Is one early report more useful than two?](leads.md#two-early-rows) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [Does saving a byte now make an explicit vote arrive too late?](leads.md#restore-price) · [When is it worth replacing a triangle with a star?](leads.md#replacement-families) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [How much can a higher win count hide?](leads.md#rare-losses) · [When does a different mix of timing errors reverse the ranking?](leads.md#sensitivity-mixture) · [Who still benefits when the full vote is sent?](leads.md#restoration-residual) · [When does keeping position 17 early justify deferring position 9?](leads.md#ninth-position) · [How much spacing actually reverses a pair of replies?](leads.md#callback-crossover) · [Can changing one byte help a receiver that lacks a vote?](leads.md#last-receiver)

Nearby · [Order of local events](#event-order) · [Timing margin](#timing-margin) · [Progress estimation](#progress-estimation) · [Scheduling anomaly](#scheduling-anomaly) · [Performance profile](#performance-profile) · [Sensitivity analysis](#sensitivity-analysis)

<a name="performance-profile"></a>
## Performance profile

For every workload divide a method’s score by the best score among the specified competitors on that workload. At each factor of one or more, count the fraction of workloads at or below that ratio. Ties count for every method that attains the minimum. State the competitor set, the treatment of failures and whether the horizontal scale is a ratio or an absolute difference.

Read · [Dolan 2002](papers.md#performance-profiles)

Inspect · [`3cefc635`](submissions.md#s-3cefc635) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`42bb3623`](submissions.md#s-42bb3623) · [`dd15b619`](submissions.md#s-dd15b619) · [`b8ab603b`](submissions.md#s-b8ab603b) · [`c000ed94`](submissions.md#s-c000ed94)

Test · [How much can a higher win count hide?](leads.md#rare-losses)

Nearby · [Paired comparison](#paired-comparison) · [Sampling risk](#sampling-risk) · [Scheduling anomaly](#scheduling-anomaly) · [Progress estimation](#progress-estimation) · [Critical path switch](#critical-path-switch)

<a name="fault-sets"></a>
## Possible fault sets

A fault set lists the identities faulty in one admissible history. Two sets can describe alternatives when checking a recovery rule. Their union can contain more faults than the protocol tolerates in any one execution.

Read · [Ladelsky 2026](papers.md#finwhale) · [Cohen 2019](papers.md#randomized-round-bound) · [Guerraoui 2010](papers.md#refined-quorums) · [Li 2023](papers.md#quorum-subsumption) · [Goren 2020](papers.md#silence) · [Nataf 2023](papers.md#null-messages) · [Berkovits 2019](papers.md#threshold-decomposition) · [Sheff 2020](papers.md#heterogeneous-paxos) · [Fischer 1986](papers.md#easy-proofs) · [Civit 2024](papers.md#mergeable-executions) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Kosut 2008](papers.md#sensor-ambiguity) · [Anilkumar 2025](papers.md#byzantine-functions) · [Blum 2020](papers.md#adaptive-isolation)

Inspect · [`66b5ac53`](submissions.md#s-66b5ac53) · [`d1ba083c`](submissions.md#s-d1ba083c) · [`9c417458`](submissions.md#s-9c417458)

Test · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [Can the missing reply hide a chain of earlier endorsements?](leads.md#missing-chain) · [What if the deferred voter heard another primary advertisement?](leads.md#known-outside) · [Which event could let 6 distinguish the two histories?](leads.md#observer-replay) · [Can any two symbolic reports exclude a second answer?](leads.md#third-symbol)

Nearby · [Quorum families](#quorum-families) · [Indistinguishable histories](#indistinguishability) · [Evidence carried into recovery](#recovery-evidence) · [Quorum intersection](#quorum-intersection) · [Reusing a group report](#row-reuse) · [Hidden paths](#hidden-paths) · [Message adversaries](#message-adversary) · [Excluding a known fault](#excluded-fault) · [Merging executions](#execution-merging) · [Threshold for recovering a prior decision](#recovery-threshold) · [Decoding with conflicting senders](#robust-decoding)

<a name="preemption-lag"></a>
## Preemption lag

After more urgent traffic becomes eligible, work already admitted to a shared resource can keep it waiting. A packet in service, older packets queued at the same priority and a running receiver callback can each set a different earliest start. Identify which resource can be interrupted.

Read · [Montazeri 2018](papers.md#homa)

Inspect · [`01d52cd0`](submissions.md#s-01d52cd0) · [`188b4c04`](submissions.md#s-188b4c04) · [`1f095b44`](submissions.md#s-1f095b44) · [`506fd9da`](submissions.md#s-506fd9da) · [`8fd2a15c`](submissions.md#s-8fd2a15c)

Test · [How much spacing actually reverses a pair of replies?](leads.md#callback-crossover)

Nearby · [Incast](#incast) · [Queue headroom](#queue-headroom) · [Order of local events](#event-order) · [Input pacing](#input-pacing)

<a name="prefetch-timeliness"></a>
## Prefetch timeliness

For a value requested later, ask whether the receiver had finished preparing it when the request first needed it. Record late requests among useful ones and useful requests among all speculative transmissions. The two fractions answer different questions.

Read · [Srinath 2007](papers.md#feedback-prefetch)

Inspect · [`531e11b1`](submissions.md#s-531e11b1) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [When does keeping position 17 early justify deferring position 9?](leads.md#ninth-position)

Nearby · [Hint streams](#hint-streaming) · [Progress estimation](#progress-estimation) · [Order of local events](#event-order) · [Speculative replies](#speculative-replies) · [Queue headroom](#queue-headroom) · [Coverage by a deadline](#coverage-by-deadline)

<a name="priority-order"></a>
## Priority among omissions

A fixed order can select which missing participant allows a report to cover a second group. The eligibility test for one reporter and the explicit vote test for another have to agree on that choice.

Read · [Whittaker 2021](papers.md#quoracle)

Inspect · [`e585fa7a`](submissions.md#s-e585fa7a) · [`4629e43b`](submissions.md#s-4629e43b)

Test · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [Which missing participant gets priority?](leads.md#guard-order) · [Which earlier voters must a second local voter retain?](leads.md#ordered-local-voters)

Nearby · [Required explicit vote](#required-vote) · [Quorum families](#quorum-families) · [Decision preconditions](#decision-conditions) · [Supporting group](#supporting-group)

<a name="probabilistic-liveness"></a>
## Probabilistic liveness

For every positive rational error tolerance, the contract provides a finite logical horizon within which return probability reaches one minus that tolerance after honest proposals, under the stated fairness and propagation hypotheses. The horizon may depend on the execution and tolerance. A simulator timeout would answer a different question.

Read · [Fischer 1985](papers.md#flp) · [Freitas 2022](papers.md#approximate-coin) · [Shoup 2024](papers.md#shoup-smart-avss) · [Cohen 2023](papers.md#oblivious-coin) · [Cachin 2021](papers.md#revisiting-binary-consensus) · [Mizrahi 2026](papers.md#subcubic-coin) · [Bertrand 2019](papers.md#round-rigid-verification) · [Abraham 2022](papers.md#binding-crusader) · [Danezis 2025](papers.md#random-asynchrony) · [Bertrand 2026](papers.md#finite-counter-verification) · [Qiu 2026](papers.md#suredistrib) · [Chen 2024](papers.md#ocior) · [Chen 2025](papers.md#ocioracool) · [Constantinescu 2025](papers.md#network-agnostic-validity) · [Dufay 2026](papers.md#adaptive-mvba) · [Mizrahi 2026](papers.md#pullcast) · [Cohen 2019](papers.md#randomized-round-bound) · [Lu 2022](papers.md#bolt-dumbo) · [Bertrand 2022](papers.md#holistic-verification) · [Lu 2020](papers.md#dumbo-mvba) · [Meyden 2026](papers.md#limited-exchange) · [Goren 2022](papers.md#probabilistic-views)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`7f439355`](submissions.md#s-7f439355) · [`53cca95d`](submissions.md#s-53cca95d) · [`bc736549`](submissions.md#s-bc736549) · [`b8ab603b`](submissions.md#s-b8ab603b)

Test · [What work can precede reconstruction?](leads.md#delay-reveal) · [How much can a delayed close save?](leads.md#one-extra-event) · [At which event does a single recovery value become inevitable?](leads.md#binding-prefix) · [Does a pacing rule still recover if useful arrival orders disappear?](leads.md#pace-counterfactual) · [Can a sample guide timing without weakening the agreement test?](leads.md#sampling-guard) · [When can a report of silence help cancel a value?](leads.md#missing-voter) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [Which event could let 6 distinguish the two histories?](leads.md#observer-replay) · [When can a party safely wait for validation of a recovered value?](leads.md#wait-for-validation) · [Which disclosures can a slower participant still obtain after a fast return?](leads.md#send-after-return) · [Can one recovery return be replayed on both sides?](leads.md#middle-branch)

Nearby · [Fallback and locks](#fallback) · [Common randomness](#common-coin) · [Lower bounds](#lower-bounds) · [Network assumptions](#network-assumptions) · [Sampling risk](#sampling-risk) · [Protocol refinement](#protocol-refinement) · [Merging executions](#execution-merging) · [Eventual spread of validation](#validation-spread) · [How a decision changes later messages](#decision-dependent-communication) · [Replaying one return](#branch-replay)

<a name="progress-estimation"></a>
## Progress estimation

A receiver can make a scheduling prediction from the messages already received. If a prediction is wrong the choice must still satisfy every local voting condition and leave fallback available. Inferring which benchmark case is running would violate the generality rule.

Read · [Locher 2026](papers.md#locher-failure) · [Danezis 2025](papers.md#random-asynchrony) · [Bertrand 2026](papers.md#finite-counter-verification) · [Huang 2025](papers.md#chitu) · [Dean 2013](papers.md#tail-at-scale) · [Yu 2013](papers.md#instant-decode) · [Khuller 1999](papers.md#budgeted-coverage) · [Gnan 2026](papers.md#adaptive-bqs)

Inspect · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6bf452f6`](submissions.md#s-6bf452f6) · [`6c890c93`](submissions.md#s-6c890c93) · [`28c427b2`](submissions.md#s-28c427b2) · [`7a2ce48d`](submissions.md#s-7a2ce48d) · [`d197dff8`](submissions.md#s-d197dff8) · [`63a94a20`](submissions.md#s-63a94a20) · [`c5b58667`](submissions.md#s-c5b58667) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`30ffccc4`](submissions.md#s-30ffccc4) · [`663430bd`](submissions.md#s-663430bd) · [`36130759`](submissions.md#s-36130759) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`3fda565a`](submissions.md#s-3fda565a) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`68086856`](submissions.md#s-68086856) · [`7922cfab`](submissions.md#s-7922cfab) · [`1bc7fde5`](submissions.md#s-1bc7fde5) · [`214b77e5`](submissions.md#s-214b77e5) · [`5acab2a0`](submissions.md#s-5acab2a0)

Test · [Can a local event release an already eligible row?](leads.md#quiet-check) · [Does a pacing rule still recover if useful arrival orders disappear?](leads.md#pace-counterfactual) · [How much queue variation can a priority vote tolerate?](leads.md#trailer-window) · [Which events can a local checkpoint order?](leads.md#callback-order) · [How much can a higher win count hide?](leads.md#rare-losses)

Nearby · [Input pacing](#input-pacing) · [Optimistic decisions](#fast-path) · [Timing margin](#timing-margin) · [Order of local events](#event-order) · [Paired comparison](#paired-comparison) · [Performance profile](#performance-profile) · [Prefetch timeliness](#prefetch-timeliness)

<a name="rank-ordering"></a>
## Proposal ranking

Order validated values under one total order and use full bytes to break short-key ties. A reversible rank may replace part of the wire value when the rest of the value is carried along. This deterministic key has a different job from a secret random rank.

Read · [Das 2024](papers.md#das-setup-free) · [Komatovic 2026](papers.md#reducer) · [Cohen 2008](papers.md#bottom-k) · [Border 1991](papers.md#border) · [Kleiner 2021](papers.md#rank-majorization) · [Bavarian 2020](papers.md#correlated-selection) · [Vonlanthen 2024](papers.md#banyan)

Inspect · [`fe1de47f`](submissions.md#s-fe1de47f) · [`e4fae483`](submissions.md#s-e4fae483) · [`28c427b2`](submissions.md#s-28c427b2) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`6dcbb17a`](submissions.md#s-6dcbb17a) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`2b99c208`](submissions.md#s-2b99c208) · [`6e19a967`](submissions.md#s-6e19a967) · [`1be45381`](submissions.md#s-1be45381) · [`90900dcc`](submissions.md#s-90900dcc)

Test · [What does a two-byte rank erase?](leads.md#collision) · [Can a small difference between sets still need a large edit sketch?](leads.md#row-distance) · [Can one positive voter combine reports from two different groups?](leads.md#row-combination)

Nearby · [Wire encoding](#wire-encoding) · [Leader election](#leader-election) · [Input pacing](#input-pacing) · [Conditioning on the competing rank](#rank-conditioning)

<a name="protocol-refinement"></a>
## Protocol refinement

Prove that concrete actions implement permitted abstract steps. When one message can serve several purposes, the proof must explain its effect on the abstract state under each interpretation. A property of abstract commitments alone may leave the progress of the concrete handlers open.

Read · [Padon 2017](papers.md#paxos-epr) · [Losa 2020](papers.md#verified-stellar) · [Bertrand 2022](papers.md#holistic-verification) · [Cirisci 2023](papers.md#quorum-trees) · [Li 2023](papers.md#reconfigurable-quorums) · [Guerraoui 2010](papers.md#abstract-bft) · [Rahli 2018](papers.md#velisarios) · [Zhao 2024](papers.md#bythos) · [Cachin 2001](papers.md#ckps) · [Lu 2020](papers.md#dumbo-mvba) · [Halpern 1992](papers.md#sequence) · [Fagin 1997](papers.md#knowledge-programs) · [Bouajjani 2018](papers.md#renaming-violations)

Inspect · [`66b5ac53`](submissions.md#s-66b5ac53) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`4c5900eb`](submissions.md#s-4c5900eb) · [`40fb452a`](submissions.md#s-40fb452a)

Test · [Can a short vote count without the receiver checking the advertised value?](leads.md#binding-symbol) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations) · [Can one recovery return be replayed on both sides?](leads.md#middle-branch)

Nearby · [Lean certificate and replay](#verification) · [Order of local events](#event-order) · [Retaining evidence across stages](#retained-evidence) · [Binding a vote](#binding) · [Probabilistic liveness](#probabilistic-liveness) · [Decision preconditions](#decision-conditions) · [Eventual spread of validation](#validation-spread) · [Value renaming](#value-renaming) · [Replaying one return](#branch-replay)

<a name="queue-headroom"></a>
## Queue headroom

Spare service capacity can let a short urgent arrival pass with little waiting. State which queue, interval and resource are being measured. Moving traffic away from a receiver’s busy interval can still leave it waiting at the sender. A gap between event timestamps alone says little about how much service remains.

Read · [Alizadeh 2012](papers.md#bandwidth-headroom) · [Alizadeh 2010](papers.md#incast-jitter) · [Srinath 2007](papers.md#feedback-prefetch) · [Perry 2014](papers.md#fastpass) · [Montazeri 2018](papers.md#homa)

Inspect · [`4629e43b`](submissions.md#s-4629e43b) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`bc736549`](submissions.md#s-bc736549) · [`719dabb7`](submissions.md#s-719dabb7) · [`4143e18a`](submissions.md#s-4143e18a) · [`22cacd0e`](submissions.md#s-22cacd0e) · [`769be922`](submissions.md#s-769be922) · [`9ea4970a`](submissions.md#s-9ea4970a) · [`cc2db5e9`](submissions.md#s-cc2db5e9) · [`1b5fb1be`](submissions.md#s-1b5fb1be) · [`ce8bb71a`](submissions.md#s-ce8bb71a) · [`87d2cbb1`](submissions.md#s-87d2cbb1) · [`4fa05741`](submissions.md#s-4fa05741)

Test · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [Who still benefits when the full vote is sent?](leads.md#restoration-residual) · [How much spacing actually reverses a pair of replies?](leads.md#callback-crossover)

Nearby · [Input pacing](#input-pacing) · [Order of local events](#event-order) · [Hint streams](#hint-streaming) · [Incast](#incast) · [Timing margin](#timing-margin) · [Prefetch timeliness](#prefetch-timeliness) · [Critical path switch](#critical-path-switch) · [Preemption lag](#preemption-lag)

<a name="quorum-families"></a>
## Quorum families

A family specifies which sets of participants may supply evidence for a particular action. Compare the sets that could certify conflicting actions. Then ask whether every admissible failure leaves a complete usable set, or whether another path can take over.

Read · [Abraham 2017](papers.md#revisiting-recovery) · [Abraham 2018](papers.md#thelma) · [Erdős 1961](papers.md#erdos-ko-rado) · [Malkhi 1998](papers.md#byzantine-quorums) · [Martin 2006](papers.md#fab-paxos) · [Howard 2017](papers.md#flexible-paxos) · [Howard 2021](papers.md#fast-flexible) · [Howard 2022](papers.md#relaxed-paxos) · [Malkhi 2019](papers.md#flexible-bft) · [Alpos 2024](papers.md#asymmetric-trust) · [Naor 1998](papers.md#quorum-load) · [Malkhi 2000](papers.md#masking-load) · [Bezerra 2025](papers.md#dynamic-brb) · [Guerraoui 2010](papers.md#refined-quorums) · [García-Pérez 2019](papers.md#federated-quorums) · [Li 2023](papers.md#quorum-subsumption) · [Losa 2020](papers.md#verified-stellar) · [Sheff 2020](papers.md#heterogeneous-paxos) · [Li 2023](papers.md#reconfigurable-quorums) · [Lamport 2006](papers.md#fast-paxos) · [Shuldiner 2022](papers.md#johnson-cliques) · [Whittaker 2021](papers.md#quoracle) · [Martin 2002](papers.md#small-bqs) · [Gnan 2026](papers.md#adaptive-bqs)

Inspect · [`48487466`](submissions.md#s-48487466) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`69b6e091`](submissions.md#s-69b6e091) · [`d22f3555`](submissions.md#s-d22f3555) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`65002f8b`](submissions.md#s-65002f8b) · [`9ea4970a`](submissions.md#s-9ea4970a) · [`cc2db5e9`](submissions.md#s-cc2db5e9) · [`f30463b5`](submissions.md#s-f30463b5) · [`c000ed94`](submissions.md#s-c000ed94)

Test · [Can the explicit roster itself select a safe family?](leads.md#family-tag) · [Does recovery actually need the same honest witness?](leads.md#triple-view) · [When does concentrating the short role help?](leads.md#concentration) · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [Is one early report more useful than two?](leads.md#two-early-rows) · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [When is it worth replacing a triangle with a star?](leads.md#replacement-families)

Nearby · [Quorum intersection](#quorum-intersection) · [Intersecting families](#intersecting-families) · [Evidence carried into recovery](#recovery-evidence) · [Quorum load](#quorum-load) · [Possible fault sets](#fault-sets) · [Reusing a group report](#row-reuse) · [Supporting group](#supporting-group) · [Johnson graph](#johnson-graph) · [Priority among omissions](#priority-order) · [Choosing among valid quorums](#quorum-choice)

<a name="quorum-intersection"></a>
## Quorum intersection

Two sets of five members from a seven-member committee share at least three members. At most two can be faulty. To turn that arithmetic into safety, the protocol must also prove which incompatible messages an honest member cannot send.

Read · [Bracha 1987](papers.md#bracha) · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Abraham 2024](papers.md#crusader-rounds) · [Bertrand 2026](papers.md#finite-counter-verification) · [Abraham 2017](papers.md#revisiting-recovery) · [Erdős 1961](papers.md#erdos-ko-rado) · [Malkhi 1998](papers.md#byzantine-quorums) · [Chen 2021](papers.md#cool) · [Albouy 2023](papers.md#modular-brb) · [Song 2008](papers.md#bosco) · [Yu 2026](papers.md#hydrozoan) · [Howard 2017](papers.md#flexible-paxos) · [Howard 2021](papers.md#fast-flexible) · [Malkhi 2019](papers.md#flexible-bft) · [Alpos 2024](papers.md#asymmetric-trust) · [Malkhi 2000](papers.md#masking-load) · [Schlögl 2023](papers.md#disjoint-belief) · [Malkhi 2001](papers.md#probabilistic-quorums) · [Locher 2026](papers.md#minicast-rounds) · [Ladelsky 2026](papers.md#finwhale) · [Guerraoui 2010](papers.md#refined-quorums) · [García-Pérez 2019](papers.md#federated-quorums) · [Li 2023](papers.md#quorum-subsumption) · [Lamport 2000](papers.md#lamport-bounds) · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Losa 2026](papers.md#signature-free-simplex) · [Abraham 2021](papers.md#it-hotstuff) · [Chou 2026](papers.md#minimmit) · [Lu 2022](papers.md#bolt-dumbo) · [Berkovits 2019](papers.md#threshold-decomposition) · [Padon 2017](papers.md#paxos-epr) · [Losa 2020](papers.md#verified-stellar) · [Sheff 2020](papers.md#heterogeneous-paxos) · [Li 2023](papers.md#reconfigurable-quorums) · [Kerur 2026](papers.md#elastic-quorums) · [Lamport 2006](papers.md#fast-paxos) · [Monti 2026](papers.md#flutter) · [Qian 2026](papers.md#aspen) · [Martin 2002](papers.md#small-bqs) · [Aguilera 2021](papers.md#frugal) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Liang 2011](papers.md#matching-set) · [Erbes 2025](papers.md#crusader-extension) · [Crain 2020](papers.md#auxiliary-views) · [Shrestha 2025](papers.md#sailfish) · [Enes 2020](papers.md#atlas-fast)

Inspect · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`fd274d59`](submissions.md#s-fd274d59) · [`82c90169`](submissions.md#s-82c90169) · [`8fabf5dd`](submissions.md#s-8fabf5dd) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`48487466`](submissions.md#s-48487466) · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`69b6e091`](submissions.md#s-69b6e091) · [`799d28ca`](submissions.md#s-799d28ca) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`36d15460`](submissions.md#s-36d15460) · [`1e37d9d5`](submissions.md#s-1e37d9d5) · [`dced80e6`](submissions.md#s-dced80e6) · [`4fa05741`](submissions.md#s-4fa05741)

Test · [Can an early decision survive a partial view?](leads.md#commit-bridge) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc) · [Can an incremental sender mask preserve every certificate choice?](leads.md#sender-mask) · [Can a revocable preference speed up a binding vote?](leads.md#provisional-recovery) · [When does sending a flexible report early pay for its extra byte?](leads.md#roster-release) · [How many correct coordinates must two receivers share?](leads.md#coordinate-binding) · [Does recovery actually need the same honest witness?](leads.md#triple-view) · [Can a reply exclude a rival without hearing the last voter?](leads.md#backup-missing) · [Can one positive voter combine reports from two different groups?](leads.md#row-combination) · [Can a sample guide timing without weakening the agreement test?](leads.md#sampling-guard) · [Can two possible fault sets cover the common witnesses?](leads.md#two-histories) · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [What if the deferred voter heard another primary advertisement?](leads.md#known-outside) · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer) · [Can two recipients clear their options separately?](leads.md#two-options)

Nearby · [Decision evidence](#quorum-certificates) · [Fallback and locks](#fallback) · [Evidence carried into recovery](#recovery-evidence) · [Intersecting families](#intersecting-families) · [Erasure coding](#erasure-coding) · [Quorum families](#quorum-families) · [Sampling risk](#sampling-risk) · [Switching a backup vote](#backup-switch) · [Possible fault sets](#fault-sets) · [Reusing a group report](#row-reuse) · [Relay thresholds](#relay-threshold) · [Excluding a known fault](#excluded-fault) · [Required explicit vote](#required-vote) · [Threshold for recovering a prior decision](#recovery-threshold) · [Auxiliary vote](#auxiliary-vote) · [When a negative reply counts](#conditional-denial)

<a name="quorum-load"></a>
## Quorum load

Under a distribution on eligible groups, each participant has an inclusion probability. The largest probability gives the load of this strategy. A family’s load is the least achievable value of that maximum. It measures frequency of use, even when members send different numbers of bytes.

Read · [Naor 1998](papers.md#quorum-load) · [Malkhi 2000](papers.md#masking-load) · [Ducros 2026](papers.md#strong-efficiency) · [Malkhi 2001](papers.md#probabilistic-quorums) · [Guerraoui 2019](papers.md#scalable-brb) · [Whittaker 2021](papers.md#quoracle)

Test · [When does concentrating the short role help?](leads.md#concentration)

Nearby · [Quorum families](#quorum-families) · [Order of local events](#event-order) · [Wire encoding](#wire-encoding) · [Sampling risk](#sampling-risk) · [Incast](#incast)

<a name="refusals"></a>
## Refusals and contrary votes

A refusal commits a sender to withhold a particular kind of support. A vote for y can be a refusal of x if the sender cannot later vote for x. A row that carries no value may still help a roster for x. A missing reply need not be a refusal at all.

Read · [Fernández-Pinto 2026](papers.md#uniform-adopt-commit) · [Chou 2026](papers.md#minimmit) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Shrestha 2025](papers.md#sailfish) · [Suri-Payer 2021](papers.md#basil)

Inspect · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09)

Test · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers) · [When can a report of silence help cancel a value?](leads.md#missing-voter) · [Can two recipients clear their options separately?](leads.md#two-options)

Nearby · [Neutral reports](#neutral-report) · [Equivocation](#equivocation) · [Decision preconditions](#decision-conditions) · [Local knowledge](#local-knowledge) · [Silence and null messages](#silence) · [Evidence carried into recovery](#recovery-evidence) · [Nullification](#nullification) · [When a negative reply counts](#conditional-denial)

<a name="relay-threshold"></a>
## Relay thresholds

Original requests express facts about the senders. A relay can instead state that enough other requests arrived. With two faults, three distinct relays guarantee at least one honest relay. Follow its prerequisites back to the first honest participant and ask what evidence was required then.

Read · [Yu 2026](papers.md#simple-it) · [Losa 2026](papers.md#signature-free-simplex) · [Bonomi 2021](papers.md#bracha-dolev) · [Patra 2011](papers.md#code-core)

Inspect · [`01d52cd0`](submissions.md#s-01d52cd0)

Test · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay) · [Must a receiver identify the honest relay?](leads.md#identify-relay)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Quorum intersection](#quorum-intersection) · [Neutral reports](#neutral-report) · [Causal paths](#causal-paths) · [Totality delay](#totality-delay) · [Evidence of origin](#origin-evidence) · [Evidence from a sender’s choice of message](#implicit-evidence)

<a name="reliable-broadcast"></a>
## Reliable broadcast

One designated sender tries to get a consistent payload to every honest participant. Totality links one honest delivery to eventual delivery by others. A broadcast subroutine can establish those facts about a sender while participants still disagree about which sender to select.

Read · [Bracha 1987](papers.md#bracha) · [Cachin 2005](papers.md#cachin-tessaro-avid) · [Abraham 2022](papers.md#abraham-ren-xiang) · [Duan 2023](papers.md#fin) · [Locher 2025](papers.md#locher-broadcast) · [Locher 2026](papers.md#locher-failure) · [Shrestha 2025](papers.md#opt-rbc) · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Abraham 2025](papers.md#graded-dispersal) · [Attiya 2026](papers.md#supported-broadcast) · [Huang 2025](papers.md#chitu) · [Alhaddad 2022](papers.md#balanced-brb) · [Albouy 2023](papers.md#modular-brb) · [Chen 2024](papers.md#ociorcool) · [Wang 2026](papers.md#coded-brb-benchmark) · [Abraham 2021](papers.md#authenticated-good-case) · [Albouy 2025](papers.md#message-adversary) · [Albouy 2023](papers.md#sync-early-rbc) · [Albouy 2022](papers.md#mbrb-steps) · [Guerraoui 2019](papers.md#scalable-brb) · [Bezerra 2025](papers.md#dynamic-brb) · [Locher 2025](papers.md#minicast) · [Locher 2026](papers.md#minicast-rounds) · [Mizrahi 2026](papers.md#pullcast) · [García-Pérez 2019](papers.md#federated-quorums) · [Li 2023](papers.md#quorum-subsumption) · [Yu 2026](papers.md#simple-it) · [Bertrand 2022](papers.md#holistic-verification) · [Aguilera 2021](papers.md#frugal) · [Cachin 2001](papers.md#ckps) · [Bonomi 2021](papers.md#bracha-dolev) · [Patra 2011](papers.md#code-core)

Inspect · [`b2902204`](submissions.md#s-b2902204) · [`8621379f`](submissions.md#s-8621379f) · [`c1ae53ed`](submissions.md#s-c1ae53ed) · [`430e5d7e`](submissions.md#s-430e5d7e) · [`e59893bc`](submissions.md#s-e59893bc) · [`3f49a92b`](submissions.md#s-3f49a92b) · [`41fd8e9a`](submissions.md#s-41fd8e9a) · [`b8ab603b`](submissions.md#s-b8ab603b)

Test · [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) · [Does the broadcast optimism budget transfer?](leads.md#fast-rbc) · [When does a coded broadcast reduce the last receiver’s delay?](leads.md#coded-cost) · [Who supplies the missing bytes after a return?](leads.md#after-output) · [Which request must precede the first honest cancellation relay?](leads.md#cancel-relay)

Nearby · [Quorum intersection](#quorum-intersection) · [Lower bounds](#lower-bounds) · [Information dispersal](#dispersal) · [Totality delay](#totality-delay) · [Relay thresholds](#relay-threshold)

<a name="branch-replay"></a>
## Replaying one return

Fix a finite history through a particular return. Reproducing it elsewhere requires compatible inputs, genuine sends, local choices and oracle replies along one path. This can suffice for an agreement counterexample. Equal probabilities of returning the same value require a separate comparison of the distributions.

Read · [Goren 2022](papers.md#probabilistic-views) · [Blum 2020](papers.md#adaptive-isolation)

Inspect · [`505094bd`](submissions.md#s-505094bd) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Can one recovery return be replayed on both sides?](leads.md#middle-branch)

Nearby · [Merging executions](#execution-merging) · [Indistinguishable histories](#indistinguishability) · [Probabilistic liveness](#probabilistic-liveness) · [Protocol refinement](#protocol-refinement) · [Causal paths](#causal-paths)

<a name="required-vote"></a>
## Required explicit vote

A condition that a named sender must supply a vote for the value if another report is being reused. Requiring a report or a matching advertisement from that sender may leave two sets of honest reports compatible with opposite values.

Read · [Whittaker 2021](papers.md#quoracle) · [Martin 2002](papers.md#small-bqs) · [Lamport 2004](papers.md#cheap-paxos)

Inspect · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`1b5fb1be`](submissions.md#s-1b5fb1be)

Test · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [Which missing participant gets priority?](leads.md#guard-order) · [Which participant can rely on its own vote?](leads.md#local-signer) · [Which earlier voters must a second local voter retain?](leads.md#ordered-local-voters)

Nearby · [Neutral reports](#neutral-report) · [Evidence of origin](#origin-evidence) · [Reusing a group report](#row-reuse) · [Quorum intersection](#quorum-intersection) · [Priority among omissions](#priority-order) · [Designated local voter](#designated-voter)

<a name="retained-evidence"></a>
## Retaining evidence across stages

A report of progress at a later stage may imply that some earlier vote exists. For another observer to find that vote, an honest sender must keep the information and reveal it in the relevant reply. Check replies sent both before and after a local switch.

Read · [Abraham 2021](papers.md#it-hotstuff) · [Ranchal-Pedrosa 2026](papers.md#fast-tendermint-repairs) · [Lu 2022](papers.md#bolt-dumbo) · [Bertrand 2022](papers.md#holistic-verification) · [Lamport 2006](papers.md#fast-paxos) · [Guerraoui 2010](papers.md#abstract-bft) · [Qian 2026](papers.md#aspen) · [Lamport 2004](papers.md#cheap-paxos) · [Krasic 2022](papers.md#qpack) · [Spring 2000](papers.md#shared-cache) · [Enes 2020](papers.md#atlas-fast) · [Gnan 2026](papers.md#adaptive-bqs)

Inspect · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`505094bd`](submissions.md#s-505094bd) · [`1e37d9d5`](submissions.md#s-1e37d9d5) · [`40fb452a`](submissions.md#s-40fb452a)

Test · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [Can a short vote count without the receiver checking the advertised value?](leads.md#binding-symbol) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive) · [Which participant can rely on its own vote?](leads.md#local-signer) · [Can five reports preserve a decision made from six votes?](leads.md#recover-six-from-five) · [Which disclosures can a slower participant still obtain after a fast return?](leads.md#send-after-return) · [Which acknowledgment needs its exact roster?](leads.md#one-anchor)

Nearby · [Evidence carried into recovery](#recovery-evidence) · [Fallback and locks](#fallback) · [Adopting a preference](#adoption) · [Binding a vote](#binding) · [What an acknowledgment confirms](#ack-binding) · [Protocol refinement](#protocol-refinement) · [Delayed correction](#delayed-correction) · [Evidence of receipt](#receipt-evidence) · [Threshold for recovering a prior decision](#recovery-threshold) · [How a decision changes later messages](#decision-dependent-communication) · [Context synchronization](#context-synchronization) · [When a negative reply counts](#conditional-denial)

<a name="row-reuse"></a>
## Reusing a group report

A participant can authorize one report to fill its own position on several five-person rosters. Check two candidate rosters at a time. After accounting for faulty participants, is anyone in their intersection still required to have named a value?

Read · [García-Pérez 2019](papers.md#federated-quorums) · [Li 2023](papers.md#quorum-subsumption) · [Shuldiner 2022](papers.md#johnson-cliques) · [Whittaker 2021](papers.md#quoracle)

Inspect · [`48487466`](submissions.md#s-48487466) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`1f095b44`](submissions.md#s-1f095b44) · [`08c24da9`](submissions.md#s-08c24da9)

Test · [Which additional roster can a row safely name?](leads.md#shared-row-budget) · [Can a mixed vote set justify a permanent refusal?](leads.md#two-receivers) · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [When is it worth replacing a triangle with a star?](leads.md#replacement-families) · [Which earlier voters must a second local voter retain?](leads.md#ordered-local-voters) · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations)

Nearby · [Quorum families](#quorum-families) · [Quorum intersection](#quorum-intersection) · [Decision evidence](#quorum-certificates) · [Intersecting families](#intersecting-families) · [Possible fault sets](#fault-sets) · [Evidence of origin](#origin-evidence) · [Supporting group](#supporting-group) · [Johnson graph](#johnson-graph) · [Required explicit vote](#required-vote) · [Designated local voter](#designated-voter) · [Choosing among valid quorums](#quorum-choice)

<a name="sampling-risk"></a>
## Sampling risk

A small random subset may miss every honest witness of an earlier action. Separate the probability of choosing a bad subset from the consequence of using it. A missed opportunity for a fast return can be acceptable when a later path is safe and live. A possible pair of contradictory decisions violates agreement.

Read · [Malkhi 2001](papers.md#probabilistic-quorums) · [Guerraoui 2019](papers.md#scalable-brb) · [Bezerra 2025](papers.md#dynamic-brb) · [Civit 2026](papers.md#scalable-accountability) · [Cohen 2008](papers.md#bottom-k) · [Border 1991](papers.md#border) · [Kleiner 2021](papers.md#rank-majorization) · [Bavarian 2020](papers.md#correlated-selection) · [Fitzi 2006](papers.md#statistical-equality) · [Glasserman 1992](papers.md#common-random-numbers) · [Dolan 2002](papers.md#performance-profiles) · [Dean 2013](papers.md#tail-at-scale)

Inspect · [`418b1908`](submissions.md#s-418b1908) · [`d956fac3`](submissions.md#s-d956fac3) · [`f30463b5`](submissions.md#s-f30463b5)

Test · [Can a sample guide timing without weakening the agreement test?](leads.md#sampling-guard) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [How much can a higher win count hide?](leads.md#rare-losses)

Nearby · [Probabilistic liveness](#probabilistic-liveness) · [Quorum intersection](#quorum-intersection) · [Quorum load](#quorum-load) · [Lean certificate and replay](#verification) · [Conditioning on the competing rank](#rank-conditioning) · [Selection probability bound](#selector-bound) · [Performance profile](#performance-profile) · [Sensitivity analysis](#sensitivity-analysis)

<a name="scheduling-anomaly"></a>
## Scheduling anomaly

An earlier arrival or a shorter task can change which item is served next. The final required item can then finish later, even with less work. Identify the first change in service order, which item moved ahead and whether the difference survived subsequent waits.

Read · [Graham 1966](papers.md#list-schedules) · [Glasserman 1992](papers.md#common-random-numbers) · [Davis 2007](papers.md#interference-budget) · [Aggarwal 2000](papers.md#pacing-synchronization) · [Lundqvist 1999](papers.md#timing-inversion)

Inspect · [`4629e43b`](submissions.md#s-4629e43b) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04) · [`bc736549`](submissions.md#s-bc736549)

Test · [When can a shorter vote delay agreement?](leads.md#packet-order) · [How much can a higher win count hide?](leads.md#rare-losses)

Nearby · [Order of local events](#event-order) · [Timing margin](#timing-margin) · [Causal paths](#causal-paths) · [Wire encoding](#wire-encoding) · [Paired comparison](#paired-comparison) · [Performance profile](#performance-profile) · [Sensitivity analysis](#sensitivity-analysis) · [Critical path switch](#critical-path-switch)

<a name="selector-bound"></a>
## Selection probability bound

When one hidden slot is uniform among 26 independent candidates, any rule choosing at most one slot can hit the target in a set A only if A contains an available candidate. This constrains the total success probability on A even for a rule that concentrates on a few favored ranks.

Read · [Border 1991](papers.md#border) · [Kleiner 2021](papers.md#rank-majorization)

Inspect · [`621a7454`](submissions.md#s-621a7454)

Test · [Can different priority orders cover more possible winners?](leads.md#diverse-predictions)

Nearby · [Hidden proposal slot](#hidden-slot) · [Conditioning on the competing rank](#rank-conditioning) · [Sampling risk](#sampling-risk) · [Lower bounds](#lower-bounds)

<a name="sensitivity-analysis"></a>
## Sensitivity analysis

Vary one input or a specified combination and measure which outcomes change. A schedule can tolerate a larger checkpoint shift yet miss a time limit more often when packet lengths vary. Record the perturbation, its units, which other inputs remain fixed and the outcome being counted.

Read · [Davis 2007](papers.md#interference-budget) · [Merideth 2009](papers.md#wan-change)

Inspect · [`0dc2c432`](submissions.md#s-0dc2c432) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`3cefc635`](submissions.md#s-3cefc635) · [`fdc67f8d`](submissions.md#s-fdc67f8d)

Test · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [When does a different mix of timing errors reverse the ranking?](leads.md#sensitivity-mixture)

Nearby · [Timing margin](#timing-margin) · [Paired comparison](#paired-comparison) · [Scheduling anomaly](#scheduling-anomaly) · [Input pacing](#input-pacing) · [Sampling risk](#sampling-risk)

<a name="side-information"></a>
## Side information

Facts a decoder already has when it receives a message. A single byte may identify an entire value if both ends agree on a table. In an asynchronous protocol, identify the sender, the instance and which entries have actually arrived at this receiver.

Read · [Koulgi 2003](papers.md#zero-error-side) · [Bar-Yossef 2011](papers.md#index-coding) · [Lee 2015](papers.md#coded-index) · [Haeupler 2019](papers.md#optimal-exchange) · [Belazzougui 2015](papers.md#early-exchange) · [Briët 2015](papers.md#promise-equality) · [Kontoyiannis 2014](papers.md#finite-lossless) · [Cohen 2008](papers.md#bottom-k) · [Border 1991](papers.md#border) · [Kleiner 2021](papers.md#rank-majorization) · [Bavarian 2020](papers.md#correlated-selection) · [Lumezanu 2010](papers.md#informed-marking) · [Kaspi 2014](papers.md#instantaneous-coding) · [Yu 2013](papers.md#instant-decode) · [Kosut 2008](papers.md#sensor-ambiguity) · [Anilkumar 2025](papers.md#byzantine-functions)

Inspect · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`0c7db132`](submissions.md#s-0c7db132) · [`30d31164`](submissions.md#s-30d31164) · [`d197dff8`](submissions.md#s-d197dff8) · [`1ced3b11`](submissions.md#s-1ced3b11) · [`597055b7`](submissions.md#s-597055b7) · [`d63ef864`](submissions.md#s-d63ef864) · [`2b99c208`](submissions.md#s-2b99c208) · [`b8016cc3`](submissions.md#s-b8016cc3) · [`5acab2a0`](submissions.md#s-5acab2a0) · [`b77fe264`](submissions.md#s-b77fe264)

Test · [Can two full votes share a short representation?](leads.md#hint-ambiguity) · [Can a small difference between sets still need a large edit sketch?](leads.md#row-distance) · [Can another batch speed up the last vote?](leads.md#last-hint) · [When can one byte bind a vote?](leads.md#final-code) · [Can different priority orders cover more possible winners?](leads.md#diverse-predictions) · [How many matching labels force an honest sender to have voted for x?](leads.md#fragment-origin)

Nearby · [Confusability](#confusability) · [Document exchange](#document-exchange) · [Hint streams](#hint-streaming) · [Local knowledge](#local-knowledge) · [Wire encoding](#wire-encoding) · [Binding a vote](#binding) · [Covering design](#covering-design) · [Conditioning on the competing rank](#rank-conditioning) · [Hidden proposal slot](#hidden-slot) · [A label with one possible source value](#singleton-preimage) · [Context synchronization](#context-synchronization) · [Distributed knowledge](#distributed-knowledge) · [Instant decoding](#instant-decoding) · [Decoding with conflicting senders](#robust-decoding)

<a name="silence"></a>
## Silence and null messages

A rule can use an omitted message as a signal when the receiver knows that the sender would otherwise have sent it and that it would have arrived. An empty packet still creates a delivery event. In a fair asynchronous execution, a missing packet may arrive after the receiver acts.

Read · [Goren 2020](papers.md#silence) · [Nataf 2023](papers.md#null-messages) · [Goren 2019](papers.md#common-case) · [Jalalzai 2026](papers.md#accountable-monadbft)

Inspect · [`214b77e5`](submissions.md#s-214b77e5) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`6cdb044e`](submissions.md#s-6cdb044e) · [`505094bd`](submissions.md#s-505094bd)

Test · [How much of a two-wave decision is fixed by three initial histories?](leads.md#two-waves) · [When can silence stand in for a neutral report?](leads.md#neutral-versus-absent) · [Can a pledge replace one reply without binding an honest voter twice?](leads.md#skip-handler) · [When can a report of silence help cancel a value?](leads.md#missing-voter) · [Can a single target finish after two exchanges if two other parties withhold?](leads.md#silent-witness)

Nearby · [Causal paths](#causal-paths) · [Neutral reports](#neutral-report) · [Local knowledge](#local-knowledge) · [Evidence carried into recovery](#recovery-evidence) · [Network assumptions](#network-assumptions) · [Message adversaries](#message-adversary) · [Refusals and contrary votes](#refusals) · [Nullification](#nullification)

<a name="speculative-replies"></a>
## Speculative replies

An early reply can describe an action taken before a replica knows the final result. The receiver needs a separate rule for when it can rely on that reply. Ask which later histories would be incompatible with acting on it and which evidence will exclude them.

Read · [Abraham 2017](papers.md#revisiting-recovery) · [Abraham 2018](papers.md#thelma) · [Huang 2025](papers.md#chitu) · [Kotla 2009](papers.md#zyzzyva) · [Gupta 2021](papers.md#proof-of-execution) · [Kang 2025](papers.md#hotstuff-one) · [Jalalzai 2026](papers.md#accountable-monadbft) · [Guerraoui 2010](papers.md#abstract-bft) · [Qian 2026](papers.md#aspen)

Inspect · [`82c90169`](submissions.md#s-82c90169) · [`dd0de7e3`](submissions.md#s-dd0de7e3)

Test · [Can a revocable preference speed up a binding vote?](leads.md#provisional-recovery) · [What does a reply still permit its sender to do?](leads.md#frozen-cut) · [Can a reply exclude a rival without hearing the last voter?](leads.md#backup-missing) · [Can one remote observer return with only four confirmations?](leads.md#four-replies)

Nearby · [Local knowledge](#local-knowledge) · [Optimistic decisions](#fast-path) · [Evidence carried into recovery](#recovery-evidence) · [Decision evidence](#quorum-certificates) · [Tentative acknowledgment](#tentative-ack) · [Prefetch timeliness](#prefetch-timeliness)

<a name="split-brain"></a>
## Split-brain behavior

One scored adversary sends different views to different groups. The certificate covers arbitrary permitted Byzantine behavior even when that particular simulation succeeds quickly. An optimization must also respect the general-protocol rule.

Read · [Abraham 2024](papers.md#crusader-rounds) · [Madsen 2020](papers.md#weak-strong)

Inspect · [`20d24458`](submissions.md#s-20d24458) · [`19dc647e`](submissions.md#s-19dc647e) · [`a7704e29`](submissions.md#s-a7704e29) · [`f65a6a47`](submissions.md#s-f65a6a47) · [`6bf452f6`](submissions.md#s-6bf452f6) · [`597055b7`](submissions.md#s-597055b7) · [`14cb3cd2`](submissions.md#s-14cb3cd2)

Test · [At which event does a single recovery value become inevitable?](leads.md#binding-prefix)

Nearby · [External validity](#external-validity) · [Optimistic decisions](#fast-path) · [Non-equivocation](#non-equivocation) · [Equivocation](#equivocation) · [Message adversaries](#message-adversary)

<a name="supporting-group"></a>
## Supporting group

The participants whose messages justified one action. Two acknowledgments for the same value may have different supporting groups. The receiver may check each group, require equality or rely on a proof that works for every permitted combination.

Read · [Lamport 2006](papers.md#fast-paxos) · [Qian 2026](papers.md#aspen) · [Shuldiner 2022](papers.md#johnson-cliques)

Inspect · [`45176d76`](submissions.md#s-45176d76) · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`e9199953`](submissions.md#s-e9199953)

Test · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Can a vote rule out a second shared report?](leads.md#guarded-reuse) · [Which missing participant gets priority?](leads.md#guard-order)

Nearby · [What an acknowledgment confirms](#ack-binding) · [Quorum families](#quorum-families) · [Evidence of origin](#origin-evidence) · [Reusing a group report](#row-reuse) · [Tentative acknowledgment](#tentative-ack) · [Johnson graph](#johnson-graph) · [Priority among omissions](#priority-order) · [Designated local voter](#designated-voter) · [What an earlier certificate proves](#indirect-certificate)

<a name="backup-switch"></a>
## Switching a backup vote

A signer may acknowledge a value different from its own earlier report when new evidence suffices. Record which old report it could have sent, which conditions justify switching and what a later participant can reconstruct. Counting the same signer twice invalidates an intersection argument.

Read · [Yin 2019](papers.md#basic-hotstuff)

Inspect · [`0b3c1c09`](submissions.md#s-0b3c1c09) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`6e19a967`](submissions.md#s-6e19a967) · [`01d52cd0`](submissions.md#s-01d52cd0)

Test · [When can a backup voter acknowledge a different proposal?](leads.md#switch-witness) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer)

Nearby · [Decision preconditions](#decision-conditions) · [Quorum intersection](#quorum-intersection) · [Evidence carried into recovery](#recovery-evidence) · [Non-equivocation](#non-equivocation) · [Neutral reports](#neutral-report) · [What an acknowledgment confirms](#ack-binding)

<a name="tentative-ack"></a>
## Tentative acknowledgment

A sender acknowledges before all the evidence it would ordinarily require has arrived. A later correction can change its own view. Check whether another participant could already have returned using the first reply.

Read · [Guerraoui 2010](papers.md#abstract-bft) · [Polyanskii 2026](papers.md#vantage)

Test · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Can a late vote enable a return after recovery has begun?](leads.md#late-positive) · [Can two recipients clear their options separately?](leads.md#two-options) · [What survives an acknowledgment delivered out of order?](leads.md#late-upgrade)

Nearby · [What an acknowledgment confirms](#ack-binding) · [Deferred votes](#deferred-vote) · [Speculative replies](#speculative-replies) · [Evidence carried into recovery](#recovery-evidence) · [Decision preconditions](#decision-conditions) · [Supporting group](#supporting-group) · [Delayed correction](#delayed-correction) · [When a negative reply counts](#conditional-denial) · [Who can use an upgraded reply](#recipient-upgrade)

<a name="recovery-threshold"></a>
## Threshold for recovering a prior decision

A report count can protect a prior decision if every possible old certificate forces enough matching reports and too few reports for any rival. A missing voter and an equivocating reporter can each hide support. A fault already outside the report set cannot also misreport inside it.

Read · [Kuznetsov 2021](papers.md#fast-byzantine-consensus) · [Lamport 2006](papers.md#fast-paxos) · [Kokoris-Kogias 2026](papers.md#orcaella) · [Suri-Payer 2021](papers.md#basil)

Inspect · [`5f1975e5`](submissions.md#s-5f1975e5) · [`82c90169`](submissions.md#s-82c90169) · [`36d15460`](submissions.md#s-36d15460) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Can five reports preserve a decision made from six votes?](leads.md#recover-six-from-five) · [What can a disagreement prove when only two supporters remain?](leads.md#one-more-backer)

Nearby · [Evidence carried into recovery](#recovery-evidence) · [Quorum intersection](#quorum-intersection) · [Excluding a known fault](#excluded-fault) · [Retaining evidence across stages](#retained-evidence) · [Possible fault sets](#fault-sets)

<a name="timing-margin"></a>
## Timing margin

The margin between two local events measures how much their relative timing can change before their order reverses. For a choice that depends on a message arriving on opposite sides of a checkpoint in two schedules, inspect the smaller signed margin. A negative margin means at least one intended order already fails. No margin proves remote delivery or justifies a vote without validation.

Read · [Danezis 2025](papers.md#random-asynchrony) · [Wang 2026](papers.md#coded-brb-benchmark) · [Graham 1966](papers.md#list-schedules) · [Dean 2013](papers.md#tail-at-scale) · [Davis 2007](papers.md#interference-budget) · [Alizadeh 2012](papers.md#bandwidth-headroom) · [Wang 2019](papers.md#delayed-replication)

Inspect · [`6bf452f6`](submissions.md#s-6bf452f6) · [`ee5b274f`](submissions.md#s-ee5b274f) · [`bbbde05c`](submissions.md#s-bbbde05c) · [`0c7db132`](submissions.md#s-0c7db132) · [`d22f3555`](submissions.md#s-d22f3555) · [`28c427b2`](submissions.md#s-28c427b2) · [`ee64fa09`](submissions.md#s-ee64fa09) · [`68086856`](submissions.md#s-68086856) · [`5be852ee`](submissions.md#s-5be852ee) · [`621a7454`](submissions.md#s-621a7454) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`597055b7`](submissions.md#s-597055b7) · [`218e05be`](submissions.md#s-218e05be) · [`c5810572`](submissions.md#s-c5810572) · [`14cb3cd2`](submissions.md#s-14cb3cd2) · [`28602efb`](submissions.md#s-28602efb) · [`66b5ac53`](submissions.md#s-66b5ac53) · [`6a1f3ca7`](submissions.md#s-6a1f3ca7) · [`531e11b1`](submissions.md#s-531e11b1) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`3f2d46fd`](submissions.md#s-3f2d46fd) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`418b1908`](submissions.md#s-418b1908) · [`d956fac3`](submissions.md#s-d956fac3) · [`42bb3623`](submissions.md#s-42bb3623) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`12d106f3`](submissions.md#s-12d106f3)

Test · [How much queue variation can a priority vote tolerate?](leads.md#trailer-window) · [Which events can a local checkpoint order?](leads.md#callback-order) · [When does a coded broadcast reduce the last receiver’s delay?](leads.md#coded-cost) · [Which earlier receipt changes the slowest receiver?](leads.md#queue-depth) · [Can two advertisements stay in the same order under a larger shift?](leads.md#first-offset) · [When does a lower mean hide more slow cases?](leads.md#paired-tail) · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [Is one early report more useful than two?](leads.md#two-early-rows) · [Which order changes actually move the last decision?](leads.md#launch-margin) · [When can a shorter vote delay agreement?](leads.md#packet-order) · [How much can a higher win count hide?](leads.md#rare-losses) · [When does a different mix of timing errors reverse the ranking?](leads.md#sensitivity-mixture)

Nearby · [Input pacing](#input-pacing) · [Progress estimation](#progress-estimation) · [Fallback and locks](#fallback) · [Order of local events](#event-order) · [Network assumptions](#network-assumptions) · [Paired comparison](#paired-comparison) · [Causal paths](#causal-paths) · [Scheduling anomaly](#scheduling-anomaly) · [Sensitivity analysis](#sensitivity-analysis) · [Queue headroom](#queue-headroom) · [Delayed replication](#delayed-replica) · [Coverage by a deadline](#coverage-by-deadline)

<a name="totality-delay"></a>
## Totality delay

The interval from the first honest delivery to the last in a broadcast instance. It differs from the elapsed time since the sender started. The graded metric uses time from the initial input to the last required decision among five participants.

Read · [Polyanskii 2026](papers.md#paired-witness-broadcast) · [Amores-Sesar 2025](papers.md#black-marlin) · [Yu 2026](papers.md#simple-it) · [Dean 2013](papers.md#tail-at-scale)

Inspect · [`e59893bc`](submissions.md#s-e59893bc)

Test · [Which participant actually sets the time of the last return?](leads.md#delivery-gap)

Nearby · [Reliable broadcast](#reliable-broadcast) · [Early deciding and early stopping](#early-stopping) · [Message delays](#communication-depth) · [Relay thresholds](#relay-threshold) · [How a decision changes later messages](#decision-dependent-communication) · [Incast](#incast)

<a name="value-renaming"></a>
## Value renaming

Map values to labels and specify exactly what the map must preserve. A proof can choose a different map for each proposed violation. In a vote comparison, changing the label of a genuine rival vote can remove the very evidence the proof must retain. A map on a table of facts also needs a separate justification if it is supposed to produce an executable history.

Read · [Bouajjani 2018](papers.md#renaming-violations)

Inspect · [`6e19a967`](submissions.md#s-6e19a967) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`1f095b44`](submissions.md#s-1f095b44)

Test · [Can two incomplete rosters exclude every rival?](leads.md#two-interpretations)

Nearby · [Protocol refinement](#protocol-refinement) · [Lean certificate and replay](#verification) · [Confusability](#confusability) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Deferred votes](#deferred-vote)

<a name="ack-binding"></a>
## What an acknowledgment confirms

A short acknowledgment can show that a participant reached a new phase. To infer which value it chose, a receiver needs a rule linking the acknowledgment to an earlier value-bearing message. That inference can fail when an honest sender is allowed to change its preference.

Read · [Yin 2019](papers.md#basic-hotstuff) · [Sheng 2021](papers.md#bft-forensics) · [Civit 2026](papers.md#scalable-accountability) · [Qian 2026](papers.md#aspen) · [Lamport 2004](papers.md#cheap-paxos) · [Vukotic 2019](papers.md#asphalion) · [Halpern 1992](papers.md#sequence) · [Alizadeh 2010](papers.md#incast-jitter)

Inspect · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`6e19a967`](submissions.md#s-6e19a967) · [`36d15460`](submissions.md#s-36d15460) · [`3cefc635`](submissions.md#s-3cefc635) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`e9199953`](submissions.md#s-e9199953) · [`5f1f4099`](submissions.md#s-5f1f4099) · [`023bf14f`](submissions.md#s-023bf14f)

Test · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [What must a switching voter remember about its first vote?](leads.md#retain-first) · [What can a local commitment establish when the last five acknowledgments arrive?](leads.md#local-commit) · [What does requiring the same five senders rule out?](leads.md#exact-ack-group) · [Which participant can rely on its own vote?](leads.md#local-signer) · [Which packet arrived before the acknowledgment?](leads.md#vote-before-receipt) · [Must a receiver identify the honest relay?](leads.md#identify-relay) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [Which facts survive when a sender’s private view is hidden?](leads.md#pooled-receipts) · [Which acknowledgment needs its exact roster?](leads.md#one-anchor)

Nearby · [Wire encoding](#wire-encoding) · [Decision preconditions](#decision-conditions) · [Binding a vote](#binding) · [Evidence carried into recovery](#recovery-evidence) · [Switching a backup vote](#backup-switch) · [Retaining evidence across stages](#retained-evidence) · [Tentative acknowledgment](#tentative-ack) · [Supporting group](#supporting-group) · [Evidence of receipt](#receipt-evidence) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Who can use an upgraded reply](#recipient-upgrade) · [What an earlier certificate proves](#indirect-certificate)

<a name="indirect-certificate"></a>
## What an earlier certificate proves

A receiver may be able to prove that an ordinary certificate for x exists without having all of its votes. First identify which kind of certificate could have produced the received acknowledgment. Then show why its value must be x. The earlier certificate may have a different set of participants from the receiver’s new commitment.

Read · [Babel 2025](papers.md#mysticeti) · [Enes 2020](papers.md#atlas-fast) · [Gnan 2026](papers.md#adaptive-bqs)

Inspect · [`3cefc635`](submissions.md#s-3cefc635) · [`4629e43b`](submissions.md#s-4629e43b) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953)

Test · [Which acknowledgment needs its exact roster?](leads.md#one-anchor) · [Can changing one byte help a receiver that lacks a vote?](leads.md#last-receiver)

Nearby · [Decision evidence](#quorum-certificates) · [Binding a vote](#binding) · [What an acknowledgment confirms](#ack-binding) · [Designated local voter](#designated-voter) · [Supporting group](#supporting-group) · [Evidence carried into recovery](#recovery-evidence) · [Choosing among valid quorums](#quorum-choice)

<a name="conditional-denial"></a>
## When a negative reply counts

A participant can rule out its own ordinary commitment to x and still have helped someone else return x. Before counting its reply against x, check every permission it could have given. For each one, the issuer must have ruled it out or its intended recipient must have ruled out the commitment needed to use it.

Read · [Shrestha 2025](papers.md#sailfish) · [Suri-Payer 2021](papers.md#basil)

Inspect · [`e585fa7a`](submissions.md#s-e585fa7a) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`1f095b44`](submissions.md#s-1f095b44) · [`e9199953`](submissions.md#s-e9199953) · [`7b296f3c`](submissions.md#s-7b296f3c)

Test · [Can two recipients clear their options separately?](leads.md#two-options)

Nearby · [Refusals and contrary votes](#refusals) · [Tentative acknowledgment](#tentative-ack) · [Evidence carried into recovery](#recovery-evidence) · [Quorum intersection](#quorum-intersection) · [Retaining evidence across stages](#retained-evidence)

<a name="recipient-upgrade"></a>
## Who can use an upgraded reply

The same sender may authorize one recipient to act early and later give everyone an ordinary acknowledgment. A receiver has to track which permissions it has gained from that sender. Two messages still supply one identity. A late preliminary packet cannot erase an ordinary acknowledgment already received.

Read · [Polyanskii 2026](papers.md#vantage) · [Duan 2014](papers.md#bchain)

Inspect · [`218e05be`](submissions.md#s-218e05be) · [`4629e43b`](submissions.md#s-4629e43b) · [`01d52cd0`](submissions.md#s-01d52cd0) · [`188b4c04`](submissions.md#s-188b4c04) · [`e9199953`](submissions.md#s-e9199953) · [`7b296f3c`](submissions.md#s-7b296f3c) · [`c5470785`](submissions.md#s-c5470785)

Test · [What survives an acknowledgment delivered out of order?](leads.md#late-upgrade)

Nearby · [Tentative acknowledgment](#tentative-ack) · [Evidence of receipt](#receipt-evidence) · [Local knowledge](#local-knowledge) · [Designated local voter](#designated-voter) · [What an acknowledgment confirms](#ack-binding)

<a name="wire-encoding"></a>
## Wire encoding

A reversible representation can transmit fewer bytes or use shorter message tags. A lossy prefix can filter a candidate list. The two operations carry different evidence. When values collide, the receiver still needs a justified way to recover the intended bytes.

Read · [Civit 2024](papers.md#hash-ext) · [Locher 2025](papers.md#locher-broadcast) · [Abraham 2025](papers.md#graded-dispersal) · [Abraham 2025](papers.md#abel) · [Reed 1960](papers.md#reed-solomon) · [Chen 2021](papers.md#cool) · [Alhaddad 2022](papers.md#balanced-brb) · [Wang 2026](papers.md#coded-brb-benchmark) · [Gueta 2019](papers.md#sbft) · [Dufay 2026](papers.md#adaptive-mvba) · [Koulgi 2003](papers.md#zero-error-side) · [Bar-Yossef 2011](papers.md#index-coding) · [Haeupler 2019](papers.md#optimal-exchange) · [Cheng 2018](papers.md#deterministic-sketch) · [Briët 2015](papers.md#promise-equality) · [Gordon 1996](papers.md#covering-bound) · [Cover 1973](papers.md#enumerative) · [Kontoyiannis 2014](papers.md#finite-lossless) · [Locher 2025](papers.md#minicast) · [Sheng 2021](papers.md#bft-forensics) · [Halpern 1992](papers.md#sequence) · [Bonomi 2021](papers.md#bracha-dolev) · [Fitzi 2006](papers.md#statistical-equality) · [Pelletier 2006](papers.md#rohc-order) · [Lumezanu 2010](papers.md#informed-marking) · [Kaspi 2014](papers.md#instantaneous-coding) · [Spring 2000](papers.md#shared-cache)

Inspect · [`7f439355`](submissions.md#s-7f439355) · [`bbb5a798`](submissions.md#s-bbb5a798) · [`5818a4c9`](submissions.md#s-5818a4c9) · [`6b369eea`](submissions.md#s-6b369eea) · [`53cca95d`](submissions.md#s-53cca95d) · [`a7704e29`](submissions.md#s-a7704e29) · [`6bf452f6`](submissions.md#s-6bf452f6) · [`ee5b274f`](submissions.md#s-ee5b274f) · [`fe1de47f`](submissions.md#s-fe1de47f) · [`48487466`](submissions.md#s-48487466) · [`6c890c93`](submissions.md#s-6c890c93) · [`a9f60be6`](submissions.md#s-a9f60be6) · [`0c7db132`](submissions.md#s-0c7db132) · [`eebb8312`](submissions.md#s-eebb8312) · [`69b6e091`](submissions.md#s-69b6e091) · [`30d31164`](submissions.md#s-30d31164) · [`d197dff8`](submissions.md#s-d197dff8) · [`63a94a20`](submissions.md#s-63a94a20) · [`aa4d049d`](submissions.md#s-aa4d049d) · [`335c70d0`](submissions.md#s-335c70d0) · [`9dbbeab7`](submissions.md#s-9dbbeab7) · [`799d28ca`](submissions.md#s-799d28ca) · [`dd0de7e3`](submissions.md#s-dd0de7e3) · [`597055b7`](submissions.md#s-597055b7) · [`218e05be`](submissions.md#s-218e05be) · [`c5810572`](submissions.md#s-c5810572) · [`b8016cc3`](submissions.md#s-b8016cc3) · [`6e19a967`](submissions.md#s-6e19a967) · [`ac2d77a2`](submissions.md#s-ac2d77a2) · [`0dc2c432`](submissions.md#s-0dc2c432) · [`6cdb044e`](submissions.md#s-6cdb044e) · [`fb797c53`](submissions.md#s-fb797c53) · [`b5dd9db7`](submissions.md#s-b5dd9db7) · [`e585fa7a`](submissions.md#s-e585fa7a) · [`505094bd`](submissions.md#s-505094bd) · [`cec3ed03`](submissions.md#s-cec3ed03) · [`62127452`](submissions.md#s-62127452) · [`42bb3623`](submissions.md#s-42bb3623) · [`188b4c04`](submissions.md#s-188b4c04) · [`fdc67f8d`](submissions.md#s-fdc67f8d) · [`b72b769c`](submissions.md#s-b72b769c) · [`b3645ab2`](submissions.md#s-b3645ab2) · [`430e5d7e`](submissions.md#s-430e5d7e) · [`5f1f4099`](submissions.md#s-5f1f4099) · [`65002f8b`](submissions.md#s-65002f8b) · [`a91bee44`](submissions.md#s-a91bee44) · [`08c24da9`](submissions.md#s-08c24da9) · [`023bf14f`](submissions.md#s-023bf14f) · [`1a6291d8`](submissions.md#s-1a6291d8) · [`1e8b1e07`](submissions.md#s-1e8b1e07) · [`698c259f`](submissions.md#s-698c259f) · [`030b0ad4`](submissions.md#s-030b0ad4) · [`4143e18a`](submissions.md#s-4143e18a) · [`074f6bef`](submissions.md#s-074f6bef) · [`ce8bb71a`](submissions.md#s-ce8bb71a) · [`87d2cbb1`](submissions.md#s-87d2cbb1) · [`93797541`](submissions.md#s-93797541) · [`a7915086`](submissions.md#s-a7915086)

Test · [Does a shorter row justify a separate hint?](leads.md#hint-break-even) · [How much can a delayed close save?](leads.md#one-extra-event) · [What does a two-byte rank erase?](leads.md#collision) · [Would retaining an unresolved nomination save a full vote?](leads.md#pending-nomination) · [When does a coded broadcast reduce the last receiver’s delay?](leads.md#coded-cost) · [When does concentrating the short role help?](leads.md#concentration) · [Can a small difference between sets still need a large edit sketch?](leads.md#row-distance) · [When can one byte bind a vote?](leads.md#final-code) · [Can two faster hint schedules slow each other down?](leads.md#hint-coupling) · [What does a short acknowledgment certify after a switch?](leads.md#switch-ack-binding) · [Can one report help three groups and supply a third origin?](leads.md#three-groups) · [Does saving a byte now make an explicit vote arrive too late?](leads.md#restore-price) · [Which sender benefits from the shortest representation?](leads.md#usable-vote) · [When can a shorter vote delay agreement?](leads.md#packet-order)

Nearby · [Hint streams](#hint-streaming) · [External validity](#external-validity) · [Proposal ranking](#rank-ordering) · [Side information](#side-information) · [Document exchange](#document-exchange) · [Binding a vote](#binding) · [Covering design](#covering-design) · [What an acknowledgment confirms](#ack-binding) · [Deferred votes](#deferred-vote) · [Evidence from a sender’s choice of message](#implicit-evidence) · [Scheduling anomaly](#scheduling-anomaly) · [Choosing among valid quorums](#quorum-choice)

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
