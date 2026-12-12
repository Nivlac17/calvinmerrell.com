export type ArticleBlock =
  | { type: 'p' | 'h2' | 'h3' | 'quote' | 'callout'; text: string }
  | { type: 'list'; items: string[] };

export type DustSpeakersArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  readingTime: string;
  intro: string;
  blocks: ArticleBlock[];
};

export const dustSpeakersArticles: DustSpeakersArticle[] = [
  {
    slug: 'preserve-family-stories',
    title: 'How to Preserve Family Stories Before They’re Lost',
    description:
      'A practical guide to collecting family stories, adding context, and keeping memories useful for the next generation.',
    category: 'Family history',
    published: '2026-12-11',
    updated: '2026-12-11',
    readingTime: '6 min read',
    intro:
      'The most valuable family archive is often made from small things: a letter with a date on it, a story told at dinner, or a name written on the back of a photograph. You do not need a perfect system to begin. Start by saving what you already have and asking one good question.',
    blocks: [
      { type: 'h2', text: 'Start with the stories already within reach' },
      {
        type: 'p',
        text: 'Look through letters, journals, recipes, captions, family histories, and notes from conversations. Choose a few items that have a clear connection to a person or a moment. A small, well-labeled collection is easier to revisit than a large folder of files with no context.',
      },
      {
        type: 'list',
        items: [
          'Keep the original when you can, and make a digital copy for everyday use.',
          'Write down who created the item and when it was made, if you know.',
          'Add a short note explaining names, places, or references that might be unfamiliar later.',
          'Use simple file names such as “1974-lake-trip-letter” instead of “scan-004”.',
        ],
      },
      { type: 'h2', text: 'Ask questions that invite a real memory' },
      {
        type: 'p',
        text: 'Broad questions like “Tell me about your life” can feel hard to answer. Ask about one scene, object, or choice at a time. “What did the kitchen smell like on Sunday?” or “Who taught you to drive?” gives someone a place to begin. Follow up with “What happened next?” and “Who else was there?”',
      },
      {
        type: 'callout',
        text: 'Ask permission before recording, copying, or sharing someone else’s stories. Let them skip any subject they do not want to discuss.',
      },
      { type: 'h2', text: 'Preserve the context, not just the words' },
      {
        type: 'p',
        text: 'A sentence can lose its meaning when it is separated from the people and places around it. Add names, approximate dates, locations, and the relationship between people. If you are unsure about a detail, label it as uncertain rather than guessing. Future readers can then distinguish what is known from what is remembered imperfectly.',
      },
      { type: 'h2', text: 'Make a backup and keep it understandable' },
      {
        type: 'p',
        text: 'Keep more than one copy of important digital files, ideally in different places. Choose common formats that other people can open, and leave a short readme describing the folder structure. Revisit the archive once in a while to make sure files still open and the labels still make sense.',
      },
      { type: 'h2', text: 'Build the archive a little at a time' },
      {
        type: 'p',
        text: 'You can begin with one person, one folder, and a few stories. As the collection grows, group material by person or event and link related notes. The goal is not to capture everything. It is to make meaningful memories easier for your family to find and pass along.',
      },
      { type: 'h2', text: 'Turn saved stories into something you can revisit' },
      {
        type: 'p',
        text: 'DustSpeakers is one way to organize written memories into a private, searchable persona and ask questions grounded in the material you provide. Answers are AI-generated interpretations, so they should be checked against their cited source passages and never treated as the person speaking.',
      },
    ],
  },
  {
    slug: 'questions-to-ask-grandparents',
    title: '40 Questions to Ask Your Grandparents and Older Relatives',
    description:
      'Thoughtful interview prompts about childhood, work, family traditions, and turning points to help preserve stories across generations.',
    category: 'Conversation guide',
    published: '2026-12-11',
    updated: '2026-12-11',
    readingTime: '5 min read',
    intro:
      'A good family-history conversation feels more like listening than interviewing. Pick a few prompts, give the story room to wander, and follow the details that matter to the person telling it. These questions are starting points; change the wording to sound like you.',
    blocks: [
      { type: 'h2', text: 'Childhood and home' },
      {
        type: 'list',
        items: [
          'What is one of your earliest memories of home?',
          'What did a normal day look like when you were a child?',
          'Where did you go when you wanted some time to yourself?',
          'What games did you play with your friends or siblings?',
          'What food or smell reminds you most of growing up?',
          'Which family story did you hear over and over?',
          'What was your neighborhood like?',
          'What did you look forward to each year?',
        ],
      },
      { type: 'h2', text: 'People and relationships' },
      {
        type: 'list',
        items: [
          'Who made you feel understood when you were young?',
          'What did you admire about your parents or caregivers?',
          'How did you meet one of your closest friends?',
          'What did you learn from a sibling or cousin?',
          'Who helped you during a difficult season?',
          'What family tradition would you like us to keep?',
          'What do you wish younger relatives knew about someone in our family?',
          'Which relationship changed the way you saw the world?',
        ],
      },
      { type: 'h2', text: 'Work, choices, and change' },
      {
        type: 'list',
        items: [
          'What was your first job, and what do you remember about it?',
          'Which skill took you the longest to learn?',
          'What decision felt especially important at the time?',
          'Was there a move or trip that changed your plans?',
          'What did people misunderstand about your work?',
          'What did you do for fun when money or time was tight?',
          'What is something you changed your mind about?',
          'What challenge taught you more than you expected?',
        ],
      },
      { type: 'h2', text: 'Traditions, beliefs, and everyday wisdom' },
      {
        type: 'list',
        items: [
          'What song, book, or place has stayed with you?',
          'What did your family celebrate, and how?',
          'Which ordinary task did you enjoy doing with someone else?',
          'What advice has become more meaningful with age?',
          'What would you like our family to remember about this time?',
          'What question do you wish someone had asked you sooner?',
          'What are you still curious about?',
          'Is there a story you want to make sure gets written down?',
        ],
      },
      { type: 'h2', text: 'Help the conversation feel comfortable' },
      {
        type: 'p',
        text: 'Bring a photograph, recipe, map, or familiar object to give the conversation a starting point. Ask before recording and explain who may hear or read the result. Take breaks, let silence happen, and do not press for details about a painful memory. You can always return to a story another day.',
      },
      {
        type: 'p',
        text: 'Afterward, write down names and dates while they are fresh. Share a copy with the person who told the story so they can correct anything or ask you to keep something private.',
      },
    ],
  },
  {
    slug: 'ai-family-memory-archive',
    title: 'What an AI Family Memory Archive Can—and Can’t—Do',
    description:
      'A clear guide to source-grounded AI personas: how they help you explore family writing, where they can be wrong, and how to use them with care.',
    category: 'Technology & memory',
    published: '2026-12-11',
    updated: '2026-12-11',
    readingTime: '6 min read',
    intro:
      'A family archive can hold far more than a list of dates. It can include letters, recipes, memories, and the small details that make a person feel known. AI can help you search that material in a conversational way, but it does not restore a person or know anything beyond the sources and context it receives.',
    blocks: [
      { type: 'h2', text: 'What a source-grounded persona is' },
      {
        type: 'p',
        text: 'A source-grounded persona is an AI-generated interpretation based on selected writing about a person. You can ask a question in everyday language, and the system searches the material it was given to form an answer. A useful design shows the passages behind an answer so you can return to the original source.',
      },
      { type: 'h2', text: 'What it can help with' },
      {
        type: 'list',
        items: [
          'Finding a detail across a collection of letters or notes.',
          'Connecting a question to passages you may want to read again.',
          'Helping relatives explore an archive without knowing exact file names.',
          'Making gaps in the archive visible so family members can add context.',
        ],
      },
      { type: 'h2', text: 'What it cannot do' },
      {
        type: 'list',
        items: [
          'It cannot be the person, speak for them, or confirm what they would think today.',
          'It may misunderstand a passage, combine details, or answer with a confident mistake.',
          'It cannot replace the original letter, recording, photograph, or conversation.',
          'It cannot fill in missing history reliably just because a question asks for it.',
        ],
      },
      {
        type: 'callout',
        text: 'Treat an AI answer as a pointer back to the archive. Read its cited sources and keep the original material as the authority.',
      },
      { type: 'h2', text: 'Use family material with care' },
      {
        type: 'p',
        text: 'Before uploading someone else’s writing, consider whether you have permission to use it and whether it includes information they expected to keep private. Share an archive only with the people who should have access, and avoid adding material that could put someone at risk. A family archive should respect the people in it, including those who are no longer able to explain their wishes.',
      },
      { type: 'h2', text: 'Keep the person larger than the tool' },
      {
        type: 'p',
        text: 'The best use of a digital memory archive is often modest: find the recipe, revisit a story, or start a conversation with someone who remembers the same event differently. It should support family connection while leaving room for uncertainty, disagreement, and the fact that every person is more than a collection of documents.',
      },
      {
        type: 'p',
        text: 'DustSpeakers lets you build a persona from the writing you provide, ask questions, and review the sources behind answers. The demo is public and read-only; private personas are available after you create an account.',
      },
    ],
  },
];

export function escapePublicHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function pageShell(content: string, active: 'home' | 'articles' | 'demo' = 'home'): string {
  const nav = [
    ['How it works', '/#how-it-works', 'home'],
    ['Stories', '/articles/', 'articles'],
    ['Try the demo', '/demo/', 'demo'],
  ] as const;

  return `<div class="ds-site">
    <header class="ds-header">
      <a class="ds-brand" href="/" aria-label="DustSpeakers home"><span class="ds-brand-mark" aria-hidden="true">D</span><span>DustSpeakers</span></a>
      <nav class="ds-nav" aria-label="Main navigation">${nav
        .map(([label, href, key]) => `<a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`)
        .join('')}</nav>
      <div class="ds-header-actions"><a class="ds-signin" href="/app/">Sign in</a><a class="ds-button ds-button-small" href="/app/">Create your archive <span aria-hidden="true">↗</span></a></div>
      <details class="ds-mobile-nav"><summary aria-label="Open navigation"><span></span><span></span></summary><nav aria-label="Mobile navigation"><a href="/#how-it-works">How it works</a><a href="/articles/">Stories</a><a href="/demo/">Try the demo</a><a href="/app/">Sign in or create an archive</a></nav></details>
    </header>
    ${content}
    <footer class="ds-footer"><a class="ds-brand" href="/"><span class="ds-brand-mark" aria-hidden="true">D</span><span>DustSpeakers</span></a><p>Keep their stories close. Let their words lead.</p><nav aria-label="Footer navigation"><a href="/articles/">Stories</a><a href="/demo/">Public demo</a><a href="/app/">Sign in</a></nav><small>AI answers are interpretations grounded in writing you provide—not the person themselves.</small></footer>
  </div>`;
}

export function renderDustSpeakersHome(): string {
  const content = `<main>
    <section class="ds-hero">
      <div class="ds-hero-copy"><p class="ds-eyebrow"><span></span> A life, in their words</p><h1>Keep the voices you love <em>close.</em></h1><p class="ds-hero-lede">Bring family stories, letters, and memories together in a private archive you can explore with questions. Answers point back to the words behind them.</p><div class="ds-hero-actions"><a class="ds-button" href="/app/">Create your archive <span aria-hidden="true">↗</span></a><a class="ds-text-link" href="/demo/">Try Harold’s public demo <span aria-hidden="true">→</span></a></div><div class="ds-hero-proof"><span aria-hidden="true">✳</span><p>Built from your writing.<br /><strong>Grounded in the source.</strong></p></div></div>
      <div class="ds-hero-art" aria-label="An illustration of a family memory archive"><div class="ds-orbit ds-orbit-one"></div><div class="ds-orbit ds-orbit-two"></div><div class="ds-archive-card"><div class="ds-archive-top"><span class="ds-card-kicker">A PERSON, IN CONTEXT</span><span class="ds-private-pill"><i></i> Your archive</span></div><div class="ds-person-row"><div class="ds-person-mark">M</div><div><strong>One life, many stories</strong><small>Letters · memories · notes</small></div></div><div class="ds-source-stack"><div class="ds-source-item"><span class="ds-source-icon">✳</span><span><b>Stories you add</b><small>Keep the details that matter</small></span><span class="ds-source-check">✓</span></div><div class="ds-source-item"><span class="ds-source-icon ds-source-icon-2">⌕</span><span><b>Questions you ask</b><small>Explore the archive naturally</small></span><span class="ds-source-check">✓</span></div><div class="ds-source-item"><span class="ds-source-icon ds-source-icon-3">↗</span><span><b>Sources you can revisit</b><small>See what an answer draws from</small></span><span class="ds-source-check">✓</span></div></div><div class="ds-archive-note"><span aria-hidden="true">“</span><p>Answers are best guesses grounded in the writing you upload.</p></div></div><span class="ds-art-stamp ds-stamp-top">MEMORY, KEPT</span><span class="ds-art-stamp ds-stamp-bottom">01 — YOUR PEOPLE</span><span class="ds-art-spark ds-spark-one">✳</span><span class="ds-art-spark ds-spark-two">✦</span></div>
    </section>
    <section class="ds-trust-strip" aria-label="Product highlights"><span>Make room for the stories</span><i></i><span>Keep sources close</span><i></i><span>Revisit them together</span></section>
    <section class="ds-section ds-how" id="how-it-works"><div class="ds-section-heading"><p class="ds-eyebrow">A simple place to begin</p><h2>From scattered memories<br /><em>to a story you can revisit.</em></h2><p>Start with what your family has already written. Add context as you go.</p></div><div class="ds-steps"><article class="ds-step"><span class="ds-step-number">01</span><div class="ds-step-icon ds-icon-paper">✳</div><h3>Choose a person</h3><p>Create a private persona for someone you want to remember. Add a name, a few details, and the writing you have permission to use.</p></article><article class="ds-step"><span class="ds-step-number">02</span><div class="ds-step-icon ds-icon-ask">⌕</div><h3>Add their words</h3><p>Paste a story or upload text and Word documents. The archive organizes those sources so you can explore them later.</p></article><article class="ds-step"><span class="ds-step-number">03</span><div class="ds-step-icon ds-icon-source">↗</div><h3>Ask, read, remember</h3><p>Ask a question in everyday language, then open the source passages behind the AI-generated answer.</p></article></div></section>
    <section class="ds-section ds-feature"><div class="ds-feature-copy"><p class="ds-eyebrow">More than a folder of files</p><h2>Find the <em>thread</em><br />that connects the stories.</h2><p>Family history is made of names, places, favorite sayings, and small moments that rarely fit into a timeline. DustSpeakers helps you ask about those details across the writing you choose to add.</p><a class="ds-text-link" href="/demo/">See how the demo works <span aria-hidden="true">→</span></a></div><div class="ds-feature-quote"><div class="ds-quote-mark">“</div><p>Questions can open a memory. The source keeps it honest.</p><div class="ds-quote-line"></div><span>A GENTLER WAY TO EXPLORE A FAMILY ARCHIVE</span></div></section>
    <section class="ds-section ds-care" id="care"><div class="ds-care-panel"><div><p class="ds-eyebrow">Made to be used with care</p><h2>The tool is not the person.<br /><em>The source stays important.</em></h2></div><div class="ds-care-body"><p>AI-generated answers can be incomplete or wrong. They are interpretations of the writing you provide, not a person’s actual thoughts or voice. DustSpeakers shows source passages so you can check an answer against the original words.</p><p>Only add material you have permission to use. Keep sensitive details out of shared archives, and let relatives decide which stories they want to share.</p><a class="ds-text-link" href="/articles/ai-family-memory-archive/">Read about AI and family memories <span aria-hidden="true">→</span></a></div></div></section>
    <section class="ds-section ds-stories" id="stories"><div class="ds-section-heading ds-stories-heading"><div><p class="ds-eyebrow">The DustSpeakers journal</p><h2>Thoughts on keeping<br /><em>stories close.</em></h2></div><a class="ds-text-link" href="/articles/">All stories <span aria-hidden="true">→</span></a></div><div class="ds-article-grid">${dustSpeakersArticles
      .map(
        (article, index) => `<a class="ds-article-card" href="/articles/${article.slug}/"><span class="ds-article-art ds-article-art-${index + 1}" aria-hidden="true"><i>${['01', '02', '03'][index]}</i><b>${['A family archive', 'A good question', 'A careful tool'][index]}</b></span><span class="ds-article-meta">${escapePublicHtml(article.category)} <i>·</i> ${escapePublicHtml(article.readingTime)}</span><strong>${escapePublicHtml(article.title)}</strong><span class="ds-article-arrow" aria-hidden="true">↗</span></a>`,
      )
      .join('')}</div></section>
    <section class="ds-final-cta"><div class="ds-cta-ornament" aria-hidden="true">✳</div><p class="ds-eyebrow">Begin with one story</p><h2>Make a little room<br />for <em>what they left you.</em></h2><p>Start a private archive, or try the public demo first.</p><div><a class="ds-button ds-button-light" href="/app/">Create your archive <span aria-hidden="true">↗</span></a><a class="ds-cta-secondary" href="/demo/">Ask Harold a question</a></div></section>
  </main>`;

  return pageShell(content);
}

export function renderDustSpeakersArticlesIndex(): string {
  const content = `<main class="ds-journal-main"><section class="ds-journal-hero"><p class="ds-eyebrow"><span></span> The DustSpeakers journal</p><h1>Stories worth<br /><em>keeping close.</em></h1><p>Practical ways to preserve family history, start meaningful conversations, and use AI memory tools with care.</p></section><section class="ds-journal-list" aria-label="Articles">${dustSpeakersArticles
    .map(
      (article, index) => `<article class="ds-journal-card"><a class="ds-journal-art ds-article-art-${index + 1}" href="/articles/${article.slug}/" aria-hidden="true" tabindex="-1"><span>${['01', '02', '03'][index]}</span></a><div><p class="ds-article-meta">${escapePublicHtml(article.category)} <i>·</i> ${escapePublicHtml(article.readingTime)}</p><h2><a href="/articles/${article.slug}/">${escapePublicHtml(article.title)}</a></h2><p>${escapePublicHtml(article.description)}</p><a class="ds-text-link" href="/articles/${article.slug}/">Read the story <span aria-hidden="true">→</span></a></div></article>`,
    )
    .join('')}</section><section class="ds-journal-cta"><p class="ds-eyebrow">Keep the conversation going</p><h2>Build an archive from<br /><em>your family’s own words.</em></h2><a class="ds-button" href="/app/">Create your archive <span aria-hidden="true">↗</span></a></section></main>`;

  return pageShell(content, 'articles');
}

export function renderDustSpeakersDemoFallback(): string {
  const content = `<main class="ds-demo-main ds-demo-fallback"><section class="ds-demo-intro"><p class="ds-eyebrow"><span></span> Public read-only demo</p><h1>Meet Harold Merrell</h1><p>Ask a question about Harold’s life and stories. Answers are AI-generated interpretations grounded in selected source material; this is not Harold himself.</p></section><section class="ds-demo-card"><h2>Ask Harold</h2><p>Try a question about family, work, fishing, or growing up.</p><div class="ds-demo-loading">Loading the interactive demo…</div></section></main>`;
  return pageShell(content, 'demo');
}

function renderArticleBlocks(blocks: ArticleBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === 'list') return `<ul>${block.items.map((item) => `<li>${escapePublicHtml(item)}</li>`).join('')}</ul>`;
      const text = escapePublicHtml(block.text);
      if (block.type === 'h2') return `<h2>${text}</h2>`;
      if (block.type === 'h3') return `<h3>${text}</h3>`;
      if (block.type === 'quote') return `<blockquote>${text}</blockquote>`;
      if (block.type === 'callout') return `<aside class="ds-article-callout"><span aria-hidden="true">✳</span><p>${text}</p></aside>`;
      return `<p>${text}</p>`;
    })
    .join('\n');
}

export function renderDustSpeakersArticle(article: DustSpeakersArticle): string {
  const articlePath = `/articles/${article.slug}/`;
  const content = `<main class="ds-article-main"><nav class="ds-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/articles/">Stories</a><span aria-hidden="true">/</span><span aria-current="page">${escapePublicHtml(article.category)}</span></nav><article class="ds-article"><header class="ds-article-header"><p class="ds-eyebrow">${escapePublicHtml(article.category)}</p><h1>${escapePublicHtml(article.title)}</h1><p class="ds-article-deck">${escapePublicHtml(article.intro)}</p><div class="ds-article-byline"><span>DustSpeakers Journal</span><i></i><time datetime="${article.published}">${new Date(`${article.published}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</time><i></i><span>${escapePublicHtml(article.readingTime)}</span></div></header><div class="ds-article-body">${renderArticleBlocks(article.blocks)}</div><aside class="ds-article-end"><div><p class="ds-eyebrow">Keep exploring</p><h2>Make room for the stories that matter.</h2><p>Try the Harold demo, or create a private archive from writing your family has shared.</p><a class="ds-button" href="/app/">Create your archive <span aria-hidden="true">↗</span></a><a class="ds-text-link" href="/demo/">Try the public demo <span aria-hidden="true">→</span></a></div><a class="ds-back-link" href="/articles/">← Back to all stories</a></aside></article></main>`;

  return pageShell(content, 'articles');
}

export function renderDustSpeakersNotFound(): string {
  return pageShell(`<main class="ds-not-found"><p class="ds-eyebrow">A little off the path</p><h1>We can’t find that page.</h1><p>The story may have moved. Head back to the DustSpeakers home page or browse the journal.</p><div><a class="ds-button" href="/">Go to DustSpeakers <span aria-hidden="true">↗</span></a><a class="ds-text-link" href="/articles/">Browse the stories <span aria-hidden="true">→</span></a></div></main>`);
}
