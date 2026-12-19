const model=require('./model.js');
const assert=require('node:assert/strict');
const run=(...args)=>model.run(args);
const metrics=r=>r.metrics.map(m=>Number(m[1]));
assert.deepEqual(metrics(run(1.5,10,20,1)),[60,14,6]);
assert.deepEqual(metrics(run(1,3,5,0)),[50,14,3]);
assert.deepEqual(metrics(run(1,3,5,4)),[50,9,10]);
assert.match(run(1,3,5,4).verdict,/exceeds/);
assert.match(run(1,3,5,0).verdict,/reduce/);
// At penalty 3, the third group adds three repairs and one error. Ties favour fewer hints.
assert.deepEqual(metrics(run(3,25,50,0)),[20,7,0]);
assert.deepEqual(metrics(run(1,25,0,0)),[20,7,0]);
assert.deepEqual(metrics(run(1,0,50,0)),[20,7,0]);
for(const penalty of [1,1.5,3,5])for(const cap of [0,3,10,25])for(const u of [0,5,20,50]){
  const base=run(penalty,cap,u,0);
  assert.deepEqual(base.lines[0][1],base.lines[1][1]);
  assert.ok(metrics(base)[2]<=cap);
  let prev=base;
  for(let n=1;n<=10;n++){
    const cur=run(penalty,cap,u,n);
    const [count,fixes,errors]=metrics(cur);
    assert.equal(count,metrics(base)[0]);
    assert.deepEqual(cur.lines[0],base.lines[0]);
    assert.ok(fixes<=metrics(prev)[1] && errors>=metrics(prev)[2]);
    assert.equal(cur.lines[1][1][count/10],60+fixes-errors);
    prev=cur;
  }
}
