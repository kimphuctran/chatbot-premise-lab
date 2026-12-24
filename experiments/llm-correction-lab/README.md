# When an LLM reuses a correction

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## When does a useful correction break a previously correct answer?

An assistant reads fictional accounts. A hint about expressing growth as a percentage can spoil a question asking for a change in points. Test how often the assistant should reuse stored hints on similar questions.

[Run this lab](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/) · [Download the standalone lab](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/llm-correction-lab/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Governing correction reuse in financial question answering: Error trade-offs and empirical risk constraints*  
Kim Phuc Tran · **Under review**

[![Correct answers as more hints are admitted in the interactive lab](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/llm-correction-lab/)

### Research origins

The research project on detecting anomalies in online industrial processes began in **2020**. Here the monitoring problem concerns a language model that reuses feedback. The study tracks both errors it corrects and mistakes it introduces on previously correct answers.

## A first experiment

Compare Binding caps and Transfer failure. Keep the calibration rules fixed. How many shifted groups can the chosen rule tolerate before it exceeds either limit?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Hints admitted | Answers fixed | New errors | Interpretation |
|---|---:|---:|---:|---|
| Nonbinding caps | 60 | 14 | 6 | The caps leave the selected rule unchanged |
| Binding caps | 50 | 14 | 3 | The caps reduce reuse and hold on new reports |
| Transfer failure | 50 | 9 | 10 | The chosen rule exceeds a cap on new reports |

Without caps, the rule admits 60 hints. With caps it admits 60. On new reports 68 answers are correct. New errors affect 6% overall and 10% of unit questions.

## Research question and assumptions

Correction reuse in financial question answering. This HCLM-inspired exercise compares two rules that use the same benefit and penalty. Only one must also respect empirical limits on newly introduced errors.

```text
Score = fixes − penalty × new errors   •   Correct = 60 + fixes − new errors
```

| Input | Range | Initial value |
|---|---:|---:|
| Penalty per new error | 1–5 × | 1.5 × |
| Overall error cap | 0–25 % | 10 % |
| Unit error cap | 0–50 % | 20 % |
| Shifted question groups | 0–10 of 10 | 1 of 10 |

Each synthetic set has ten groups of ten questions ranked by hint similarity. Each group starts with six correct answers, including two of four unit questions. Choose how many leading groups get hints by maximising the calibration score. Ties favour fewer hints. The capped rule also limits new errors per 100 questions and per 40 unit questions.

Apply the chosen rule unchanged to new reports. In each shifted group, starting with the most similar, reused hints fix no unit answers and break both previously correct unit answers. Other outcomes stay fixed. These are invented paired counts. Calibration caps cannot guarantee performance on new reports.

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

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
