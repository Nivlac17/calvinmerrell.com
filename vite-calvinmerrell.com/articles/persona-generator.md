---
title: "How a Persona Generator Turns Stories into a Voice"
description: "A look at how PersonaBuilder uses embeddings to find relevant stories and a language model to shape a grounded answer in a person’s voice."
image: /images/persona-generator-thumb.jpg
slug: persona-generator
date: 2026-11-27
---

*Calvin Merrell*

## To what end are we given agency?

I recently put this question to an AI persona of George Washington through Ask George Washington. The exchange made me think about how a computer can search a lifetime of writing, find passages that matter to a question, and turn them into an answer that feels like a conversation.

That idea is at the heart of my PersonaBuilder: a way to create an AI persona from someone’s words, ask questions, and see the stories behind each response.

## First, give the computer a library

Imagine collecting letters, speeches, journals, interviews, and other writing from one person. A large public project such as Ask George Washington can draw on tens of thousands of texts. In PersonaBuilder, you create a persona and add the plain-text files you have permission to use. Those documents become that persona’s source library.

The system breaks writing into smaller passages and represents each passage as an **embedding**—a list of numbers that places it in a learned space of language and meaning. Passages about similar ideas tend to be closer together in that space, even when they use different words. For example, a passage about choosing freely may be relevant to a question about agency, even if it never uses the word *agency*.

An embedding is not a little summary or a set of human-readable labels. It is a way for the computer to compare a question with many passages and find likely matches. The quality of the result depends on the material, how it is divided into passages, and how well the search retrieves relevant context.

## Find the passages that can answer the question

When you ask a question, the system searches the persona’s indexed writing for passages with similar meaning. It sends a selection of those passages, along with your question and instructions for the persona, to a large language model (LLM).

This approach is often called **retrieval-augmented generation**: retrieve relevant material first, then generate a response using it. The model is not searching every page of the archive as it writes. It receives a focused set of source passages and uses them to form an answer. PersonaBuilder shows the source file and passage with each answer so you can trace what the response drew on.

## How does the answer sound like a person?

An LLM generates language one small piece at a time. At each step, it predicts which next token—a word or part of a word—is likely to fit the text so far. The instructions and source passages shape those predictions: they give the model information to use and clues about the person’s vocabulary, phrasing, and concerns.

Think of the familiar exchange:

> “Knock, knock.”  
> “Who’s there?”

After hearing “Knock, knock,” many people expect “Who’s there?” because the pattern is so familiar. A language model makes a much more complex version of this kind of prediction, using patterns learned from vast amounts of text and the context supplied in the conversation.

A small text can illustrate the basic idea. Take a paragraph, choose a starting word, and count which words tend to follow it. If you repeatedly choose among likely next words, you can produce a rough, variable sequence. A real language model is vastly more capable: it uses learned numerical representations, context, and many layers of computation. But the simple example helps show why a model can continue a sentence in a recognizable style.

## A voice shaped by evidence

PersonaBuilder combines the two ideas: search finds relevant writing, and the language model uses that writing to compose a conversational answer. The retrieved passages help ground what it says; the person’s actual language gives clues for how to say it. Each answer is a best guess based on the sources available—not a recovered memory or a direct statement from the person.

That distinction matters. An AI persona is an interpretation built from surviving words. It can miss context, combine ideas imperfectly, or produce a plausible answer the person never gave. Source links make the evidence visible, and adding more representative writing can give the persona a fuller foundation.

The goal is not to claim that a model brings someone back. It is to make their stories easier to search, revisit, and reflect on—to let us ask a question and return to the words that can help us think about the answer.

[Create a persona with PersonaBuilder](/PersonaBuilder/).
