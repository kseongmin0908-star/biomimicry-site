/*
 * 모든 페이지가 함께 쓰는 도구
 * - 머리말(메뉴)과 꼬리말을 넣어요.
 * - 글 속 [[용어]]를 풀이 말풍선으로 바꿔요.
 * - 실제 사진, 또는 아직 사진이 없을 때 "실제 사진 자리"를 그려요.
 * - 사진을 누르면 화면 가득 크게 보는 창을 열어요.
 * 페이지마다 <body data-page="..."> 와 #site-header, #site-footer 가 있어야 해요.
 */
(function () {
  'use strict';
  var N = window.NATURE = window.NATURE || {};

  N.site = { name: '다빈치 아카이브', tagline: '자연에게 배우는 생체모방' };

  /* ---------- 글 다루기 ---------- */
  N.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var tipSeq = 0;
  // 숫자와 단위 사이(예: 5 cm, 1 m², 20 [[µm]])는 줄이 바뀌어도 떨어지지 않게 붙여요
  var UNIT_GAP = /(\d) (?=(?:\[\[)?(?:J\/m²|m²|m³|mbar|cm|mm|µm|nm|km|kg|mg|mL|MHz|kHz|Hz|dB|°C|kWh|kPa|MPa|GPa|Pa|µN|mV|kV|V|mW|kW|W|N|A|m|g|L|t)(?![A-Za-z]))/g;
  // 닫는 괄호나 따옴표 뒤의 '는', '이에요' 같은 말이 다음 줄 첫머리로 혼자 떨어지지 않게, 보이지 않는 이음 글자(U+2060)를 넣어요
  var CLOSE_GAP = /([)’”』」])(?=[가-힣])/g;
  function glue(html) { return html.replace(UNIT_GAP, '$1\u00a0').replace(CLOSE_GAP, '$1\u2060'); }
  N.rich = function (text) {
    return glue(N.esc(text)).replace(/\[\[(.+?)\]\]/g, function (_, term) {
      var def = N.glossary && N.glossary[term];
      if (!def) return term;
      var id = 'tip-' + (++tipSeq);
      return '<span class="term" tabindex="0" aria-describedby="' + id + '">' + term +
        '<span class="term__tip" role="tooltip" id="' + id + '">' + glue(N.esc(def)) + '</span></span>';
    });
  };

  /* ---------- 데이터 찾기 ---------- */
  N.byId = function (list, id) {
    for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
    return null;
  };
  N.fn = function (id) { return N.byId(N.functions, id); };
  N.caseById = function (id) { return N.byId(N.cases, id); };
  N.book = function (id) { return N.byId(N.library, id); };
  N.person = function (id) { return N.byId(N.people, id); };
  N.principle = function (id) { return N.byId(N.principles, id); };
  N.isReady = function (c) { return c && c.status === 'ready'; };
  N.casesFor = function (fid) {
    return N.cases.filter(function (c) { return c.functions.indexOf(fid) > -1; })
      .sort(function (a, b) { return (N.isReady(b) ? 1 : 0) - (N.isReady(a) ? 1 : 0); });
  };
  N.casesWithPrinciple = function (pid) {
    return N.cases.filter(function (c) {
      return c.evaluate && c.evaluate.principles.some(function (p) { return p.id === pid; });
    });
  };
  N.caseUrl = function (id) { return 'case.html?id=' + encodeURIComponent(id); };

  // 뒤로 가기나 새로 고침으로 다시 열린 페이지인가요? 그때는 브라우저가 읽던 자리를 되찾아 줘요.
  // 다만 크롬은 글의 높이를 재기 전이면 읽던 자리 대신 주소의 #이름 자리로 가서, 글을 다 그린 뒤 높이를 한 번 재게 해요.
  var opened = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  N.reopened = !!opened && (opened.type === 'back_forward' || opened.type === 'reload');
  if (N.reopened) document.addEventListener('DOMContentLoaded', function () { return document.documentElement.scrollHeight; });
  // 주소에 #이름이 있는 페이지를 처음 열 때, 글을 다 그린 뒤 그 자리(el)로 가요.
  N.arriveAt = function (el) { if (el && !N.reopened) el.scrollIntoView(); };

  /* ---------- 사진 ---------- */
  // p: { src, size: [원본 가로, 세로], alt, caption, credit, license, licenseUrl, sourceUrl, focus, want, source }
  //   focus: 사진을 잘라 보여줄 때 살릴 위치 (예: 'center 30%')
  //   작은 카드(photo--small)는 카드 전체가 링크일 수 있어서, 설명 없이 출처만 글자로 적어요.
  //   링크가 달린 출처와 설명은 사례 페이지에서 보여줘요.
  //   작은 카드가 아닌 사진에는 '크게 보기' 단추를 달아요. 그래서 링크 안에 넣는 사진은 꼭 photo--small로 그려요.
  //   페이지를 열자마자 보이는 사진(photo--first)은 기다리지 않고 먼저 불러와요.
  var HAS_DIALOG = typeof window.HTMLDialogElement === 'function';
  var ICON = {
    zoomIn: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75"/><path d="M12.8 12.8l4.7 4.7M6 8.5h5M8.5 6v5"/></svg>',
    zoomOut: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75"/><path d="M12.8 12.8l4.7 4.7M6 8.5h5"/></svg>',
    close: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15"/></svg>'
  };
  function link(href, text, plain) {
    return href && !plain ? '<a href="' + N.esc(href) + '" target="_blank" rel="noopener">' + N.esc(text) + '</a>' : N.esc(text);
  }
  N.photo = function (p, cls) {
    if (!p) return '';
    var c = 'photo' + (cls ? ' ' + cls : '');
    var compact = /\bphoto--small\b/.test(c);
    if (p.src) {
      var zoomable = !compact && HAS_DIALOG;
      var credit = [];
      if (p.credit) credit.push(link(p.sourceUrl, p.credit, compact));
      if (p.license) credit.push(link(p.licenseUrl, p.license, compact));
      var style = p.focus ? ' style="object-position:' + N.esc(p.focus) + '"' : '';
      // 원본 크기를 알려 주면 사진이 늦게 도착해도 자리가 미리 잡혀 화면이 밀리지 않아요
      var size = p.size ? ' width="' + Number(p.size[0]) + '" height="' + Number(p.size[1]) + '"' : '';
      return '<figure class="' + c + (zoomable ? ' photo--zoomable' : '') + '"><img src="' + N.esc(p.src) +
        '" alt="' + N.esc(p.alt || p.want || '') + '"' + (/\bphoto--first\b/.test(c) ? ' fetchpriority="high"' : ' loading="lazy"') + size + style + '>' +
        (zoomable ? '<button type="button" class="photo__zoom" aria-haspopup="dialog" aria-label="사진 크게 보기">' +
          ICON.zoomIn + '크게 보기</button>' : '') +
        '<figcaption>' + (compact ? '' : N.rich(p.caption || '')) +
        (credit.length ? '<span class="photo__credit">사진: ' + credit.join(', ') + '</span>' : '') +
        '</figcaption></figure>';
    }
    return '<figure class="' + c + ' photo--empty"><div class="photo__frame">' +
      '<span class="photo__badge">실제 사진 자리</span>' +
      '<p class="photo__want">' + N.esc(p.want) + '</p>' +
      '<p class="photo__hint">찾을 곳: ' + N.esc(p.source || '자유롭게 쓸 수 있는 실제 사진') + '</p>' +
      '</div></figure>';
  };

  /* ---------- 사진 크게 보기 ---------- */
  // 사진이나 그 아래 '크게 보기' 단추를 누르면, 사진을 화면에 맞춰 크게 보여 주는 창이 열려요.
  // 현미경 사진의 작은 글자도 읽을 수 있게 '더 크게 보기'를 누르면 원본 크기로 키워요.
  // 원본이 화면보다 작은 사진은 두 배까지만 키워요. 더 키우면 흐릿하기만 해요.
  // 키운 사진은 마우스로 끌거나 손가락으로 밀어서 옮겨요.
  // 닫기 단추, Esc 키, 사진 둘레의 빈 곳, 휴대폰의 뒤로 가기로 닫아요.
  var lb = null;
  var view = { w: 0, h: 0, fit: 1, zoom: 1, canZoom: false, zoomed: false };
  var lbTrigger = null, lbSeat = null, lbUrl = '', lbToken = 0, lbActive = false, lbPushed = false, lbSkipPop = false;
  var lbDrag = null, lbNoClick = false, lbOpenedAt = 0, lbToggledAt = 0, lbDownOn = null;

  function clamp01(n) { return Math.min(1, Math.max(0, n)); }
  // 사진을 두 번 연달아 눌러 열었을 때, 두 번째 누름에 바로 키워지거나 닫히지 않게 잠깐 기다려요.
  // 키보드로 누른 것(e.detail이 0)은 기다리지 않아요.
  function lbJustOpened(e) { return !(e && e.detail === 0) && Date.now() - lbOpenedAt < 400; }

  function lbBuild() {
    var d = document.createElement('dialog');
    d.className = 'lightbox';
    d.setAttribute('aria-label', '사진 크게 보기');
    d.setAttribute('aria-describedby', 'lightbox-text');
    d.innerHTML =
      '<div class="lightbox__bar">' +
      '<button type="button" class="lightbox__btn" data-lb="zoom" hidden></button>' +
      '<button type="button" class="lightbox__btn" data-lb="close">' + ICON.close + '닫기</button></div>' +
      '<div class="lightbox__stage"><img class="lightbox__img" alt="" draggable="false">' +
      '<p class="lightbox__status" role="status"></p></div>' +
      '<div class="lightbox__caption"><div class="lightbox__text" id="lightbox-text"></div></div>';
    document.body.appendChild(d);
    lb = {
      dlg: d,
      zoomBtn: d.querySelector('[data-lb="zoom"]'),
      closeBtn: d.querySelector('[data-lb="close"]'),
      stage: d.querySelector('.lightbox__stage'),
      img: d.querySelector('.lightbox__img'),
      status: d.querySelector('.lightbox__status'),
      cap: d.querySelector('.lightbox__caption'),
      text: d.querySelector('.lightbox__text')
    };
    var img = lb.img;
    lb.closeBtn.addEventListener('click', function (e) { if (!lbJustOpened(e)) lbClose(); });
    lb.zoomBtn.addEventListener('click', function (e) { if (!lbJustOpened(e)) lbToggle(null, e.detail === 0); });
    // 사진 둘레의 빈 곳을 누르면 닫아요. 키운 사진을 옮기다 잘못 닫히지 않게, 키웠을 때는 닫지 않아요.
    // 다른 곳에서 누르기 시작해 여기서 뗀 경우(설명 글자를 끌어 고르다 사진 위에서 뗀 경우 등)에는 닫지 않아요.
    d.addEventListener('pointerdown', function (e) { lbDownOn = e.target; });
    d.addEventListener('click', function (e) {
      var downOn = lbDownOn;
      lbDownOn = null;
      if (lbJustOpened(e) || e.target !== downOn) return;
      if (e.target === d || (e.target === lb.stage && !view.zoomed)) lbClose();
    });
    // Esc 키나 휴대폰의 뒤로 가기 몸짓으로 브라우저가 직접 닫았을 때도 뒷정리를 해요.
    // 닫자마자 다시 열었다면 이 알림은 지난번 것이라 무시해요.
    d.addEventListener('close', function () { if (!d.open) lbClosed(); });
    img.addEventListener('click', function (e) {
      if (lbNoClick) { lbNoClick = false; return; }
      if (lbJustOpened(e)) return;
      lbToggle(e, false);
    });
    img.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // 마우스로는 끌어서 옮겨요. 손가락으로 밀면 브라우저가 알아서 옮겨 줘요.
    img.addEventListener('pointerdown', function (e) {
      lbNoClick = false;
      if (!view.zoomed || e.pointerType === 'touch' || e.button !== 0) return;
      lbDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: lb.stage.scrollLeft, top: lb.stage.scrollTop, moved: false };
      try { img.setPointerCapture(e.pointerId); } catch (err) { /* 붙잡지 못해도 옮기는 데는 문제없어요 */ }
      e.preventDefault();
    });
    img.addEventListener('pointermove', function (e) {
      if (!lbDrag || e.pointerId !== lbDrag.id) return;
      var dx = e.clientX - lbDrag.x, dy = e.clientY - lbDrag.y;
      if (!lbDrag.moved && Math.abs(dx) + Math.abs(dy) > 4) {
        lbDrag.moved = true;
        d.classList.add('is-dragging');
      }
      if (lbDrag.moved) {
        lb.stage.scrollLeft = lbDrag.left - dx;
        lb.stage.scrollTop = lbDrag.top - dy;
      }
    });
    function endDrag(e) {
      if (!lbDrag || e.pointerId !== lbDrag.id) return;
      lbNoClick = lbDrag.moved;
      lbDrag = null;
      d.classList.remove('is-dragging');
    }
    img.addEventListener('pointerup', endDrag);
    img.addEventListener('pointercancel', endDrag);
    img.addEventListener('lostpointercapture', endDrag);
    // 키운 사진 칸에서는 방향키로 옮겨요. 브라우저마다 다르지 않게 직접 옮겨요.
    lb.stage.addEventListener('keydown', function (e) {
      if (!view.zoomed || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var step = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[e.key];
      if (!step) return;
      e.preventDefault();
      lb.stage.scrollBy(step[0], step[1]);
    });
  }

  // (x, y) 화면 위치가 사진의 어디(비율)인지, 사진 보는 칸의 어디인지 기억해요
  function lbAnchor(x, y) {
    var r = lb.stage.getBoundingClientRect(), img = lb.img;
    var ax = x - r.left, ay = y - r.top;
    return {
      fx: clamp01((lb.stage.scrollLeft + ax - img.offsetLeft) / (img.offsetWidth || 1)),
      fy: clamp01((lb.stage.scrollTop + ay - img.offsetTop) / (img.offsetHeight || 1)),
      ax: ax, ay: ay
    };
  }

  // 사진 크기를 바꾸고, 기억한 곳(a)이 같은 자리에 남도록 옮겨요
  function lbApply(a) {
    var s = view.zoomed ? view.zoom : view.fit;
    var st = lb.stage;
    lb.img.style.width = Math.max(1, Math.floor(view.w * s)) + 'px';
    lb.img.style.height = Math.max(1, Math.floor(view.h * s)) + 'px';
    lb.dlg.classList.toggle('can-zoom', view.canZoom);
    lb.dlg.classList.toggle('is-zoomed', view.zoomed);
    lb.zoomBtn.hidden = !view.canZoom;
    lb.zoomBtn.innerHTML = view.zoomed ? ICON.zoomOut + '화면에 맞추기' : ICON.zoomIn + '더 크게 보기';
    if (view.zoomed) {
      // 키웠을 때는 사진 칸에 들어가 화살표 키로도 옮길 수 있어요
      st.tabIndex = 0;
      st.setAttribute('role', 'region');
      st.setAttribute('aria-label', '키운 사진. 화살표 키로 옮겨 볼 수 있어요.');
    } else {
      if (document.activeElement === st) (view.canZoom ? lb.zoomBtn : lb.closeBtn).focus({ preventScroll: true });
      st.removeAttribute('tabindex');
      st.removeAttribute('role');
      st.removeAttribute('aria-label');
    }
    if (a) {
      st.scrollLeft = lb.img.offsetLeft + a.fx * lb.img.offsetWidth - a.ax;
      st.scrollTop = lb.img.offsetTop + a.fy * lb.img.offsetHeight - a.ay;
    } else {
      st.scrollLeft = 0;
      st.scrollTop = 0;
    }
  }

  // 화면에 맞는 크기(fit)와 키운 크기(zoom)를 원본 대비 배율로 정해요
  function lbLayout(a) {
    if (!view.w) return;
    var cs = getComputedStyle(lb.stage), r = lb.stage.getBoundingClientRect();
    var aw = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var ah = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var fit = Math.min(aw / view.w, ah / view.h, 2);
    view.fit = fit > 0 ? fit : 1;
    view.zoom = view.fit < 0.8 ? 1 : Math.min(view.fit * 2, 2);
    view.canZoom = view.zoom > view.fit * 1.2;
    if (!view.canZoom) view.zoomed = false;
    lbApply(a);
  }

  // e: 사진을 누른 이벤트(누른 자리를 기준으로 키워요), byKey: 키보드로 단추를 누름
  function lbToggle(e, byKey) {
    if (!view.canZoom) return;
    // 두 번 연달아 누르면(더블클릭, 두 번 톡톡) 키웠다가 바로 되돌아가지 않게 한 번만 바꿔요. 키보드는 그대로 받아요.
    if (!byKey && Date.now() - lbToggledAt < 400) return;
    lbToggledAt = Date.now();
    var r = lb.stage.getBoundingClientRect();
    var a = e ? lbAnchor(e.clientX, e.clientY) : lbAnchor(r.left + r.width / 2, r.top + r.height / 2);
    view.zoomed = !view.zoomed;
    lbApply(a);
  }

  // 창이 열린 동안 뒤 페이지가 스크롤되지 않게 막아요. 스크롤 막대가 사라진 만큼 오른쪽을 채워 화면이 흔들리지 않게 해요.
  function lbLockScroll() {
    var de = document.documentElement, gap = window.innerWidth - de.clientWidth;
    de.classList.add('lightbox-open');
    if (gap > 0) de.style.paddingRight = gap + 'px';
  }
  function lbUnlockScroll() {
    var de = document.documentElement;
    de.classList.remove('lightbox-open');
    de.style.paddingRight = '';
  }

  function lbOpen(fig) {
    var src = fig.querySelector('img');
    if (!src) return;
    if (!lb) lbBuild();
    if (lb.dlg.open) return;
    lbClosed(); // 지난번 창의 뒷정리가 아직 남았으면 먼저 끝내요
    lbActive = true;
    lbOpenedAt = Date.now();
    var img = lb.img, token = ++lbToken;
    lbTrigger = fig.querySelector('.photo__zoom');
    // 사진에서 화면 한가운데에 가장 가까운 곳(part)과, 그곳이 보이던 높이(high)를 기억해요
    var box = src.getBoundingClientRect(), tall = document.documentElement.clientHeight;
    lbSeat = { part: clamp01((tall / 2 - box.top) / (box.height || 1)) };
    lbSeat.high = (box.top + lbSeat.part * box.height) / tall;
    lbUrl = location.href;
    view.w = view.h = 0;
    view.zoomed = view.canZoom = false;
    img.removeAttribute('style');
    img.alt = src.alt;
    lb.status.textContent = '사진을 불러오는 중이에요.';
    lb.text.textContent = '';
    var fc = fig.querySelector('figcaption');
    if (fc) Array.prototype.forEach.call(fc.childNodes, function (n) { lb.text.appendChild(n.cloneNode(true)); });
    // 이 설명 칸은 넘치는 것을 잘라서, 낱말 풀이 말풍선이 보이지 않아요. 여기서는 낱말만 남기고, 풀이는 원래 페이지에서 보여 줘요.
    Array.prototype.forEach.call(lb.text.querySelectorAll('.term'), function (t) { t.parentNode.replaceChild(t.firstChild, t); });
    lb.cap.hidden = !lb.text.textContent.trim();
    lb.dlg.classList.remove('is-ready', 'is-zoomed', 'can-zoom', 'is-dragging');
    lb.zoomBtn.hidden = true;
    lb.stage.removeAttribute('tabindex');
    lb.stage.removeAttribute('role');
    lb.stage.removeAttribute('aria-label');
    lbLockScroll();
    lb.dlg.showModal();
    lb.closeBtn.focus();
    function ready() {
      if (token !== lbToken || view.w || !img.naturalWidth) return;
      view.w = img.naturalWidth;
      view.h = img.naturalHeight;
      lb.dlg.classList.add('is-ready');
      lbLayout(null);
    }
    img.onload = ready;
    img.onerror = function () { if (token === lbToken) lb.status.textContent = '사진을 불러오지 못했어요.'; };
    img.src = src.currentSrc || src.src;
    if (img.complete) ready();
    // 휴대폰에서 뒤로 가기를 누르면 페이지를 떠나지 않고 이 창만 닫히게, 방문 기록을 하나 넣어 둬요.
    // 방금 닫으며 부른 뒤로 가기가 아직 끝나지 않았으면, 끝난 뒤(popstate)에 넣어요.
    if (!lbSkipPop) lbPush();
  }

  function lbPush() {
    try {
      history.pushState(history.state, ''); // 적어 둔 것(펼친 질문)도 그대로 옮겨 적어요
      lbPushed = true;
    } catch (err) {
      lbPushed = false;
    }
  }

  // 닫기 단추, 빈 곳 누르기, 뒤로 가기로 닫을 때는 바로 뒷정리까지 해요
  function lbClose() {
    if (lb.dlg.open) lb.dlg.close();
    lbClosed();
  }

  function lbClosed() {
    if (!lbActive) return;
    lbActive = false;
    lbToken++;
    lbDrag = null;
    lb.dlg.classList.remove('is-dragging');
    lb.img.onload = lb.img.onerror = null;
    lbUnlockScroll();
    if (lbPushed) {
      lbPushed = false;
      lbSkipPop = true;
      history.back();
    }
    lbReseat();
    lbTrigger.focus({ preventScroll: true });
  }

  // 누른 사진을 창을 열기 전에 보이던 높이에 다시 놓아, 읽던 자리로 돌아오게 해요.
  // 사진을 보는 동안 휴대폰을 돌렸거나, 브라우저가 화면을 주소의 #이름 자리로 옮겼을 때 필요해요.
  function lbReseat() {
    if (!lbTrigger.isConnected) return;
    var box = lbTrigger.previousElementSibling.getBoundingClientRect(); // 단추 바로 앞의 사진
    var gap = box.top + lbSeat.part * box.height - lbSeat.high * document.documentElement.clientHeight;
    window.scrollBy({ top: Math.abs(gap) > 1 ? gap : 0, behavior: 'instant' }); // 0이어도 불러서, 미끄러지기 시작한 화면을 멈춰요
  }

  if (HAS_DIALOG) {
    // 아이폰 Safari는 document에만 걸린 누름 듣기로는 톡 누름을 클릭으로 바꿔 주지 않을 때가 있어요.
    // 그래서 본문(main)에 걸어요. 사진은 모두 본문 안에 있어요.
    (document.getElementById('main') || document).addEventListener('click', function (e) {
      var hit = e.target.closest && e.target.closest('.photo__zoom, .photo--zoomable > img');
      var fig = hit && hit.closest('.photo--zoomable');
      if (fig) lbOpen(fig);
    });
    window.addEventListener('popstate', function () {
      if (lbSkipPop) {
        lbSkipPop = false;
        if (lbActive && !lbPushed) lbPush(); // 닫자마자 다시 열었어요
      } else if (lbActive) {
        lbPushed = false;
        lbClose();
      } else return; // 사진 창과 상관없는 이동이에요
      // 주소에 #이름이 있으면 크롬은 이 알림 바로 뒤에 화면을 그 자리로 옮기고 초점도 지워요.
      // 미끄러지지 않고 한 번에 옮기게 해 두고, 다음 화면이 그려지기 전에 모두 되돌려요.
      // 사진을 아직 다 받지 못했으면 크롬은 그 자리로 거듭 가려고 하는데, 미끄러지기 전에 되돌려 놓으면 그만둬요.
      var root = document.documentElement;
      root.style.scrollBehavior = 'auto';
      requestAnimationFrame(function () {
        var here = location.href === lbUrl; // 아니면 그사이 다른 #이름으로 갔어요
        if (here) lbReseat();
        root.style.scrollBehavior = '';
        if (here && document.activeElement === document.body) (lbActive ? lb.closeBtn : lbTrigger).focus({ preventScroll: true });
      });
    });
    window.addEventListener('resize', function () {
      if (!lb || !lb.dlg.open || !view.w) return;
      var r = lb.stage.getBoundingClientRect();
      lbLayout(view.zoomed ? lbAnchor(r.left + r.width / 2, r.top + r.height / 2) : null);
    });
  }

  /* ---------- 난이도 ---------- */
  N.level = function (n) {
    var words = ['', '쉬움', '보통', '어려움'];
    var dots = '';
    for (var i = 1; i <= 3; i++) dots += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return '<span class="level" title="난이도: ' + words[n] + '"><span class="level__dots" aria-hidden="true">' +
      dots + '</span>' + words[n] + '</span>';
  };

  N.bookLink = function (b) {
    if (b.doi) return 'https://doi.org/' + b.doi;
    return b.url || '';
  };

  /* ---------- 머리말과 꼬리말 ---------- */
  var NAV = [
    { href: 'index.html', label: '처음', page: 'home' },
    { href: 'functions.html', label: '기능별 사례', page: 'functions' },
    { href: 'principles.html', label: '자연의 원칙', page: 'principles' },
    { href: 'people.html', label: '사람과 책', page: 'people' },
    { href: 'questions.html', label: '질문 노트', page: 'questions' },
    { href: 'about.html', label: '생체모방이란', page: 'about' }
  ];

  function header(active) {
    var items = NAV.map(function (n) {
      var cur = n.page === active || (active === 'case' && n.page === 'functions');
      return '<li><a href="' + n.href + '"' + (cur ? ' aria-current="page"' : '') + '>' + n.label + '</a></li>';
    }).join('');
    return '<div class="bar wrap">' +
      '<a class="brand" href="index.html">' + N.site.name + '</a>' +
      '<nav class="nav" aria-label="주요 메뉴"><ul>' + items + '</ul></nav></div>';
  }

  function footer() {
    var links = NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + '</a></li>'; }).join('');
    return '<div class="foot wrap">' +
      '<div class="foot__promise"><h2>이 사이트의 약속</h2>' +
      '<p>사진은 모두 실제로 찍은 사진이에요. AI로 만든 이미지는 쓰지 않아요. 원리를 보여 주는 그림에는 <span class="badge badge--diagram">설명 그림</span> 표시를 붙였어요.</p>' +
      '<p>사례마다 원래 논문과 출처를 적고, 사진에는 찍은 사람과 이용 허락을 밝혀요.</p></div>' +
      '<nav aria-label="바닥 메뉴"><ul class="foot__nav">' + links + '</ul></nav>' +
      '<p class="foot__small">자연에서 영감을 받은 레오나르도 다빈치처럼 사고하기 위한 시크릿 노트예요. 생체모방을 함께 공부하려고 만들었어요.</p>' +
      '</div>';
  }

  /* 용어 풀이 말풍선이 화면 밖으로 잘리지 않게 놓아요.
     왼쪽이나 오른쪽으로 넘치면 넘친 만큼 옆으로 옮기고, 위가 좁으면 낱말 아래에 펼쳐요. */
  var TIP_GAP = 8;
  function placeTip(term) {
    var tip = term && term.querySelector('.term__tip');
    if (!tip) return;
    term.classList.remove('term--below');
    tip.style.left = '0px';
    var r = tip.getBoundingClientRect();
    if (!r.width) return; // 아직 펼쳐지지 않았어요
    var last = document.documentElement.clientWidth - TIP_GAP - r.width;
    var x = Math.max(TIP_GAP, Math.min(r.left, last));
    tip.style.left = (x - r.left) + 'px';
    if (r.top < TIP_GAP) term.classList.add('term--below');
  }
  function openTip(e) {
    var term = e.target.closest && e.target.closest('.term');
    if (!term || e.target.closest('.term__tip')) return; // 말풍선 위로 옮겨 가면 그대로 둬요
    term.classList.remove('term--closed');
    placeTip(term);
  }
  function eachOpenTerm(fn) {
    Array.prototype.forEach.call(document.querySelectorAll('.term:focus, .term:hover'), function (t) { fn(t); });
  }
  ['mouseover', 'focusin', 'click'].forEach(function (k) { document.addEventListener(k, openTip); });
  // 휴대폰을 돌리거나 창 크기를 바꾸면 펼쳐 둔 말풍선을 다시 놓아요
  window.addEventListener('resize', function () { eachOpenTerm(placeTip); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') eachOpenTerm(function (t) { t.classList.add('term--closed'); });
  });

  var page = document.body.getAttribute('data-page');
  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.innerHTML = header(page);
  if (f) f.innerHTML = footer();

  // 주소에 #이름이 있으면 그 자리에서 열려요. 여는 동안에는 미끄러지지 않고 바로 가요.
  // 미끄러지는 사이에 글꼴이 도착하면 줄이 다시 나뉘어 엉뚱한 곳에 멈춰요. 다 열리면 전처럼 부드럽게 움직여요.
  document.documentElement.style.scrollBehavior = 'auto';
  window.addEventListener('load', function () { document.documentElement.style.scrollBehavior = ''; });
})();
