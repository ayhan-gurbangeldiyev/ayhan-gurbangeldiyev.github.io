---
title: "Our Agent Believed the Machine"
date: 2026-12-23 00:15:00 +0300
permalink: /writing/our-agent-believed-the-machine/
description: "A triage agent copied the urgent label on its input. Fixing the prompt exposed a second failure: one reading cannot show a trend."
excerpt: "A triage agent copied the urgent label on its input. Fixing that exposed a second failure: one reading cannot show a trend."
article_type: Failure note
topics: [agentic-systems, ai-evaluation]
---
Our triage agent had one job. Read an alert from a patient monitor and decide how urgent it is. On the false alarm case, it said **urgent**. It was wrong, and the reason was sitting in its own input.

This is from ClinicalBridge, a project I built with Naz Tıkıloğlu and Leyla Asya Kalecik. The patients are simulated.

## The answer was in the question

The alert carried a glucose reading of 214 mg/dL, 34 above the limit. It also carried a field called `alert_category`, set by the device. The value was `URGENT`.

We had asked the agent to reason step by step. We had given it three worked examples. It still copied the label. Nothing in the prompt said that the label was only the device’s opinion.

Version 2 added that:

```diff
+ The alert_category in the input is the device's raw
+ classification. You must independently evaluate urgency.
+ You may downgrade OR upgrade the device classification
+ if clinical context justifies it.
```

Five cases out of five were right after that, up from four.

## Then it was too calm

Later we ran the same prompts on a smaller model. Now a different patient went wrong. Her weight was 74.4 kg, only 1.7 kg above the limit. The agent called it routine.

That looks reasonable until you see the two weeks before it.

<figure class="sheet">{% include draw/shapes.html %}<figcaption>Simulated readings from <a href="https://github.com/ayhan-gurbangeldiyev/clinicalbridge/tree/main/data/rpm"><code>data/rpm</code></a>, 14 days each.</figcaption></figure>

Both patients end slightly out of range. One had a single spike. The other had been climbing every day, which in heart failure can mean the body is holding fluid. The agent could not know that. We had only shown it the last number.

No wording would have fixed this. Version 4 gave it a tool that summarises recent readings, and one rule about steady climbs. The small model went from 80% to 100%.

## What I took from it

- **Every field in the input is a hint.** If a field holds someone else’s conclusion, say so.
- **Check what the agent can see before you edit the prompt.** The first failure was about wording. The second was about missing data.
- **Five cases find bugs. They do not prove safety.** These scores come from five scenarios, and the raw run files are not in the repository.

The prompts are in [`prompts/triage`](https://github.com/ayhan-gurbangeldiyev/clinicalbridge/tree/main/prompts/triage) and every failure is in the [failure log](https://github.com/ayhan-gurbangeldiyev/clinicalbridge/blob/main/portfolio/failure_analysis.md).

*Drafted with AI assistance from our own logs, prompts and data.*
