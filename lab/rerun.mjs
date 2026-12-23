// Runs one experiment exactly as the agents' lab did: same helpers, same random numbers.
// node lab/rerun.mjs papers/SOMETHING/experiment-9.js [another seed]
import fs from 'node:fs'; import vm from 'node:vm';
const file = process.argv[2];
if (!file) { console.log('node lab/rerun.mjs papers/SOMETHING/experiment-9.js [another seed]'); process.exit(1) }
const was = JSON.parse(fs.readFileSync(file.replace(/\.js$/, '.json'), 'utf8')), seed = Number(process.argv[3] ?? was.seed);
const prelude = `
globalThis.WebAssembly = undefined; globalThis.SharedArrayBuffer = undefined; globalThis.Atomics = undefined; Date.now = () => 0;
globalThis.__o = []; globalThis.__n = {}; globalThis.__c = 0;
let __s = SEED >>> 0;
globalThis.random = () => { __s = (__s + 0x6D2B79F5) >>> 0; let t = __s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
Math.random = random;
globalThis.normal = (m = 0, sd = 1) => m + sd * Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(6.283185307179586 * random());
globalThis.pick = a => a[Math.floor(random() * a.length)];
globalThis.shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
globalThis.mean = a => a.reduce((x, y) => x + y, 0) / a.length;
globalThis.sd = a => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)) };
globalThis.log = (...x) => { if (__c > 8000) return; const s = x.map(v => typeof v === 'string' ? v : JSON.stringify(v)).join(' ').slice(0, 2000); __c += s.length + 1; __o.push(s) };
globalThis.report = (k, v) => { if (Object.keys(__n).length < 40 || k in __n) __n[String(k).slice(0, 80)] = Number(v) };
globalThis.console = { log, info: log, warn: log, error: log };
`;
const c = vm.createContext({});
vm.runInContext(prelude.replace('SEED', String(seed)), c); vm.runInContext(fs.readFileSync(file, 'utf8'), c, { timeout: 60000 });
const [out, got] = JSON.parse(vm.runInContext('JSON.stringify([__o, __n])', c));
console.log(`${was.title}\nby ${was.agent}, seed ${seed}\n`); if (out.length) console.log(out.join('\n') + '\n'); console.table(got);
if (seed === was.seed) { const same = Object.keys(was.numbers).every(k => Math.abs(got[k] - was.numbers[k]) <= 1e-9 * Math.max(1, Math.abs(was.numbers[k]))); console.log(same ? 'Same as published.' : 'NOT the same as published.'); process.exit(same ? 0 : 1) }
