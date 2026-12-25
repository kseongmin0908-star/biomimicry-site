/* 자연의 원칙 */
(function () {
  'use strict';
  var N = window.NATURE;

  document.getElementById('wisdom').innerHTML = N.wisdom.map(function (w) {
    return '<article id="' + w.id + '"><h3>' + N.esc(w.title) + '</h3>' +
      '<p class="src">' + N.esc(w.source) + '</p><p>' + N.esc(w.text) + '</p></article>';
  }).join('');

  document.getElementById('principles').innerHTML = N.principles.map(function (p) {
    var cs = N.casesWithPrinciple(p.id);
    var ex = cs.length
      ? '이 원칙이 보이는 사례: ' + cs.map(function (c) {
          return '<a href="' + N.caseUrl(c.id) + '#evaluate">' + N.esc(c.organism) + '</a>';
        }).join(', ')
      : '<span class="muted">이 원칙을 보여 줄 사례를 모으고 있어요.</span>';
    return '<li id="' + p.id + '"><h3>' + N.esc(p.name) + '</h3><p>' + N.esc(p.text) + '</p><p class="ex">' + ex + '</p></li>';
  }).join('');

  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
