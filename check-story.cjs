// Run with node check-story.cjs. No dependencies or network access.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const story = require('./story.js');
const {chapters, cast, endings, ending} = story;

// A script tag and a Node import should expose the same content.
const browser = {window:{}};
vm.runInNewContext(fs.readFileSync(require.resolve('./story.js'), 'utf8'), browser);
assert.equal(JSON.stringify(browser.window.Story), JSON.stringify(story));
assert.equal(chapters.length, 12);
assert.equal(cast.length, 4);
assert.equal(endings.length, 8);
function copy(s, limit) {
  assert.equal(typeof s, 'string');
  assert(s.trim() && s.trim() === s, JSON.stringify(s));
  assert(s.length <= limit, s);
  assert(!/[<>;]|\n{3,}/.test(s), s);
}
const unique = new Set();
function once(s, limit) {
  copy(s, limit);
  assert(!unique.has(s), 'Repeated narrative: ' + s);
  unique.add(s);
}
const witnesses = new Set();
for (const actor of cast) {
  once(actor.name, 24);
  once(actor.role, 32);
  once(actor.appearance, 60);
  once(actor.bio, 180);
}
for (const [i, c] of chapters.entries()) {
  once(c.title, 32);
  once(c.place, 32);
  assert.match(c.time, /^([01]\d|2[0-3]):[0-5]\d$/);
  assert.equal(c.intro.length, i ? 2 : 1);
  assert.equal(c.find.length, i ? 2 : 1);
  assert.equal(c.choices.length, 2);
  assert.equal(c.memories.length, 2);
  c.intro.forEach(s => once(s, 260));
  c.find.forEach(s => once(s, 210));
  once(c.question, 160);
  c.memories.forEach(s => {
    once(s, 160);
    const author = s.match(/^“.+” — (.+)$/u);
    assert(author, s);
    witnesses.add(author[1]);
  });
  c.choices.forEach((ch, index) => {
    assert.equal(ch.tag, i === 11 ? 'final' : ['public', 'private'][index]);
    once(ch.label, 26);
    once(ch.detail, 65);
    once(ch.result, 190);
  });
}
assert.equal(witnesses.size, 24);
for (const e of endings) {
  once(e.title, 32);
  once(e.text, 430);
  once(e.clue, 60);
}

// Traverse every binary history, including mixed votes on both sides
// of the threshold, and every possible total of collected pearls.
const seen = new Set(), reached = new Array(8).fill(0);
for (let bits = 0; bits < 4096; ++bits) {
  const decisions = [];
  let route = 0, open = 0;
  for (const [i,ch] of chapters.entries()) {
    assert(ch.intro[route] && ch.find[route]);
    seen.add(i + '/' + route);
    const vote = bits >> i & 1;
    decisions.push(vote);
    open += Number(ch.choices[vote].tag === 'public');
    route = vote;
  }
  Object.freeze(decisions);
  for (let pearls = 0; pearls <= 24; pearls++) {
    const id = ending(decisions, pearls);
    assert(Number.isInteger(id) && endings[id]);
    const expected = [
      route ? 'Anchor' : 'Release',
      open >= 6 ? 'Public chart' : 'Private chart',
      pearls < 12 ? 'Under 12 pearls' : '12 or more pearls'
    ].join(' · ');
    assert.equal(endings[id].clue, expected);
    reached[id]++;
  }
}
assert.equal(seen.size, 23);
assert.deepEqual(reached, [12288,13312,12288,13312,12288,13312,12288,13312]);
console.log('Story verified. 23 incoming branches, 24 witnesses, 4,096 decision histories × 25 pearl totals, all 8 endings.');
