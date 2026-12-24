# The chatbot premise lab

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## When does a team stop checking its first explanation?

Parcels are going astray. A chatbot keeps recommending new labels, although the scanner could be at fault. Track the value of an independent test while the team’s stated belief stays fixed.

[Run this lab](https://kimphuctran.github.io/chatbot-premise-lab/) · [Download the standalone lab](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*When Chatbots Turn Hypotheses into Premises*  
Kim Phuc Tran · **Under review**

[![What is the test worth as the conversation continues? in the interactive lab](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/)

### Research origins

A project on anomaly detection in industrial processes began in **2020**. Diagnosing an anomaly requires testing competing explanations. This study asks how a chatbot can narrow that search by repeating a tentative explanation as if it were settled.

## A first experiment

Hold the prior and accuracy fixed. Find a test cost at which a reminder changes the decision at reply 12. Then remove closure and compare the two curves.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Stated belief | Initial gain | Gain at reply 12 | Interpretation |
|---|---:|---:|---:|---|
| Targeted reminder | 60% | 25 pts | 4.70 pts | The reminder keeps testing worthwhile at reply 12 |
| Open alternatives | 60% | 25 pts | 19.62 pts | Both paths still favour testing at reply 12 |
| Costly check | 60% | 25 pts | 4.70 pts | The initial gain does not exceed the test cost |

At reply 12 the expected gain is 4.70 points without a reminder and 10.84 with one. Testing costs 8 points. The team tests only if the gain exceeds the cost.

## Research question and assumptions

This example separates confidence in an explanation from willingness to seek evidence. It asks how a reminder to consider another action could affect the value of verification without changing the evidence.

```text
V₀ = 100 max(0, a − p)   •   Vₙ = V₀ (1 − c)ⁿ
```

| Input | Range | Initial value |
|---|---:|---:|
| Prior for a label fault | 50–95 % | 60 % |
| Test accuracy | 50–100 % | 85 % |
| Cost of a test | 0–40 pts | 8 pts |
| Closure per reply | 0–60 % | 13 % |

A correct repair earns 100 points and a wrong one earns zero. The prior p favours labels or gives equal odds. A symmetric test is correct with probability a. Acting on the better of the prior and the test gives the initial gain V₀ before costs.

Each reply removes a fraction c of the remaining chance to reconsider the scanner. In the second scenario, a reminder restores that chance to 100% at reply six. Each point represents a separate choice to test. No test result has yet arrived. The closure and reset rules are hypothetical.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Related experiments in this repository

- [AI advertising and audience response](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/) · Does a higher average rating mean most people prefer the new ad? [Source and assumptions](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab)  
  Related manuscript · [*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/personalised-advertising-lab#related-manuscript)
- [When an LLM reuses a correction](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/) · When does a useful correction break a previously correct answer? [Source and assumptions](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab)  
  Related manuscript · [*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*](https://github.com/kimphuctran/chatbot-premise-lab/tree/master/experiments/llm-correction-lab#related-manuscript)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
