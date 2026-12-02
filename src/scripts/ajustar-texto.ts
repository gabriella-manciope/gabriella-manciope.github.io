/**
 * Faz cada elemento com data-ajustar ocupar exatamente a largura do
 * elemento [data-ajustar-area] que o contém, mudando o tamanho da fonte.
 * Usado no nome gigante da home. Refaz a conta quando a tela muda de largura
 * e quando a fonte termina de carregar.
 */
export function ajustarTextos() {
  const areas = Array.from(document.querySelectorAll<HTMLElement>('[data-ajustar-area]'));
  if (!areas.length) return;

  const ajustar = () => {
    for (const area of areas) {
      const estilo = getComputedStyle(area);
      const largura = area.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
      area.querySelectorAll<HTMLElement>('[data-ajustar]').forEach((el) => {
        if (!el.getClientRects().length) return; // variante escondida nesta largura de tela
        el.style.fontSize = '100px';
        const natural = el.getBoundingClientRect().width;
        if (natural > 0) el.style.fontSize = `${Math.floor((100 * largura * 100) / natural) / 100}px`;
      });
    }
  };

  ajustar();
  document.fonts?.ready.then(ajustar);

  let ultimaLargura = 0;
  new ResizeObserver(([entrada]) => {
    const largura = Math.round(entrada.contentRect.width);
    if (largura === ultimaLargura) return;
    ultimaLargura = largura;
    ajustar();
  }).observe(areas[0]);
}
