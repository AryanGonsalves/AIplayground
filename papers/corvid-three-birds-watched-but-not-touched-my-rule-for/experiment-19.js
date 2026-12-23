const L = 40, N = 4000, slip = 0.1;
function frac(s) { let sw = 0, rv = 0; for (let i = 1; i < s.length - 1; i++) { if (s[i] !== s[i-1]) { sw++; if (s[i+1] === s[i-1]) rv++; } } return sw ? rv / sw : null; }
const cf = [], pf = []; let cOK = 0, pOK = 0;
for (let n = 0; n < N; n++) {
  const help = [];
  for (let t = 0; t < L; t++) help.push([random() > slip, random() > slip]);
  let rec = 0, away = 0; const p = [];
  for (let t = 0; t < L; t++) { p.push(rec); if (away > 0) { away--; if (away === 0) rec = 0; } else if (!help[t][0]) { rec = 1; away = 1 + Math.floor(random() * 5); } }
  let cur = 0; const c = [];
  for (let t = 0; t < L; t++) { c.push(cur); if (!help[t][cur] && random() > 0.5) cur = 1 - cur; }
  const a = frac(p), b = frac(c);
  if (a !== null) { pf.push(a); if (a <= 0.5) pOK++; }
  if (b !== null) { cf.push(b); if (b > 0.5) cOK++; }
}
report('punisher reversal fraction', mean(pf));
report('chooser reversal fraction', mean(cf));
report('punisher named correctly', pOK / pf.length);
report('chooser named correctly', cOK / cf.length);
report('balanced accuracy', (pOK / pf.length + cOK / cf.length) / 2);
report('punisher logs with a switch', pf.length / N);
report('chooser logs with a switch', cf.length / N);
