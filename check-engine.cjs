// Run from the project root with node check-engine.cjs
'use strict';
const assert = require('node:assert/strict');
const T = require('./engine.js');
const ids = new Set(), layouts = new Set();
let prefixes = 0, finishes = 0, pearls = 0, hints = 0, rescues = 0;
function verify(p) {
  const {n, start, end, pearl, order, rocks, reefs, gates} = p;
  const blocked = [...rocks, ...reefs], hardware = [start,end,pearl,...order,...blocked,...gates.map(g=>g.cell)];
  assert.equal(new Set(hardware).size, hardware.length, p.id);
  assert.ok(hardware.every(c => Number.isInteger(c) && c>=0 && c<n*n));
  assert.deepEqual(new Set([...p.goals,...p.echoes]),new Set(order));
  ids.add(p.id);
  layouts.add(JSON.stringify(hardware));
  assert(!T.valid(p, []));
  assert(!T.valid(p, [end]));
  assert(!T.valid(p, [start, start]));
  assert(!T.valid(p, [start, n*n]));
  assert(!T.valid(p, [start, -1]));
  assert(T.valid(p, [start]));
  const neighbors = Array.from({length:n*n}, (_,c) => [c-n,c+n,c-1,c+1].filter(
    v => v>=0 && v<n*n && (v%n===c%n || Math.floor(v/n)===Math.floor(c/n))));
  for (let c=0;c<n*n;c++) {
    const other = T.mirror(p,c);
    assert.equal(T.mirror(p,other),c);
    for (const v of neighbors[c]) assert(neighbors[other].includes(T.mirror(p,v)));
  }
  for (const g of gates) {
    for (let t=1;t<=n*n;t++) {
      assert.equal(T.open(g,t),T.open(g,t+4));
      assert.notEqual(T.open(g,t),T.open(g,t+2));
    }
  }
  // Independent enumeration of all simple tracks, including dead ends.
  // This intentionally uses neither the production solver nor its pruning rules.
  let best = Infinity, bestPearl = Infinity, ordinary = 0, dead = [];
  const path = [start], used = new Set([start]);
  function visit(c, found) {
    prefixes++;
    if (c===end) {
      finishes++;
      const cost = path.length-1;
      best = Math.min(best,cost);
      if (used.has(pearl)) { bestPearl = Math.min(bestPearl,cost); pearls++; }
      else ordinary++;
      assert(T.valid(p,path) && T.status(p,path).won);
      return;
    }
    let options = 0;
    for (const v of neighbors[c]) {
      const gate = gates.find(g=>g.cell===v);
      const isMark = order.includes(v);
      const ok = !used.has(v) && !blocked.includes(v)
        && (!p.ordered || !isMark || order[found]===v)
        && (!gate || (path.length+gate.offset-1)%4<2)
        && (v===end ? found===order.length && (!p.exact || path.length===p.exact)
                     : !p.exact || path.length<p.exact);
      assert.equal(T.step(p,path,v)==='', ok, p.id);
      if (!ok) continue;
      options++;
      used.add(v); path.push(v);
      visit(v,found+Number(isMark));
      path.pop(); used.delete(v);
    }
    if (!options && path.length>dead.length) dead = path.slice();
  }
  visit(start,0);
  assert(ordinary>0 && Number.isFinite(bestPearl),p.id);
  assert.equal(p.par,best); assert.equal(p.perfect,bestPearl);
  assert(p.exact ? best===p.exact && bestPearl===p.exact : bestPearl>best);
  for (const hunt of [false,true]) {
    const short = T.solve(p,[start],hunt);
    assert.equal(short.length-1,hunt ? bestPearl : best);
    assert(T.valid(p,short));
    assert.equal(T.status(p,short).pearl,hunt || short.includes(pearl));
    assert.equal(T.hint(p,short,hunt),null);
    for (const initial of [[start],dead]) {
      if (!initial.length) continue;
      let route = initial.slice();
      if (initial===dead) assert.equal(T.solve(p,route,hunt),null);
      let ticks = 0;
      while (!T.status(p,route).won) {
        const h = T.hint(p,route,hunt);
        assert(h && h.keep>=1 && h.keep<=route.length,p.id);
        if (h.keep<route.length) {
          assert.equal(T.solve(p,route.slice(0,h.keep+1),hunt),null);
          rescues++;
        }
        route = route.slice(0,h.keep).concat(h.cell);
        assert(T.valid(p,route));
        assert(++ticks<=n*n);
        hints++;
      }
      assert(!hunt || route.includes(pearl));
      if (initial!==dead) assert.deepEqual(route,short);
    }
  }
}
for (let ch=1;ch<=12;ch++) {
  for (let leg=0;leg<3;leg++) {
    verify(T.get(ch,leg,0));
    if (ch>1 && leg!==2) verify(T.get(ch,leg,1));
    else assert.equal(T.get(ch,leg,0),T.get(ch,leg,1));
  }
}
assert.equal(ids.size,58);
assert.equal(layouts.size,58);
console.log('PASS',{charts:ids.size,prefixes,finishes,pearls,hints,rescues});
