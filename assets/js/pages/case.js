/*
 * 사례 페이지: case.html?id=lotus
 * 모든 사례가 같은 순서로 읽혀요.
 *   질문과 사진(관찰하기) → 한눈에 보기 → 가까이 보기 → 어떻게 작동할까 → 사람의 적용
 *   → 자연의 원칙으로 따져보기 → 논문과 사람 → 밖에서 찾아보기 → 같은 문제를 다르게 푼 이웃
 */
(function () {
  'use strict';
  var N = window.NATURE;
  var root = document.getElementById('case-root');
  var id = new URLSearchParams(location.search).get('id');
  var c = id ? N.caseById(id) : null;
  var dg = null; // 이 사례의 설명 그림

  if (!c) return notFound();
  document.title = c.organism + ' | ' + N.site.name;
  if (!N.isReady(c)) return draft(c);

  var STEPS = [
    { id: 'observe', title: '관찰하기' }, // 여는 자리(opening)에서 질문, 사진과 함께 보여 줘요
    { id: 'zoom', title: '가까이 보기', render: zoom },
    { id: 'how', title: '어떻게 작동할까', render: how },
    { id: 'human', title: '사람은 이렇게 따라 했어요', render: human },
    { id: 'evaluate', title: '자연의 원칙으로 따져보기', render: evaluate },
    { id: 'papers', title: '논문과 사람', render: papers },
    { id: 'outside', title: '밖에서 찾아보기', render: outside }
  ];

  root.innerHTML = opening() +
    '<div class="case-body wrap">' +
      '<nav class="toc" aria-label="이 사례를 읽는 순서"><p>읽는 순서</p><ol>' +
        STEPS.map(function (s) { return '<li><a href="#' + s.id + '">' + s.title + '</a></li>'; }).join('') +
      '</ol></nav>' +
      '<div class="case-main">' + glance() +
        STEPS.slice(1).map(function (s, i) {
          return '<section class="step" id="' + s.id + '" aria-labelledby="t-' + s.id + '">' + stepTitle(s, i + 2) + s.render() + '</section>';
        }).join('') +
        neighbours() +
      '</div>' +
    '</div>';

  initZoom();
  initDiagram();
  initToc();

  // 인쇄할 때는 접어 둔 이야기도 종이에 나오게 펼쳐요
  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(root.querySelectorAll('details'), function (d) { d.open = true; });
  });

  // case.html?id=lotus#how 처럼 들어왔을 때, 내용이 그려진 뒤 그 단계로 이동
  if (location.hash) N.arriveAt(document.getElementById(location.hash.slice(1)));

  function stepTitle(s, n) {
    return '<h2 class="step__title" id="t-' + s.id + '"><span class="step__n" aria-hidden="true">' + n + '</span>' + s.title + '</h2>';
  }

  /* ------------------------------------------------------------ 1. 여는 자리: 질문, 사진, 관찰하기 */
  // 설명보다 사진을 먼저 만나게, 질문 바로 다음에 사진을 보여 줘요. 넓은 화면에서는 질문 옆에 놓아요.
  function fnLinks(cs) {
    return cs.functions.map(function (fid) {
      var f = N.fn(fid);
      return '<a href="functions.html#' + fid + '">' + N.esc(f.name) + '</a>';
    }).join(', ');
  }

  function opening() {
    var p = c.observe.photo;
    var ratio = p.size ? p.size[0] / p.size[1] : 1.5;
    return '<header class="case-head" id="observe"><div class="case-open wrap' + (ratio < 1 ? ' case-open--tall' : '') + '" style="--r:' + ratio.toFixed(3) + '">' +
      '<div class="case-open__q"><p class="crumb">' + fnLinks(c) + '</p><h1 class="case-q">' + N.esc(c.question) + '</h1></div>' +
      N.photo(p, 'photo--first') +
      '<div class="case-open__text">' + stepTitle(STEPS[0], 1) + '<p>' + N.rich(c.observe.text) + '</p></div>' +
      '</div></header>';
  }

  /* ------------------------------------------------------------ 한눈에 보기: 생물, 문제와 해법, 널리 퍼진 이야기 */
  function glance() {
    var lv = N.levels[c.level];
    return '<div class="glance">' +
      '<dl class="case-meta">' +
        '<div><dt>생물</dt><dd>' + N.esc(c.organism) + (c.sciName ? (/^[A-Z][a-z]+(formes|idae|inae|oidea|aceae|ales|eae|ptera|poda|acea|odea|idea|ractinia)$/.test(c.sciName) ? ' ' + N.esc(c.sciName) : ' <i>' + N.esc(c.sciName) + '</i>') : '') + '</dd></div>' +
        '<div><dt>무리</dt><dd>' + N.esc(c.group) + '</dd></div>' +
        (lv ? '<div><dt>흉내 낸 수준</dt><dd>' + lv.name + '<span class="muted" style="font-weight:400">, ' + lv.text + '</span></dd></div>' : '') +
      '</dl>' +
      '<dl class="summary">' +
        '<div class="is-problem"><dt>자연의 문제</dt><dd>' + N.rich(c.summary.problem) + '</dd></div>' +
        '<div class="is-strategy"><dt>자연의 해법</dt><dd>' + N.rich(c.summary.strategy) + '</dd></div>' +
        '<div class="is-human"><dt>사람의 적용</dt><dd>' + N.rich(c.summary.human) + '</dd></div>' +
      '</dl>' +
      (c.note ? '<div class="case-note"><p>' + N.rich(c.note) + '</p>' + more(c.noteMore) + '</div>' : '') +
      '</div>';
  }

  // 긴 연구 이야기는 접어 두고, 누르면 펼쳐요
  function more(text) {
    if (!text) return '';
    return '<details class="more"><summary><span class="more__open">연구 이야기 펼치기</span><span class="more__close">연구 이야기 접기</span></summary>' +
      '<p>' + N.rich(text) + '</p></details>';
  }

  /* ------------------------------------------------------------ 2. 가까이 보기 */
  function zoom() {
    var tabs = c.zoom.map(function (z, i) {
      return '<button type="button" class="zoom__tab" role="tab" id="zt-' + i + '" aria-controls="zp-' + i + '"' +
        ' aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' +
        '<b>' + N.esc(z.label) + '</b><span>' + N.rich(z.scale) + '</span></button>';
    }).join('');
    var panels = c.zoom.map(function (z, i) {
      return '<div class="zoom__panel" role="tabpanel" id="zp-' + i + '" aria-labelledby="zt-' + i + '"' + (i ? ' hidden' : '') + '>' +
        N.photo(z.photo) +
        '<div><p class="zoom__scale">' + N.esc(z.label) + ', ' + N.rich(z.scale) + '</p><p>' + N.rich(z.text) + '</p></div></div>';
    }).join('');
    return '<p class="muted">단계를 눌러 점점 가까이 들여다보세요.</p>' +
      '<div class="zoom"><div class="zoom__tabs" role="tablist" aria-label="확대 단계">' + tabs + '</div>' + panels + '</div>';
  }

  function initZoom() {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('.zoom__tab'));
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById('zp-' + j).hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
      });
    });
  }

  /* ------------------------------------------------------------ 3. 어떻게 작동할까 */
  function how() {
    var make = N.diagrams && N.diagrams[c.how.diagram];
    dg = make ? make() : null;
    var figure = dg
      ? '<figure class="diagram" id="diagram"><div class="diagram__head"><span class="badge badge--diagram">설명 그림</span><h3>' +
        N.esc(dg.title) + '</h3></div><div class="dg-body">' + dg.html + '</div><figcaption>' + N.rich(dg.caption) + '</figcaption></figure>'
      : '';
    return figure +
      '<ol class="howsteps">' + c.how.steps.map(function (s) { return '<li>' + N.rich(s) + '</li>'; }).join('') + '</ol>' +
      N.photo(c.how.photo, 'photo--how') + // 풀이에 나온 실험을 실제로 보여 주는 사진 (있는 사례만)
      '<div class="essence"><p>생물 이름을 빼고 원리만 남기면</p><blockquote>' + N.rich(c.principle) + '</blockquote></div>';
  }

  function initDiagram() {
    if (dg && dg.init) dg.init(document.getElementById('diagram'));
  }

  /* ------------------------------------------------------------ 4. 사람의 적용 */
  function human() {
    return '<ul class="uses">' + c.human.map(function (u) {
      if (u.photo) {
        return '<li class="use">' + N.photo(u.photo) + '<div><h3>' + N.esc(u.name) + '</h3><p>' + N.rich(u.text) + '</p></div></li>';
      }
      return '<li class="use use--text"><h3>' + N.esc(u.name) + '</h3><p>' + N.rich(u.text) + '</p></li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------ 5. 자연의 원칙으로 따져보기 */
  function evaluate() {
    var e = c.evaluate;
    return '<p class="muted">이 해법에는 어떤 자연의 원칙이 숨어 있을까요?</p>' +
      '<ul class="plist">' + e.principles.map(function (p) {
        var pr = N.principle(p.id);
        return '<li><a href="principles.html#' + p.id + '">' + N.esc(pr ? pr.name : p.id) + '</a><p style="margin:0">' + N.rich(p.note) + '</p></li>';
      }).join('') + '</ul>' +
      (e.ethos ? '<div class="ethos"><h3>자연의 정신으로 보면</h3><p>' + N.rich(e.ethos) + '</p></div>' : '');
  }

  /* ------------------------------------------------------------ 6. 논문과 사람 */
  function paperCard(b) {
    var link = N.bookLink(b);
    var label = b.type === '특허' ? '특허의 핵심' : b.type === '책' ? '이 책이 밝힌 것' : '이 논문이 밝힌 것';
    return '<article class="paper">' +
      '<div class="paper__top"><span class="badge badge--type">' + N.esc(b.type) + '</span>' + N.level(b.level) + '</div>' +
      '<h3>' + N.esc(b.titleKo) + '</h3>' +
      '<p class="paper__orig">원래 제목: ' + N.esc(b.title) + '</p>' +
      '<p class="paper__meta">' + N.esc([b.author, b.when, b.journal].filter(Boolean).join(', ')) + '</p>' +
      (b.findings ? '<h4>' + label + '</h4><ul>' + b.findings.map(function (f) { return '<li>' + N.rich(f) + '</li>'; }).join('') + '</ul>' : '<p>' + N.rich(b.about) + '</p>') +
      (b.why ? '<h4>왜 중요할까</h4><p>' + N.rich(b.why) + '</p>' : '') +
      (link ? '<a class="btn btn--quiet" href="' + N.esc(link) + '" target="_blank" rel="noopener">원문 보기</a>' : '') +
      '</article>';
  }

  function papers() {
    var list = (c.papers || []).map(N.book).filter(Boolean);
    // 출처 메모(sourcesNote)는 논문이 있으면 논문 아래에, 없으면 그 자리에 보여요
    var note = '<div class="sources-note">' + N.rich(c.sourcesNote || '이 사례의 출처를 정리하고 있어요.') + '</div>';
    var html = list.length
      ? '<p class="muted">제목 아래 우리말 제목은 내용을 쉽게 풀어 쓴 것이에요.</p>' + list.map(paperCard).join('') + (c.sourcesNote ? note : '')
      : note;
    // 이 사례와 이어진 사람: 사례에 적힌 사람과, 이 사례에서 배워 무언가를 해 본 사람
    function triesHere(p) {
      return (p.attempts || []).filter(function (t) { return (t.cases || []).indexOf(c.id) > -1; });
    }
    var who = (c.people || []).map(N.person).filter(Boolean);
    N.people.forEach(function (p) {
      if (who.indexOf(p) < 0 && triesHere(p).length) who.push(p);
    });
    html += who.map(function (p) {
      var here = triesHere(p).map(function (t) { return t.when + ' ' + t.made; });
      return '<a class="who" href="people.html#' + p.id + '"><span class="who__yr">' + N.esc(p.when) + '</span>' +
        '<span><b>' + N.esc(p.name) + '</b><span>' + N.esc(p.moment) + '</span>' +
        (here.length ? '<span class="who__tries">이 사례에서 배워 해 본 일: ' + N.esc(here.join(', ')) + '</span>' : '') +
        '</span></a>';
    }).join('');
    return html;
  }

  /* ------------------------------------------------------------ 7. 밖에서 찾아보기 */
  function outside() {
    var o = c.outside;
    return '<div class="outside"><h3>' + N.esc(o.title) + '</h3>' +
      '<ol>' + o.steps.map(function (s) { return '<li>' + N.rich(s) + '</li>'; }).join('') + '</ol>' +
      tips(o.tip) + guides(o.guides) + '</div>' +
      '<div class="think"><p>생각해 보기</p><p>' + N.rich(c.think) + '</p></div>' + asked();
  }

  // 팁이 길면 배열로 나눠 적어요. 한 줄기로 이어 보이게 한 상자에 담아요
  function tips(t) {
    if (!t) return '';
    return '<div class="tip">' + [].concat(t).map(function (p) { return '<p>' + N.rich(p) + '</p>'; }).join('') + '</div>';
  }

  // 안전 약속이 나온 기관의 안내와, 활동의 근거가 된 자료로 이어 줘요
  function guides(list) {
    if (!list) return '';
    return '<p class="outside__guides">안전 안내와 자료: ' + list.map(function (g) {
      return '<a href="' + N.esc(g.url) + '" target="_blank" rel="noopener">' + N.esc(g.title) + '</a>';
    }).join(', ') + '</p>';
  }

  // 이 사례를 보고 떠오른 질문이 질문 노트에 있으면 이어 줘요
  function asked() {
    var qs = (N.questions || []).filter(function (q) { return q.cases.indexOf(c.id) > -1; });
    if (!qs.length) return '';
    return '<div class="asked"><h3>질문 노트에서 이어 읽기</h3><ul>' + qs.map(function (q) {
      return '<li><a href="questions.html#' + q.id + '">' + N.esc(q.question) + '</a></li>';
    }).join('') + '</ul></div>';
  }

  /* ------------------------------------------------------------ 같은 문제를 다르게 푼 이웃 */
  // 한 문제에 여러 해법이 있다는 것이 보이게, 지금 읽은 사례와 이웃 사례의 해법을 한 줄씩 나란히 놓아요.
  function neighbour(r, line, here) {
    var p = r.observe.photo;
    var credit = [p.credit, p.license].filter(Boolean).join(', ');
    var inner = '<img src="' + N.esc(p.src) + '" alt="" loading="lazy"' + (p.size ? ' width="' + p.size[0] + '" height="' + p.size[1] + '"' : '') +
      (p.focus ? ' style="object-position:' + N.esc(p.focus) + '"' : '') + '>' +
      '<span class="kin__text"><b>' + N.esc(r.organism) + '</b><span class="kin__way">' + N.esc(line) + '</span>' +
      '<span class="kin__credit">' + (here ? '지금 읽은 이야기' : '사진: ' + N.esc(credit)) + '</span></span>';
    return '<li>' + (here ? '<div class="kin__row is-here">' + inner + '</div>' : '<a class="kin__row" href="' + N.caseUrl(r.id) + '">' + inner + '</a>') + '</li>';
  }

  function neighbours() {
    var groups = c.functions.map(function (fid) {
      var f = N.fn(fid);
      var others = N.casesFor(fid).filter(function (r) { return r !== c && N.isReady(r); });
      if (!others.length) return '';
      return '<h3><a href="functions.html#' + fid + '">' + N.esc(f.question) + '</a></h3><ul class="kin__list">' +
        neighbour(c, (c.way || {})[fid], true) +
        others.map(function (r) { return neighbour(r, (r.way || {})[fid]); }).join('') + '</ul>';
    }).join('');
    var kin = (c.kin || []).filter(function (k) { return N.isReady(N.caseById(k.id)); }).map(function (k) { return neighbour(N.caseById(k.id), k.why); }).join('');
    return '<section class="kin" aria-labelledby="t-kin"><h2 id="t-kin">같은 문제를 다르게 푼 이웃</h2>' + groups +
      (kin ? '<h3>문제는 달라도 닮은 이야기</h3><ul class="kin__list">' + kin + '</ul>' : '') + '</section>';
  }

  /* ------------------------------------------------------------ 읽는 순서 표시 */
  function initToc() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    var strip = root.querySelector('.toc ol');
    Array.prototype.forEach.call(root.querySelectorAll('.toc a'), function (a) { links[a.hash.slice(1)] = a; });
    // 휴대폰에서는 순서가 가로로 긴 띠예요. 지금 단계가 띠 가운데에 오도록 띠만 옮겨요. 페이지는 움직이지 않아요.
    function center(a) {
      if (strip.scrollWidth <= strip.clientWidth) return;
      var s = strip.getBoundingClientRect(), r = a.getBoundingClientRect();
      strip.scrollLeft += (r.left + r.width / 2) - (s.left + s.width / 2);
    }
    // 화면 위에서 30% 되는 선을 마지막으로 지난 단계가 '지금 단계'예요. 한 번에 멀리 건너뛰어도 맞게 바뀌어요.
    var now;
    function mark() {
      var line = window.innerHeight * 0.3, id = STEPS[0].id;
      STEPS.forEach(function (s) { if (document.getElementById(s.id).getBoundingClientRect().top <= line) id = s.id; });
      if (id === now) return;
      now = id;
      Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-current', k === id); });
      center(links[id]);
    }
    var obs = new IntersectionObserver(mark, { rootMargin: '-20% 0px -70% 0px' });
    Array.prototype.forEach.call(root.querySelectorAll('.case-head, .glance, .step, .kin'), function (el) { obs.observe(el); });
  }

  /* ------------------------------------------------------------ 준비 중, 찾지 못함 */
  function draft(d) {
    var reads = (d.papers || []).map(N.book).filter(Boolean);
    root.innerHTML = '<section class="empty wrap">' +
      '<p class="crumb">' + fnLinks(d) + '</p>' +
      '<span class="badge badge--draft">준비 중</span>' +
      '<h1>' + N.esc(d.question) + '</h1>' +
      '<p class="lead">' + N.esc(d.teaser) + '</p>' +
      '<p>이 사례는 아직 준비하고 있어요. 실제 관찰 사진, 확대 사진, 원리 그림, 논문 풀이를 차례로 채울 거예요.</p>' +
      (reads.length ? '<p>먼저 읽어 볼 자료: ' + reads.map(function (b) {
        return '<a href="people.html#b-' + b.id + '">' + N.esc(b.titleKo) + '</a>';
      }).join(', ') + '</p>' : '') +
      '<p><a class="btn" href="functions.html#' + d.functions[0] + '">같은 기능의 다른 사례 보기</a></p>' +
      '</section>';
  }

  function notFound() {
    var ready = N.cases.filter(N.isReady);
    root.innerHTML = '<section class="empty wrap">' +
      '<h1>찾는 사례가 없어요</h1>' +
      '<p class="lead">주소가 바뀌었거나 아직 없는 사례예요. 아래에서 골라 읽거나 기능별 사례에서 찾아보세요.</p>' +
      '<ul>' + ready.map(function (r) {
        return '<li><a href="' + N.caseUrl(r.id) + '">' + N.esc(r.question) + '</a></li>';
      }).join('') + '</ul>' +
      '<p><a class="btn" href="functions.html">기능별 사례 보기</a></p></section>';
  }
})();
