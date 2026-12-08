# lottery-math-es

Probabilidades **exactas** y cálculo del **impuesto de Hacienda** para las loterías que se juegan en España: Euromillones, Eurojackpot, La Primitiva, Bonoloto y EuroDreams.

Es la misma lógica que usan las calculadoras de **[Eurodraws](https://eurodraws.com)**:

- [Calculadora de probabilidades de Euromillones](https://eurodraws.com/euromillones/probabilidades)
- [Simulador de impuestos de Hacienda](https://eurodraws.com/euromillones/impuestos)
- [Comprobador de boletos de La Primitiva](https://eurodraws.com/primitiva/comprobar)
- [Generador de combinaciones de Bonoloto](https://eurodraws.com/bonoloto/generador)

Sin dependencias. Usa `BigInt` para que la combinatoria sea exacta.

## Instalación

```bash
git clone https://github.com/eurodraws/lottery-math-es.git
cd lottery-math-es && npm test
```

## Uso

```js
import { GAMES, oneIn, anyPrizeOdds, lotteryTax } from './src/index.mjs';

// Probabilidades por categoría
for (const r of GAMES.euromillones.odds()) {
  console.log(r.category, '→ 1 entre', Math.round(oneIn(r.favorable, r.total)));
}
// 5 + 2 → 1 entre 139838160 …

anyPrizeOdds('euromillones'); // ≈ 13 → ganas algún premio en 1 de cada 13 apuestas

// Impuesto sobre un décimo premiado con El Gordo (400.000 €)
lotteryTax(400_000);
// { gross: 400000, exempt: 40000, taxable: 360000, tax: 72000, net: 328000 }

// Participación del 25 % (la exención también se reparte)
lotteryTax(400_000, { share: 0.25 }); // tax: 18000, net: 82000
```

## Probabilidades (1 entre…)

| Juego | Premio máximo | Algún premio |
| :--- | ---: | ---: |
| Euromillones (5/50 + 2/12) | 139.838.160 | 13 |
| Eurojackpot (5/50 + 2/12) | 139.838.160 | 32 |
| La Primitiva (6/49 + reintegro) | 139.838.160 (6 + R) | 54 |
| Bonoloto (6/49) | 13.983.816 | 54 |
| EuroDreams (6/40 + 1/5) | 19.191.900 | 4,7 |

### Cómo se calcula

Cada categoría es una **distribución hipergeométrica**: tienes que acertar `k` de las `n` bolas extraídas y fallar el resto.

$$P(k) = \frac{\binom{n}{k}\binom{N-n}{p-k}}{\binom{N}{p}}$$

En los juegos con dos bombos (estrellas, euronúmeros) se multiplican las probabilidades de cada bombo. En La Primitiva y Bonoloto, el complementario sale de las 43 bolas restantes. Por eso, para hacer **5 + C** tu sexto número tiene que ser justo esa bola: 6 casos favorables entre 13.983.816.

## Impuestos en España (2026)

Gravamen especial sobre los premios de loterías (disposición adicional 33ª de la Ley 35/2006 del IRPF):

- **Exentos los primeros 40.000 €** por décimo o apuesta.
- El resto paga un **20 %**, que SELAE retiene al pagarte el premio.
- En las participaciones, la exención se reparte en la misma proporción que el premio.

> Esto es informativo y no sustituye a un asesor fiscal.

## Licencia

MIT © [Eurodraws](https://eurodraws.com)
