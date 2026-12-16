# When does a short reference identify a vote?

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

A sender wants to vote for **B**. A receiver has validated A, B and C. All three start with the same four bytes. If the sender sends only those bytes, which value should the receiver count?

[Try the example](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/009/#decode) · [Inspect every byte](COMMONS.md#file-reference-example.json) · [Read about zero-error decoding](papers.md#zero-error-side)

## Try a collision

Each value is 64 bytes long. Here are the positions that matter, numbered starting at 1. Each pair of hexadecimal digits represents one byte.

| Value | Bytes 1–4 | Byte 5 | Byte 33 |
|---|---|---|---|
| A | a6 1d 31 a0 | 14 | 53 |
| B | a6 1d 31 a0 | 21 | 90 |
| C | a6 1d 31 a0 | 21 | 95 |

The first four bytes match all three values. Sending five through 32 bytes rules out A and leaves B and C. The 33rd byte distinguishes B in this example. A different collection could have a common prefix through byte 63.

Now remove B and C from the receiver’s validation set. A is the sole local match for the four-byte prefix, even though the sender chose B. A unique lookup in a changing collection does not establish what someone else voted for. A protocol can use the lookup to **propose** A and still require exact votes for A. [Submission fe1de47f](submissions.md#s-fe1de47f) makes this distinction.

## Use a shared table

Suppose an honest sender announces a sequence of entries. A receiver checks the sender and instance and reconstructs entries in order. Once an entry is in a position, the sender cannot change it. This table is deliberately redundant so that the same example illustrates two alternatives.

| Slot, starting at 0 | Bytes 1–32 | Bytes 33–64 |
|---|---|---|
| 0 | First half of A | Last half of A |
| 1 | First half of A | First half of B |
| 2 | First half of B | Last half of B |

A **whole-entry reference** to slot 2 works once all three entries have arrived. The receiver reads the 64 bytes in that slot. The code can be very short, but an early arrival may leave it waiting. [Submission a7704e29](submissions.md#s-a7704e29) describes reuse of announced values for votes.

A **partial reference** to the second half of slot 1 works after just two entries. Copy those 32 bytes and append the last 32 bytes of B carried in the vote. This sends more bytes now and requires less information from the earlier stream. A sender with two late candidates can use one slot for their leading halves. It must check that it can represent that slot and that decoding the chosen reference reproduces the complete intended value.

Try withholding the validation of B in the [exercise](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/009/#decode). Both references can still recover its bytes after enough hints arrive. An honest participant needs local validation separately before deciding B.

## What must a protocol prove?

1. **The table is unambiguous.** Every successful resolution of an honest reference sees the same entry. Late append operations cannot reinterpret a slot. An early reference to a missing entry must remain unusable until it can be resolved.
2. **Meaning survives encoding.** Check the entire reconstructed value at the sender. For a partial reference this includes decoding and any normalization performed by the application. The mixed entry is just storage. Treating it as a validated proposal could invent a value.
3. **The evidence rule tolerates faults.** An authenticated faulty sender can show different streams to different nodes. Its slot numbers alone do not bind it to a shared vote. The rest of the agreement proof still has to work under equivocation.
4. **A lost opportunity is recoverable.** A receiver may ignore a vote that arrives too soon. Check whether another message or the recovery protocol eventually makes progress. A progress argument cannot require a faulty sender to fill in a blank.

These are proof obligations. The exercise enumerates all 2,048 combinations of prefix length, delivered entry count and validation subset for these three strings. It models one honest sender and counts neither wire headers nor the time spent delivering the table.

## From strings to a research question

In [zero-error coding](papers.md#zero-error-side) two candidates are confusable when the same observation can leave both possible. In [index coding](papers.md#index-coding) one transmission serves multiple receivers with different prior information. [Coded side information](papers.md#coded-index) allows prior measurements of the source, including a selection of coordinates. In all three applications a protocol designer still has to establish **which prior information is actually available**.

For longer rows, [document exchange](concepts.md#document-exchange) suggests transmitting just a difference. Compare two lists with identical entries in opposite order. Their set difference is empty. A bytewise edit script can be long. A shared canonical order can help, provided the information it needs is available and its cost fits the queue.

**Continue** · [Test a collision](leads.md#hint-ambiguity) · [Measure edit distance](leads.md#row-distance) · [Decide when to close a stream](experiments-latency.md#part-hint-experiment) · [Follow a fourth batch](submissions.md#s-7922cfab).

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
