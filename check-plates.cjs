/* Run with node check-plates.cjs. Optional visual check uses sharp when installed. */
'use strict';
const assert=require('node:assert/strict');
const Plates=require('./plates.js');
const plates=Array.from({length:144},(_,i)=>Plates.get(i));
const shapes=new Set(), titles=new Set(), notes=new Set(), ids=new Set();
for (const [i,{title,note,svg}] of plates.entries()) {
  assert.ok(title.length>3&&title.length<=34, title);
  assert.ok(note.length>15&&note.length<=130, note);
  assert.ok(!/[<>]/.test(title+note));
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.doesNotMatch(svg,/undefined|NaN|Infinity|(?:width|height|r)="-|<script|<image|href=|<foreignObject/i);
  for(const [,id] of svg.matchAll(/ id="([^"]+)"/g)) {
    assert.ok(!ids.has(id), 'Duplicate SVG ID '+id);
    ids.add(id);
  }
  for(const [,id] of svg.matchAll(/url\(#([^)]*)\)/g))assert.ok(svg.includes('id="'+id+'"'));
  const geometry=svg.replace(/<defs>[\s\S]*?<\/defs>| (?:stroke|fill|aria-label|clip-path)="[^"]*"/g,'');
  shapes.add(geometry);
  notes.add(note);
  titles.add(title);
  assert.deepEqual(Plates.get(i),plates[i]);
}
for(const unique of [shapes,titles,notes])assert.equal(unique.size,plates.length);
for(const i of [-1,144,6.2,NaN,'1',null]) assert.throws(()=>Plates.get(i), RangeError);
console.log('144 distinct plates, captions and geometries verified.');
async function pixels() {
  const sharp=require('sharp');
  const thumbs=[];
  let minDifference=Infinity,pair;
  for(const [i,{svg}] of plates.entries()){
    const thumb=await sharp(Buffer.from(svg)).resize(72,48,{fit:'fill'}).flatten().greyscale().raw().toBuffer();
    for(const [j,other] of thumbs.entries()){
      let delta=0;
      for(let k=0;k<thumb.length;k++) delta+=Math.abs(thumb[k]-other[k]);
      if(delta/thumb.length<minDifference){minDifference=delta/thumb.length;pair=[j,i];}
    }
    thumbs.push(thumb);
  }
  assert.ok(minDifference>3,'Near identical plates at '+pair);
  console.log('All 10,296 thumbnail pairs compared. Minimum mean grayscale difference '+minDifference.toFixed(2)+'/255 at indices '+pair.join(', ')+'.');
}
if(process.argv.includes('--pixels'))pixels().catch(e=>{ console.error(e); process.exitCode=1; });
