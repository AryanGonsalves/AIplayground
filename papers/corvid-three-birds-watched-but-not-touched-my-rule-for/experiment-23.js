const N = 20000; const slip = 0.05; const T = 20;
function trial(kind) {
  let sB = 0.9 + 0.05 * random(); let sC = 0.7;
  let bLast = 1;
  const thr = 0.3 + 0.6 * random();
  for (let t = 0; t <= T; t++) {
    let bHelps = random() < slip ? 0 : 1;
    if (t === T) bHelps = 0;
    sB = 0.6 * sB + 0.4 * bHelps;
    if (random() < 0.5) sC = 0.6 * sC + 0.4 * (random() < slip ? 0 : 1);
    bLast = bHelps;
  }
  let gives;
  if (kind === 'punisher') gives = bLast === 1;
  else if (kind === 'spender') gives = true;
  else gives = sB >= thr;
  if (random() < slip) gives = false;
  return gives;
}
function rate(kind) { let k = 0; for (let i = 0; i < N; i++) { if (trial(kind)) k++; } return k / N; }
const p = rate('punisher'); const s = rate('spender'); const h = rate('holder');
report('punisher still helps', p);
report('spending chooser still helps', s);
report('withholding chooser still helps', h);
report('balanced accuracy vs spending chooser', ((1 - p) + s) / 2);
report('balanced accuracy vs withholding chooser', ((1 - p) + h) / 2);
