/**
 * Cursor próprio: um ponto azul colado no mouse, sem suavização,
 * para não ficar atrasado em relação ao movimento da mão.
 * Vira um anel sobre links e botões, e um círculo com texto sobre
 * elementos com data-cursor="Texto". Some sobre campos de texto.
 * Não aparece em telas de toque.
 */
export function iniciarCursor(_reduzir: boolean) {
  if (!matchMedia('(pointer: fine)').matches) return;
  const el = document.querySelector<HTMLElement>('.cursor');
  const rotulo = el?.querySelector<HTMLElement>('.cursor__rotulo');
  if (!el || !rotulo) return;

  document.documentElement.classList.add('tem-cursor');

  // pointerrawupdate chega antes do pointermove e sem agrupar eventos, quando o navegador oferece.
  const evento = 'onpointerrawupdate' in window ? 'pointerrawupdate' : 'pointermove';
  window.addEventListener(
    evento as 'pointermove',
    (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!el.classList.contains('visivel')) el.classList.add('visivel');
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => el.classList.remove('visivel'));

  document.addEventListener('pointerover', (e) => {
    const alvo = (e.target as Element | null)?.closest<HTMLElement>(
      '[data-cursor], input, textarea, select, a, button, label',
    );
    if (!alvo) {
      el.dataset.estado = '';
    } else if (alvo.dataset.cursor) {
      rotulo.textContent = alvo.dataset.cursor;
      el.dataset.estado = 'rotulo';
    } else if (alvo.matches('input, textarea, select')) {
      el.dataset.estado = 'texto';
    } else {
      el.dataset.estado = 'link';
    }
  });
}
