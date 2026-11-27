---
title: "KI-Personagenerator: So funktioniert PersonaBuilder"
description: "Erstelle eine durchsuchbare KI-Persona aus Briefen, Geschichten und Texten. Erfahre, wie PersonaBuilder Embeddings und Quellenpassagen nutzt."
image: /images/persona-generator-thumb.jpg
imageAlt: Eine Laptop-Tastatur leuchtet in buntem Licht und steht für Technologie und KI.
slug: persona-generator
date: 2026-11-27
---

*Calvin Merrell*

## Zu welchem Zweck haben wir Entscheidungsfreiheit?

Diese Frage habe ich kürzlich einer KI-Persona von George Washington über [Ask Washington](https://askgeorgewashington.com/) gestellt, einem interaktiven Archiv seiner Schriften. Der Austausch brachte mich zum Nachdenken: Wie kann ein Computer eine große Sammlung von Texten einer Person durchsuchen, passende Passagen zu einer Frage finden und daraus ein Gespräch formen?

Diese Frage inspirierte meinen PersonaBuilder, einen **KI-Personagenerator**, mit dem du aus den Texten und Erinnerungen, die dir vorliegen, eine durchsuchbare Sammlung erstellst. Du kannst Fragen stellen, die Antworten erkunden und sehen, welche Quellenpassagen dabei herangezogen wurden.

Möchtest du es mit den Geschichten deiner Familie ausprobieren? [Erstelle eine Persona mit PersonaBuilder](/PersonaBuilder/).

## So funktioniert ein KI-Personagenerator

Am Anfang stehen die Worte einer Person: Briefe, Tagebücher, Reden, Interviews oder Familiengeschichten. Ask Washington ist ein öffentliches Beispiel, das auf historischen Texten beruht. Mit PersonaBuilder kannst du aus eigenen Textdateien eine persönliche Persona erstellen, etwa aus Briefen, Erinnerungen oder anderen Texten, die du verwenden darfst.

PersonaBuilder teilt die hochgeladenen Texte in kleinere Passagen auf und erstellt für jede Passage ein **Embedding**. Ein Embedding ist eine Zahlenliste, die die Bedeutung einer Passage in einem erlernten Sprachraum darstellt. Passagen mit ähnlicher Bedeutung liegen darin tendenziell nahe beieinander, auch wenn sie unterschiedliche Wörter verwenden. Eine Passage über freie Entscheidungen kann zum Beispiel für eine Frage nach Entscheidungsfreiheit relevant sein, ohne das Wort *Entscheidungsfreiheit* zu enthalten.

Ein Embedding ist weder eine Zusammenfassung noch eine Reihe verständlicher Kategorien. Es ermöglicht dem Computer, eine Frage mit den Passagen in der Sammlung zu vergleichen und wahrscheinliche Treffer zu finden. Die Ergebnisse hängen davon ab, welche Texte du bereitstellst und wie gut die gefundenen Passagen zur Frage passen.

## Wie PersonaBuilder passende Geschichten findet

Wenn du eine Frage stellst, durchsucht PersonaBuilder die indizierten Texte der Persona nach relevanten Passagen. Ausgewählte Passagen werden zusammen mit deiner Frage und den Anweisungen für die Persona an ein großes Sprachmodell (LLM) übermittelt. Dieses nutzt den Kontext, um eine Antwort zu formulieren.

Dieses Verfahren heißt **Retrieval-Augmented Generation**: Zuerst werden Informationen abgerufen, anschließend wird daraus eine Antwort generiert. Das Sprachmodell durchsucht beim Schreiben nicht das gesamte Archiv. Es erhält eine kleinere Auswahl von Passagen, die zur Frage passen. PersonaBuilder zeigt zur Antwort auch Quellenhinweise an, damit du sehen kannst, aus welchen Dateien und Passagen sie stammt.

## Wie lernt eine KI, wie eine Person zu klingen?

Ein LLM erzeugt Text Token für Token. Ein Token kann ein Wort oder ein Wortteil sein. Bei jedem Schritt sagt das Modell voraus, welches Token angesichts des bisherigen Gesprächs wahrscheinlich als Nächstes kommt. Die Persona-Anweisungen und abgerufenen Passagen liefern Informationen und Beispiele, die Wortwahl und Ton der Antwort beeinflussen können.

Denk an den vertrauten Dialog:

> „Klopf, klopf.“  
> „Wer ist da?“

Nach „Klopf, klopf“ erwarten viele Menschen „Wer ist da?“, weil das Muster vertraut ist. Ein Sprachmodell sagt mit einem viel komplexeren erlernten Sprachmodell voraus, was als Nächstes kommt, und orientiert sich dabei am Kontext.

Ein kurzer Text veranschaulicht die Grundidee. Nimm einen Absatz, zähle, welche Wörter häufig aufeinanderfolgen, und wähle aus den wahrscheinlichen nächsten Wörtern, um eine einfache Sequenz zu erzeugen. Diese Methode kann Varianten hervorbringen, versteht den Text aber nicht wirklich. Ein modernes LLM ist viel leistungsfähiger: Es lernt Muster aus riesigen Textmengen und nutzt eine deutlich umfassendere Darstellung des Kontexts.

Die Passagen können der KI helfen, die Gedanken und Sprachmuster einer Person aufzugreifen. Sie bringen ihr jedoch nicht bei, diese Person exakt wiederzugeben. PersonaBuilder erstellt eine Interpretation auf Grundlage des verfügbaren Materials – keine wiederhergestellte Erinnerung und keine direkte Aussage der Person.

## Erstelle eine Persona aus den Geschichten, die du hast

Gib der Persona zunächst einen Namen, eine Beziehung und eine kurze Einführung; ein Porträt kannst du optional hinzufügen. Lade dann `.txt`-Dateien mit Texten oder Geschichten der Person hoch. Stelle eine Frage zu einer Erinnerung, einer Vorliebe oder einer Sichtweise und prüfe die Quellenhinweise neben der Antwort. Später kannst du weitere Texte hinzufügen, um der Persona mehr Kontext zu geben.

Du brauchst kein vollständiges Archiv, um anzufangen. Schon ein paar bedeutungsvolle Briefe, Geschichten oder Erinnerungen sind ein Anfang. Mit jeder weiteren Quelle erhält die Persona mehr Material, auf das sie zurückgreifen kann.

Wenn du Texte oder Erinnerungen hast, die du gern bewahren möchtest, [erstelle jetzt eine Persona mit PersonaBuilder](/PersonaBuilder/). Stelle eine Frage und verfolge die Antwort zurück zu den Worten, die sie geprägt haben.
