const model = {
  title: 'When an LLM reuses a correction',
  area: 'Human oversight',
  question: 'When does a useful correction break a previously correct answer?',
  description: 'An assistant reads fictional accounts. A hint about expressing growth as a percentage can spoil a question asking for a change in points. Test how often the assistant should reuse stored hints on similar questions.',
  reference: 'Correction reuse in financial question answering. This HCLM-inspired exercise compares two rules that use the same benefit and penalty. Only one must also respect empirical limits on newly introduced errors.',
  controls: [
    ['Penalty per new error', '×', 1, 5, 0.5, 1.5],
    ['Overall error cap', '%', 0, 25, 1, 10],
    ['Unit error cap', '%', 0, 50, 2.5, 20],
    ['Shifted question groups', 'of 10', 0, 10, 1, 1]
  ],
  presets: [
    ['Nonbinding caps', [1.5, 10, 20, 1]],
    ['Binding caps', [1, 3, 5, 0]],
    ['Transfer failure', [1, 3, 5, 4]]
  ],
  chart: 'Correct answers as more hints are admitted',
  x: 'Questions receiving a hint',
  y: 'Correct per 100',
  formula: 'Score = fixes − penalty × new errors   •   Correct = 60 + fixes − new errors',
  notes: [
    'Each synthetic set has ten groups of ten questions ranked by hint similarity. Each group starts with six correct answers, including two of four unit questions. Choose how many leading groups get hints by maximising the calibration score. Ties favour fewer hints. The capped rule also limits new errors per 100 questions and per 40 unit questions.',
    'Apply the chosen rule unchanged to new reports. In each shifted group, starting with the most similar, reused hints fix no unit answers and break both previously correct unit answers. Other outcomes stay fixed. These are invented paired counts. Calibration caps cannot guarantee performance on new reports.'
  ],
  exercise: 'Compare Binding caps and Transfer failure. Keep the calibration rules fixed. How many shifted groups can the chosen rule tolerate before it exceeds either limit?',
  run([penalty, overall, unitCap, shift]) {
    // Each row gives unit fixes, other fixes, unit breaks and other breaks.
    const groups = [
      [2,2,0,0], [1,2,0,0], [1,2,1,0], [1,1,0,1], [1,1,1,0],
      [1,1,0,1], [0,2,1,1], [1,0,1,1], [0,1,2,1], [0,0,1,3]
    ];
    const sweep = changed => {
      let fixes=0, breaks=0, units=0;
      const results=[{fixes,breaks,units,score:0,correct:60}];
      groups.forEach(([fu,fo,bu,bo], i) => {
        const unitBreaks=i < changed ? 2 : bu;
        fixes += fo + (i < changed ? 0 : fu);
        units += unitBreaks;
        breaks += unitBreaks + bo;
        results.push({fixes,breaks,units,score:fixes-penalty*breaks,correct:60+fixes-breaks});
      });
      return results;
    };
    const calibration=sweep(0), holdout=sweep(shift);
    const passes=record=>record.breaks<=overall && 100*record.units<=40*unitCap;
    // Both rules optimise on calibration alone. Zero hints is always admissible.
    const choose=capped=>calibration.reduce((best,row,j)=>
      (!capped || passes(row)) && row.score>calibration[best].score ? j : best,0);
    const free=choose(false), chosen=choose(true);
    const test=holdout[chosen], violations=!passes(test);
    const verdict=violations?'The chosen rule exceeds a cap on new reports'
      : free===chosen?'The caps leave the selected rule unchanged'
      : 'The caps reduce reuse and hold on new reports';
    return {
      metrics: [
        ['Hints admitted', String(chosen*10), 'Out of 100 questions'],
        ['Answers fixed', String(test.fixes), 'Wrong to correct on new reports'],
        ['New errors', String(test.breaks), 'Correct to wrong on new reports']
      ],
      verdict,
      detail: 'Without caps, the rule admits ' + free*10 + ' hints. With caps it admits ' + chosen*10 +
        '. On new reports ' + test.correct + ' answers are correct. New errors affect ' + test.breaks +
        '% overall and ' + (2.5*test.units) + '% of unit questions.',
      labels: calibration.map((_,i)=>10*i),
      lines: [
        ['Calibration',calibration.map(r=>r.correct)],
        ['New reports',holdout.map(r=>r.correct)],
        ['No hints',calibration.map(()=>60)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
