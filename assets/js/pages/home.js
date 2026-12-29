/* 처음 화면 */
(function () {
  'use strict';
  var N = window.NATURE;

  /* ---------- 질문의 빈칸 ---------- */
  var blank = document.getElementById('ask-blank');
  var word = blank.querySelector('.ask__word');
  var choices = document.getElementById('ask-choices');
  var answers = document.getElementById('answers');
  var current = 0;

  // 좁은 화면에서는 앞의 질문 몇 개와 지금 고른 질문만 보여서, 자연이 찾은 답이 첫 화면에 들어와요 (넓은 화면에서는 모두 보여요)
  var FIRST = 6;
  var moreText = '다른 질문 더 보기';
  choices.innerHTML = N.functions.map(function (f, i) {
    return '<li' + (i < FIRST ? '' : ' class="ask__rest"') + '><button type="button" data-i="' + i + '" aria-pressed="false">' + N.esc(f.blank) + '</button></li>';
  }).join('') + '<li class="ask__more"><button type="button" aria-expanded="false">' + moreText + '</button></li>';
  var more = choices.querySelector('.ask__more button');

  function unfold(open) {
    choices.classList.toggle('is-open', open);
    more.setAttribute('aria-expanded', String(open));
    more.textContent = open ? '질문 접기' : moreText;
  }

  function answerItem(c) {
    if (N.isReady(c)) {
      return '<li class="answer">' + N.photo(c.observe.photo, 'photo--small') +
        '<h3>' + N.esc(c.organism) + '</h3><p>' + N.esc(c.teaser) + '</p>' +
        '<a href="' + N.caseUrl(c.id) + '">' + N.esc(c.organism) + ' 이야기 읽기</a></li>';
    }
    return '<li class="answer answer--draft"><span class="badge badge--draft">준비 중</span>' +
      '<h3>' + N.esc(c.organism) + '</h3><p>' + N.esc(c.teaser) + '</p></li>';
  }

  function show(i, animate) {
    current = i;
    var f = N.functions[i];
    word.textContent = f.blank;
    if (animate) {
      word.classList.remove('is-changing');
      void word.offsetWidth; // 애니메이션을 다시 시작하기 위해
      word.classList.add('is-changing');
    }
    blank.setAttribute('aria-label', '다음 질문으로 바꾸기. 지금 질문은 ' + f.question);
    Array.prototype.forEach.call(choices.querySelectorAll('[data-i]'), function (b) {
      var on = Number(b.dataset.i) === i;
      b.setAttribute('aria-pressed', String(on));
      b.parentNode.classList.toggle('is-now', on);
    });
    var list = N.casesFor(f.id).slice(0, 3);
    answers.innerHTML =
      '<h2 class="answers__title">자연이 찾은 답</h2>' +
      '<ul class="answers__list">' + list.map(answerItem).join('') + '</ul>' +
      '<p class="answers__more"><a href="functions.html#' + f.id + '">' + N.esc(f.name) + ' 사례 모두 보기</a></p>';
  }

  blank.addEventListener('click', function () { show((current + 1) % N.functions.length, true); });
  choices.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b === more) {
      var open = !choices.classList.contains('is-open');
      unfold(open);
      // 새로 보이는 질문은 이 단추보다 앞에 놓여요. 키보드나 화면 낭독기로도 놓치지 않게, 그 첫 질문으로 옮겨 가요
      if (open) choices.querySelector('.ask__rest:not(.is-now) button').focus({ preventScroll: true });
      return;
    }
    show(Number(b.dataset.i), true);
    unfold(false); // 질문을 고르면 다시 접어서, 바로 아래에 답이 보이게 해요
  });
  show(0, false);

  /* ---------- 하는 일로 찾아보기 ---------- */
  document.getElementById('findex').innerHTML = N.functions.map(function (f) {
    var cs = N.casesFor(f.id);
    var who = cs.map(function (c) { return c.organism; }).join(', ');
    return '<li><a href="functions.html#' + f.id + '">' +
      '<span class="findex__name">' + N.esc(f.name) + '</span>' +
      '<span class="findex__q">' + N.esc(f.question) + '</span>' +
      '<span class="findex__who">' + N.esc(who) + '</span>' +
      '<span class="findex__n">사례 ' + cs.length + '개</span></a></li>';
  }).join('');

  /* ---------- 처음 읽기 좋은 이야기 ---------- */
  var lotus = N.caseById('lotus');
  document.getElementById('feature').innerHTML =
    N.photo(lotus.observe.photo, 'photo--wide') +
    '<div><h3>' + N.esc(lotus.question) + '</h3>' +
    '<p>' + N.esc(lotus.summary.strategy) + '</p>' +
    '<p class="muted">매끈한 잎보다 거친 잎이 더 깨끗하다는 발견을, 실제 확대 사진과 직접 기울여 보는 그림으로 살펴봐요.</p>' +
    '<a class="btn" href="' + N.caseUrl('lotus') + '">연잎 이야기 읽기</a></div>';

  /* ---------- 질문 노트 ---------- */
  document.getElementById('qlinks').innerHTML = (N.questions || []).map(function (q) {
    return '<li><a href="questions.html#' + q.id + '">' + N.esc(q.question) + '</a></li>';
  }).join('');

  /* ---------- 원칙 ---------- */
  document.getElementById('pnames').innerHTML = N.principles.map(function (p) {
    return '<li><a href="principles.html#' + p.id + '">' + N.esc(p.name) + '</a></li>';
  }).join('');

  /* ---------- 연표 ---------- */
  var people = N.people.slice().sort(function (a, b) { return a.year - b.year; });
  document.getElementById('tl-strip').innerHTML = people.map(function (p) {
    return '<li><a href="people.html#' + p.id + '" style="text-decoration:none;color:inherit">' +
      '<span class="yr">' + N.esc(p.when) + '</span>' +
      '<b>' + N.esc(p.name) + '</b>' +
      '<span class="m">' + N.esc(p.moment) + '</span></a></li>';
  }).join('');
})();
