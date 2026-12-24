/* Aftertide | Harbour routing
 * The two plates share one path. All indices, including historic hazards,
 * are in present coordinates. mirror() is its own inverse for hit testing.
 * Counts are in moves, so the transmitter itself costs nothing.
 */
(function (root, build) {
  'use strict';
  const game = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = game;
  if (root) root.Tide = game;
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';
  // Each row: ID, reflection, visit in order?, exact pulse length (0 for free), map, field note.
  // S transmitter, X receiver, * pearl, # rock, ~ reef. a–f buoy, A–F echo.
  // Letters give the order across both charts. Digits set the phase of a tide gate.
  const plates = [
    ["01a","H",0,0,"S..#/#.a./.*../...X","Trace from the transmitter through the marker to the receiver. The pearl is optional."],
    ["01b","V",0,0,"*..X/.B../#.a./S..~","Collect both markers. The reef on the old chart blocks the same crossing today."],
    ["01x","V",0,0,"~..c/S.B./.#../.*aX","Three markers, any order. Reach the echo first for a short crossing."],
    ["02a0","H",0,0,"#.../..B*/S~a./...X","Take the echo first for a short crossing. The pearl costs two more moves."],
    ["02a1","R",0,0,".S.X/A.b./*.~./#...","The echo lies beside the pearl. Leave a way back to the receiver."],
    ["02b0","V",0,0,"#*.~/.B.S/..../#X.a","Either marker is two moves away. Turn for the pearl before you take the echo."],
    ["02b1","D",0,0,"#*.b/..A./S.../~#.X","The pearl fits between the two markers at a cost of two extra moves."],
    ["02x","A",0,0,"#*.c/X.../..BS/~a..","Thread the echo between the other two markers. Either direction works."],
    ["03a0","V",1,0,"..#~/S..X/..a./.*B.","Follow the numbers. The first two markers touch, so a direct turn saves time."],
    ["03a1","A",1,0,"#*b./~.A./...X/.S..","Visit 1 before 2. A short loop between them can recover the pearl."],
    ["03b0","R",1,0,"~#*./c.Ba/..../X.S.","Keep a route from 3 to the receiver free. It takes just two moves."],
    ["03b1","H",1,0,"*A../.b.S/...C/#~X.","Marker 1 leaves a choice. Go straight to 2 or take the pearl beside 1."],
    ["03x","D",1,0,"#..#~/...../S.c~./.*.BX/a....","Work back from the receiver. Leave five moves for the stretch after 3."],
    ["04a0","D",0,0,"~...~/..#*./...cX/S.#.B/...a.","Numbers are gone. The echo can sit between your two other markers."],
    ["04a1","V",0,0,"~C.A*/X..../..b.S/..~../#...#","Visit the two echoes together. Leave a clear passage to the receiver."],
    ["04b0","A",1,0,"#~.B./a..../...c#/.S..X/..~.*","Reach 1 in three moves. The pearl can wait until after marker 3."],
    ["04b1","R",1,0,".X.../...~./.b..*/C.~A./#.S.#","Draw a small loop from 1 towards the pearl before you turn for 2."],
    ["04x","H",1,0,"S..c./.~.../.a#.D/~.B../#.*X.","Save three moves after marker 4. The pearl fits between 1 and 2."],
    ["05a0","H",0,11,"....~/.#~../X.*a./.#B../...S.","Arrive on move 11. A small bend around one square adds two moves."],
    ["05a1","V",0,11,".S.../...*./Ab#~X/...../...#~","Finish on move 11. A detour adds two moves each time you go around a square."],
    ["05b0","D",1,13,"c..#~/.B*.~/X.#../....S/..a..","Reach 3 on move 11. That leaves exactly two moves to the receiver."],
    ["05b1","A",1,13,".S..~/.A..~/#..../b.*#./..C.X","Aim for marker 2 on move 8. Your first few bends set up the final five."],
    ["05x","R",1,17,"#B..a/c.*../....S/X~..~/.D..#","Leave two moves after 4. Use the open water between 3 and 4 to adjust."],
    ["06a0","R",0,0,"..#*./..B2./.#..X/Sa.~./.....","Gates open for two moves, then close for two. Try entering on move 7."],
    ["06a1","D",0,0,".A2S./...../X.~#./.b.../*.#..","Gates open for two moves, then close for two. Try entering on move 3."],
    ["06b0","V",1,0,"..a../.S.#./...~B/~..X1/#.*c.","Reach marker 2 on move 8. A gate opens the way to 3 on the next move."],
    ["06b1","H",1,0,"X3*##/.C.../~..b./...~./.A..S","A gate is a shortcut, never a marker. Try avoiding it to save moves."],
    ["06x","A",1,0,".~X../.0B2D/a.#../S..c./#~.*.","Take both gates. Marker 2 lies between the two crossings."],
    ["07a0","V",0,0,"#S.#~/...../3.~.*/a.3Bc/..X..","Catch the first gate on move 3 and the second on move 6."],
    ["07a1","A",0,0,"X..../.C~../*.1A#/.b.2./#~.S.","A short run through both gates can pick up an echo along the way."],
    ["07b0","H",1,15,".X..~/.#~../....S/c.a../.1B*#","Go straight from 2 through the gate. Other bends can absorb spare moves."],
    ["07b1","R",1,15,"..X.0/S..#C/.~.*./..A.b/~#...","Save the gate for after marker 3. The receiver is two more moves away."],
    ["07x","D",1,18,"#*cDX/~..../B1#../...a./S..3.","Take the early gate before 1. Save the other for the trip from 2 to 3."],
    ["08a0","D",1,0,"~.S../#..../X.c2./*..a#/.B0..","One gate before 1, one before 2. The last marker lets you take your time."],
    ["08a1","R",1,0,"~X.../*.#.A/3C0../...b./#..S.","Both gates can be avoided. For the pearl, take a gate just after 3."],
    ["08b0","A",0,15,".a.S./.*0c./..B.2/#X..D/#~..~","No fixed order. Start with both echoes and keep the pearl for the way out."],
    ["08b1","V",0,15,"b..C~/1A3../S.d~./..*../#..X#","Cross a gate on move 5. You can leave the pearl until move 13."],
    ["08x","H",1,19,"...../.B#.S/c0*a./2D.../..~.X","Reach 3 on move 11. Its neighbouring gate is open for the next move."],
    ["09a0","H",0,0,"....../..#~#./..#~.D/S..#../.~B*../..a.cX","Try the echo near the transmitter first. Protect a way out for the far one."],
    ["09a1","V",0,0,"X.~b../....AS/.#.#.*/...~#./dC..~./..#...","Decide on the pearl at the very first move. Then pair the markers by coast."],
    ["09b0","R",1,0,"..~~../S*#~../a...D./.#..../..#.c./#B...X","Both the pearl and marker 1 are within reach. The choice costs two moves."],
    ["09b1","D",1,0,"~....#/#....S/#.~#*./X...CA/..~.../d....b","A turn for the pearl before marker 1 adds two moves. Save room after 3."],
    ["09x","A",1,22,".S..e./*.#D~./.a.0../.~#c../B..3.X/..~..#","Cross the first gate on move 10. Reach 3 on move 13, then take the next gate."],
    ["10a0","A",0,0,"S.#.../.##*X./....../3.~.c./a1#.~./~...B.","Pass the first marker between gate crossings. The pearl can come last."],
    ["10a1","H",0,0,"A.S#~./....../.~.#.~/2b..../*1.##X/.C....","Reach one echo first. The other lies beyond the pair of gates."],
    ["10b0","V",1,18,"...X../..2D.c/.~.*B./Sa..1./..#..~/##~..#","Try the pearl one step after 4. Eight more moves will bring you home."],
    ["10b1","D",1,18,"#~X..#/..d.*~/...2~#/.b1C../.A..../.S.#..","Let the gates frame marker 3. Keep five moves for the last leg after 4."],
    ["10x","R",1,23,"....e./*B.#../#.c.../..aD1X/..3.../S.#~~~","A gate just before 1, another just after 4. Fit the pearl in early."],
    ["11a0","V",1,0,"~S..~~/.B1a../....../.#*.##/c#.X../.D3...","For the shortest crossing, save a gate until the instant after marker 4."],
    ["11a1","R",1,0,"X.d..C/.*...0/...#.b/~.#A../#..3.~/~..S.#","The first gate takes you towards 1. The second opens the way to 3."],
    ["11b0","D",0,20,".X...#/.~~.../.~...S/.D0a../#.*#B./#c3...","Enter two gates four moves apart. The pearl can fit between crossings."],
    ["11b1","A",0,20,"~##~.b/.d.*../.#.0C2/..~.#./X...A./...S..","Start with both echoes. Save the pearl until after the first two markers."],
    ["11x","H",1,24,".*..X./.e..#~/D#...#/..2..S/~0a.../~c3.B.","Cross on moves 3, 11 and 13. Save the pearl until after the fifth marker."],
    ["12a0","D",1,0,"#....#/X..2c*/.#~.../...DB~/e1.a.~/....S#","A pearl costs four moves here, just enough to catch the same tide again."],
    ["12a1","H",1,0,"..A#~~/S.2~X./...E../....../#.b.C./##*1.d","The first gate follows 1. A second gate can bring the pearl within reach."],
    ["12b0","R",1,21,"..a..~/SB3..#/.1..../#1*~../#.c.D./~..X.e","Take the long way from 1 to 2. The gates line up for moves 10, 12 and 13."],
    ["12b1","A",1,21,"..3A.#/S.#..b/..#.C./~~~*../...0d2/.X...E","Reach 3 on move 11. Use the last two gates on either side of 4."],
    ["12x","V",1,26,".S...~/..c0../..3.eX/...#.#/aBD#0./*....~","Only three routes survive. For the pearl, turn aside after 1."]
  ];
  const flips = {
    H: 'East ↔ west', V: 'North ↔ south', R: 'Half turn',
    D: 'NW–SE axis', A: 'NE–SW axis'
  };
  const cache = new Map();
  function get(ch, leg, route = 0) {
    const id = String(ch).padStart(2, '0') + 'abx'[leg] + (ch === 1 || leg === 2 ? '' : Number(!!route));
    if (cache.has(id)) return cache.get(id);
    const plate = plates.find(v => v[0] === id);
    if (!plate) throw new RangeError('Unknown chart ' + id);
    const [, axis, ordered, exact, map, tip] = plate;
    const n = map.indexOf('/'), cells = map.replace(/\//g, '');
    const p = {
      id, n, axis, flip:flips[axis], ordered:!!ordered, exact, tip,
      start:cells.indexOf('S'), end:cells.indexOf('X'), pearl:cells.indexOf('*'),
      rocks:[], reefs:[], goals:[], echoes:[], order:[], gates:[]
    };
    for (let i = 0; i < cells.length; ++i) {
      const c = cells[i];
      if (c === '#') p.rocks.push(i);
      if (c === '~') p.reefs.push(i);
      if (/[0-3]/.test(c)) p.gates.push({cell:i, offset:Number(c)});
      if (/[a-fA-F]/.test(c)) {
        (c === c.toUpperCase() ? p.echoes : p.goals).push(i);
        p.order[c.toLowerCase().charCodeAt(0) - 97] = i;
      }
    }
    p.par = solve(p).length - 1;
    p.perfect = solve(p, [p.start], true).length - 1;
    cache.set(id, p);
    return p;
  }
  function mirror(p, cell) {
    const x = cell % p.n, y = Math.floor(cell / p.n), k = p.n - 1;
    switch (p.axis) {
      case 'H': return y * p.n + k - x;
      case 'V': return (k - y) * p.n + x;
      case 'R': return p.n * p.n - 1 - cell;
      case 'D': return x * p.n + y;
      case 'A': return (k - x) * p.n + k - y;
    }
  }
  function d(p, a, b) {
    return Math.abs(a % p.n - b % p.n) + Math.abs(Math.floor(a / p.n) - Math.floor(b / p.n));
  }
  function open(gate, moves) {
    return ((moves - 1 + gate.offset) & 3) < 2;
  }
  function status(p, path) {
    const found = p.order.reduce((sum, c) => sum + Number(path.includes(c)), 0);
    const total = p.order.length, moves = path.length - 1;
    const won = path[moves] === p.end && found === total && (!p.exact || moves === p.exact);
    return {won, moves, pearl:path.includes(p.pearl), found, total,
      next:p.ordered && found < total ? p.order[found] : null};
  }
  function step(p, path, cell) {
    if (!Number.isInteger(cell) || cell < 0 || cell >= p.n * p.n) return 'Stay on the chart.';
    const last = path[path.length - 1];
    if (last === p.end) return 'Receiver reached.';
    if (d(p, last, cell) !== 1) return 'Move one square, horizontally or vertically.';
    if (path.includes(cell)) return 'The line cannot cross itself.';
    if (p.rocks.includes(cell)) return 'Rock in the channel.';
    if (p.reefs.includes(cell)) return 'Reef on the return chart.';
    const gate = p.gates.find(g => g.cell === cell);
    if (gate && !open(gate, path.length)) return 'Gate closed. Try a longer or shorter approach.';
    const s = status(p, path);
    if (p.ordered && p.order.includes(cell) && cell !== s.next) return 'Reach marker ' + (s.found + 1) + ' first.';
    if (cell === p.end) {
      if (s.found < s.total) return 'Collect every marker first.';
      if (p.exact && path.length !== p.exact) return 'Arrive on move ' + p.exact + '.';
    } else if (p.exact && path.length >= p.exact) {
      return 'Last move reserved for the receiver.';
    }
    return '';
  }
  function valid(p, path) {
    if (!Array.isArray(path) || path[0] !== p.start || path.length > p.n * p.n) return false;
    for (let i = 1; i < path.length; ++i) {
      if (step(p, path.slice(0, i), path[i])) return false;
    }
    return true;
  }
  // Iterative deepening, with a small lower-bound table for the shortest
  // remaining tour on an empty chart. It cannot rule out a legal route.
  const tables = new WeakMap();
  function table(p) {
    if (tables.has(p)) return tables.get(p);
    const size = p.n * p.n, targets = p.order.concat(p.pearl);
    const adj = [], bits = new Uint8Array(size), gates = [], memo = [];
    for (let i = 0; i < size; ++i) {
      adj[i] = [i + 1, i + p.n, i - 1, i - p.n].filter(c =>
        c >= 0 && c < size && d(p, i, c) === 1 && !p.rocks.includes(c) && !p.reefs.includes(c));
    }
    for (const g of p.gates) gates[g.cell] = g;
    targets.forEach((cell, i) => bits[cell] = 1 << i);
    const pearlBit = bits[p.pearl], required = pearlBit - 1;
    function bound(from, mask) {
      if (!mask) return d(p, from, p.end);
      const key = mask * size + from;
      if (memo[key] !== undefined) return memo[key];
      const marks = mask & required;
      let choices = p.ordered ? (marks & -marks) | (mask & pearlBit) : mask;
      let best = Infinity;
      while (choices) {
        const bit = choices & -choices, target = targets[31 - Math.clz32(bit)];
        best = Math.min(best, d(p, from, target) + bound(target, mask ^ bit));
        choices ^= bit;
      }
      return memo[key] = best;
    }
    const result = {adj, bits, gates, required, pearlBit, bound};
    tables.set(p, result);
    return result;
  }
  function solve(p, path = [p.start], wantPearl = false) {
    if (!valid(p, path)) return null;
    const {adj, bits, gates, required, pearlBit, bound} = table(p);
    const route = path.slice(), used = new Uint8Array(p.n * p.n);
    let missing = required | (wantPearl ? pearlBit : 0);
    for (const c of path) {
      used[c] = 1;
      missing &= ~bits[c];
    }
    function visit(from, mask, budget) {
      if (from === p.end) return !mask && !budget;
      if (!budget || bound(from, mask) > budget) return false;
      const marks = mask & required;
      for (const cell of adj[from]) {
        if (used[cell]) continue;
        if (gates[cell] && !open(gates[cell], route.length)) continue;
        const bit = bits[cell];
        if (p.ordered && (bit & required) && bit !== (marks & -marks)) continue;
        if (cell === p.end && (mask || budget !== 1)) continue;
        used[cell] = 1;
        route.push(cell);
        if (visit(cell, mask & ~bit, budget - 1)) return true;
        route.pop();
        used[cell] = 0;
      }
      return false;
    }
    const from = route[route.length - 1];
    const cap = p.exact ? p.exact + 1 - path.length : used.length - p.rocks.length - p.reefs.length - path.length;
    // Every orthogonal path connecting two fixed cells has the same parity.
    for (let t = p.exact ? cap : bound(from, missing); t <= cap; t += 2) {
      if (visit(from, missing, t)) return route;
    }
    return null;
  }
  function hint(p, path, wantPearl = false) {
    if (status(p, path).won) return null;
    for (let keep = path.length; keep >= 1; --keep) {
      const route = solve(p, path.slice(0, keep), wantPearl);
      if (route) return {keep, cell:route[keep]};
    }
    return null;
  }
  return {get, mirror, step, status, open, valid, solve, hint};
});
