/**
 * Gravamen especial sobre premios de loterías (Ley 35/2006 del IRPF,
 * disposición adicional 33ª). Valores vigentes en 2026:
 *   - Exentos los primeros 40.000 € de cada décimo, fracción o apuesta.
 *   - El resto tributa al 20 %. SELAE lo retiene al pagar el premio.
 *
 * Si juegas una participación (parte de un décimo o una apuesta
 * compartida), la exención se reparte en la misma proporción.
 */

export const EXEMPT_AMOUNT = 40_000;
export const TAX_RATE = 0.2;

/**
 * @param {number} grossPrize  Premio bruto de tu décimo/apuesta (€).
 * @param {object} [opts]
 * @param {number} [opts.share=1]  Fracción que te corresponde (0-1).
 * @returns {{ gross:number, exempt:number, taxable:number, tax:number, net:number }}
 */
export function lotteryTax(grossPrize, { share = 1 } = {}) {
  if (!(grossPrize >= 0)) throw new RangeError('El premio debe ser un número ≥ 0');
  if (!(share > 0 && share <= 1)) throw new RangeError('share debe estar entre 0 y 1');

  const gross = grossPrize * share;
  const exempt = Math.min(gross, EXEMPT_AMOUNT * share);
  const taxable = gross - exempt;
  const tax = round2(taxable * TAX_RATE);
  return { gross: round2(gross), exempt: round2(exempt), taxable: round2(taxable), tax, net: round2(gross - tax) };
}

const round2 = (n) => Math.round(n * 100) / 100;
