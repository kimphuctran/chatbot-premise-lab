# AI advertising and audience response

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Does a higher average rating mean most people prefer the new ad?

A team tests a generic and an AI-personalised ad for the same travel bag. Two matched panels see the ads in opposite orders. Compare first impressions with the ratings people give after seeing both.

[Run this lab](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/) · [Download the standalone lab](https://github.com/kimphuctran/chatbot-premise-lab/raw/refs/heads/master/experiments/personalised-advertising-lab/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Evaluating AI-personalised advertising: Response distributions and presentation-order sensitivity*  
Kim Phuc Tran · **Under review**

[![How the test design changes the rating gap in the interactive lab](preview.webp)](https://kimphuctran.github.io/chatbot-premise-lab/experiments/personalised-advertising-lab/)

### Research origins

The programme on AI and data science for the fashion industry began in **2019**. The advertising study asks whether a campaign appeals to a broad audience or earns a higher average score because a small group responds strongly.

## A first experiment

In Order reversal, change the share seeing the generic ad first from 80% to 20%. Which comparison changes sign? Now remove the second ad bonus.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Paired mean gap | Prefer personalised | Order effect | Interpretation |
|---|---:|---:|---:|---|
| Strong minority | +0.400 | 40% | 0.50 pts | A higher mean without a majority for the personalised ad |
| Broad appeal | +0.500 | 75% | 0.50 pts | A majority prefers the personalised ad |
| Order reversal | +0.400 | 40% | 2.00 pts | The pooled and first-exposure gaps have opposite signs |

The mean gap is +0.650 when the generic ad comes first and +0.150 in the reverse order. First impressions alone give +0.400. In the weighted audience, 60% prefer generic and 0% tie.

## Research question and assumptions

Evaluating AI-personalised advertising. The exercise separates the magnitude of a rating change, the fraction of people who prefer one message and the sensitivity of the comparison to presentation order.

```text
First exposure Δ = r × gain − (0.8 − r)   •   Paired mean = Δ + (2g − 1) × bonus
```

| Input | Range | Initial value |
|---|---:|---:|
| Receptive audience | 0–80 % | 30 % |
| Gain for receptive group | 0.5–4 pts | 3 pts |
| Second ad bonus | 0–1.5 pts | 0.25 pts |
| Generic ad shown first | 0–100 % | 50 % |

Each synthetic panel has the same mix. Everyone gives the generic ad 4 out of 10 at first exposure. For the personalised ad, fraction r gains the specified points, 20% stay neutral and the remainder lose one point. Either ad receives the same bonus when shown second.

Fraction g weights the generic-first panel. Preference means a strictly higher rating within a pair. Ties stay in the denominator. The first-exposure comparison uses the two separate panels even at the endpoints. Ratings alone cannot establish purchases or revenue.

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
