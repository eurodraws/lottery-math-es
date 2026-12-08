/**
 * Combinatoria básica con BigInt para evitar errores de redondeo.
 */

/** Coeficiente binomial C(n, k) exacto (BigInt). */
export function binom(n, k) {
  if (k < 0 || k > n) return 0n;
  k = Math.min(k, n - k);
  let r = 1n;
  for (let i = 1; i <= k; i++) {
    r = (r * BigInt(n - k + i)) / BigInt(i);
  }
  return r;
}

/**
 * Probabilidad hipergeométrica: acertar exactamente `hits` de `drawn`
 * bolas extraídas de un bombo de `pool`, jugando `picked` números.
 * Devuelve { favorable, total } como BigInt.
 */
export function hypergeometric(pool, drawn, picked, hits) {
  return {
    favorable: binom(drawn, hits) * binom(pool - drawn, picked - hits),
    total: binom(pool, picked),
  };
}

/** Convierte una fracción BigInt en "1 entre N" redondeado. */
export function oneIn(favorable, total) {
  if (favorable === 0n) return Infinity;
  return Number(total) / Number(favorable);
}
