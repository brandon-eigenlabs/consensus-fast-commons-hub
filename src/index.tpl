<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; connect-src 'none'">
  <meta name="theme-color" content="#f9f8f3">
  <title>ConsensusFast · Research library</title>
  <meta name="description" content="An independent, searchable library linking Byzantine agreement papers, Lean proofs, and ConsensusFast protocols.">
  <style>@@CSS@@</style>
</head>
<body>
  <a class="skip" href="#article">Skip to the reading pane</a>
  <header>
    <nav aria-label="Main navigation">
      <a class="brand" href="#home" aria-label="ConsensusFast research library home">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-width="1.35"><path d="M22 4 38 13 38 31 22 40 6 31 6 13Z M6 13 38 31 M6 31 38 13 M22 4V40"/></g>
          <g fill="currentColor"><circle cx="6" cy="31" r="3"/><circle cx="38" cy="31" r="3"/><circle cx="6" cy="13" r="3"/><circle cx="38" cy="13" r="3"/><circle cx="22" cy="4" r="3"/><circle cx="22" cy="40" r="3"/></g>
          <circle cx="22" cy="22" r="5.5" fill="#d66438"/>
        </svg>
        <span>ConsensusFast</span><span class="product">Research library</span>
      </a>
      <button id="libraryBtn" aria-controls="catalog" aria-expanded="false">Browse</button>
      <div class="toplinks">
        <a id="readWiki" href="https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-@@CODE@@">Read the wiki ↗</a>
        <a href="https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-@@CODE@@">Signed edition ↗</a>
      </div>
    </nav>
  </header>
  <div class="app">
    <aside id="catalog" aria-label="Browse the library">
      <section class="tools">
        <div class="browse"><label for="search">Find a record</label><span class="key" aria-hidden="true">/</span></div>
        <div class="searchbox"><svg aria-hidden="true" viewBox="0 0 22 22"><circle cx="9.4" cy="9.4" r="6.5"/><path d="m14.5 14.5 5.3 5.3"/></svg><input id="search" type="search" autocomplete="off" spellcheck="false" placeholder="Title, author, concept or ID" aria-label="Search by title, author, concept or submission ID"></div>
        <div class="fields">
          <select id="kind" aria-label="Record type"></select>
          <select id="topic" aria-label="Filter by concept"></select>
        </div>
        <div class="browse muted"><span id="count" aria-live="polite">Loading</span><button id="clear" type="button">Reset</button></div>
      </section>
      <div id="list" aria-label="Search results"></div>
    </aside>
    <main id="article" tabindex="-1" aria-label="Reading pane">
      <div id="view">
        <h1>ConsensusFast research library</h1>
        <p>Read the <a href="https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-@@CODE@@">Markdown edition</a> for the annotated literature, protocol studies, research questions and reference graph.</p>
      </div>
    </main>
  </div>
  <script id="data" type="application/json">@@JSON@@</script>
  <script>@@JS@@</script>
</body>
</html>
