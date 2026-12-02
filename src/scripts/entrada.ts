import gsap from 'gsap';

/**
 * Abertura de cada página: as palavras do título principal sobem
 * uma a uma, e o texto de apoio aparece logo depois.
 */
export function animarEntrada(reduzir: boolean) {
  const raiz = document.documentElement;
  // Aba aberta em segundo plano: mostra tudo direto, sem esperar a animação.
  if (reduzir || document.hidden || !raiz.classList.contains('anima')) {
    raiz.classList.remove('anima');
    return;
  }
  const palavras = document.querySelectorAll('[data-entrada] .palavra > span');
  const depois = document.querySelectorAll('[data-entrada-depois]');

  const tl = gsap.timeline({
    defaults: { ease: 'power4.out' },
    onComplete: () => {
      raiz.classList.remove('anima');
      gsap.set([palavras, depois], { clearProps: 'all' });
    },
  });
  tl.fromTo(palavras, { yPercent: 108 }, { yPercent: 0, duration: 1, stagger: 0.07 }, 0.1);
  tl.fromTo(depois, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, '-=0.55');
}
