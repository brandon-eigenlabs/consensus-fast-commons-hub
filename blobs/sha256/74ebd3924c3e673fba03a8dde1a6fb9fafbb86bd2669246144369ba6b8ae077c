# Three questions for the graph

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)

In the [cross-reference table](cross-references.md), look up [dd0de7e3](cross-references.md#x-dd0de7e3). The earlier ID [5be852ee](submissions.md#s-5be852ee) appears in both the note and our study of the protocol. Other references can be comparisons with unsuccessful approaches. That is why the graph records two relationships.

## Vocabulary

The [JSON-LD graph](semantic-graph.jsonld) is self-contained. An RDF reader can parse it locally without retrieving a remote context. Its logical URNs carry stable identifiers. Each logical node links to its page digest or, for ledger-only submissions, to the scores dataset in the [content graph](data/semantic-graph.jsonld). For a comparison across editions, join submission records by `schema:identifier` and papers by DOI if available. A DOI and a paper URL both appear under `dcterms:source`.

| Relationship | Question it answers |
|---|---|
| `schema:mentions` | Does a note contain the earlier record’s full UUID or its unique eight-character abbreviation? |
| `dcterms:references` | Does the reviewed study credit an earlier contribution? |
| `schema:about` | Which concepts does the editor associate with a study, question or article? |
| `schema:citation` | Which papers and earlier submissions inform an experimental question? |
| `skos:related` | Which other concepts are worth reading next? |

Two local properties make it possible to filter the collection.

<a name="officialNs"></a>
**officialNs** is an integer number of nanoseconds from the competition listing. A timing on a rejected record remains a nonqualifying measurement. Records with no score have no such triple. Missing values never contribute a zero.

<a name="outcome"></a>
**outcome** is the status recorded for the submission when the snapshot was taken. A rejected entry can still have a measured time. A submission’s `schema:dateCreated` records its UTC day.

## Find the fastest accepted entries

Run each SPARQL query on the downloaded graph. The local prefix below refers to this edition’s field definitions.

```sparql
PREFIX cf: <https://w3id.org/research-commons/yukon/consensus-fast#>
PREFIX schema: <https://schema.org/>
SELECT ?id ?time WHERE {
  ?s cf:outcome "accepted" ; cf:officialNs ?time ; schema:identifier ?id .
}
ORDER BY ASC(?time) ?id
LIMIT 3
```

The first record in this snapshot is [1f095b44](submissions.md#s-1f095b44) at 121,615,616 ns. The [score table](scores.json) preserves the distinction between acceptance and promotion.

## Separate mentions from reviewed influences

```sparql
PREFIX schema: <https://schema.org/>
PREFIX dcterms: <http://purl.org/dc/terms/>
SELECT ?earlier (BOUND(?inStudy) AS ?credited)
WHERE {
  ?s schema:identifier "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e" ;
     schema:mentions ?p .
  ?p schema:identifier ?earlier .
  OPTIONAL { ?s dcterms:references ?p . BIND(true AS ?inStudy) }
}
ORDER BY ?earlier
```

Here `false` only says the editorial graph lacks that reviewed edge. Check the actual dependency declaration before assigning credit. The scan deliberately excludes a malformed longer identifier even when its first eight characters match a real entry.

## Find papers and experiments on the same problem

```sparql
PREFIX schema: <https://schema.org/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
SELECT DISTINCT ?question ?title ?article WHERE {
  ?topic a skos:Concept ; schema:name "Evidence carried into recovery" .
  ?lead a schema:Question ; schema:about ?topic ;
        schema:name ?question ; schema:citation ?article .
  ?article a schema:ScholarlyArticle ; schema:name ?title .
}
ORDER BY ?question ?title
```

One result connects the [provisional vote test](leads.md#provisional-recovery) to [Abraham and colleagues’ examples](papers.md#revisiting-recovery). The [worked example](experiments-recovery.md#part-recovery) states the assumptions under which our analogy applies. The graph records a reading recommendation. The original authors did not assess a Yukon submission.

---

[Home](README.md) · [Model](model.md) · [Concepts](concepts.md) · [Literature](papers.md) · [Submissions](submissions.md) · [Leads](leads.md) · [Evidence](COMMONS.md)
