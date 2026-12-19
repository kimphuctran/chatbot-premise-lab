const model=require('./model.js');
const assert=require('node:assert/strict');
const run=(...args)=>model.run(args);
const scores=r=>r.metrics.map(m=>m[1]);
assert.deepEqual(scores(run(30,3,0.25,50)),['+0.400','40%','0.50 pts']);
assert.deepEqual(scores(run(30,3,0,50)),['+0.400','30%','0.00 pts']);
assert.deepEqual(scores(run(65,1,0.25,50)),['+0.500','75%','0.50 pts']);
assert.deepEqual(scores(run(30,1,1,80)),['+0.400','40%','2.00 pts']);
assert.equal(scores(run(30,1,1,20))[0],'-0.800');
assert.equal(scores(run(30,1,1,0))[1],'0%');
assert.equal(scores(run(30,1,1,100))[1],'50%');
// Check the weighted summaries by constructing the two 100-person panels.
for(const r of [0,30,80])for(const gain of [0.5,1,4])for(const bonus of [0,0.25,1,1.5]){
  const panel=Array.from({length:100},(_,i)=>i<r?gain:i<r+20?0:-1);
  const a=run(r,gain,bonus,50);
  assert.equal(a.lines[0][1][10],a.lines[1][1][10]);
  for(const [i,g] of a.labels.entries()){
    const current=run(r,gain,bonus,g);
    let sum=0,wins=0;
    for(const delta of panel){
      sum+=g*(delta+bonus)+(100-g)*(delta-bonus);
      wins+=g*Number(delta+bonus>0)+(100-g)*Number(delta-bonus>0);
    }
    assert.ok(Math.abs(current.lines[0][1][i]-sum/10000)<1e-9);
    assert.equal(parseFloat(scores(current)[1]),wins/100);
  }
}
