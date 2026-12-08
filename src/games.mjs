import { binom, hypergeometric } from './combinatorics.mjs';

/**
 * Definición de cada juego y cálculo exacto de probabilidades por categoría.
 * Cada categoría devuelve { category, favorable, total } (BigInt).
 */

/** Juegos tipo 5 números + 2 estrellas/euronúmeros (Euromillones, Eurojackpot). */
function fivePlusTwo(mainPool, starPool, categories) {
  const totalMain = binom(mainPool, 5);
  const totalStars = binom(starPool, 2);
  return categories.map(([m, s]) => {
    const main = hypergeometric(mainPool, 5, 5, m);
    const stars = hypergeometric(starPool, 2, 2, s);
    return {
      category: `${m} + ${s}`,
      favorable: main.favorable * stars.favorable,
      total: totalMain * totalStars,
    };
  });
}

export const GAMES = {
  euromillones: {
    name: 'Euromillones',
    rules: '5 números del 1 al 50 + 2 estrellas del 1 al 12',
    odds: () =>
      fivePlusTwo(50, 12, [
        [5, 2], [5, 1], [5, 0], [4, 2], [4, 1], [3, 2], [4, 0],
        [2, 2], [3, 1], [3, 0], [1, 2], [2, 1], [2, 0],
      ]),
  },

  eurojackpot: {
    name: 'Eurojackpot',
    rules: '5 números del 1 al 50 + 2 euronúmeros del 1 al 12',
    odds: () =>
      fivePlusTwo(50, 12, [
        [5, 2], [5, 1], [5, 0], [4, 2], [4, 1], [3, 2],
        [4, 0], [2, 2], [3, 1], [3, 0], [1, 2], [2, 1],
      ]),
  },

  primitiva: {
    name: 'La Primitiva',
    rules: '6 números del 1 al 49 + complementario + reintegro (0-9)',
    odds: () => sixOf49({ withReintegroJackpot: true }),
  },

  bonoloto: {
    name: 'Bonoloto',
    rules: '6 números del 1 al 49 + complementario + reintegro (0-9)',
    odds: () => sixOf49({ withReintegroJackpot: false }),
  },

  eurodreams: {
    name: 'EuroDreams',
    rules: '6 números del 1 al 40 + 1 sueño del 1 al 5',
    odds: () => {
      const total = binom(40, 6) * 5n;
      const hits = (k) => hypergeometric(40, 6, 6, k).favorable;
      return [
        { category: '6 + 1', favorable: hits(6) * 1n, total },
        { category: '6 + 0', favorable: hits(6) * 4n, total },
        ...[5, 4, 3, 2].map((k) => ({
          category: `${k}`,
          favorable: hits(k) * 5n, // el sueño no influye
          total,
        })),
      ];
    },
  },
};

/**
 * 6/49 con complementario: el complementario se extrae de las 43 bolas
 * restantes, así que "5 + C" exige que tu sexto número sea justo esa bola.
 */
function sixOf49({ withReintegroJackpot }) {
  const total = binom(49, 6);
  const rows = [];
  if (withReintegroJackpot) {
    rows.push({ category: '6 + R', favorable: 1n, total: total * 10n });
  }
  rows.push(
    { category: '6', favorable: 1n, total },
    { category: '5 + C', favorable: binom(6, 5) * 1n, total },
    { category: '5', favorable: binom(6, 5) * 42n, total },
    { category: '4', favorable: binom(6, 4) * binom(43, 2), total },
    { category: '3', favorable: binom(6, 3) * binom(43, 3), total },
    { category: 'Reintegro', favorable: 1n, total: 10n },
  );
  return rows;
}

/** Probabilidad de ganar algún premio (excluye reintegro). */
export function anyPrizeOdds(gameKey) {
  const rows = GAMES[gameKey].odds().filter((r) => !/Reintegro|\+ R/.test(r.category));
  const p = rows.reduce((acc, r) => acc + Number(r.favorable) / Number(r.total), 0);
  return 1 / p;
}
