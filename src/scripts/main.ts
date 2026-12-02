import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { iniciarCursor } from './cursor';
import { animarEntrada } from './entrada';
import { ajustarTextos } from './ajustar-texto';

export const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduzirMovimento) {
  // Rolagem suave; links com # rolam até a seção.
  new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
}

ajustarTextos();
iniciarCursor(reduzirMovimento);
animarEntrada(reduzirMovimento);
