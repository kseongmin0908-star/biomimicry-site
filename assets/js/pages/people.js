/* 사람과 책 */
(function () {
  'use strict';
  var N = window.NATURE;

  /* ---------- 연표 ---------- */
  // 자연에서 배워 해 본 일의 결과. 이름은 people.js의 attempts[].result와 같아야 해요.
  var RESULTS = [
    { name: '만들어 씀', cls: 'built', text: '실제로 짓거나 만들어 썼어요' },
    { name: '시제품', cls: 'proto', text: '시험용으로 만들어 봤어요' },
    { name: '연구', cls: 'research', text: '실험하고 연구했어요' },
    { name: '계획만', cls: 'plan', text: '설계나 계획으로 끝났어요' },
    { name: '실패', cls: 'fail', text: '해 봤지만 잘되지 않았어요' },
    { name: '생각', cls: 'idea', text: '생각이나 책으로 남겼어요' }
  ];
  function result(name) {
    var cls = 'idea';
    RESULTS.forEach(function (r) { if (r.name === name) cls = r.cls; });
    return '<span class="result result--' + cls + '">' + N.esc(name) + '</span>';
  }
  var ARROW = '<svg class="tries__to" viewBox="0 0 26 10" width="26" height="10" aria-hidden="true">' +
    '<path d="M1 5 H23 M18 1 L24 5 L18 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function tries(p) {
    var list = (p.attempts || []).slice().sort(function (a, b) { return a.year - b.year; });
    if (!list.length) return '';
    return '<div class="tries"><h4 class="tries__title">자연에서 배워 해 본 일</h4><ol class="tries__list">' +
      list.map(function (t) {
        var cs = (t.cases || []).map(N.caseById).filter(N.isReady);
        return '<li>' +
          '<p class="tries__head">' +
            '<span class="tries__when">' + N.esc(t.when) + '</span>' +
            '<span class="tries__what"><span class="tries__nature">' + N.esc(t.nature) + '</span>' +
            '<span class="sr-only">에서 배워 해 본 일:</span>' + ARROW +
            '<span class="tries__made">' + N.esc(t.made) + '</span>' +
            (t.where ? '<span class="tries__where">' + N.esc(t.where) + '</span>' : '') + '</span>' +
            result(t.result) +
          '</p>' +
          '<p class="tries__text">' + N.rich(t.text) + '</p>' +
          (t.resultNote ? '<p class="tries__note">' + N.rich(t.resultNote) + '</p>' : '') +
          (cs.length ? '<p class="tries__links">' + cs.map(function (c) {
            return '<a href="' + N.caseUrl(c.id) + '">' + N.esc(c.organism) + ' 사례 읽기</a>';
          }).join('') + '</p>' : '') +
        '</li>';
      }).join('') + '</ol></div>';
  }

  var people = N.people.slice().sort(function (a, b) { return a.year - b.year; });
  // 긴 연표에서 사람을 바로 찾아가는 이름 목록
  document.getElementById('who-index').innerHTML = '<p class="who-index__title">이름을 누르면 그 사람에게 바로 가요</p><ul>' +
    people.map(function (p) {
      return '<li><a href="#' + p.id + '"><span class="who-index__yr">' + N.esc(p.when) + '</span> ' +
        N.esc(p.name.replace(/\s*\(.*\)$/, '')) + '</a></li>';
    }).join('') + '</ul>';
  if (people.some(function (p) { return (p.attempts || []).length; })) {
    document.getElementById('result-key').innerHTML = '<p>각 사람이 자연에서 배워 해 본 일에는 결과를 함께 적었어요.</p><dl>' +
      RESULTS.map(function (r) { return '<div><dt>' + result(r.name) + '</dt><dd>' + N.esc(r.text) + '</dd></div>'; }).join('') + '</dl>';
  }
  document.getElementById('timeline').innerHTML = people.map(function (p) {
    var links = [];
    // 해 본 일에서 이미 이어 준 사례는 아래 링크에서 빼요
    var linked = {};
    (p.attempts || []).forEach(function (t) { (t.cases || []).forEach(function (id) { linked[id] = true; }); });
    (p.works || []).map(N.book).filter(Boolean).forEach(function (b) {
      links.push('<a href="#b-' + b.id + '">『' + N.esc(b.titleKo) + '』</a>');
    });
    (p.cases || []).filter(function (id) { return !linked[id]; }).map(N.caseById).filter(Boolean).forEach(function (c) {
      links.push(N.isReady(c)
        ? '<a href="' + N.caseUrl(c.id) + '">' + N.esc(c.organism) + ' 사례 읽기</a>'
        : '<span class="muted">' + N.esc(c.organism) + ' 사례 준비 중</span>');
    });
    // 대표 사진: 얼굴 사진이 먼저, 없으면 그 사람이 남긴 것(그림, 건물, 발명품)의 실제 사진이에요.
    // 가로로 긴 사진은 4:3, 세로로 긴 사진은 4:5로 잘라 보여 줘요
    var pic = '';
    if (p.photo && p.photo.src) {
      var wide = p.photo.size && p.photo.size[0] > p.photo.size[1];
      pic = N.photo(p.photo, 'photo--person' + (wide ? ' photo--person-wide' : ''));
    }
    return '<li id="' + p.id + '">' +
      '<div class="yr">' + N.esc(p.when) + '</div>' +
      '<div><div class="who-head' + (pic ? '' : ' who-head--plain') + '">' +
      '<div class="who-head__id"><h3>' + N.esc(p.name) + '</h3>' +
      // 태어난 해를 확인하지 못한 사람은 life를 비워 두고 원어 이름만 보여 줘요
      '<p class="orig">' + N.esc(p.orig) + (p.life ? ', ' + N.esc(p.life) : '') + '</p>' +
      '<p class="moment">' + N.esc(p.moment) + '</p></div>' +
      '<p class="who-head__story">' + N.rich(p.story) + '</p>' + pic + '</div>' +
      tries(p) +
      (links.length ? '<p class="links">' + links.join('') + '</p>' : '') +
      '</div></li>';
  }).join('');

  /* ---------- 책, 논문, 특허 ---------- */
  var GROUPS = [
    { label: '전체', types: null },
    { label: '책', types: ['책'] },
    { label: '논문', types: ['논문'] },
    { label: '특허', types: ['특허'] },
    { label: '고전과 기록', types: ['고전', '기록'] }
  ];
  var filters = document.getElementById('filters');
  var books = document.getElementById('books');

  filters.innerHTML = GROUPS.map(function (g, i) {
    return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + g.label + '</button>';
  }).join('');

  function render(gi) {
    var types = GROUPS[gi].types;
    var list = N.library.filter(function (b) { return !types || types.indexOf(b.type) > -1; });
    books.innerHTML = list.map(function (b) {
      var link = N.bookLink(b);
      return '<li id="b-' + b.id + '">' +
        '<span><span class="badge badge--type">' + N.esc(b.type) + '</span></span>' +
        '<div><h3>' + N.esc(b.titleKo) + '</h3>' +
        '<p class="orig">' + N.esc(b.title) + '</p>' +
        '<p class="by">' + N.esc([b.author, b.when, b.journal].filter(Boolean).join(', ')) + '</p>' +
        '<p>' + N.rich(b.about) + '</p></div>' +
        '<div class="side">' + N.level(b.level) +
        (link ? '<a href="' + N.esc(link) + '" target="_blank" rel="noopener">원문 보기</a>' : '') + '</div>' +
        '</li>';
    }).join('');
    Array.prototype.forEach.call(filters.querySelectorAll('button'), function (btn) {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.i) === gi));
    });
  }

  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) render(Number(b.dataset.i));
  });
  render(0);

  // 인물 소개의 책 링크(#b-…)를 눌렀는데 거르기 때문에 그 책이 숨어 있으면, 전체 보기로 돌려요
  function goToHash() {
    if (!location.hash) return;
    var id = location.hash.slice(1);
    if (!document.getElementById(id) && id.indexOf('b-') === 0) render(0);
    var target = document.getElementById(id);
    if (target) target.scrollIntoView();
  }
  window.addEventListener('hashchange', goToHash);
  if (location.hash) N.arriveAt(document.getElementById(location.hash.slice(1)));
})();
