---
title: "Can AI Learn to Write in Your Voice?"
description: "What research says about teaching a chatbot your writing style, from useful examples and retrieval to fine-tuning, evaluation, and privacy."
image: /images/tree-swing-sketch.webp
imageAlt: "A hand sketching a tree with a tire swing in graphite"
slug: can-ai-learn-your-writing-style
date: 2026-12-10
---

*Calvin Merrell*

A chatbot can imitate parts of a person’s writing—word choice, sentence rhythm, punctuation, and tone. But getting it to sound convincingly like a particular person takes more than asking it to “write like me.” Research on personalized text generation shows that results depend on the examples provided, the type of writing, and how carefully the output is evaluated.

## What makes a writing style recognizable?

Style is more than favorite words. It includes how long or varied someone’s sentences tend to be, how they connect ideas, how formal or conversational they sound, and habits such as contractions, punctuation, capitalization, and paragraphing. Writers also change their style with the situation: a text to a friend may sound very different from a work email. Research on writing mode has found measurable shifts in sentence length, word use, readability, and parts of speech when the same author writes in different environments.

That means examples should match the job. Emails are most useful for drafting emails; casual posts are a better guide for casual posts. A model may otherwise learn the wrong register or blend several voices together.

## What methods work?

### Describe the style

A prompt can give the model a short style profile: “Use a conversational tone, short paragraphs, contractions, and direct requests.” This is quick and useful as a baseline, but it may not capture subtle habits that distinguish one person from another. A 2024 feasibility study tested prompt-enabled emulation across 12 off-the-shelf models and concluded that the models still fell short of effective author-style emulation.

### Provide examples

A few samples give the model concrete evidence of the writer’s habits. This is often the easiest practical next step: ask it to study examples, then provide relevant examples again when requesting a new draft. But examples do not guarantee a close match. A large 2025 evaluation covered more than 400 authors and over 40,000 generations per model. It found that models could approximate styles in structured formats such as news and email more readily than nuanced, informal writing in blogs and forums.

### Retrieve examples that fit the task

Rather than supplying the same samples every time, a system can select past writing that resembles the new situation. The LaMP benchmark studies personalization using user histories and retrieval methods, including term-based, semantic, and time-aware retrieval. For a writing assistant, the practical idea is simple: retrieve a few examples with a similar audience and purpose, rather than a random slice of someone’s writing.

### Fine-tune a model

Fine-tuning adapts model parameters using a writer’s text. A 2024 study used parameter-efficient fine-tuning, including Low-Rank Adaptation, to customize LLaMA-2 for ten authors. The generated text aligned with target authors in lexical, syntactic, and surface features, though the authors also reported difficulty with content memorization. The distinction matters: a writing assistant should borrow a person’s style while using only facts supplied for the new task.

A 2026 study called Panza combined parameter-efficient fine-tuning with retrieval for local email generation. The authors reported convincing imitation with fewer than 100 email samples in their experimental setting. That is evidence of feasibility for their data and system, not a universal minimum for every person, genre, or model.

## A practical workflow

For a writer adapting a chatbot to their own voice, start with a small, deliberate set of examples from the same kind of writing. Ask the model to describe recurring habits—tone, sentence rhythm, vocabulary, punctuation, and formatting—while separating those patterns from the subject matter. Then give the model a new task, audience, and factual details, along with a few relevant samples. Ask it to preserve the meaning and avoid inventing personal details.

A useful starting instruction is:

> Study these examples for recurring writing habits: tone, sentence length and rhythm, word choice, contractions, punctuation, paragraphing, and how I phrase requests or explanations. Separate those habits from the topics and facts in the examples. Draft the text below in a similar voice. Preserve the meaning, use only the facts I provide, and leave out details you cannot verify.

Review and edit the draft yourself. A 2026 preregistered study with 81 participants found that post-editing increased stylistic similarity to participants’ unassisted writing. However, edited drafts still retained model-like stylistic traces and showed less diversity than fully human-written text.

## How to evaluate the result

A draft can feel like the writer without matching their actual patterns, and automated scores can disagree with human judgment. A 2026 evaluation study examined common measures such as BLEU, embeddings, and language-model judges. Its findings support combining different evaluation methods instead of trusting a single score.

For everyday use, compare drafts against the writer’s own samples, ask whether the result sounds right, and check that it still fits the task and preserves the facts. If the output will be used in an important setting, test it on several different prompts and have the writer review it.

## Limits and privacy

The research is still developing, and findings from email datasets or benchmark tasks may not transfer to other people or contexts. Models can also smooth a distinctive voice into a generic, polished register. Personal writing may contain sensitive information and identifying stylistic signals. Research on personalized text generation notes that style imitation can also enable impersonation. Use someone else’s writing only with their permission, and consider whether a private or local setup is appropriate for sensitive material.

## Selected research

- Bhandarkar, Avanti, Ronald Wilson, Anushka Swarup, and Damon Woodard. 2024. [“Emulating Author Style: A Feasibility Study of Prompt-enabled Text Stylization with Off-the-Shelf LLMs.”](https://aclanthology.org/2024.personalize-1.6/) *Proceedings of the 1st Workshop on Personalization of Generative AI Systems.*
- Liu, Xinyue, Harshita Diddee, and Daphne Ippolito. 2024. [“Customizing Large Language Model Generation Style using Parameter-Efficient Finetuning.”](https://aclanthology.org/2024.inlg-main.34/) *Proceedings of the 17th International Natural Language Generation Conference.*
- Salemi, Alireza, Sheshera Mysore, Michael Bendersky, and Hamed Zamani. 2024. [“LaMP: When Large Language Models Meet Personalization.”](https://aclanthology.org/2024.acl-long.399/) *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics.*
- Horvitz, Zachary, Ajay Patel, Kanishk Singh, Chris Callison-Burch, Kathleen McKeown, and Zhou Yu. 2024. [“TinyStyler: Efficient Few-Shot Text Style Transfer with Authorship Embeddings.”](https://aclanthology.org/2024.findings-emnlp.781/) *Findings of EMNLP 2024.*
- Wang, Zhengxiang, Nafis Irtiza Tripto, Solha Park, Zhenzhen Li, and Jiawei Zhou. 2025. [“Catch Me If You Can? Not Yet: LLMs Still Struggle to Imitate the Implicit Writing Styles of Everyday Authors.”](https://aclanthology.org/2025.findings-emnlp.532/) *Findings of EMNLP 2025.*
- Baumler, Connor, Calvin Bao, Huy Nghiem, Xinchen Yang, Marine Carpuat, and Hal Daumé III. 2026. [“Can You Make It Sound Like You? Post-Editing LLM-Generated Text for Personal Style.”](https://aclanthology.org/2026.acl-long.2030/) *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics.*
- Jangra, Anubhav, Bahareh Sarrafzadeh, Silviu Cucerzan, Adrian de Wynter, and Sujay Kumar Jauhar. 2026. [“Evaluating Style-Personalized Text Generation: Challenges and Directions.”](https://aclanthology.org/2026.emnlp-main.168/) *Proceedings of EMNLP 2026.*
- Nicolicioiu, Armand Mihai, Eugenia Iofinova, Andrej Jovanovic, Eldar Kurtic, Mahdi Nikdan, Andrei Panferov, Ilia Markov, Nir N. Shavit, and Dan Alistarh. 2026. [“Panza: Investigating the Feasibility of Fully-Local Personalized Text Generation.”](https://proceedings.mlr.press/v328/nicolicioiu26a.html) *Proceedings of Machine Learning Research, volume 328.*
