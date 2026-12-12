---
title: "¿Puede la IA aprender a escribir con tu voz?"
description: "Qué dice la investigación sobre enseñar tu estilo de escritura a un chatbot: ejemplos, recuperación, ajuste fino, evaluación y privacidad."
image: /images/tree-swing-sketch.webp
imageAlt: "Una mano dibuja a lápiz un árbol con un columpio de neumático"
slug: can-ai-learn-your-writing-style
date: 2026-12-10
---

*Calvin Merrell*

Un chatbot puede imitar algunos rasgos de la escritura de una persona: la elección de palabras, el ritmo de las frases, la puntuación y el tono. Pero conseguir que suene de forma convincente como alguien concreto requiere más que pedirle «escribe como yo». La investigación sobre generación de texto personalizada muestra que los resultados dependen de los ejemplos, del tipo de texto y de una evaluación cuidadosa.

## ¿Qué hace reconocible un estilo?

El estilo es más que las palabras favoritas. Incluye la longitud y variedad de las frases, cómo se conectan las ideas, el grado de formalidad y hábitos como las contracciones, la puntuación, las mayúsculas y los párrafos. Además, las personas cambian de estilo según la situación: un mensaje a un amigo puede sonar muy distinto de un correo laboral. La investigación sobre el contexto de escritura ha observado cambios medibles en la longitud de las frases, el vocabulario, la legibilidad y las categorías gramaticales cuando una misma persona escribe en entornos distintos.

Por eso, los ejemplos deben corresponder a la tarea. Los correos sirven mejor para redactar correos; las publicaciones informales orientan mejor otras publicaciones informales. De lo contrario, el modelo podría aprender un registro inadecuado o mezclar varias voces.

## ¿Qué métodos funcionan?

### Describir el estilo

Un prompt puede dar un perfil breve: «Usa un tono conversacional, párrafos cortos, contracciones y peticiones directas». Es rápido y sirve como punto de partida, pero quizá no capte los matices que distinguen a una persona. Un estudio de viabilidad de 2024 probó la emulación mediante prompts en 12 modelos comerciales y concluyó que aún no lograban una imitación eficaz del estilo de autor.

### Proporcionar ejemplos

Unas pocas muestras dan al modelo pruebas concretas de los hábitos de quien escribe. Suele ser el siguiente paso más sencillo: pídele que estudie ejemplos y vuelve a proporcionarle muestras pertinentes al solicitar un borrador. Aun así, los ejemplos no garantizan una gran semejanza. Una evaluación amplia de 2025 abarcó más de 400 autores y más de 40.000 generaciones por modelo. Los modelos aproximaron con mayor facilidad estilos de formatos estructurados, como noticias y correos, que la escritura informal y matizada de blogs y foros.

### Recuperar ejemplos adecuados a la tarea

En vez de ofrecer siempre las mismas muestras, un sistema puede seleccionar textos anteriores parecidos a la nueva situación. El benchmark LaMP estudia la personalización con historiales de usuario y métodos de recuperación por términos, semánticos y temporales. Para un asistente de escritura, la idea práctica es sencilla: recuperar algunos ejemplos con un público y propósito similares, en lugar de una selección aleatoria.

### Ajustar un modelo

El ajuste fino adapta los parámetros del modelo usando los textos de una persona. Un estudio de 2024 empleó ajuste fino eficiente en parámetros, incluida la adaptación de bajo rango (LoRA), para personalizar LLaMA-2 para diez autores. Los textos generados se alinearon con los autores objetivo en rasgos léxicos, sintácticos y superficiales, aunque los investigadores también señalaron dificultades de memorización del contenido. La distinción importa: un asistente debe tomar prestado el estilo y usar únicamente los datos proporcionados para la tarea nueva.

Un estudio de 2026 llamado Panza combinó ajuste fino eficiente con recuperación para generar correos localmente. En su entorno experimental, los autores informaron de una imitación convincente con menos de 100 correos de muestra. Esto demuestra viabilidad para sus datos y sistema, pero no establece un mínimo universal para cada persona, género o modelo.

## Un flujo de trabajo práctico

Si quieres adaptar un chatbot a tu propia voz, empieza con un conjunto pequeño y deliberado de ejemplos del mismo tipo de escritura. Pide al modelo que describa los hábitos recurrentes —tono, ritmo, vocabulario, puntuación y formato— y que los separe del tema. Después dale una tarea nueva, su público, los datos factuales y algunas muestras pertinentes. Pídele que conserve el sentido y no invente detalles personales.

Una instrucción inicial útil:

> Estudia estos ejemplos para identificar hábitos de escritura recurrentes: tono, longitud y ritmo de las frases, elección de palabras, contracciones, puntuación, párrafos y cómo formulo peticiones o explicaciones. Separa esos hábitos de los temas y datos de los ejemplos. Redacta el texto siguiente con una voz similar. Conserva el sentido, usa solo los datos que te proporciono y omite detalles que no puedas verificar.

Revisa y edita el borrador. Un estudio prerregistrado de 2026 con 81 participantes encontró que la edición posterior aumentaba la semejanza estilística con los textos que escribían sin ayuda. Sin embargo, los borradores editados todavía conservaban rasgos estilísticos de los modelos y mostraban menos diversidad que los textos escritos íntegramente por personas.

## Cómo evaluar el resultado

Un borrador puede parecer propio sin coincidir con los patrones reales del autor, y las métricas automáticas pueden discrepar del juicio humano. Un estudio de evaluación de 2026 analizó medidas habituales como BLEU, embeddings y jueces basados en modelos de lenguaje. Sus resultados respaldan combinar distintos métodos en vez de confiar en una sola puntuación.

En el uso cotidiano, compara los borradores con muestras propias, pregúntate si suenan adecuados y comprueba que encajan con la tarea y conservan los hechos. Si el texto se usará en un contexto importante, pruébalo con varias instrucciones y pide al autor que lo revise.

## Límites y privacidad

La investigación sigue evolucionando, y los resultados de conjuntos de correos o benchmarks quizá no se trasladen a otras personas o contextos. Los modelos también pueden convertir una voz distintiva en un registro genérico y pulido. Los textos personales pueden contener información sensible y señales estilísticas identificables. La investigación sobre generación personalizada advierte que la imitación de estilo también puede facilitar la suplantación. Usa textos ajenos solo con permiso y considera una configuración privada o local para material sensible.

## Investigación seleccionada

- Bhandarkar, Avanti, Ronald Wilson, Anushka Swarup y Damon Woodard. 2024. [“Emulating Author Style: A Feasibility Study of Prompt-enabled Text Stylization with Off-the-Shelf LLMs.”](https://aclanthology.org/2024.personalize-1.6/) *Proceedings of the 1st Workshop on Personalization of Generative AI Systems.*
- Liu, Xinyue, Harshita Diddee y Daphne Ippolito. 2024. [“Customizing Large Language Model Generation Style using Parameter-Efficient Finetuning.”](https://aclanthology.org/2024.inlg-main.34/) *Proceedings of the 17th International Natural Language Generation Conference.*
- Salemi, Alireza, Sheshera Mysore, Michael Bendersky y Hamed Zamani. 2024. [“LaMP: When Large Language Models Meet Personalization.”](https://aclanthology.org/2024.acl-long.399/) *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics.*
- Horvitz, Zachary, Ajay Patel, Kanishk Singh, Chris Callison-Burch, Kathleen McKeown y Zhou Yu. 2024. [“TinyStyler: Efficient Few-Shot Text Style Transfer with Authorship Embeddings.”](https://aclanthology.org/2024.findings-emnlp.781/) *Findings of EMNLP 2024.*
- Wang, Zhengxiang, Nafis Irtiza Tripto, Solha Park, Zhenzhen Li y Jiawei Zhou. 2025. [“Catch Me If You Can? Not Yet: LLMs Still Struggle to Imitate the Implicit Writing Styles of Everyday Authors.”](https://aclanthology.org/2025.findings-emnlp.532/) *Findings of EMNLP 2025.*
- Baumler, Connor, Calvin Bao, Huy Nghiem, Xinchen Yang, Marine Carpuat y Hal Daumé III. 2026. [“Can You Make It Sound Like You? Post-Editing LLM-Generated Text for Personal Style.”](https://aclanthology.org/2026.acl-long.2030/) *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics.*
- Jangra, Anubhav, Bahareh Sarrafzadeh, Silviu Cucerzan, Adrian de Wynter y Sujay Kumar Jauhar. 2026. [“Evaluating Style-Personalized Text Generation: Challenges and Directions.”](https://aclanthology.org/2026.emnlp-main.168/) *Proceedings of EMNLP 2026.*
- Nicolicioiu, Armand Mihai et al. 2026. [“Panza: Investigating the Feasibility of Fully-Local Personalized Text Generation.”](https://proceedings.mlr.press/v328/nicolicioiu26a.html) *Proceedings of Machine Learning Research, volume 328.*
