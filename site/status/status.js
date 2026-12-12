// Status page: draws the counts, the PR landing flow (inline SVG), the "what's next" list, the board by stream and
// state, and the agents, from ../data/status.json. No libraries, no storage, no cookies; text only (textContent),
// so nothing in the data is ever read as HTML. Without script the page keeps its static summary.
(() => {
  'use strict';
  const SVGNS = 'http://www.w3.org/2000/svg';
  const REPO = 'https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/dev/';
  const LABEL = { todo: 'To do', doing: 'Doing', review: 'In review', done: 'Done', blocked: 'Blocked' };
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, text) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const sv = (tag, attrs = {}, text) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/github\.com\//.test(u) ? u : null);
  const allItems = (d) => d.streams.flatMap((s) => s.items.map((i) => ({ ...i, stream: s.name })));

  function tiles(d) {
    const ul = $('tiles');
    const items = allItems(d);
    for (const st of d.states) {
      const n = items.filter((i) => i.state === st).length;
      const li = el('li', { class: `s-${st}` });
      li.append(el('span', { class: 'n' }, String(n)), el('span', { class: 'l' }, LABEL[st] || st));
      ul.append(li);
    }
  }

  function card(i) {
    const li = el('li', { class: `card s-${i.state}` });
    li.append(el('span', { class: 'id' }, i.id), document.createTextNode(' '), el('span', { class: 't' }, i.title));
    li.append(el('span', { class: 'm' }, `Owner: ${i.owner}`));
    if (i.blocked_on) li.append(el('span', { class: i.state === 'blocked' ? 'b' : 'm' }, `${i.state === 'blocked' ? 'Blocked on' : 'Waits on'}: ${i.blocked_on}`));
    const links = el('span', { class: 'm' });
    if (i.brief && /^docs\/briefs\/[A-Za-z0-9._-]+\.md$/.test(i.brief)) links.append(el('a', { href: REPO + i.brief }, `Brief for ${i.id}`));
    const pr = safeUrl(i.pr);
    if (pr) links.append(el('a', { href: pr }, `Pull request for ${i.id}`));
    if (links.childNodes.length) li.append(links);
    li.append(el('span', { class: 'm' }, `Evidence: ${i.evidence}`));
    return li;
  }

  function board(d) {
    const root = $('board');
    for (const s of d.streams) {
      const sec = el('section', { class: 'lane', 'aria-labelledby': `lane-${s.id}` });
      sec.append(el('h3', { id: `lane-${s.id}` }, `${s.name} (${s.items.length})`));
      const cols = el('div', { class: 'cols' });
      for (const st of d.states) {
        const these = s.items.filter((i) => i.state === st);
        const col = el('div', { class: `col${these.length ? '' : ' is-empty'}` });
        col.append(el('h4', {}, `${LABEL[st]} (${these.length})`));
        if (these.length) { const ul = el('ul'); these.forEach((i) => ul.append(card(i))); col.append(ul); }
        else col.append(el('p', { class: 'empty' }, 'None'));
        cols.append(col);
      }
      sec.append(cols);
      root.append(sec);
    }
  }

  function next(d) {
    const ol = $('next');
    const items = allItems(d).filter((i) => i.state !== 'done' && i.blocked_on);
    const rank = { blocked: 0, review: 1, doing: 2, todo: 3 };
    items.sort((a, b) => rank[a.state] - rank[b.state]);
    for (const i of items) {
      const li = el('li');
      li.append(el('strong', {}, `${i.id} (${LABEL[i.state]}, ${i.stream}): `), document.createTextNode(`${i.title}. `));
      li.append(el('span', { class: 'who-un' }, `Unblocks: ${i.blocked_on}.`));
      ol.append(li);
    }
  }

  // The landing flow as an SVG: one box per step, in a row on a wide screen and in a column on a narrow one.
  function flow(d) {
    const wrap = $('flow');
    wrap.replaceChildren();
    const steps = d.flow;
    const narrow = wrap.clientWidth < 640;
    const W = 150, H = 80, GAP = narrow ? 26 : 34, PIN = 26;
    const perRow = narrow ? 1 : Math.min(steps.length, Math.max(3, Math.floor((wrap.clientWidth + GAP) / (W + GAP))));
    const rows = Math.ceil(steps.length / perRow);
    const rowH = narrow ? H + GAP : H + PIN * d.prs.length + 34;
    const width = narrow ? W + 184 : perRow * W + (perRow - 1) * GAP + 20;
    const height = rows * rowH + 10;
    const svg = sv('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-labelledby': 'flow-title flow-desc' });
    const at = (k) => {
      const r = Math.floor(k / perRow), c0 = k % perRow;
      const c = !narrow && r % 2 === 1 ? perRow - 1 - c0 : c0; // snake, so arrows stay short
      return { x: 10 + c * (W + GAP), y: 10 + r * rowH };
    };
    const here = d.prs.map((p) => p.at);
    svg.append(sv('title', { id: 'flow-title' }, 'Pull request landing flow'));
    svg.append(sv('desc', { id: 'flow-desc' }, steps.map((s, k) => `${k + 1}. ${s.label}`).join('; ') + '. ' +
      d.prs.map((p) => `${p.name} (head ${p.head}) is at: ${steps.find((s) => s.id === p.at)?.label}`).join('. ') + '.'));
    const defs = sv('defs');
    const m = sv('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
    m.append(sv('path', { d: 'M0,0 L10,5 L0,10 z', class: 'arrow' }));
    defs.append(m); svg.append(defs);
    for (let k = 0; k < steps.length - 1; k++) {
      const a = at(k), b = at(k + 1);
      let path;
      if (narrow || a.y !== b.y && a.x === b.x) path = `M${a.x + W / 2},${a.y + H} L${b.x + W / 2},${b.y - 2}`;
      else if (a.y === b.y) path = a.x < b.x ? `M${a.x + W},${a.y + H / 2} L${b.x - 2},${b.y + H / 2}` : `M${a.x},${a.y + H / 2} L${b.x + W + 2},${b.y + H / 2}`;
      else path = `M${a.x + W / 2},${a.y + H} L${b.x + W / 2},${b.y - 2}`;
      svg.append(sv('path', { d: path, class: 'edge', 'marker-end': 'url(#arr)' }));
    }
    steps.forEach((s, k) => {
      const p = at(k);
      const done = d.prs.length && d.prs.every((pr) => pr.done.includes(s.id));
      const now = here.includes(s.id);
      const g = sv('g');
      g.append(sv('rect', { x: p.x, y: p.y, width: W, height: H, rx: 8, class: `node${done ? ' done' : ''}${now ? ' now' : ''}` }));
      wrapText(`${k + 1}. ${s.label}`, 16).forEach((line, j) => g.append(sv('text', { x: p.x + 10, y: p.y + 22 + j * 16, class: 'lbl' }, line)));
      g.append(sv('text', { x: p.x + 10, y: p.y + H - 8, class: 'who' }, shorten(s.who, 22)));
      if (done) g.append(sv('text', { x: p.x + W - 20, y: p.y + 20, class: 'tick' }, '✓'));
      d.prs.filter((pr) => pr.at === s.id).forEach((pr, j) => {
        const py = narrow ? p.y + 6 + j * PIN : p.y + H + 8 + j * PIN;
        const px = narrow ? p.x + W + 14 : p.x;
        g.append(sv('rect', { x: px, y: py, width: narrow ? 160 : W, height: PIN - 4, rx: 11, class: 'pin' }));
        const tx = sv('text', { x: px + 10, y: py + 16, class: 'pintext' }, pr.name);
        tx.append(sv('title', {}, `${pr.name}, head ${pr.head}`));
        g.append(tx);
      });
      svg.append(g);
    });
    wrap.append(svg);
    const list = $('flow-list');
    list.replaceChildren();
    for (const pr of d.prs) {
      const li = el('li');
      const u = safeUrl(pr.pr);
      li.append(u ? el('a', { href: u }, pr.name) : el('span', {}, pr.name));
      li.append(document.createTextNode(`, head ${pr.head}: now at "${steps.find((s) => s.id === pr.at)?.label}". Passed: ${pr.done.map((id) => steps.find((s) => s.id === id)?.label).join(', ')}. ${pr.note}.`));
      list.append(li);
    }
  }
  const shorten = (s, n) => (s.length <= n ? s : s.slice(0, n - 1) + '…');
  function wrapText(s, n) {
    const out = []; let line = '';
    for (const w of s.split(' ')) { if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }
    if (line) out.push(line);
    return out.slice(0, 3);
  }

  function agents(d) {
    const t = el('table', { class: 'agents' });
    const head = el('tr'); head.append(el('th', { scope: 'col' }, 'Agent'), el('th', { scope: 'col' }, 'Role'));
    const thead = el('thead'); thead.append(head); t.append(thead);
    const tb = el('tbody');
    for (const a of d.agents) { const r = el('tr'); r.append(el('td', {}, a.name), el('td', {}, a.role)); tb.append(r); }
    t.append(tb); $('agents').append(t);
  }

  async function main() {
    let d;
    try {
      const r = await fetch('../data/status.json', { credentials: 'omit', cache: 'no-store' });
      if (!r.ok) throw new Error(`status ${r.status}`);
      d = await r.json();
    } catch (e) {
      $('board').append(el('p', {}, `The status data could not be loaded (${e.message}); the summary above still holds.`));
      return;
    }
    if (d.as_of) $('asof').textContent = `as of ${d.as_of.replace('T', ' ').replace('Z', ' UTC')}`;
    tiles(d); flow(d); next(d); board(d); agents(d);
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => flow(d), 150); });
  }
  main();
})();
