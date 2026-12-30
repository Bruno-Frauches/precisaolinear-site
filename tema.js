// Roda no <head>, antes de a página aparecer: sem piscar.
(function () {
  var raiz = document.documentElement;
  function guardado() { try { return localStorage.getItem('tema'); } catch (e) { return null; } }
  function aplicar(tema) {
    if (tema === 'claro' || tema === 'escuro') raiz.dataset.tema = tema; else delete raiz.dataset.tema;
  }
  aplicar(guardado());
  document.addEventListener('DOMContentLoaded', function () {
    var seletor = document.getElementById('tema');
    if (!seletor) return;
    seletor.value = guardado() || 'automatico';
    seletor.addEventListener('change', function () {
      try { localStorage.setItem('tema', seletor.value); } catch (e) { /* sem armazenamento, vale só nesta visita */ }
      aplicar(seletor.value);
    });
  });
})();
