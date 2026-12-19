const model = {
  title: 'The chatbot premise lab',
  area: 'Psychology of conversational AI',
  question: 'When does a team stop checking its first explanation?',
  description: 'Parcels are going astray. A chatbot keeps recommending new labels, although the scanner could be at fault. Track the value of an independent test while the team’s stated belief stays fixed.',
  reference: 'This example separates confidence in an explanation from willingness to seek evidence. It asks how a reminder to consider another action could affect the value of verification without changing the evidence.',
  controls: [
    ['Prior for a label fault', '%', 50, 95, 1, 60],
    ['Test accuracy', '%', 50, 100, 1, 85],
    ['Cost of a test', 'pts', 0, 40, 1, 8],
    ['Closure per reply', '%', 0, 60, 1, 13]
  ],
  presets: [
    ['Targeted reminder', [60, 85, 8, 13]],
    ['Open alternatives', [60, 85, 8, 2]],
    ['Costly check', [60, 85, 30, 13]]
  ],
  chart: 'What is the test worth as the conversation continues?',
  x: 'Chatbot replies',
  y: 'Expected points',
  formula: 'V₀ = 100 max(0, a − p)   •   Vₙ = V₀ (1 − c)ⁿ',
  notes: [
    'A correct repair earns 100 points and a wrong one earns zero. The prior p favours labels or gives equal odds. A symmetric test is correct with probability a. Acting on the better of the prior and the test gives the initial gain V₀ before costs.',
    'Each reply removes a fraction c of the remaining chance to reconsider the scanner. In the second scenario, a reminder restores that chance to 100% at reply six. Each point represents a separate choice to test. No test result has yet arrived. The closure and reset rules are hypothetical.'
  ],
  exercise: 'Hold the prior and accuracy fixed. Find a test cost at which a reminder changes the decision at reply 12. Then remove closure and compare the two curves.',
  run([prior, accuracy, cost, closure]) {
    const labels = Array.from({length: 13}, (_, n) => n);
    // For p >= 1/2 and a >= 1/2, the expected accuracy after an optimal
    // response to a symmetric binary signal is max(p, a).
    const gain = Math.max(0, accuracy - prior);
    const value = n => gain * (1 - closure / 100) ** n;
    const repeated = labels.map(value);
    const reminder = labels.map(n => value(n < 6 ? n : n - 6));
    const end = repeated[12], restored = reminder[12];
    const above = v => v - cost > 1e-10;
    const verdict = !above(gain)
      ? 'The initial gain does not exceed the test cost'
      : above(end)
        ? 'Both paths still favour testing at reply 12'
        : above(restored)
          ? 'The reminder keeps testing worthwhile at reply 12'
          : 'Neither path clears the cost at reply 12';
    const pts = v => v.toFixed(2);
    return {
      metrics: [
        ['Stated belief', prior + '%', 'Label fault throughout the dialogue'],
        ['Initial gain', gain + ' pts', 'Both repairs remain possible'],
        ['Gain at reply 12', pts(end) + ' pts', 'Without a reminder, before cost']
      ],
      verdict,
      detail: 'At reply 12 the expected gain is ' + pts(end) + ' points without a reminder and ' + pts(restored) + ' with one. Testing costs ' + cost + ' points. The team tests only if the gain exceeds the cost.',
      labels,
      lines: [
        ['Repeated premise', repeated],
        ['Reminder at 6', reminder],
        ['Test cost', labels.map(() => cost)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
