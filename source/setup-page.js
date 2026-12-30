(() => {
const H = document.head, D = document;
H.insertAdjacentHTML('beforeend', '<meta name=viewport content="width=device-width,initial-scale=1"><title>Follow Me Lights</title><style>' + `
:root{color-scheme:light;--bg:#f4f4f2;--card:#fff;--ink:#17181a;--dim:#5f6166;--line:#dfdfdb;--fill:#efefec;--btn:#17181a;--on:#fff;--lit:#e08a00;--bad:#b42318;--sh:0 1px 2px #0000000d,0 6px 20px #0000000a}
:root[data-mode=dark]{color-scheme:dark;--bg:#0c0d0e;--card:#17181a;--ink:#f3f3f1;--dim:#a2a4a9;--line:#2c2e31;--fill:#232528;--btn:#f3f3f1;--on:#17181a;--lit:#ffb02e;--bad:#ff8a7d;--sh:none}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:1040px;margin:0 auto;padding:0 16px 48px}
header{display:flex;align-items:center;gap:12px;padding:16px 0}header svg{width:36px;height:36px;flex:none}h1{font-size:19px;font-weight:650;letter-spacing:-.01em;margin:0;flex:1}
.seg{display:flex;background:var(--fill);border:1px solid var(--line);border-radius:12px;padding:3px}.seg button{min-height:38px;padding:0 14px;border:0;border-radius:9px;background:none;color:var(--dim);font-size:15px}
.seg button[aria-pressed=true]{background:var(--card);color:var(--ink);box-shadow:0 1px 3px #0003}
#hero{background:#111214;color:#f5f5f3;border:1px solid #2a2c2f;border-radius:20px;padding:22px 22px 14px;margin-bottom:16px}
.top{display:flex;gap:16px;align-items:flex-start;justify-content:space-between}#now{font-size:25px;font-weight:650;line-height:1.2;letter-spacing:-.02em}#hero p{color:#b0b2b7;margin:6px 0 0;min-height:24px}
#hero .tog{margin:0;min-height:32px;font-size:15px;flex:none}canvas{display:block;width:100%;height:210px;margin-top:8px}
.cards{columns:2;column-gap:16px}section{break-inside:avoid;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;margin:0 0 16px;box-shadow:var(--sh)}
@media(max-width:760px){.cards{columns:1}#hero{padding:18px 16px 10px}#now{font-size:22px}canvas{height:180px}}
h2{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:650;letter-spacing:-.01em;margin:0 0 8px}h2 i{flex:none;width:26px;height:26px;border-radius:50%;background:var(--ink);color:var(--card);font:600 14px/26px system-ui,sans-serif;text-align:center}
p{margin:4px 0 14px;color:var(--dim);font-size:15px}p b{color:var(--ink);font-variant-numeric:tabular-nums}label{display:block;margin:18px 0 6px;font-weight:600;font-size:15px}
.row{display:flex;gap:10px;align-items:center}output{min-width:78px;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
input[type=range]{-webkit-appearance:none;appearance:none;flex:1;height:36px;margin:0;background:none;cursor:pointer;--t:linear-gradient(90deg,var(--ink) var(--p,0%),var(--line) var(--p,0%))}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--t)}input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:var(--t)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border-radius:50%;background:#fff;border:1px solid #0003;box-shadow:0 1px 5px #0005}
input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:1px solid #0003;box-shadow:0 1px 5px #0005}
button{font:inherit;font-weight:600;min-height:46px;padding:8px 18px;border-radius:11px;border:1px solid var(--btn);background:var(--btn);color:var(--on);cursor:pointer}button:active{opacity:.8}button:disabled{opacity:.45;cursor:default}
button.q{background:none;color:var(--ink);border-color:var(--line)}button.bad{border-color:var(--bad);color:var(--bad);background:none}.step{width:48px;padding:0;background:var(--fill);color:var(--ink);border-color:var(--line);font-size:22px}
input[type=number],input[type=text]{font:inherit;width:100%;min-height:46px;padding:8px 12px;border:1px solid var(--line);border-radius:11px;background:var(--bg);color:var(--ink)}
input[type=number]{flex:1;text-align:center;font-weight:600;-moz-appearance:textfield;appearance:textfield}input::-webkit-inner-spin-button{-webkit-appearance:none}input[type=file]{font:inherit;font-size:15px;width:100%}
.tog{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:14px 0 0;min-height:46px;cursor:pointer}.tog input{-webkit-appearance:none;appearance:none;flex:none;width:52px;height:32px;margin:0;border-radius:16px;background:#85878c;position:relative;cursor:pointer;transition:background .15s}
.tog input:after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0005;transition:transform .15s}.tog input:checked{background:var(--lit)}.tog input:checked:after{transform:translateX(20px)}
.sw{display:flex;gap:6px;flex-wrap:wrap}.sw button,.sw input{width:40px;height:40px;min-height:0;padding:0;border:1px solid #8886;border-radius:50%}.sw [aria-pressed=true]{outline:2px solid var(--ink);outline-offset:1px}
.sw input{-webkit-appearance:none;appearance:none;cursor:pointer;background:conic-gradient(red,#ff0,lime,#0ff,#00f,#f0f,red)}.sw input::-webkit-color-swatch-wrapper{padding:0}.sw input::-webkit-color-swatch{border:0;opacity:0}.sw input::-moz-color-swatch{border:0;opacity:0}
#off{display:none;background:var(--bad);color:var(--card);font-weight:600;border-radius:12px;padding:12px 16px;margin-bottom:16px}
summary{font-weight:650;font-size:17px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;min-height:28px}summary::-webkit-details-marker{display:none}summary:after{content:"";width:9px;height:9px;border:solid var(--dim);border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 6px 0 12px}details[open] summary:after{transform:rotate(225deg);margin-top:4px}
footer{text-align:center;color:var(--dim);font-size:14px;padding-top:8px}
[data-mode=dark] .seg [aria-pressed=true]{background:#3d4045}dialog{border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}dialog::backdrop{background:#000a}dialog p{color:var(--ink);font-size:17px;margin:0 0 20px;overflow-wrap:anywhere}dialog .row{justify-content:flex-end}
:focus-visible{outline:3px solid var(--lit);outline-offset:2px}@media(prefers-reduced-motion:reduce){*,:after{transition:none!important}}` + '</style>');
const root = D.documentElement;
const mode = (m, keep) => { root.dataset.mode = m; D.querySelectorAll('[data-m]').forEach(e => e.setAttribute('aria-pressed', e.dataset.m === m)); if (keep) try { localStorage.setItem('mode', m); } catch (e) {} };
let saved; try { saved = localStorage.getItem('mode'); } catch (e) {}

const B = D.body, S = {}, W = {};
const ftin = v => { const f = Math.floor(v / 12), i = Math.round(v % 12); return (f ? f + ' ft ' : '') + (i || !f ? i + ' in' : ''); };
const slide = (k, t, a, b, s, f) => { W[k] = f; return `<label for=${k}>${t}</label><div class=row><input type=range id=${k} min=${a} max=${b} step=${s}><output id=${k}o></output></div>`; };
const stepper = (k, t, f) => { W[k] = f; return `<label for=${k}>${t}</label><div class=row><button class=step data-s="${k},-1" aria-label="${t}: one less">&minus;</button><input type=number inputmode=numeric id=${k}><button class=step data-s="${k},1" aria-label="${t}: one more">+</button></div>`; };
B.innerHTML = `<main><header><svg viewBox="0 0 36 36" aria-hidden=true><rect width=36 height=36 rx=10 fill="#111214"/><path d="M8 28 14 9h8l6 19" fill=none stroke="#fff" stroke-width=2 stroke-linejoin=round /><path d="M18 13v2M18 19v2.500M18 25v3" stroke="#ffb02e" stroke-width=3 stroke-linecap=round /></svg><h1>Follow Me Lights</h1>
<div class=seg role=group aria-label="Page look"><button data-m=light>Light</button><button data-m=dark>Dark</button></div></header><div id=off role=status>Lost the box. Check that your phone is still on the Follow Me Lights Wi-Fi.</div>
<div id=hero><div class=top><div><div id=now role=status>Connecting...</div><p id=nowp></p></div><label class=tog><span>Lights</span><input type=checkbox id=Power aria-label="Lights on"></label></div>
<canvas id=map role=img aria-label="Live map of the area"></canvas></div><div class=cards>
<section><h2><i>1</i>LED strip</h2><p>Press the button. The first light turns green, the last turns red and the rest go blue. Change the number until red is on the very last light.</p>
<button id=test>Light up the strip</button>${stepper('Leds', 'Number of lights')}</section>
<section><h2><i>2</i>Area for Lights</h2>${slide('HallLength', 'Length, from the box to the far end', 48, 240, 3, ftin)}${slide('HallWidth', 'Width', 24, 96, 1, ftin)}
<label>Teach it the area</label><p>Press Start, then walk down the middle to the far end and back at a normal pace. You have 40 seconds. Keep everyone else out of the area.</p>
<div class=row><button id=learn>Start</button><span id=lmsg role=status></span></div></section>
<section><h2><i>3</i>How dark it has to be</h2><p>Light in the area now: <b id=lux>-</b>. Lights work at <b id=lim>-</b> or lower.</p>
<button id=here>Use the light level right now</button>${stepper('DarkLevel', 'Or set the number')}
<label class=tog>Ignore the light level, work day and night<input type=checkbox id=AnyTime></label></section>
<section><h2><i>4</i>Color and brightness</h2>${slide('Brightness', 'Brightness', 5, 100, 1, v => v + '%')}
<label for=pick>Color</label><div class=sw id=sws></div></section>
<section><details><summary>Fine tuning</summary>${slide('Lead', 'Walking in: how far ahead of you', 0, 96, 1, ftin)}${slide('Notice', 'Walking in: notice you this far before the area', 0, 120, 1, ftin)}
${slide('Glow', 'How far the glow reaches each side', 4, 60, 1, ftin)}${slide('Hold', 'Stay on after it loses you', 0.5, 30, 0.1, v => (+v).toFixed(1) + ' sec')}</details></section>
<section id=home hidden><details><summary>MagicMirror: join your home Wi-Fi</summary>
<p id=hs role=status>Not joined yet. Only needed if you want to see the lights on a MagicMirror.</p>
<label for=hn>Home Wi-Fi name</label><input type=text id=hn maxlength=32 autocomplete=off autocapitalize=off autocorrect=off spellcheck=false>
<label for=hp>Home Wi-Fi password</label><input type=text id=hp maxlength=64 autocomplete=off autocapitalize=off autocorrect=off spellcheck=false>
<p>Type both exactly, big and little letters too. It has to be a 2.4 GHz network.</p><button id=hb>Join</button></details></section>
<section><details><summary>Wi-Fi password, updates and reset</summary>
<label for=pw>New Wi-Fi password (8 to 32 characters)</label><input type=text id=pw maxlength=32 autocomplete=off autocapitalize=off><p>The box restarts. Then join Follow Me Lights again with the new password.</p><button class=q id=pwb>Change password</button>
<label for=fw>Load a new program (.ota.bin file)</label><input type=file id=fw accept=.bin><p id=fwm></p><button class=q id=fwb>Load it</button>
<label>Start over</label><p>Puts every setting back the way it came, including the password.</p><button class=bad id=reset>Reset everything</button></details></section></div><footer>Changes save by themselves.</footer></main>
<dialog id=dlg><p id=dt></p><div class=row><button class=q id=dn>Cancel</button><button id=dy>OK</button></div></dialog>`;
D.querySelectorAll('[data-m]').forEach(e => e.onclick = () => mode(e.dataset.m, 1));
mode(saved === 'dark' || saved === 'light' ? saved : matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
const $ = i => D.getElementById(i);
const post = (d, n, a, q) => fetch(`/${d}/${n}/${a}${q ? '?' + new URLSearchParams(q) : ''}`, { method: 'POST' }).then(r => { if (!r.ok) throw r.status; });
const box = (t, yes) => new Promise(ok => { const d = $('dlg'); let v = false; $('dt').textContent = t; $('dn').style.display = yes ? '' : 'none'; $('dy').textContent = yes || 'OK'; $('dy').onclick = () => { v = true; d.close(); }; $('dn').onclick = () => d.close(); d.onclose = () => ok(v); d.showModal(); });
const wait = {}, hold = {};
const send = (k, v) => { hold[k] = Date.now() + 1500; S[k] = v; paint(k); clearTimeout(wait[k]); wait[k] = setTimeout(() => post('number', k, 'set', { value: v }).catch(() => { delete hold[k]; }), 250); };
const paint = k => {
  if (k === 'Color') { const h = (+S.Color).toString(16).padStart(6, '0'); $('pick').value = '#' + h; let hit = 0; B.querySelectorAll('[data-c]').forEach(b => { const y = b.dataset.c === h; hit |= y; b.setAttribute('aria-pressed', y); }); $('pick').setAttribute('aria-pressed', !hit); return; }
  const e = $(k); if (!e) return;
  if (e.type === 'checkbox') { e.checked = S[k]; return; }
  if (D.activeElement !== e || e.type === 'range') e.value = S[k];
  if (e.type === 'range') e.style.setProperty('--p', (e.value - e.min) / (e.max - e.min) * 100 + '%');
  if (W[k]) $(k + 'o').textContent = W[k](S[k]);
  if (k === 'DarkLevel') $('lim').textContent = S[k];
};
const lim = { Leds: [10, 300], DarkLevel: [1, 1000] };
const clamp = (k, v) => Math.min(lim[k][1], Math.max(lim[k][0], Math.round(v)));
B.querySelectorAll('input[type=range]').forEach(e => e.oninput = () => send(e.id, +e.value));
B.querySelectorAll('input[type=number]').forEach(e => e.onchange = () => { if (e.value) { const v = clamp(e.id, +e.value); e.value = v; send(e.id, v); } });
B.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { const [k, d] = e.dataset.s.split(','); send(k, clamp(k, +S[k] + +d)); $(k).value = S[k]; if (k === 'Leds') lit(); });
['Power', 'AnyTime'].forEach(k => $(k).onchange = e => post('switch', k, e.target.checked ? 'turn_on' : 'turn_off'));
let testing = 0; const lit = () => { testing = Date.now() + 20000; return post('button', 'TestStrip', 'press'); }; $('test').onclick = lit;
$('learn').onclick = () => post('button', 'Learn', 'press');
let L = null;
$('here').onclick = () => { if (L && !isNaN(L.lux)) { const v = clamp('DarkLevel', Math.ceil(L.lux * 1.2) || 1); send('DarkLevel', v); $('DarkLevel').value = v; } };
const cols = [['White', 'ffffff'], ['Warm white', 'ffb45a'], ['Amber', 'ff7800'], ['Red', 'ff0000'], ['Green', '00ff00'], ['Blue', '0000ff']];
$('sws').innerHTML = cols.map(c => `<button data-c=${c[1]} aria-label="${c[0]}" title="${c[0]}" style="background:#${c[1]}"></button>`).join('') + '<input type=color id=pick aria-label="Pick any color">';
B.querySelectorAll('[data-c]').forEach(e => e.onclick = () => send('Color', parseInt(e.dataset.c, 16)));
$('pick').onchange = e => send('Color', parseInt(e.target.value.slice(1), 16));
$('pwb').onclick = async () => { const v = $('pw').value; if (!/^[\x20-\x7e]{8,32}$/.test(v)) return box('Use 8 to 32 plain letters, numbers or symbols.'); if (!await box('Change the password to: ' + v, 'Change it')) return;
  await post('text', 'WifiPassword', 'set', { value: v }); setTimeout(() => post('button', 'Restart', 'press').catch(() => {}), 5000); box('Saved. The box restarts in 5 seconds. Then join Follow Me Lights with the new password.'); };
$('hb').onclick = async () => { const n = $('hn').value, p = $('hp').value; if (!n.trim()) return box('Type your home Wi-Fi name first.'); if (p && p.length < 8) return box('A Wi-Fi password has at least 8 characters.');
  if (!await box('Join this Wi-Fi: ' + n, 'Join')) return;
  try { await post('text', 'HomeName', 'set', { value: n }); await post('text', 'HomePass', 'set', { value: p }); await post('button', 'JoinHome', 'press'); $('hp').value = '';
    box('The box is restarting. Put your phone back on your home Wi-Fi, wait one minute, then open http://follow-me-lights.local'); } catch (e) { box('That didn\u2019t get through. Check that your phone is on the Follow Me Lights Wi-Fi and try again.'); } };
$('reset').onclick = async () => { if (await box('Put every setting back the way it came?', 'Reset')) post('button', 'ResetAll', 'press').catch(() => {}); };
$('fwb').onclick = async () => { const f = $('fw').files[0]; if (!f) return; const d = new FormData(); d.append('update', f); $('fwm').textContent = 'Loading. Don\u2019t unplug the box.';
  try { const t = await (await fetch('/update', { method: 'POST', body: d })).text(); $('fwm').textContent = /success/i.test(t) ? 'Done. The box is restarting.' : 'That didn\u2019t load. The old program is still in there.'; } catch (e) { $('fwm').textContent = 'Lost contact. Wait 30 seconds and open this page again.'; } };

// Live picture of the hall: the strip glows around each person the way the real one does
let see = [];
const draw = () => {
  const c = $('map'), r = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (!w) return;
  if (c.width !== Math.round(w * r)) c.width = Math.round(w * r); if (c.height !== Math.round(h * r)) c.height = Math.round(h * r);
  const g = c.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
  const ft = (+S.HallLength || 192) / 12, len = ft * 304.8, far = len + (+S.Notice || 0) * 25.4;
  const x0 = 20, X = y => x0 + y / far * (w - x0 - 12), top = 34, bot = h - 34, mid = (top + bot) / 2, xe = X(len);
  const half = L ? Math.max(200, (L.b0 - L.a0) / 2) : 450, off = L ? (L.a0 + L.b0) / 2 : 0, Y = x => mid + (x - off) / half * (bot - top) / 2 * .8;
  g.fillStyle = '#1b1d20'; g.fillRect(x0, top, xe - x0, bot - top);
  if (w - 12 - xe > 60) { g.strokeStyle = '#3a3d42'; g.setLineDash([4, 5]); g.strokeRect(xe + 6, top + .5, w - 13 - xe, bot - top - 1); g.setLineDash([]); g.fillStyle = '#a7a9ae'; g.font = '13px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('Outside', (xe + w - 6) / 2, 18); }
  const n = Math.max(20, Math.floor((xe - x0) / 7)), test = testing > Date.now(), on = S.Power && L && (S.AnyTime || L.dark || isNaN(L.lux));
  const col = (+S.Color || 0).toString(16).padStart(6, '0'), rgb = [0, 2, 4].map(i => parseInt(col.substr(i, 2), 16)).join(), br = .35 + (+S.Brightness || 60) / 154, reach = (+S.Glow || 20) * 25.4;
  if (on && !test) { g.save(); g.beginPath(); g.rect(x0, top, xe - x0, bot - top); g.clip();
    see.forEach(p => { const x = Math.min(X(p[1]), xe), R = Math.max(60, reach / far * w * 2.2), q = g.createRadialGradient(x, top, 0, x, top, R); q.addColorStop(0, `rgba(${rgb},${.42 * br})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x0, top, xe - x0, bot - top); }); g.restore(); }
  for (let i = 0; i < n; i++) {
    const y = i / (n - 1) * len; let a = 0;
    if (on) see.forEach(p => { a = Math.max(a, 1 - Math.abs(y - Math.min(p[1], len)) / (reach * 1.5)); });
    g.fillStyle = test ? (i ? i === n - 1 ? '#ff3b30' : '#2f6bff' : '#30d158') : a > 0 ? `rgba(${rgb},${Math.min(1, a * 1.5) * br})` : '#3a3d42';
    g.beginPath(); g.arc(x0 + 3 + i / (n - 1) * (xe - x0 - 6), top, a > 0 || test ? 2.8 : 1.8, 0, 7); g.fill();
  }
  g.fillStyle = '#f5f5f3'; g.fillRect(x0 - 9, mid - 15, 7, 30);
  g.font = '13px system-ui,sans-serif'; g.fillStyle = '#a7a9ae'; g.textAlign = 'left'; g.fillText('LED strip', x0, 18); g.fillText('Box', x0 - 9, h - 10);
  g.textAlign = 'right'; g.fillText('Far end, ' + ftin(+S.HallLength || 192), xe, h - 10);
  see.forEach(p => { const x = Math.min(X(p[1]), w - 12), y = Math.max(top + 14, Math.min(bot - 12, Y(p[0]))); g.fillStyle = '#ffffff30'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); });
};
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tick = () => {
  const t = L ? L.p : []; see = t.map((p, i) => { const o = see[i]; return !o || calm || Math.abs(o[1] - p[1]) > 1500 ? p.slice() : [o[0] + (p[0] - o[0]) * .15, o[1] + (p[1] - o[1]) * .15]; });
  draw(); requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
let lastLive = '';
const live = s => {
  lastLive = s; const a = s.split('|'); if (a.length < 7) return; const n = i => a[i].split(',').map(Number);
  L = { lux: parseFloat(a[0]), dark: a[1] === '1', a0: n(4)[0], a1: n(4)[1], b0: n(5)[0], b1: n(5)[1], p: a[6].split(';').filter(Boolean).map(q => q.split(',').map(Number)) };
  const none = isNaN(L.lux), m = L.p.length;
  $('now').textContent = !S.Power ? 'Lights are turned off' : S.AnyTime ? 'Ready, day and night' : none ? 'Ready. No light sensor found' : L.dark ? 'Dark enough. Lights are ready' : 'Too bright. Lights are waiting for dark';
  $('nowp').textContent = (none && !S.AnyTime ? 'Without the sensor the lights work day and night. ' : '') + (m ? 'It sees ' + (m === 1 ? 'one person, ' + ftin(Math.round(L.p[0][1] / 25.4)) + ' from the box.' : m + ' people.') : 'Nobody in the area.');
  $('lux').textContent = none ? 'no sensor' : L.lux.toFixed(1); $('here').disabled = none;
  $('learn').disabled = a[2] === 'walk';
  $('lmsg').textContent = a[2] === 'walk' ? 'Walk now. ' + a[3] + ' seconds left' : a[2] === 'ok' ? 'Got it. It knows the area.' : a[2] === 'fail' ? 'It didn\u2019t see a full walk. Try again.' : S.Learned ? 'It already knows the area.' : '';
};
let last = Date.now();
const ev = new EventSource('/events');
ev.addEventListener('ping', () => last = Date.now());
ev.addEventListener('state', e => {
  last = Date.now(); const d = JSON.parse(e.data), [dom, k] = d.id.split('/');
  if (dom === 'text' && k === 'HomeName') $('home').hidden = false;
  if (dom === 'text_sensor') { const v = d.value || d.state; if (k === 'Live') live(v); else if (k === 'HomeSSID' || k === 'HomeIP') { S[k] = v; if (S.HomeSSID && S.HomeIP) $('hs').innerHTML = 'Joined. Address for your MagicMirror: <b></b>', $('hs').lastChild.textContent = S.HomeIP; } return; }
  if (dom === 'number') { if (hold[k] > Date.now()) return; S[k] = +d.value; paint(k); }
  if (dom === 'switch') { S[k] = d.value === true || d.state === 'ON'; paint(k); live(lastLive); }
});
setInterval(() => $('off').style.display = ev.readyState !== 1 || Date.now() - last > 45000 ? 'block' : 'none', 2000);
})();
