/* 기능별 사례 */
(function () {
  'use strict';
  var N = window.NATURE;

  document.getElementById('jump').innerHTML = N.functions.map(function (f) {
    return '<li><a href="#' + f.id + '">' + N.esc(f.name) + '</a></li>';
  }).join('');

  function item(c) {
    if (N.isReady(c)) {
      return '<li class="citem"><a href="' + N.caseUrl(c.id) + '">' +
        N.photo(c.observe.photo, 'photo--small') +
        '<h3>' + N.esc(c.organism) + '</h3>' +
        '<p>' + N.esc(c.question) + '</p>' +
        '<span class="citem__group">' + N.esc(c.group) + '</span></a></li>';
    }
    return '<li class="citem citem--draft">' +
      '<span class="badge badge--draft">준비 중</span>' +
      '<h3>' + N.esc(c.organism) + '</h3>' +
      '<p>' + N.esc(c.question) + '</p>' +
      '<p>' + N.esc(c.teaser) + '</p>' +
      '<span class="citem__group">' + N.esc(c.group) + '</span></li>';
  }

  document.getElementById('fsections').innerHTML = N.functions.map(function (f) {
    var cs = N.casesFor(f.id);
    return '<section class="fsection" id="' + f.id + '" aria-labelledby="h-' + f.id + '">' +
      '<p class="fsection__name">' + N.esc(f.name) + '</p>' +
      '<h2 id="h-' + f.id + '">' + N.esc(f.question) + '</h2>' +
      '<p>' + N.esc(f.short) + '</p>' +
      '<ul class="clist">' + cs.map(item).join('') + '</ul></section>';
  }).join('');

  // 다른 페이지에서 #기능 으로 들어왔을 때, 내용이 그려진 뒤 그 자리로 이동
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
