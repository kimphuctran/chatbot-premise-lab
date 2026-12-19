const model = {
  title: 'AI advertising and audience response',
  area: 'Marketing analytics',
  question: 'Does a higher average rating mean most people prefer the new ad?',
  description: 'A team tests a generic and an AI-personalised ad for the same travel bag. Two matched panels see the ads in opposite orders. Compare first impressions with the ratings people give after seeing both.',
  reference: 'Evaluating AI-personalised advertising. The exercise separates the magnitude of a rating change, the fraction of people who prefer one message and the sensitivity of the comparison to presentation order.',
  controls: [
    ['Receptive audience', '%', 0, 80, 5, 30],
    ['Gain for receptive group', 'pts', 0.5, 4, 0.5, 3],
    ['Second ad bonus', 'pts', 0, 1.5, 0.25, 0.25],
    ['Generic ad shown first', '%', 0, 100, 5, 50]
  ],
  presets: [
    ['Strong minority', [30, 3, 0.25, 50]],
    ['Broad appeal', [65, 1, 0.25, 50]],
    ['Order reversal', [30, 1, 1, 80]]
  ],
  chart: 'How the test design changes the rating gap',
  x: 'Audience seeing the generic ad first (%)',
  y: 'Rating points',
  formula: 'First exposure Δ = r × gain − (0.8 − r)   •   Paired mean = Δ + (2g − 1) × bonus',
  notes: [
    'Each synthetic panel has the same mix. Everyone gives the generic ad 4 out of 10 at first exposure. For the personalised ad, fraction r gains the specified points, 20% stay neutral and the remainder lose one point. Either ad receives the same bonus when shown second.',
    'Fraction g weights the generic-first panel. Preference means a strictly higher rating within a pair. Ties stay in the denominator. The first-exposure comparison uses the two separate panels even at the endpoints. Ratings alone cannot establish purchases or revenue.'
  ],
  exercise: 'In Order reversal, change the share seeing the generic ad first from 80% to 20%. Which comparison changes sign? Now remove the second ad bonus.',
  run([receptive, gain, bonus, genericFirst]) {
    const groups = [[receptive, gain], [20, 0], [80 - receptive, -1]];
    const first = groups.reduce((s, [w, gap]) => s + w * gap, 0) / 100;
    const paired = pct => first + (2 * pct / 100 - 1) * bonus;
    const mean = paired(genericFirst);
    // Each panel contains 100 simulated people. Pool by the requested weights.
    const audience = sign => groups.reduce((total, [w, gap]) => {
      const positive = Math.sign(gap + bonus) === sign ? genericFirst : 0;
      const negative = Math.sign(gap - bonus) === sign ? 100 - genericFirst : 0;
      return total + w * (positive + negative);
    }, 0) / 100;
    const preference = audience(1);
    const tie = audience(0);
    const other = audience(-1);
    const signed = n => (n > 1e-10 ? '+' : '') + (Math.abs(n) < 1e-10 ? 0 : n).toFixed(3);
    const share = n => Number(n.toFixed(2)) + '%';
    const verdict = mean * first < -1e-9 ? 'The pooled and first-exposure gaps have opposite signs'
      : Math.abs(mean) < 1e-9 ? 'The average ratings are level'
      : mean > 0 ? (preference > 50 ? 'A majority prefers the personalised ad' : 'A higher mean without a majority for the personalised ad')
      : other > 50 ? 'A majority prefers the generic ad' : 'A higher mean without a majority for the generic ad';
    const labels = Array.from({length: 21}, (_, i) => i * 5);
    return {
      metrics: [
        ['Paired mean gap', signed(mean), 'Personalised minus generic, in points'],
        ['Prefer personalised', share(preference), 'Strictly higher paired rating'],
        ['Order effect', (2 * bonus).toFixed(2) + ' pts', 'Gap between the two panel means']
      ],
      verdict,
      detail: 'The mean gap is ' + signed(paired(100)) + ' when the generic ad comes first and ' +
        signed(paired(0)) + ' in the reverse order. First impressions alone give ' + signed(first) +
        '. In the weighted audience, ' + share(other) + ' prefer generic and ' + share(tie) + ' tie.',
      labels,
      lines: [
        ['Paired mean', labels.map(paired)],
        ['First exposure', labels.map(() => first)],
        ['Equal ratings', labels.map(() => 0)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
