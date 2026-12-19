const assert = require('node:assert/strict');
const model = require('./model.js');
const run = values => model.run(values);
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' != ' + y);
const trials = model.presets.map(([, values]) => run(values));
assert.equal(new Set(trials.map(t => t.verdict)).size, 3);
const [plain, reset, price] = trials[0].lines.map(([, series]) => series);
near(plain[0], 25);
near(plain[12], 25 * 0.87 ** 12);
assert.ok(plain[12] < price[12] && reset[12] > price[12]);
near(reset[6], 25);
near(reset[12], plain[6]);
assert.deepEqual(reset.slice(0, 6), plain.slice(0, 6));
const fixed = run([50, 100, 40, 0]);
assert.deepEqual(fixed.lines[0][1], fixed.lines[1][1]);
assert.ok(fixed.lines[0][1].every(v => v === 50));
assert.ok(run([95, 50, 0, 60]).lines[0][1].every(v => v === 0));
assert.match(run([60, 80, 20, 0]).verdict, /does not exceed/);
// Independently enumerate the two test outcomes, choosing the repair
// with the larger joint probability in each branch.
for (let p = 50; p <= 95; p++) {
  for (let a = 50; a <= 100; a++) {
    const yes = Math.max(p * a, (100 - p) * (100 - a));
    const no = Math.max(p * (100 - a), (100 - p) * a);
    const r = run([p, a, 8, 13]);
    near(r.lines[0][1][0], (yes + no) / 100 - p);
    assert.ok(r.lines[0][1].every((v, i, s) => v >= 0 && (!i || v <= s[i - 1])));
  }
}
