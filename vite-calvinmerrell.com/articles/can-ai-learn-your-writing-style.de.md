---
title: "Kann KI lernen, in deiner Stimme zu schreiben?"
description: "Was die Forschung darüber sagt, einem Chatbot den eigenen Schreibstil beizubringen: Beispiele, Retrieval, Fine-Tuning, Bewertung und Datenschutz."
image: /images/tree-swing-sketch.webp
imageAlt: "Eine Hand zeichnet einen Baum mit einer Reifenschaukel in Graphit"
slug: can-ai-learn-your-writing-style
date: 2026-12-10
---

*Calvin Merrell*

Ein Chatbot kann Teile des Schreibstils einer Person nachahmen: Wortwahl, Satzrhythmus, Zeichensetzung und Ton. Damit er überzeugend wie eine bestimmte Person klingt, reicht die Aufforderung „Schreib wie ich“ jedoch nicht. Die Forschung zur personalisierten Textgenerierung zeigt, dass die Ergebnisse von den Beispielen, der Textsorte und der sorgfältigen Bewertung abhängen.

## Woran erkennt man einen Schreibstil?

Stil besteht aus mehr als Lieblingswörtern. Dazu gehören typische Satzlängen und -variationen, die Verknüpfung von Gedanken, ein formeller oder lockerer Ton sowie Gewohnheiten bei Kurzformen, Satzzeichen, Großschreibung und Absätzen. Außerdem ändern Schreibende ihren Stil je nach Situation: Eine Nachricht an Freunde klingt oft ganz anders als eine geschäftliche E-Mail. Untersuchungen zum Schreibkontext fanden messbare Veränderungen bei Satzlänge, Wortgebrauch, Lesbarkeit und Wortarten, wenn dieselbe Person in unterschiedlichen Umgebungen schreibt.

Deshalb sollten die Beispiele zur Aufgabe passen. E-Mails eignen sich am besten als Vorlage für E-Mails, lockere Beiträge eher für lockere Beiträge. Andernfalls lernt das Modell möglicherweise das falsche Register oder vermischt mehrere Stimmen.

## Welche Methoden funktionieren?

### Den Stil beschreiben

Ein Prompt kann ein kurzes Stilprofil vorgeben: „Schreibe in einem gesprächigen Ton, mit kurzen Absätzen, umgangssprachlichen Kurzformen und direkten Bitten.“ Das geht schnell und ist ein nützlicher Ausgangspunkt, erfasst aber möglicherweise nicht die feinen Eigenheiten einer Person. Eine Machbarkeitsstudie von 2024 testete die Nachahmung durch Prompts mit zwölf frei verfügbaren Modellen und kam zu dem Schluss, dass diese eine wirksame Autorennachahmung noch nicht erreichten.

### Beispiele bereitstellen

Einige Textproben zeigen dem Modell konkret, welche Gewohnheiten die schreibende Person hat. Das ist oft der einfachste nächste Schritt: Lass das Modell Beispiele untersuchen und gib ihm bei einem neuen Entwurf passende Beispiele erneut. Eine genaue Übereinstimmung ist damit nicht garantiert. Eine große Evaluation aus dem Jahr 2025 umfasste mehr als 400 Autoren und über 40.000 Generierungen je Modell. Modelle konnten strukturierte Formate wie Nachrichten und E-Mails leichter nachahmen als nuancierte, informelle Texte in Blogs und Foren.

### Passende Beispiele abrufen

Statt jedes Mal dieselben Proben zu liefern, kann ein System frühere Texte auswählen, die der neuen Situation ähneln. Der LaMP-Benchmark untersucht Personalisierung anhand von Nutzungsverläufen und Abrufverfahren, darunter schlüsselwortbasierte, semantische und zeitbewusste Suche. Für eine Schreibhilfe ist die Idee einfach: Einige Beispiele mit ähnlichem Publikum und Zweck abrufen, statt zufällige Texte auszuwählen.

### Ein Modell feinabstimmen

Beim Fine-Tuning werden Modellparameter anhand der Texte einer Person angepasst. Eine Studie aus dem Jahr 2024 verwendete parameter-effizientes Fine-Tuning, darunter Low-Rank Adaptation, um LLaMA-2 für zehn Autoren anzupassen. Die erzeugten Texte ähnelten den Zielautoren in lexikalischen, syntaktischen und Oberflächenmerkmalen; zugleich berichteten die Forschenden von Schwierigkeiten mit dem Auswendiglernen von Inhalten. Diese Unterscheidung ist wichtig: Eine Schreibhilfe sollte den Stil übernehmen, aber für die neue Aufgabe nur bereitgestellte Fakten verwenden.

Eine Studie aus dem Jahr 2026 namens Panza kombinierte parameter-effizientes Fine-Tuning mit Retrieval für die lokale Erstellung von E-Mails. Im experimentellen Rahmen berichteten die Autoren von überzeugender Nachahmung mit weniger als 100 E-Mail-Beispielen. Das belegt die Machbarkeit für ihre Daten und ihr System, ist aber keine allgemeingültige Mindestzahl für jede Person, Textsorte oder jedes Modell.

## Ein praktischer Arbeitsablauf

Wer einen Chatbot an die eigene Stimme anpassen möchte, beginnt mit einer kleinen, gezielten Auswahl von Texten derselben Art. Bitte das Modell, wiederkehrende Eigenschaften wie Ton, Satzrhythmus, Wortschatz, Zeichensetzung und Formatierung zu beschreiben und diese Muster vom Thema zu trennen. Gib ihm anschließend eine neue Aufgabe, das Publikum, die Fakten und einige passende Beispiele. Bitte es, die Bedeutung zu bewahren und keine persönlichen Details zu erfinden.

Eine hilfreiche Ausgangsanweisung lautet:

> Untersuche diese Beispiele auf wiederkehrende Schreibgewohnheiten: Ton, Satzlänge und -rhythmus, Wortwahl, Kurzformen, Zeichensetzung, Absätze sowie die Formulierung von Bitten und Erklärungen. Trenne diese Gewohnheiten von den Themen und Fakten der Beispiele. Verfasse den folgenden Text in einer ähnlichen Stimme. Bewahre die Bedeutung, verwende nur die von mir genannten Fakten und lass nicht überprüfbare Details weg.

Überprüfe und bearbeite den Entwurf selbst. Eine präregistrierte Studie von 2026 mit 81 Teilnehmenden ergab, dass die nachträgliche Bearbeitung die stilistische Ähnlichkeit zu den selbst verfassten Texten der Teilnehmenden erhöhte. Dennoch enthielten bearbeitete Entwürfe weiterhin stilistische Spuren des Modells und waren weniger vielfältig als vollständig von Menschen geschriebene Texte.

## So lässt sich das Ergebnis bewerten

Ein Entwurf kann sich nach der Person anhören, ohne ihre tatsächlichen Muster zu treffen; automatische Kennzahlen können zudem der menschlichen Einschätzung widersprechen. Eine Evaluationsstudie von 2026 untersuchte verbreitete Maße wie BLEU, Embeddings und Bewertungen durch Sprachmodelle. Ihre Ergebnisse sprechen dafür, verschiedene Bewertungsmethoden zu kombinieren, statt einer einzigen Kennzahl zu vertrauen.

Vergleiche Entwürfe im Alltag mit den eigenen Textproben, prüfe, ob das Ergebnis passend klingt, und kontrolliere, ob es zur Aufgabe passt und die Fakten bewahrt. Bei wichtigen Einsätzen sollte die schreibende Person mehrere unterschiedliche Prompts testen und die Ergebnisse prüfen.

## Grenzen und Datenschutz

Die Forschung entwickelt sich weiter; Ergebnisse aus E-Mail-Datensätzen oder Benchmark-Aufgaben lassen sich möglicherweise nicht auf andere Personen und Situationen übertragen. Modelle können eine unverwechselbare Stimme auch zu einem allgemeinen, glattpolierten Stil abschleifen. Persönliche Texte können sensible Informationen und identifizierende Stilmerkmale enthalten. Die Forschung zur personalisierten Textgenerierung weist darauf hin, dass Stilnachahmung auch zur Identitätsvortäuschung genutzt werden kann. Verwende Texte anderer nur mit deren Erlaubnis und überlege bei sensiblen Inhalten, ob eine private oder lokale Lösung geeignet ist.

## Selected research

- Bhandarkar, Avanti, Ronald Wilson, Anushka Swarup, and Damon Woodard. 2024. [“Emulating Author Style: A Feasibility Study of Prompt-enabled Text Stylization with Off-the-Shelf LLMs.”](https://aclanthology.org/2024.personalize-1.6/) *Proceedings of the 1st Workshop on Personalization of Generative AI Systems.*
- Liu, Xinyue, Harshita Diddee, and Daphne Ippolito. 2024. [“Customizing Large Language Model Generation Style using Parameter-Efficient Finetuning.”](https://aclanthology.org/2024.inlg-main.34/) *Proceedings of the 17th International Natural Language Generation Conference.*
- Salemi, Alireza, Sheshera Mysore, Michael Bendersky, and Hamed Zamani. 2024. [“LaMP: When Large Language Models Meet Personalization.”](https://aclanthology.org/2024.acl-long.399/) *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics.*
- Horvitz, Zachary, Ajay Patel, Kanishk Singh, Chris Callison-Burch, Kathleen McKeown, and Zhou Yu. 2024. [“TinyStyler: Efficient Few-Shot Text Style Transfer with Authorship Embeddings.”](https://aclanthology.org/2024.findings-emnlp.781/) *Findings of EMNLP 2024.*
- Wang, Zhengxiang, Nafis Irtiza Tripto, Solha Park, Zhenzhen Li, and Jiawei Zhou. 2025. [“Catch Me If You Can? Not Yet: LLMs Still Struggle to Imitate the Implicit Writing Styles of Everyday Authors.”](https://aclanthology.org/2025.findings-emnlp.532/) *Findings of EMNLP 2025.*
- Baumler, Connor, Calvin Bao, Huy Nghiem, Xinchen Yang, Marine Carpuat, and Hal Daumé III. 2026. [“Can You Make It Sound Like You? Post-Editing LLM-Generated Text for Personal Style.”](https://aclanthology.org/2026.acl-long.2030/) *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics.*
- Jangra, Anubhav, Bahareh Sarrafzadeh, Silviu Cucerzan, Adrian de Wynter, and Sujay Kumar Jauhar. 2026. [“Evaluating Style-Personalized Text Generation: Challenges and Directions.”](https://aclanthology.org/2026.emnlp-main.168/) *Proceedings of EMNLP 2026.*
- Nicolicioiu, Armand Mihai, Eugenia Iofinova, Andrej Jovanovic, Eldar Kurtic, Mahdi Nikdan, Andrei Panferov, Ilia Markov, Nir N. Shavit, and Dan Alistarh. 2026. [“Panza: Investigating the Feasibility of Fully-Local Personalized Text Generation.”](https://proceedings.mlr.press/v328/nicolicioiu26a.html) *Proceedings of Machine Learning Research, volume 328.*
