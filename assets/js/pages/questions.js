/*
 * 질문 노트
 * 질문을 누르면 짧은 답, 설명 그림, 까닭, 직접 해 보기, 출처가 차례로 나와요.
 * questions.html#질문이름 으로 들어오면 그 질문이 펼쳐져요.
 */
(function () {
  'use strict';
  var N = window.NATURE;
  var root = document.getElementById('qlist');

  root.innerHTML = N.questions.map(item).join('');

  function item(q) {
    return '<li><details class="q" id="' + q.id + '"><summary><h2>' + N.esc(q.question) + '</h2></summary><div class="q__body">' +
      '<p class="q__short">' + N.rich(q.short) + '</p>' +
      diagram(q) +
      '<h3>왜 그럴까</h3>' + q.why.map(function (p) { return '<p>' + N.rich(p) + '</p>'; }).join('') +
      photo(q) +
      trial(q.trial) +
      '<div class="essence"><p>이 질문에서 배우는 것</p><blockquote>' + N.rich(q.lesson) + '</blockquote></div>' +
      reads(q) + sources(q) +
      '</div></details></li>';
  }

  function diagram(q) {
    var make = N.diagrams && N.diagrams[q.diagram];
    if (!make) return '';
    var d = make();
    return '<figure class="diagram"><div class="diagram__head"><span class="badge badge--diagram">설명 그림</span><h3>' + d.title + '</h3></div>' +
      '<div class="dg-body">' + d.html + '</div><figcaption>' + N.rich(d.caption) + '</figcaption></figure>';
  }

  // 사례에 있는 사진을 함께 써요
  function photo(q) {
    if (!q.photo) return '';
    var c = N.caseById(q.photo.from), found = null;
    (function look(o) {
      if (!o || typeof o !== 'object' || found) return;
      if (o.src === q.photo.src) { found = o; return; }
      Object.keys(o).forEach(function (k) { look(o[k]); });
    })(c);
    return found ? '<div class="q__photo">' + N.photo(found) + '</div>' : '';
  }

  function trial(t) {
    return '<h3>직접 해 보기: ' + N.esc(t.title) + '</h3>' +
      '<ol>' + t.steps.map(function (s) { return '<li>' + N.rich(s) + '</li>'; }).join('') + '</ol>' +
      (t.tip ? '<p class="tip">' + N.rich(t.tip) + '</p>' : '');
  }

  function reads(q) {
    return '<h3>함께 읽을 이야기</h3><ul class="q__reads">' + q.cases.map(function (id) { return N.caseById(id); }).filter(Boolean).map(function (c) {
      return '<li><a href="' + N.caseUrl(c.id) + '">' + N.esc(c.question) + '</a></li>';
    }).join('') + '</ul>';
  }

  function sources(q) {
    return '<h3>출처</h3><ul class="q__src">' + q.sources.map(function (s) {
      return '<li><a href="' + N.esc(s.url) + '" target="_blank" rel="noopener">' + N.esc(s.title) + '</a>' +
        '<span>' + N.esc(s.by) + '. ' + N.rich(s.note) + '</span></li>';
    }).join('') + '</ul>';
  }

  // 주소에 질문 이름이 있으면 그 질문을 펼쳐요
  function openFromHash(e) {
    var d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!d || !d.classList.contains('q')) return;
    d.open = true;
    if (e) d.scrollIntoView(); // 이 페이지 안에서 다른 질문의 링크를 눌렀어요
    else N.arriveAt(d);
  }
  window.addEventListener('hashchange', openFromHash);
  // 다녀오거나 새로 고쳤으면 펼쳐 두었던 질문을 모두 다시 펼쳐요. 글의 길이가 같아야 읽던 자리로 돌아올 수 있어요
  var kept = N.reopened && history.state && history.state.open || [];
  kept.forEach(function (id) { var d = document.getElementById(id); if (d) d.open = true; });
  openFromHash();

  // 펼친 질문을 주소와 방문 기록에 적어 둬요. 다른 이야기를 읽고 뒤로 돌아와도 그 질문들이 펼쳐져 있어요
  root.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('.q > summary');
    if (!s) return;
    var d = s.parentNode, name = '#' + d.id; // 누른 순간에는 아직 바뀌기 전이에요
    var open = N.questions.map(function (q) { return q.id; }).filter(function (id) {
      return id === d.id ? !d.open : document.getElementById(id).open;
    });
    var url = !d.open ? name : location.hash === name ? location.pathname + location.search : location.href;
    try {
      history.replaceState({ open: open }, '', url);
    } catch (err) { /* 적지 못해도 읽는 데는 문제없어요 */ }
  });

  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(root.querySelectorAll('details'), function (d) { d.open = true; });
  });
})();
