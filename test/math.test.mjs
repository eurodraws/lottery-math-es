import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binom, oneIn, GAMES, lotteryTax } from '../src/index.mjs';

const odds = (g, cat) => {
  const r = GAMES[g].odds().find((x) => x.category === cat);
  return Math.round(oneIn(r.favorable, r.total));
};

test('binomial', () => {
  assert.equal(binom(49, 6), 13_983_816n);
  assert.equal(binom(50, 5), 2_118_760n);
});

test('Euromillones: bote 1 entre 139.838.160', () => {
  assert.equal(odds('euromillones', '5 + 2'), 139_838_160);
  assert.equal(odds('euromillones', '2 + 0'), 22);
});

test('Eurojackpot: bote 1 entre 139.838.160', () => {
  assert.equal(odds('eurojackpot', '5 + 2'), 139_838_160);
});

test('Primitiva: 6 aciertos 1 entre 13.983.816 y 5+C 1 entre 2.330.636', () => {
  assert.equal(odds('primitiva', '6'), 13_983_816);
  assert.equal(odds('primitiva', '5 + C'), 2_330_636);
  assert.equal(odds('primitiva', '6 + R'), 139_838_160);
  assert.equal(odds('primitiva', '3'), 57);
});

test('EuroDreams: 6+1 1 entre 19.191.900', () => {
  assert.equal(odds('eurodreams', '6 + 1'), 19_191_900);
});

test('Impuestos: premios ≤ 40.000 € exentos', () => {
  assert.equal(lotteryTax(40_000).tax, 0);
});

test('Impuestos: El Gordo (400.000 € por décimo) → 328.000 € netos', () => {
  const r = lotteryTax(400_000);
  assert.equal(r.tax, 72_000);
  assert.equal(r.net, 328_000);
});

test('Impuestos: participación del 25 %', () => {
  const r = lotteryTax(400_000, { share: 0.25 });
  assert.equal(r.gross, 100_000);
  assert.equal(r.tax, 18_000);
});
