/* Preferência local dos portais. Este arquivo carrega antes do CSS. */
(function () {
  'use strict';

  const raiz = document.documentElement;
  const temaDoSistema = window.matchMedia('(prefers-color-scheme: dark)');
  let controles;
  let status;

  function preferenciaSalva() {
    try {
      const salva = localStorage.getItem('theme');
      return ['light', 'dark', 'system'].includes(salva) ? salva : 'dark';
    } catch {
      return 'dark';
    }
  }

  let preferencia = preferenciaSalva();

  function aplicar(recarregarGraficos) {
    const tema = preferencia === 'system'
      ? (temaDoSistema.matches ? 'dark' : 'light')
      : preferencia;
    const mudou = tema !== raiz.dataset.theme;
    const graficos = mudou ? document.querySelectorAll('.js-plotly-plot') : [];

    if (recarregarGraficos && graficos.length) {
      // Cada gráfico calcula cores, legendas e rótulos a partir do tema ao renderizar.
      window.location.reload();
      return;
    }

    raiz.dataset.theme = tema;
    raiz.dataset.bsTheme = tema;

    if (mudou && window.NEXO?.definirPaleta) {
      if (!graficos.length) {
        window.NEXO.definirPaleta(tema);
      } else {
        // Quando o armazenamento é bloqueado, preserve o contraste da paleta já desenhada.
        graficos.forEach(function (grafico) {
          grafico.dataset.temaDoGrafico = window.NEXO.tema;
          grafico.classList.toggle('tema-grafico-fixo', tema !== window.NEXO.tema);
        });
      }
    }

    if (controles) {
      controles.querySelectorAll('input[name="aparencia"]').forEach(function (opcao) {
        opcao.checked = opcao.value === preferencia;
      });
    }
  }

  aplicar(false);

  document.addEventListener('DOMContentLoaded', function () {
    controles = document.querySelector('[data-aparencia]');
    if (!controles) return;

    status = controles.querySelector('[data-aparencia-status]');
    controles.disabled = false;
    aplicar(false);

    controles.addEventListener('change', function (evento) {
      if (evento.target.name !== 'aparencia') return;
      preferencia = evento.target.value;
      let gravada = true;
      try {
        localStorage.setItem('theme', preferencia);
      } catch {
        gravada = false;
      }
      status.hidden = gravada;
      aplicar(gravada);
    });
  });

  window.addEventListener('storage', function (evento) {
    if (evento.key !== 'theme' && evento.key !== null) return;
    preferencia = preferenciaSalva();
    aplicar(true);
  });

  window.addEventListener('pageshow', function (evento) {
    if (!evento.persisted) return;
    preferencia = preferenciaSalva();
    aplicar(true);
  });

  temaDoSistema.addEventListener('change', function () {
    if (preferencia === 'system') aplicar(preferenciaSalva() === 'system');
  });
})();
