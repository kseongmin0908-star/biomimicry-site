/*
 * 설명 그림
 * 사진으로 보여줄 수 없는 원리를 직접 그린 SVG예요. AI로 만든 그림이 아니에요.
 * 각 그림은 { title, html, caption, init(root) } 를 돌려줘요.
 * 색: 이끼색 = 자연의 해법, 물총새색 = 사람의 적용
 * 너비가 660인 그림은 가운데(330)를 비워 두고 그려요. 휴대폰에서는 가운데를 나눠 위아래로 쌓기 때문이에요.
 * 그래서 설명 글에는 '왼쪽', '오른쪽' 대신 그림 속 이름을 써요.
 */
(function () {
  'use strict';
  var N = window.NATURE = window.NATURE || {};
  N.diagrams = {};

  function circles(list, cls, r) {
    return list.map(function (p) {
      return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 3) + '"/>';
    }).join('');
  }

  /* ---------------------------------------------------------- 연잎 */
  N.diagrams.lotus = function () {
    // 연잎 표면의 돌기 (반지름 7)
    var bumps = 'M370,166';
    var wax = '';
    for (var x = 370; x < 636; x += 14) {
      bumps += ' a7,7 0 0,1 14,0';
      wax += '<circle class="dg-wax" cx="' + (x + 7) + '" cy="158.6" r="1.3"/>' +
             '<circle class="dg-wax" cx="' + (x + 2.6) + '" cy="161" r="1.1"/>' +
             '<circle class="dg-wax" cx="' + (x + 11.4) + '" cy="161" r="1.1"/>';
    }
    bumps += ' V178 H370 Z';

    var svg = svgBox('lotus', '0 70 660 124', '보통 잎과 연잎 위의 물방울',
      '왼쪽 보통 잎에서는 물방울이 납작하게 퍼져 있고, 오른쪽 연잎에서는 물방울이 작은 돌기 끝에 공처럼 얹혀 있어요. 잎을 기울이면 연잎의 물방울만 굴러가며 먼지를 쓸어 가요.',
      // 보통 잎
      '<g class="leaf leaf--plain">' +
        '<rect class="dg-surface" x="20" y="160" width="270" height="18" rx="3"/>' +
        circles([[46, 157], [68, 157], [128, 157], [178, 157], [246, 157], [268, 157]], 'dg-dirt') +
        '<g class="drop drop--plain"><path class="dg-water" d="M95,160 A78.3,78.3 0 0,1 215,160 Z"/></g>' +
      '</g>' +
      // 연잎
      '<g class="leaf leaf--lotus">' +
        '<path class="dg-surface" d="' + bumps + '"/>' + wax +
        circles([[391, 155], [419, 155]], 'dg-dirt') +
        circles([[503, 155], [531, 155], [559, 155], [587, 155]], 'dg-dirt dg-dirt--swept') +
        '<g class="drop drop--lotus">' +
          '<path class="dg-water" d="M457.7,159 A36,36 0 1,1 482.3,159 Z"/>' +
          circles([[462, 148], [474, 151], [468, 141], [478, 143]], 'dg-dirt dg-dirt--picked') +
        '</g>' +
      '</g>',
      { y: 64, h: 138 }); // 휴대폰에서는 기울인 잎 끝이 잘리지 않게 위아래를 조금 더 보여 줘요

    var html =
      '<div class="dg-lotus-wrap">' + svg +
      '<div class="dg-pair">' +
        '<p><b>보통 잎</b> <span data-plain>물이 넓게 퍼져 잎에 달라붙어요.</span></p>' +
        '<p><b>연잎</b> <span data-lotus>물방울이 돌기 끝에만 닿아 공처럼 서요. 접촉각은 약 160°예요.</span></p>' +
      '</div>' +
      '<button type="button" class="btn btn--quiet" data-tilt>잎 기울여 보기</button>' +
      '</div>';

    return {
      title: '물방울은 왜 연잎에서만 굴러갈까',
      html: html,
      caption: '연잎 표면의 작은 점은 왁스 결정, 갈색 점은 먼지예요. 크기는 이해하기 쉽게 과장했어요.',
      init: function (root) {
        var btn = root.querySelector('[data-tilt]');
        var wrap = root.querySelector('.dg-lotus-wrap');
        var plain = root.querySelector('[data-plain]');
        var lotus = root.querySelector('[data-lotus]');
        var text = {
          flat: ['물이 넓게 퍼져 잎에 달라붙어요.', '물방울이 돌기 끝에만 닿아 공처럼 서요. 접촉각은 약 160°예요.'],
          tilt: ['기울여도 물이 잘 움직이지 않고, 먼지가 그대로 남아요.', '조금만 기울여도 굴러가며 먼지를 쓸어 가요.']
        };
        lotus.parentNode.setAttribute('aria-live', 'polite');
        btn.addEventListener('click', function () {
          var on = !wrap.classList.contains('is-tilted');
          wrap.classList.toggle('is-tilted', on);
          btn.textContent = on ? '잎 다시 눕히기' : '잎 기울여 보기';
          var t = on ? text.tilt : text.flat;
          plain.textContent = t[0];
          lotus.textContent = t[1];
        });
      }
    };
  };

  /* ---------------------------------------------------------- 우엉 열매와 벨크로 */
  N.diagrams.burdock = function () {
    function hooks(x0, cls) {
      var s = '';
      for (var x = x0; x < x0 + 260; x += 40) {
        s += '<path class="' + cls + '" d="M' + x + ',196 V122 a9,9 0 0,1 18,0 v10"/>';
      }
      return s;
    }
    function loops(x0, cy, ry) {
      var s = '';
      for (var x = x0; x < x0 + 260; x += 40) {
        s += '<ellipse class="dg-loop" cx="' + (x + 9) + '" cy="' + cy + '" rx="6" ry="' + ry + '"/>';
      }
      return s;
    }
    var svg = svgBox('burdock', '0 0 660 250', '우엉 열매의 갈고리와 벨크로',
      '왼쪽은 우엉 열매의 갈고리 가시가 동물 털의 고리에 걸린 모습, 오른쪽은 벨크로의 갈고리 면이 고리 면에 걸린 모습이에요.',
      // 자연
      '<path class="dg-fur-band" d="M20,30 h270 v16 h-270 Z"/>' +
      loops(30, 82, 37) +
      hooks(30, 'dg-hook') +
      '<rect class="dg-burr" x="20" y="196" width="270" height="20" rx="10"/>' +
      '<text class="dg-label" x="20" y="22">동물 털</text>' +
      '<text class="dg-label" x="20" y="238">우엉 열매의 갈고리 가시</text>' +
      // 사람
      '<rect class="dg-strip" x="370" y="30" width="270" height="16" rx="3"/>' +
      loops(380, 82, 37) +
      hooks(380, 'dg-hook dg-hook--human') +
      '<rect class="dg-strip" x="370" y="196" width="270" height="16" rx="3"/>' +
      '<text class="dg-label" x="370" y="22">고리 면</text>' +
      '<text class="dg-label" x="370" y="238">갈고리 면</text>' +
      divider(20, 230));
    return {
      title: '갈고리가 고리에 걸려요',
      html: svg + '<div class="dg-pair"><p><b class="is-nature">자연</b> 열매의 갈고리 가시가 털의 고리에 걸려요.</p><p><b class="is-human">사람</b> 벨크로는 갈고리 면과 고리 면 두 장으로 같은 일을 해요.</p></div>',
      caption: '실제 갈고리는 1 mm보다 작아요. 모양을 알아보기 쉽게 크게 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 물총새와 신칸센 */
  N.diagrams.kingfisher = function () {
    var about = '맨 위는 끝에서부터 조금씩 굵어지는 물총새 부리예요. 가운데 예전 열차는 앞이 뭉툭해서 터널 앞에 강한 압력 파도가 생기고, 아래 500계는 앞이 길고 가늘어서 압력 파도가 약해요.';
    // 휴대폰: 열차의 뒷부분을 덜 그려서, 앞부분과 압력 파도와 터널이 한 화면에 들어오게 해요
    var phone =
      '<circle class="dg-bird" cx="46" cy="40" r="26"/>' +
      '<path class="dg-bird-belly" d="M24,54 a26,26 0 0,0 44,0 Z"/>' +
      '<circle class="dg-eye" cx="54" cy="33" r="3.5"/>' +
      '<path class="dg-beak" d="M68,29 L216,42 L68,53 Z"/>' +
      txt(16, 96, '물총새 부리: 끝에서부터 조금씩 굵어져요') +
      '<rect class="dg-tunnel" x="268" y="128" width="72" height="76"/>' + txt(284, 171, '터널', 'dg-label--muted') +
      '<rect class="dg-train" x="-10" y="146" width="120" height="44"/>' +
      '<path class="dg-train" d="M110,146 C150,146 172,168 174,190 L110,190 Z"/>' +
      '<path class="dg-wave dg-wave--strong" d="M192,134 Q210,168 192,202"/>' +
      '<path class="dg-wave dg-wave--strong" d="M210,134 Q228,168 210,202"/>' +
      '<path class="dg-wave dg-wave--strong" d="M228,134 Q246,168 228,202"/>' +
      txt(16, 226, '예전 열차(0계): 앞이 짧고 뭉툭해서') + txt(16, 247, '공기가 한꺼번에 눌려요') +
      '<rect class="dg-tunnel" x="268" y="276" width="72" height="76"/>' + txt(284, 319, '터널', 'dg-label--muted') +
      '<rect class="dg-train dg-train--new" x="-10" y="294" width="30" height="44"/>' +
      '<path class="dg-train dg-train--new" d="M20,294 C92,296 162,314 196,334 L196,338 L20,338 Z"/>' +
      '<path class="dg-wave dg-wave--soft" d="M214,284 Q226,314 214,346"/>' +
      txt(16, 374, '500계: 앞이 길고 조금씩 굵어져서') + txt(16, 395, '공기가 천천히 비켜나요');
    var svg = svgBox('kingfisher', '0 0 660 320', '물총새 부리와 고속열차 앞모습', about,
      // 물총새
      '<circle class="dg-bird" cx="92" cy="58" r="26"/>' +
      '<path class="dg-bird-belly" d="M70,72 a26,26 0 0,0 44,0 Z"/>' +
      '<circle class="dg-eye" cx="100" cy="51" r="3.5"/>' +
      '<path class="dg-beak" d="M114,47 L262,60 L114,71 Z"/>' +
      '<text class="dg-label" x="280" y="64">물총새 부리: 끝에서부터 조금씩 굵어져요</text>' +
      // 예전 열차
      '<rect class="dg-tunnel" x="430" y="122" width="210" height="76"/>' +
      '<text class="dg-label dg-label--muted" x="600" y="164">터널</text>' +
      '<rect class="dg-train" x="20" y="140" width="226" height="44"/>' +
      '<path class="dg-train" d="M246,140 C286,140 308,162 310,184 L246,184 Z"/>' +
      '<path class="dg-wave dg-wave--strong" d="M328,128 Q346,162 328,196"/>' +
      '<path class="dg-wave dg-wave--strong" d="M346,128 Q364,162 346,196"/>' +
      '<path class="dg-wave dg-wave--strong" d="M364,128 Q382,162 364,196"/>' +
      '<text class="dg-label" x="20" y="214">예전 열차(0계): 앞이 짧고 뭉툭해서 공기가 한꺼번에 눌려요</text>' +
      // 500계
      '<rect class="dg-tunnel" x="430" y="226" width="210" height="76"/>' +
      '<text class="dg-label dg-label--muted" x="600" y="268">터널</text>' +
      '<rect class="dg-train dg-train--new" x="20" y="244" width="130" height="44"/>' +
      '<path class="dg-train dg-train--new" d="M150,244 C222,246 292,264 326,284 L326,288 L150,288 Z"/>' +
      '<path class="dg-wave dg-wave--soft" d="M344,234 Q356,264 344,296"/>' +
      '<text class="dg-label" x="20" y="316">500계: 앞이 길고 조금씩 굵어져서 공기가 천천히 비켜나요</text>',
      { box: '0 0 330 404', body: phone, desc: about });
    return {
      title: '앞모습이 압력 파도를 바꿔요',
      html: svg,
      caption: '진한 곡선은 강한 압력 파도, 옅은 곡선은 약한 압력 파도예요. 길이와 굵기는 비교하기 쉽게 단순하게 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 그림 도우미 */
  function r1(n) { return Math.round(n * 10) / 10; }
  function pt(p) { return r1(p[0]) + ',' + r1(p[1]); }

  // 여러 점을 부드럽게 잇는 곡선
  function smooth(pts) {
    var d = 'M' + pt(pts[0]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) +
           ' ' + pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) +
           ' ' + pt(p2);
    }
    return d;
  }

  // 화살촉. 그림마다 id가 달라야 해요.
  function marker(id, cls) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path class="' + cls + '" d="M0,0 L10,5 L0,10 Z"/></marker>';
  }

  function txt(x, y, s, cls, anchor) {
    return '<text class="dg-label' + (cls ? ' ' + cls : '') + '" x="' + x + '" y="' + y + '"' +
      (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + s + '</text>';
  }

  // 같은 그림을 한 페이지에 여러 번 넣을 때, 화살촉 같은 조각의 id가 겹치지 않게 꼬리표를 붙여요
  function retag(body, tail) {
    return body.replace(/\bid="(dg-[^"]+)"/g, 'id="$1' + tail + '"').replace(/url\(#(dg-[^)]+)\)/g, 'url(#$1' + tail + ')');
  }
  // 화면을 읽어 주는 설명도 쌓은 모양에 맞게 바꿔요: 왼쪽 → 위 그림, 오른쪽 → 아래 그림
  function stackedDesc(desc) {
    function name(side) { return side === '왼쪽' ? '위 그림' : '아래 그림'; }
    return desc
      .replace(/(왼쪽|오른쪽) (위|아래)는/g, function (_, a, b) { return name(a) + '의 ' + b + '쪽은'; })
      .replace(/(왼쪽|오른쪽) /g, function (_, a) { return name(a) + '의 '; })
      .replace(/왼쪽|오른쪽/g, name);
  }

  // 그림 한 장을 두 가지로 만들어요. 화면 너비에 맞는 쪽만 CSS가 보여 줘요.
  //   dg-wide: 가로로 긴 그림 하나 (컴퓨터)
  //   dg-half: 가운데(330)를 나눠 위아래로 쌓은 두 장 (휴대폰)
  // phone으로 휴대폰 그림을 바꿀 수 있어요.
  //   { y, h }           나누되, 보여 줄 높이만 바꿔요
  //   { box, body, desc } 나누지 않고, 따로 그린 그림 한 장을 써요
  function svgBox(name, vb, title, desc, body, phone) {
    function svg(tail, box, inner, about) {
      var id = 'dg-' + name + tail;
      return '<svg class="dg dg-' + name + '" viewBox="' + box + '"' + (about
        ? ' role="img" aria-labelledby="' + id + '-t ' + id + '-d"><title id="' + id + '-t">' + title + '</title><desc id="' + id + '-d">' + about + '</desc>'
        : ' aria-hidden="true">') + inner + '</svg>';
    }
    var wide = '<div class="dg-wide">' + svg('', vb, body, desc) + '</div>';
    if (phone && phone.body) return wide + '<div class="dg-half">' + svg('-m', phone.box, retag(phone.body, '-m'), phone.desc) + '</div>';
    var v = vb.split(' ').map(Number);
    if (phone) { v[1] = phone.y; v[3] = phone.h; }
    return wide +
      '<div class="dg-half">' + svg('-a', '0 ' + v[1] + ' 330 ' + v[3], retag(body, '-a'), stackedDesc(desc)) + '</div>' +
      '<div class="dg-half dg-half--second">' + svg('-b', '330 ' + v[1] + ' 330 ' + v[3], retag(body, '-b')) + '</div>';
  }

  // 그림 아래 두 설명. 휴대폰에서는 첫 설명이 위 그림 아래로, 둘째 설명이 아래 그림 아래로 들어가요.
  // 두 설명이 두 그림과 하나씩 짝이 아닐 때는 apart를 켜서, 두 그림 뒤에 함께 둬요.
  function pair(a, b, apart) { return '<div class="dg-pair' + (apart ? ' dg-pair--apart' : '') + '"><p>' + a + '</p><p>' + b + '</p></div>'; }
  function tag(s, kind) { return '<b' + (kind ? ' class="is-' + kind + '"' : '') + '>' + s + '</b> '; }

  var divider = function (y1, y2) { return '<line class="dg-divider" x1="330" y1="' + y1 + '" x2="330" y2="' + y2 + '"/>'; };

  // 시계 방향으로 도는 작은 소용돌이
  function eddy(cx, cy, rad, mk) {
    return '<path class="dg-eddy" d="M' + (cx - rad) + ',' + cy + ' A' + rad + ',' + rad + ' 0 1,1 ' + cx + ',' + (cy + rad) + '" marker-end="url(#' + mk + ')"/>';
  }

  /* ---------------------------------------------------------- 게코도마뱀 */
  N.diagrams.gecko = function () {
    var offs = [0, -5, -9, -4, -1, -6, -10, -5, -2, -7, -3, 0, -6, -9, -4, -1, -5, -8, -3];
    function wall(x0) { return offs.map(function (o, i) { return [x0 + i * 15, 210 + o]; }); }
    function rock(pts) { return '<path class="dg-rock" d="M' + pts.map(pt).join(' L') + ' V240 H' + pts[0][0] + ' Z"/>'; }
    function dot(p) { return '<circle class="dg-contact" cx="' + p[0] + '" cy="' + p[1] + '" r="4"/>'; }

    // 왼쪽: 굵은 털 하나. 털 끝이 평평해서 벽의 가장 높은 곳에만 닿아요.
    var left = wall(20), padL = 98, padR = 222;
    var under = left.filter(function (p) { return p[0] >= padL && p[0] <= padR; });
    var padY = Math.min.apply(null, under.map(function (p) { return p[1]; }));
    var touch = under.filter(function (p) { return p[1] - padY < 1.5; });
    var thick =
      '<rect class="dg-hairfill" x="141" y="44" width="28" height="' + (padY - 12 - 44 + 2) + '" rx="4"/>' +
      '<rect class="dg-hairfill" x="' + padL + '" y="' + (padY - 12) + '" width="' + (padR - padL) + '" height="12" rx="4"/>';

    // 오른쪽: 끝이 여러 갈래로 갈라진 털. 갈래마다 굴곡을 따라 벽에 닿아요.
    var right = wall(370), forks = [[432, 138], [505, 138], [578, 138]];
    var split = '<path class="dg-hairline dg-hairline--thick" d="M505,44 V98"/>';
    forks.forEach(function (f) { split += '<path class="dg-hairline dg-hairline--mid" d="M505,94 L' + f[0] + ',' + f[1] + '"/>'; });
    var fibers = '';
    right.forEach(function (p) {
      var f = forks[p[0] < 468 ? 0 : p[0] < 542 ? 1 : 2];
      fibers += '<path class="dg-hairline" d="M' + f[0] + ',' + f[1] + ' C' + f[0] + ',' + (f[1] + 34) + ' ' + p[0] + ',' + (p[1] - 36) + ' ' + p[0] + ',' + (p[1] - 3) + '"/>' +
        '<path class="dg-spatula" d="M' + (p[0] - 4) + ',' + (p[1] - 2) + ' H' + (p[0] + 4) + '"/>';
    });

    var svg = svgBox('gecko', '0 0 660 276', '굵은 털 하나와 끝이 갈라진 털이 벽에 닿는 모습',
      '왼쪽의 굵은 털 하나는 울퉁불퉁한 벽의 높은 곳 두 군데에만 닿아요. 오른쪽 털은 끝이 여러 갈래로 갈라져, 갈래마다 벽의 굴곡을 따라 열아홉 군데에 닿아요.',
      rock(left) + thick + touch.map(dot).join('') +
      rock(right) + split + fibers + right.map(dot).join('') +
      txt(20, 28, '굵은 털 하나') + txt(370, 28, '끝이 여러 갈래로 갈라진 털') +
      txt(20, 266, '벽에 닿는 곳 ' + touch.length + '군데') + txt(370, 266, '벽에 닿는 곳 ' + right.length + '군데', 'dg-label--nature') +
      divider(14, 262));

    return {
      title: '털이 갈라질수록 벽에 더 많이 닿아요',
      html: svg + pair(
        tag('굵은 털') + '울퉁불퉁한 벽의 높은 곳 몇 군데에만 닿아요.',
        tag('갈라진 털', 'nature') + '가는 끝이 굴곡을 따라 벽에 바짝 다가가요. 닿는 곳마다 반데르발스 힘이 조금씩 생겨, 모두 합치면 몸무게를 버텨요.'),
      caption: '노란 점이 벽에 닿는 곳이에요. 털과 벽은 알아보기 쉽게 크게 그렸어요. 실제 털 한 가닥의 끝은 수백 갈래이고, 발가락 전체로는 털이 수백만 가닥이에요.'
    };
  };

  /* ---------------------------------------------------------- 홍합 */
  N.diagrams.mussel = function () {
    var plaques = [[50, 197], [96, 195], [142, 191], [192, 188], [242, 192]];
    var start = [150, 100], threads = '', pads = '';
    plaques.forEach(function (p) {
      var dx = (p[0] - start[0]) * 0.55, dy = (p[1] - start[1]) * 0.55;
      var len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len, ny = dx / len;
      var n = Math.max(4, Math.round(len / 8)), d = 'M' + pt(start);
      for (var i = 1; i <= n; i++) {
        var s = i === n ? 0 : (i % 2 ? 3 : -3);
        d += ' L' + pt([start[0] + dx * i / n + nx * s, start[1] + dy * i / n + ny * s]);
      }
      threads += '<path class="dg-thread dg-thread--soft" d="' + d + '"/>' +
        '<path class="dg-thread dg-thread--stiff" d="M' + pt([start[0] + dx, start[1] + dy]) + ' L' + pt(p) + '"/>';
      pads += '<ellipse class="dg-plaque" cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="9" ry="4"/>';
    });
    var rockTop = [[20, 200]].concat(plaques, [[290, 190]]);

    var svg = svgBox('mussel', '0 0 660 312', '홍합의 족사와 홍합에게 배운 코팅',
      '왼쪽은 물속 바위에 붙은 홍합이에요. 껍데기에서 실 다섯 가닥이 뻗어, 실 끝의 접착판이 바위에 붙어 있어요. 실의 몸 쪽은 물결 모양으로 잘 늘어나고, 바위 쪽은 곧고 뻣뻣해요. 오른쪽은 도파민 용액이 담긴 그릇 속의 동그라미, 네모, 세모 물체가 모두 파란 막으로 덮인 모습이에요.',
      '<rect class="dg-seabg" x="20" y="26" width="270" height="200"/>' +
      '<path class="dg-rock" d="' + smooth(rockTop) + ' V236 H20 Z"/>' +
      threads + pads +
      '<ellipse class="dg-shell" cx="150" cy="76" rx="62" ry="24" transform="rotate(-10 150 76)"/>' +
      // 범례
      '<path class="dg-thread dg-thread--soft" d="M22,252 L28,248 L34,256 L40,248 L46,256 L52,248 L58,252"/>' + txt(70, 258, '몸 쪽 실: 잘 늘어나요') +
      '<path class="dg-thread dg-thread--stiff" d="M22,274 H58"/>' + txt(70, 280, '바위 쪽 실: 뻣뻣해요') +
      '<ellipse class="dg-plaque" cx="40" cy="298" rx="9" ry="4"/>' + txt(70, 302, '접착판: 도파가 많아요') +
      // 사람
      '<path class="dg-solution" d="M400,104 H590 V214 Q590,220 584,220 H406 Q400,220 400,214 Z"/>' +
      '<path class="dg-beaker" d="M398,64 V214 Q398,222 406,222 H584 Q592,222 592,214 V64"/>' +
      txt(408, 94, '도파민 용액', 'dg-label--muted') +
      '<circle class="dg-coated" cx="446" cy="165" r="20"/>' +
      '<rect class="dg-coated" x="480" y="145" width="40" height="40" rx="2"/>' +
      '<path class="dg-coated" d="M536,185 L576,185 L556,148 Z"/>' +
      txt(370, 258, '담그기만 하면 어떤 재료든') + txt(370, 280, '얇은 막(파란 테두리)이 덮여요') +
      txt(20, 16, '홍합의 족사') + txt(370, 16, '홍합에게 배운 코팅') +
      divider(8, 300));

    return {
      title: '실과 접착판으로 젖은 바위를 붙잡아요',
      html: svg + pair(
        tag('자연', 'nature') + '홍합은 발에서 실을 뽑아, 실 끝의 접착판을 젖은 바위에 붙여요. 실의 몸 쪽은 잘 늘어나 파도의 충격을 받아 내요.',
        tag('사람', 'human') + '홍합 접착 단백질을 닮은 도파민 용액에 담그면 금속(동그라미), 플라스틱(네모), 도자기(세모) 모두 얇은 막으로 덮여요.'),
      caption: '실의 개수와 굵기는 단순하게 그렸어요. 실제 홍합 한 마리는 실을 수십 가닥 넘게 만들어요.'
    };
  };

  /* ---------------------------------------------------------- 소금쟁이 */
  N.diagrams.waterstrider = function () {
    var hairs = '';
    for (var a = 0; a < 360; a += 20) {
      var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
      hairs += '<path class="dg-hair" d="M' + pt([505 + c * 14, 106 + s * 14]) + ' L' + pt([505 + c * 22, 106 + s * 22]) + '"/>';
    }
    var dimple = 'M370,110 H438 C468,110 476,131 505,131 C534,131 542,110 572,110 H640';
    var svg = svgBox('waterstrider', '0 50 660 206', '털이 없는 다리와 소금쟁이 다리의 단면',
      '왼쪽은 털이 없는 다리가 물에 젖어 물속으로 가라앉은 모습이에요. 오른쪽은 털로 덮인 소금쟁이 다리예요. 털 사이에 공기가 갇혀 있고, 물 표면이 다리 밑에서 오목하게 눌려 다리를 위로 받쳐요.',
      '<defs>' + marker('dg-ar-ws', 'dg-head') + '</defs>' +
      '<path class="dg-pool" d="M20,110 H290 V222 H20 Z"/><path class="dg-waterline" d="M20,110 H290"/>' +
      '<circle class="dg-leg" cx="150" cy="168" r="14"/>' +
      '<path class="dg-flow" d="M196,130 V194" marker-end="url(#dg-ar-ws)"/>' +
      '<path class="dg-pool" d="' + dimple + ' V222 H370 Z"/><path class="dg-waterline" d="' + dimple + '"/>' +
      '<circle class="dg-air" cx="505" cy="106" r="23"/>' + hairs +
      '<circle class="dg-leg" cx="505" cy="106" r="14"/>' +
      '<path class="dg-flow" d="M505,206 V150" marker-end="url(#dg-ar-ws)"/>' + txt(516, 190, '받쳐 주는 힘') +
      txt(20, 70, '털이 없는 다리') + txt(370, 70, '털로 덮인 소금쟁이 다리') +
      txt(20, 246, '물이 스며들어 가라앉아요') + txt(370, 246, '털 사이 공기 덕분에 떠 있어요', 'dg-label--nature') +
      divider(56, 236));

    return {
      title: '털 사이 공기가 다리를 띄워요',
      html: svg + pair(
        tag('털 없는 다리') + '물이 다리 표면에 스며들어 다리를 감싸요. 그러면 물 표면이 받쳐 주지 못해요.',
        tag('소금쟁이 다리', 'nature') + '털 사이와 털의 홈 속에 공기가 갇혀 물이 스며들지 못해요. 물 표면은 오목하게 눌리기만 하고, 다시 평평해지려는 힘이 다리를 받쳐요.'),
      caption: '다리를 가로로 잘라 본 모습이에요. 실제 털은 머리카락보다 훨씬 가늘고 훨씬 빽빽해요.'
    };
  };

  /* ---------------------------------------------------------- 상어 피부 */
  N.diagrams.shark = function () {
    var left = '<rect class="dg-skin" x="20" y="172" width="270" height="40"/>';
    [70, 155, 240].forEach(function (x) {
      left += '<path class="dg-rub" d="M' + (x - 16) + ',172 H' + (x + 16) + '"/>' + eddy(x, 152, 16, 'dg-ar-sh');
    });
    var rib = 'M370,212 V178';
    for (var x = 370; x < 640; x += 18) rib += ' L' + (x + 9) + ',196 L' + (x + 18) + ',178';
    rib += ' V212 Z';
    var right = '<path class="dg-skin" d="' + rib + '"/>';
    [424, 514, 604].forEach(function (x) {
      right += '<circle class="dg-contact" cx="' + x + '" cy="178" r="3"/>' + eddy(x, 150, 16, 'dg-ar-sh');
    });
    var svg = svgBox('shark', '0 92 660 158', '매끈한 표면과 홈이 있는 표면 위의 작은 소용돌이',
      '물이 화면 안쪽으로 흐를 때 앞에서 본 모습이에요. 왼쪽 매끈한 표면에서는 작은 소용돌이가 표면에 바짝 붙어 넓게 문질러요. 오른쪽 홈이 있는 표면에서는 소용돌이가 홈 사이로 들어가지 못하고 홈 꼭대기 위에 떠 있어요.',
      '<defs>' + marker('dg-ar-sh', 'dg-head') + '</defs>' + left + right +
      txt(20, 112, '매끈한 표면') + txt(370, 112, '홈이 있는 표면') +
      txt(20, 240, '소용돌이가 표면을 넓게 문질러요') + txt(370, 240, '소용돌이가 홈 위에 떠 있어요', 'dg-label--nature') +
      divider(98, 230));
    return {
      title: '홈이 소용돌이를 표면에서 떼어 놓아요',
      html: svg,
      caption: '물이 화면 안쪽으로 흐를 때 앞에서 본 모습이에요. 동그란 화살표는 표면 가까이의 작은 소용돌이, 노란 부분은 소용돌이가 표면을 문지르는 곳이에요. 홈의 실제 간격은 0.1 mm 안팎이에요. 이 설명은 홈 무늬 판 실험에서 확인된 것이고, 진짜 상어 피부에서는 다른 효과도 함께 일어나는 것으로 보여요.'
    };
  };

  /* ---------------------------------------------------------- 혹등고래 지느러미 */
  N.diagrams.humpback = function () {
    var foil = 'M0,0 C8,-12 40,-17 80,-13 C120,-9 150,-3 160,0 C150,3 120,6 80,7 C40,8 8,6 0,0 Z';
    var mk = 'url(#dg-ar-hb)';
    function flow(pts, end) { return '<path class="dg-flow dg-flow--light" d="' + smooth(pts) + '"' + (end ? ' marker-end="' + mk + '"' : '') + '/>'; }
    var bumps = 'M455,200';
    for (var i = 0; i < 5; i++) bumps += ' a9,9 0 0,0 0,18';
    bumps += ' H555 C565,290 570,280 570,270 V220 C570,210 565,200 555,200 Z';
    var vortex = '';
    [218, 236, 254, 272].forEach(function (y) {
      var d = 'M455,' + y + ' q6,-5 12,0';
      for (var k = 0; k < 14; k++) d += ' t12,0';
      vortex += '<path class="dg-vortex" d="' + d + '"/>';
    });
    var arrows = '';
    [215, 245, 275].forEach(function (y) {
      arrows += '<path class="dg-flow dg-flow--light" d="M25,' + y + ' H93" marker-end="' + mk + '"/>' +
                '<path class="dg-flow dg-flow--light" d="M375,' + y + ' H436" marker-end="' + mk + '"/>';
    });
    var svg = svgBox('humpback', '0 0 660 328', '매끈한 지느러미와 혹이 있는 지느러미 주변의 흐름',
      '왼쪽은 매끈한 지느러미, 오른쪽은 혹이 있는 지느러미예요. 저마다 위에는 옆에서 본 모습, 아래에는 위에서 본 모습을 그렸어요. 크게 기울였을 때 매끈한 지느러미에서는 흐름이 표면에서 떨어져 소용돌이가 되고, 혹이 있는 지느러미에서는 흐름이 표면을 따라가요. 혹 사이 골짜기마다 작은 소용돌이가 뒤로 이어져요.',
      '<defs>' + marker('dg-ar-hb', 'dg-head') + '</defs>' +
      '<path class="dg-whale" transform="translate(80,96) rotate(-18)" d="' + foil + '"/>' +
      flow([[10, 88], [50, 88], [90, 76], [121, 60]]) +
      flow([[10, 62], [60, 60], [95, 52], [130, 40], [185, 24], [240, 16], [300, 14]], true) +
      eddy(152, 52, 8, 'dg-ar-hb') + eddy(184, 42, 10, 'dg-ar-hb') + eddy(220, 38, 11, 'dg-ar-hb') + eddy(258, 44, 10, 'dg-ar-hb') +
      '<path class="dg-whale" transform="translate(430,96) rotate(-18)" d="' + foil + '"/>' +
      flow([[360, 88], [400, 88], [440, 76], [471, 59], [533, 44], [582, 39], [640, 38]], true) +
      flow([[360, 62], [410, 60], [445, 52], [480, 42], [535, 31], [600, 28], [640, 28]], true) +
      txt(20, 140, '매끈한 지느러미') + txt(20, 160, '많이 기울이면 흐름이 떨어져 나가요', 'dg-label--muted') +
      txt(370, 140, '혹이 있는 지느러미') + txt(370, 160, '더 기울여도 흐름이 표면을 따라가요', 'dg-label--muted') +
      '<path class="dg-whale" d="M105,200 V290 H205 C215,290 220,280 220,270 V220 C220,210 215,200 205,200 Z"/>' +
      '<path class="dg-whale" d="' + bumps + '"/>' + vortex + arrows +
      txt(20, 318, '매끈한 앞쪽 가장자리') + txt(370, 318, '혹 사이 골짜기마다 작은 소용돌이', 'dg-label--nature') +
      divider(8, 320));
    return {
      title: '혹이 흐름을 붙잡아 실속을 늦춰요',
      html: svg + pair(
        tag('매끈한 지느러미') + '너무 많이 기울이면 흐름이 표면에서 떨어져 나가 소용돌이가 되고, 들어 올리는 힘이 갑자기 줄어요. 이것이 실속이에요.',
        tag('혹이 있는 지느러미', 'nature') + '혹 사이 골짜기에서 생긴 작은 소용돌이가 바깥의 빠른 흐름을 표면 쪽으로 끌어와, 흐름이 떨어져 나가지 않아요.'),
      caption: '지느러미마다 위 그림은 옆에서, 아래 그림은 위에서 본 모습이에요. 흐름과 소용돌이는 단순하게 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 벌집 */
  N.diagrams.honeycomb = function () {
    var W = 145, H = 145, Y = 20, A = 1296;   // A: 방 하나의 넓이 (정사각형 한 변 36)
    var panels = [
      { x: 10, kind: 'circle', name: '원', note: '빈틈이 생겨요' },
      { x: 175, kind: 'tri', name: '정삼각형', note: '둘레 114' },
      { x: 340, kind: 'sq', name: '정사각형', note: '둘레 100' },
      { x: 505, kind: 'hex', name: '정육각형', note: '둘레 93' }
    ];
    function poly(ps) { return 'M' + ps.map(pt).join(' L') + ' Z'; }
    function cells(kind, x0) {
      var out = [], i, j;
      if (kind === 'sq') {
        for (j = 0; j * 36 < H; j++) for (i = 0; i * 36 < W; i++) {
          var x = x0 + i * 36, y = Y + j * 36;
          out.push({ d: poly([[x, y], [x + 36, y], [x + 36, y + 36], [x, y + 36]]), c: [x + 18, y + 18] });
        }
      } else if (kind === 'tri') {
        var t = Math.sqrt(4 * A / Math.sqrt(3)), h = t * Math.sqrt(3) / 2;
        for (j = 0; j * h < H; j++) for (i = -1; i * t / 2 < W; i++) {
          var bx = x0 + i * t / 2, ty = Y + j * h, up = (i + j + 2) % 2 === 0;
          out.push({
            d: poly(up ? [[bx, ty + h], [bx + t / 2, ty], [bx + t, ty + h]] : [[bx, ty], [bx + t, ty], [bx + t / 2, ty + h]]),
            c: [bx + t / 2, ty + (up ? h * 2 / 3 : h / 3)]
          });
        }
      } else if (kind === 'hex') {
        var a = Math.sqrt(2 * A / (3 * Math.sqrt(3))), w = Math.sqrt(3) * a;
        for (j = 0; j * 1.5 * a - a < H; j++) for (i = -1; i * w - w < W; i++) {
          var cx = x0 + i * w + (j % 2 ? w / 2 : 0), cy = Y + j * 1.5 * a, ps = [];
          for (var k = 0; k < 6; k++) {
            var ang = (60 * k - 90) * Math.PI / 180;
            ps.push([cx + a * Math.cos(ang), cy + a * Math.sin(ang)]);
          }
          out.push({ d: poly(ps), c: [cx, cy] });
        }
      } else {
        var rr = Math.sqrt(A / Math.PI), dy = rr * Math.sqrt(3);
        for (j = 0; j * dy - rr < H; j++) for (i = -1; i * 2 * rr - rr < W; i++) {
          out.push({ r: rr, c: [x0 + rr + i * 2 * rr + (j % 2 ? rr : 0), Y + rr + j * dy] });
        }
      }
      return out;
    }
    var defs = '', body = '';
    panels.forEach(function (p, n) {
      var list = cells(p.kind, p.x), mid = [p.x + W / 2, Y + H / 2], best = 0, bestD = Infinity;
      list.forEach(function (c, i) {
        var d = Math.pow(c.c[0] - mid[0], 2) + Math.pow(c.c[1] - mid[1], 2);
        if (d < bestD) { bestD = d; best = i; }
      });
      var cls = 'dg-cell' + (p.kind === 'hex' ? ' dg-cell--hex' : '');
      var g = p.kind === 'circle' ? '<rect class="dg-gap" x="' + p.x + '" y="' + Y + '" width="' + W + '" height="' + H + '"/>' : '';
      list.forEach(function (c, i) {
        var one = i === best ? ' is-one' : '';
        g += c.r ? '<circle class="' + cls + one + '" cx="' + r1(c.c[0]) + '" cy="' + r1(c.c[1]) + '" r="' + r1(c.r) + '"/>'
                 : '<path class="' + cls + one + '" d="' + c.d + '"/>';
      });
      defs += '<clipPath id="dg-hc-clip' + n + '"><rect x="' + p.x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="6"/></clipPath>';
      body += '<g clip-path="url(#dg-hc-clip' + n + ')">' + g + '</g>' +
        '<rect class="dg-frame" x="' + p.x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="6"/>' +
        txt(p.x + W / 2, 192, p.name, p.kind === 'hex' ? 'dg-label--nature' : 'dg-label--strong', 'middle') +
        txt(p.x + W / 2, 214, p.note, p.kind === 'hex' ? 'dg-label--nature' : 'dg-label--muted', 'middle');
    });
    var svg = svgBox('honeycomb', '0 0 660 224', '같은 넓이의 방을 네 가지 모양으로 나눈 모습',
      '원, 정삼각형, 정사각형, 정육각형 차례로 같은 넓이의 방을 빽빽하게 늘어놓았어요. 원 사이에는 빈틈이 생겨요. 방 하나의 둘레는 정사각형을 100으로 놓았을 때 정삼각형 114, 정육각형 93으로, 정육각형이 가장 짧아요.',
      '<defs>' + defs + '</defs>' + body);
    return {
      title: '같은 넓이, 가장 짧은 벽',
      html: svg,
      caption: '네 그림 모두 방 하나(노란 칸)의 넓이가 같아요. 둘레는 정사각형을 100으로 놓고 비교했어요. 원은 둘레가 가장 짧지만 원끼리 빈틈이 생겨 공간을 버려요.'
    };
  };

  /* ---------------------------------------------------------- 질문 노트: 벌집 모양 상자 */
  N.diagrams.honeybox = function () {
    var W = 104, D = 105.2, T = 34, OPEN = 36;   // 판 조각의 너비, 안쪽 길이, 두께, 겉종이를 남긴 너비
    var OY = 196;
    function poly(ps, cls) { return '<path class="' + cls + '" d="M' + ps.map(pt).join(' L') + ' Z"/>'; }
    function line(ps, cls) { return '<path class="' + cls + '" d="M' + ps.map(pt).join(' L') + '"/>'; }

    // 비스듬히 내려다본 판 조각. x는 오른쪽, y는 안쪽, z는 위쪽이에요.
    // core는 속을 그리는 함수예요. 겉종이는 왼쪽만 남기고 말아 올려서 속이 보이게 해요.
    function board(ox, core) {
      function p(x, y, z) { return [ox + x + y * 0.34, OY - y * 0.68 - z]; }
      function curl(y) { return [p(OPEN, y, T), p(OPEN - 1, y, T + 9), p(OPEN - 12, y, T + 14)]; }
      var f = curl(0), b = curl(D);
      return poly([p(0, 0, 0), p(W, 0, 0), p(W, D, 0), p(0, D, 0)], 'dg-paper') +
        core(p) +
        poly([p(0, 0, T), p(OPEN, 0, T), p(OPEN, D, T), p(0, D, T)], 'dg-paper') +
        '<path class="dg-paper dg-paper--back" d="M' + pt(f[0]) + ' Q' + pt(f[1]) + ' ' + pt(f[2]) + ' L' + pt(b[2]) + ' Q' + pt(b[1]) + ' ' + pt(b[0]) + ' Z"/>';
    }

    // 골판지: 평평한 종이 네 장 사이에 물결 모양 종이가 세 장 있어요
    function corrugated(p) {
      var step = T / 3, waves = 6, L = W / waves, out = '', n, i;
      function wave(k, y, from, to) {
        var a = [];
        for (var x = from; x <= to + 0.01; x += L / 8) a.push(p(x, y, step * k + step / 2 - (step / 2 - 1) * Math.cos(2 * Math.PI * x / L)));
        return a;
      }
      out += poly([p(W, 0, 0), p(W, D, 0), p(W, D, step * 2), p(W, 0, step * 2)], 'dg-kraft dg-kraft--dark') +
        poly([p(0, 0, 0), p(W, 0, 0), p(W, 0, step * 2), p(0, 0, step * 2)], 'dg-paper') +
        poly([p(0, 0, step * 2), p(W, 0, step * 2), p(W, D, step * 2), p(0, D, step * 2)], 'dg-paper');
      // 맨 위 물결은 골을 따라 안쪽까지 보여요. 오르막과 내리막을 다른 색으로 칠해요.
      for (i = 0; i < waves * 2; i++) {
        var front = wave(2, 0, i * L / 2, (i + 1) * L / 2), back = wave(2, D, i * L / 2, (i + 1) * L / 2);
        out += poly(front.concat(back.reverse()), 'dg-kraft' + (i % 2 ? '' : ' dg-kraft--dark'));
      }
      for (n = 0; n < 3; n++) out += line(wave(n, 0, 0, W), 'dg-kraftline') + line([p(0, 0, step * n), p(W, 0, step * n)], 'dg-kraftline');
      return out + line([p(W, 0, step), p(W, D, step)], 'dg-kraftline');
    }

    // 벌집 판: 육각형 방의 벽이 겉종이에 똑바로 서 있어요
    function honeycomb(p) {
      var w = W / 4, a = w / Math.sqrt(3), walls = [], seen = {}, i, j, k;
      for (j = -1; j * 1.5 * a - a < D; j++) for (i = -1; i * w - w < W; i++) {
        var cx = i * w + (j % 2 ? w / 2 : 0), cy = j * 1.5 * a, c = [];
        for (k = 0; k < 6; k++) c.push([cx + a * Math.sin(k * Math.PI / 3), cy + a * Math.cos(k * Math.PI / 3)]);
        for (k = 0; k < 6; k++) {
          var s = clip(c[k], c[(k + 1) % 6]);
          if (!s) continue;
          var key = [s[0], s[1]].map(pt).sort().join(' ');
          if (!seen[key]) { seen[key] = 1; walls.push({ s: s, kind: k % 3, far: (s[0][1] + s[1][1]) / 2 - 0.34 * (s[0][0] + s[1][0]) / 2 }); }
        }
      }
      walls.sort(function (m, n) { return n.far - m.far; });   // 먼 벽부터 그려야 앞의 벽이 가려 줘요
      return walls.map(function (o) {
        var m = o.s[0], n = o.s[1];
        return poly([p(m[0], m[1], 0), p(n[0], n[1], 0), p(n[0], n[1], T), p(m[0], m[1], T)], 'dg-cellwall dg-cellwall--' + o.kind);
      }).join('') + walls.map(function (o) {
        // 벽의 윗변을 모두 이으면 육각형이 보여요. 앞쪽과 오른쪽의 잘린 자리에는 세로선도 그어요.
        return line([p(o.s[0][0], o.s[0][1], T), p(o.s[1][0], o.s[1][1], T)], 'dg-combline') + o.s.map(function (e) {
          return e[1] < 0.01 || e[0] > W - 0.01 ? line([p(e[0], e[1], 0), p(e[0], e[1], T)], 'dg-combline') : '';
        }).join('');
      }).join('');
    }
    // 선분을 판 조각 안쪽만 남기고 잘라요
    function clip(m, n) {
      var t0 = 0, t1 = 1, dx = n[0] - m[0], dy = n[1] - m[1];
      var sides = [[-dx, m[0]], [dx, W - m[0]], [-dy, m[1]], [dy, D - m[1]]];
      for (var i = 0; i < 4; i++) {
        var q = sides[i][0], r = sides[i][1];
        if (Math.abs(q) < 1e-9) { if (r < -1e-9) return null; }
        else if (q < 0) t0 = Math.max(t0, r / q);
        else t1 = Math.min(t1, r / q);
      }
      return t1 - t0 < 0.02 ? null : [[m[0] + t0 * dx, m[1] + t0 * dy], [m[0] + t1 * dx, m[1] + t1 * dy]];
    }

    // 가로 막대 두 개. 두 막대는 같은 눈금으로 그려요.
    function bars(y, name, rows, max) {
      return txt(350, y, name, 'dg-label--strong') + rows.map(function (r, i) {
        var top = y + 14 + i * 28, len = 150 * r.n / max, x = 416;
        return txt(350, top + 15, r.name) +
          '<path class="dg-bar dg-bar--' + r.kind + '" d="M' + x + ',' + top + ' h' + r1(len - 4) + ' q4,0 4,4 v12 q0,4 -4,4 h' + r1(4 - len) + ' Z"/>' +
          txt(r1(x + len + 8), top + 15, r.say, 'dg-label--strong');
      }).join('') + '<line class="dg-axis" x1="416" y1="' + (y + 10) + '" x2="416" y2="' + (y + 66) + '"/>';
    }
    var svg = svgBox('honeybox', '0 0 660 248', '골판지와 벌집 판의 속, 그리고 두 판으로 만든 상자를 견준 시험',
      '왼쪽은 겉종이를 걷어 낸 두 판이에요. 골판지에는 물결 모양 종이가 들어 있고, 벌집 판에는 육각형 종이 방이 들어 있어요. 오른쪽은 두 판으로 만든 큰 상자를 견준 막대예요. 골판지 상자는 510 kg, 벌집 판 상자는 490 kg까지 버텼어요. 판 1 제곱미터에 들어간 종이의 넓이는 골판지가 8.5 제곱미터, 벌집 판이 4.3 제곱미터예요.',
      txt(18, 44, '골판지', 'dg-label--strong') + txt(174, 44, '벌집 판', 'dg-label--strong') +
      board(16, corrugated) + board(172, honeycomb) +
      txt(18, 226, '물결 모양 종이', 'dg-label--muted') + txt(174, 226, '육각형 종이 방', 'dg-label--muted') +
      bars(44, '상자가 버틴 무게', [
        { name: '골판지', kind: 'kraft', n: 510, say: '510 kg' },
        { name: '벌집 판', kind: 'comb', n: 490, say: '490 kg' }], 510) +
      bars(152, '판 1 m²에 들어간 종이의 넓이', [
        { name: '골판지', kind: 'kraft', n: 8.54, say: '8.5 m²' },
        { name: '벌집 판', kind: 'comb', n: 4.3, say: '4.3 m²' }], 8.54) +
      divider(14, 236));
    return {
      title: '버틴 무게는 비슷하고, 종이 넓이는 절반쯤',
      html: svg,
      caption: '큰 상자를 위에서 눌러 본 2020년 시험이에요. 종이가 일곱 겹인 골판지와, 육각형 한 변이 4 mm인 벌집 판을 견줬어요. 종이가 다섯 겹인 골판지(390 kg)와 육각형 한 변이 6 mm인 벌집 판(380 kg)도 비슷한 무게를 버텼어요. 종이의 무게는 나와 있지 않아서 넓이로만 견줄 수 있어요. 판의 두께와 방의 크기는 보기 쉽게 그려서 실제와 달라요.'
    };
  };

  /* ---------------------------------------------------------- 질문 노트: 육각형 벽돌 */
  N.diagrams.hexwall = function () {
    // 두 벽은 크기도, 창문 크기와 자리도, 벽돌 하나의 앞면 넓이도 같아요.
    var HW = 32, A = HW / Math.sqrt(3), W = 288, H = 10 * A, TOP = 46;   // 육각형 너비, 한 변, 벽의 너비와 높이
    var win = { x0: 96, x1: 192, y0: A, y1: 6 * A };
    function area(ps) {
      return Math.abs(ps.reduce(function (s, p, i) { var q = ps[(i + 1) % ps.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    }
    // 다각형을 곧은 선 하나로 잘라, keep이 참인 쪽만 남겨요 (axis 0은 가로, 1은 세로)
    function cut(ps, axis, at, less) {
      var out = [];
      ps.forEach(function (p, i) {
        var q = ps[(i + 1) % ps.length], a = less ? at - p[axis] : p[axis] - at, b = less ? at - q[axis] : q[axis] - at;
        if (a >= 0) out.push(p);
        if (a * b < 0) { var t = a / (a - b); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
      });
      return out;
    }
    // 벽 밖으로 나간 부분과 창문 자리를 잘라 내요
    function fit(ps, full) {
      var p = cut(cut(cut(cut(ps, 0, 0), 0, W, true), 1, 0), 1, H, true);
      if (p.length < 3 || area(p) < 1) return null;
      var c = [0, 1].map(function (k) { return ps.reduce(function (s, v) { return s + v[k]; }, 0) / ps.length; });
      var overlap = cut(cut(cut(cut(p, 0, win.x0), 0, win.x1, true), 1, win.y0), 1, win.y1, true);
      if (overlap.length >= 3 && area(overlap) > 1) {
        if (area(p) - area(overlap) < 1) return null;
        if (c[1] < win.y0) p = cut(p, 1, win.y0, true);
        else if (c[1] > win.y1) p = cut(p, 1, win.y1);
        else p = c[0] < W / 2 ? cut(p, 0, win.x0, true) : cut(p, 0, win.x1);
      }
      return { ps: p, cut: area(p) < full - 1 };
    }
    function wall(ox, bricks, joint) {
      var list = bricks.filter(Boolean), n = list.filter(function (b) { return b.cut; }).length;
      function place(p) { return [ox + p[0], TOP + p[1]]; }
      return {
        n: n,
        svg: list.map(function (b) {
          return '<path class="dg-brick' + (b.cut ? ' dg-brick--cut' : '') + '" d="M' + b.ps.map(place).map(pt).join(' L') + ' Z"/>';
        }).join('') +
          '<rect class="dg-window" x="' + (ox + win.x0 + 4) + '" y="' + r1(TOP + win.y0 + 4) + '" width="' + (win.x1 - win.x0 - 8) + '" height="' + r1(win.y1 - win.y0 - 8) + '"/>' +
          '<path class="dg-bedjoint" d="M' + joint.map(place).map(pt).join(' L') + '"/>'
      };
    }
    var rect = [], hex = [], straight = [[0, 7 * A], [W, 7 * A]], zigzag = [], i, j, k;
    for (j = 0; j < 10; j++) for (i = -1; i < 7; i++) {
      var x = i * 48 + (j % 2 ? 0 : 24);
      rect.push(fit([[x, j * A], [x + 48, j * A], [x + 48, (j + 1) * A], [x, (j + 1) * A]], 48 * A));
    }
    for (j = 0; j < 7; j++) for (i = -1; i < 10; i++) {
      var cx = i * HW + (j % 2 ? HW : HW / 2), cy = A / 2 + j * 1.5 * A, c = [];
      for (k = 0; k < 6; k++) c.push([cx + A * Math.sin(k * Math.PI / 3), cy - A * Math.cos(k * Math.PI / 3)]);
      hex.push(fit(c, HW * 1.5 * A));
    }
    for (i = 0; i <= 18; i++) zigzag.push([i * HW / 2, A / 2 + 6 * A + (i % 2 ? A : A / 2)]);
    var a = wall(21, rect, straight), b = wall(351, hex, zigzag);
    function key(x, y, n, say) {
      return '<rect class="dg-brick dg-brick--cut" x="' + x + '" y="' + (y - 12) + '" width="14" height="14"/>' + txt(x + 22, y, '잘라서 맞춘 조각 ' + n + '개', 'dg-label--strong') +
        '<path class="dg-bedjoint" d="M' + x + ',' + (y + 19) + ' h14"/>' + txt(x + 22, y + 24, say);
    }
    var svg = svgBox('hexwall', '0 0 660 288', '크기가 같은 벽을 사각 벽돌과 육각형 벽돌로 쌓은 모습',
      '왼쪽은 사각 벽돌로, 오른쪽은 육각형 벽돌로 쌓은 벽이에요. 두 벽은 크기가 같고, 같은 자리에 창문이 하나씩 있어요. 벽 끝과 창문 둘레를 맞추려고 자른 조각은 사각 벽돌 벽이 ' + a.n + '개, 육각형 벽돌 벽이 ' + b.n + '개예요. 벽돌 사이를 메운 가로 줄눈은 사각 벽돌 벽에서는 곧게 이어지고, 육각형 벽돌 벽에서는 지그재그로 이어져요.',
      txt(21, 32, '사각 벽돌 벽', 'dg-label--big') + txt(351, 32, '육각형 벽돌 벽', 'dg-label--big') +
      a.svg + b.svg +
      key(21, 256, a.n, '가로 줄눈이 곧게 이어져요') + key(351, 256, b.n, '가로 줄눈이 지그재그예요') +
      divider(14, 278));
    return {
      title: '육각형으로 쌓으면 끝이 들쭉날쭉해요',
      html: svg,
      caption: '두 벽은 크기도, 창문 크기도, 벽돌 하나의 앞면 넓이도 같게 그렸어요. 노란색은 벽 끝과 창문 둘레를 맞추려고 자른 조각이고, 개수는 이 그림에서 센 것이에요. 굵은 선은 줄눈(벽돌 사이를 메운 선) 가운데 하나를 따라 그은 것이에요.'
    };
  };

  /* ---------------------------------------------------------- 새의 뼈 */
  N.diagrams.birdbone = function () {
    function ring(cx, cy, R, r) {
      var d = 'M' + (cx - R) + ',' + cy + ' a' + R + ',' + R + ' 0 1,0 ' + 2 * R + ',0 a' + R + ',' + R + ' 0 1,0 ' + (-2 * R) + ',0 Z';
      if (r) d += ' M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0 Z';
      return '<path class="dg-bone" fill-rule="evenodd" d="' + d + '"/>';
    }
    function zigzag(y1, y2) {
      var d = 'M373,' + y2;
      for (var x = 373, up = true; x < 633; x += 30, up = !up) d += ' L' + (x + 30) + ',' + (up ? y1 : y2);
      return d;
    }
    var svg = svgBox('birdbone', '0 0 660 266', '꽉 찬 막대와 속이 빈 관의 단면, 그리고 뼈 속 버팀대',
      '왼쪽은 같은 양의 재료로 만든 두 단면이에요. 속이 꽉 찬 가는 막대보다 속이 빈 굵은 관이 약 4배 덜 휘어요. 오른쪽 위는 큰 새의 날개뼈를 세로로 잘라 본 모습으로, 가는 버팀대가 위아래 벽 사이를 삼각형으로 엇갈려 받쳐요. 오른쪽 아래는 같은 모양의 철교 버팀대예요.',
      txt(20, 30, '같은 양의 재료로 만든 단면') +
      ring(80, 118, 40) + ring(220, 118, 64, 50) +
      txt(80, 210, '꽉 찬 막대', 'dg-label--strong', 'middle') + txt(80, 232, '기준', 'dg-label--muted', 'middle') +
      txt(220, 210, '속이 빈 관', 'dg-label--strong', 'middle') + txt(220, 232, '약 4배 덜 휘어요', 'dg-label--nature', 'middle') +
      txt(370, 30, '큰 새의 날개뼈 속') +
      '<rect class="dg-bone" x="370" y="48" width="270" height="12"/><rect class="dg-bone" x="370" y="132" width="270" height="12"/>' +
      '<path class="dg-strut" d="' + zigzag(60, 132) + '"/>' +
      '<path class="dg-chord" d="M372,184 H638 M372,232 H638"/>' +
      '<path class="dg-truss" d="' + zigzag(184, 232) + '"/>' +
      txt(370, 256, '철교의 삼각형 버팀대') +
      divider(14, 250));
    return {
      title: '가운데를 비우고, 얇은 벽은 버팀대로',
      html: svg + pair(
        tag('자연', 'nature') + '새는 힘을 거의 받지 않는 뼈 한가운데를 비우고, 재료를 바깥쪽 벽으로 모았어요. 얇아진 벽은 가는 버팀대가 받쳐요.',
        tag('사람', 'human') + '자전거 뼈대와 비행기 날개는 속이 빈 관으로, 철교와 크레인은 삼각형 버팀대로 같은 일을 해요.', true),
      caption: '막대와 관의 두 단면은 넓이, 곧 재료의 양이 같아요. 관의 바깥 지름은 막대의 1.6배예요. 굵을수록 덜 휘는 정도가 빠르게 커져서, 같은 재료로 약 4배 덜 휘어요.'
    };
  };

  /* ---------------------------------------------------------- 흰개미집 */
  N.diagrams.termite = function () {
    var flank = [[-40, 262], [-80, 230], [-80, 185], [-52, 120], [-22, 80], [-8, 72]];
    function at(pts, cx, flip) { return pts.map(function (p) { return [cx + (flip ? -p[0] : p[0]), p[1]]; }); }
    function arrow(d, kind) { return '<path class="dg-flow dg-flow--' + kind + '" d="' + d + '" marker-end="url(#dg-ar-tm-' + kind + ')"/>'; }
    function mound(cx, day) {
      var s = '<path class="dg-mound" d="M' + (cx - 115) + ',250 C' + (cx - 100) + ',170 ' + (cx - 40) + ',52 ' + cx + ',40 C' +
        (cx + 40) + ',52 ' + (cx + 100) + ',170 ' + (cx + 115) + ',250 Z"/>' +
        '<ellipse class="dg-nest" cx="' + cx + '" cy="268" rx="58" ry="16"/>' +
        '<path class="dg-duct dg-duct--main" d="M' + cx + ',262 V76"/>' +
        '<path class="dg-duct" d="' + smooth(at(flank, cx)) + '"/>' +
        '<path class="dg-duct" d="' + smooth(at(flank, cx, true)) + '"/>' +
        txt(cx, 274, '둥지', 'dg-label--muted', 'middle');
      var l = at(flank.slice(0, 5), cx), r = at(flank.slice(0, 5), cx, true);
      if (!day) { l.reverse(); r.reverse(); }
      var side = day ? 'warm' : 'cool', mid = day ? 'cool' : 'warm';
      s += arrow(smooth(l), side) + arrow(smooth(r), side) +
           arrow(day ? 'M' + cx + ',88 V244' : 'M' + cx + ',244 V88', mid);
      return s;
    }
    var rays = '';
    for (var a = 0; a < 360; a += 45) {
      var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
      rays += '<path class="dg-sunray" d="M' + pt([272 + c * 18, 56 + s * 18]) + ' L' + pt([272 + c * 25, 56 + s * 25]) + '"/>';
    }
    var svg = svgBox('termite', '0 0 660 300', '낮과 밤에 흰개미집 속 공기가 도는 방향',
      '왼쪽은 낮이에요. 바깥쪽 벽의 가는 통로에서 데워진 공기가 올라가고, 가운데 굴뚝으로 내려와요. 오른쪽은 밤이에요. 흐름이 거꾸로 바뀌어, 바깥쪽 통로로 내려가고 가운데 굴뚝으로 올라가요.',
      '<defs>' + marker('dg-ar-tm-warm', 'dg-head dg-head--warm') + marker('dg-ar-tm-cool', 'dg-head dg-head--cool') + '</defs>' +
      '<rect class="dg-ground" x="0" y="250" width="660" height="48"/>' +
      mound(180, true) + mound(500, false) +
      '<circle class="dg-sun" cx="272" cy="56" r="13"/>' + rays +
      '<circle class="dg-moon" cx="592" cy="56" r="13"/><circle class="dg-moon-cut" cx="598" cy="51" r="11"/>' +
      txt(194, 172, '굴뚝') +
      '<path class="dg-leader" d="M80,212 L96,208"/>' + txt(76, 216, '바깥 통로', null, 'end') +
      txt(20, 32, '낮', 'dg-label--big') + txt(360, 32, '밤', 'dg-label--big') +
      '<line class="dg-divider" x1="340" y1="14" x2="340" y2="246"/>');
    return {
      title: '하루의 온도 변화가 공기를 돌려요',
      html: svg + pair(
        tag('낮') + '햇볕을 받는 바깥쪽 벽의 가는 통로가 가운데 굴뚝보다 빨리 데워져요. 데워진 공기는 바깥 통로로 오르고, 가운데 굴뚝으로 내려와요.',
        tag('밤') + '바깥쪽 벽이 먼저 식어서 흐름이 거꾸로 바뀌어요. 이렇게 하루에 한 번 공기가 크게 돌며, 둥지의 이산화탄소가 구멍 많은 흙벽을 지나 밖으로 빠져나가요.'),
      caption: '빨간 화살표는 데워져 올라가는 공기, 파란 화살표는 식어서 내려가는 공기예요. 실제 흰개미집 속 통로는 훨씬 복잡한 그물이에요.'
    };
  };

  /* ---------------------------------------------------------- 사하라은개미 */
  N.diagrams.silverant = function () {
    function sun(cx, cy) {
      var s = '<circle class="dg-sun" cx="' + cx + '" cy="' + cy + '" r="14"/>';
      for (var a = 0; a < 360; a += 45) {
        var c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180);
        s += '<path class="dg-sunray" d="M' + pt([cx + c * 19, cy + n * 19]) + ' L' + pt([cx + c * 26, cy + n * 26]) + '"/>';
      }
      return s;
    }
    function ray(a, b) { return '<path class="dg-ray" d="M' + pt(a) + ' L' + pt(b) + '" marker-end="url(#dg-ar-sa-sun)"/>'; }
    function ir(x) {
      var d = 'M' + x + ',142 q-5,-6 0,-12';
      for (var i = 0; i < 6; i++) d += ' t0,-12';
      return '<path class="dg-ir" d="' + d + '" marker-end="url(#dg-ar-sa-ir)"/>';
    }
    var left = sun(30, 30) + '<rect class="dg-antbody" x="20" y="170" width="270" height="36"/>';
    [70, 120, 170].forEach(function (x) {
      left += ray([x, 60], [x + 57, 168]) + '<ellipse class="dg-glow" cx="' + (x + 57) + '" cy="172" rx="13" ry="5"/>';
    });
    var right = sun(380, 30) + '<rect class="dg-antbody" x="370" y="170" width="270" height="36"/>';
    for (var x = 374; x + 24 <= 640; x += 26) {
      right += '<path class="dg-hairx" d="M' + x + ',168 L' + (x + 24) + ',168 L' + (x + 12) + ',146 Z"/>';
    }
    right += ray([383, 60], [433, 155]) + ray([433, 155], [470, 78]) +
             ray([487, 60], [537, 155]) + ray([537, 155], [574, 78]) +
             ir(600) + ir(626) + txt(640, 40, '맑은 하늘로', 'dg-label--muted', 'end');
    var svg = svgBox('silverant', '0 0 660 262', '털이 없는 몸과 삼각형 털로 덮인 사하라은개미의 몸',
      '왼쪽은 털이 없는 몸에 햇빛이 닿아 흡수되며 데워지는 모습이에요. 오른쪽은 단면이 삼각형인 털로 덮인 몸이에요. 햇빛은 털에서 되비쳐 위로 나가고, 몸의 열은 물결선으로 그린 적외선이 되어 하늘로 빠져나가요.',
      '<defs>' + marker('dg-ar-sa-sun', 'dg-head dg-head--sun') + marker('dg-ar-sa-ir', 'dg-head dg-head--warm') + '</defs>' +
      left + right +
      txt(20, 232, '털이 없으면', 'dg-label--strong') + txt(20, 252, '햇빛을 흡수해 뜨거워져요', 'dg-label--muted') +
      txt(370, 232, '삼각형 털이 있으면', 'dg-label--nature') + txt(370, 252, '햇빛은 되비추고 열은 내보내요', 'dg-label--muted') +
      divider(10, 252));
    return {
      title: '햇빛은 되비추고, 열은 하늘로',
      html: svg,
      caption: '노란 선은 햇빛, 빨간 물결선은 몸에서 하늘로 나가는 적외선(열)이에요. 실제로는 빛이 털 속으로 들어가 안쪽 면에서 되튀어 나와요. 털 단면의 모양과 크기는 단순하게 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 나미브사막거저리 */
  N.diagrams.beetle = function () {
    var fog = [[96, 100], [120, 128], [104, 158], [140, 104], [150, 150], [128, 186], [170, 124], [182, 168],
               [200, 100], [210, 140], [196, 196], [228, 118], [236, 164], [160, 200], [250, 140]];
    var drops = [[351.6, 111, 3], [331.2, 116.9, 4], [313.3, 126.2, 5], [296.7, 137.5, 7], [282.5, 152.1, 9], [266, 198, 6]];
    var inset = 'M465,150 H473';
    for (var i = 0; i < 4; i++) inset += ' a14,14 0 0,1 28,0 H' + (513 + i * 40);
    inset += ' V185 H465 Z';
    var defs = '<defs>' + marker('dg-ar-bt', 'dg-head') + '<clipPath id="dg-bt-clip"><circle cx="545" cy="105" r="75"/></clipPath></defs>';
    function winds(x1, x2) {
      return [110, 145, 180].map(function (y) { return '<path class="dg-flow dg-flow--light" d="M' + x1 + ',' + y + ' H' + x2 + '" marker-end="url(#dg-ar-bt)"/>'; }).join('');
    }
    function mist(list) { return list.map(function (p) { return '<circle class="dg-fog" cx="' + p[0] + '" cy="' + p[1] + '" r="2.2"/>'; }).join(''); }
    var beetle =
      '<path class="dg-beetle-leg" d="M317,184 L296,203 L268,219 M340,172 L348,196 L330,216 M359,157 L386,180 L398,219 M270,180 L256,170"/>' +
      '<ellipse class="dg-beetle" cx="330" cy="150" rx="55" ry="24" transform="rotate(-35 330 150)"/>' +
      '<circle class="dg-beetle" cx="276" cy="186" r="11"/>' +
      drops.map(function (d) { return '<circle class="dg-water" cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '"/>'; }).join('') +
      '<path class="dg-flow" d="M338,92 L279,129" marker-end="url(#dg-ar-bt)"/>' + txt(300, 74, '입으로 굴러와요');
    var closeup =
      '<g clip-path="url(#dg-bt-clip)"><rect class="dg-insetbg" x="470" y="30" width="150" height="150"/>' +
        '<path class="dg-beetle" d="' + inset + '"/>' +
        '<path class="dg-waxline" d="M465,150 H473 M501,150 H513 M541,150 H553 M581,150 H593 M621,150 H630"/>' +
        [[487, 129, 7], [527, 124, 12], [567, 130, 6], [607, 127, 9]].map(function (d) {
          return '<circle class="dg-water" cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '"/>';
        }).join('') +
      '</g><circle class="dg-frame" cx="545" cy="105" r="75"/>' +
      txt(545, 202, '등의 돌기 (2001년 논문)', null, 'middle') + txt(545, 222, '꼭대기에 물방울이 맺혀요', 'dg-label--muted', 'middle');
    var about = '왼쪽에서 바람을 타고 안개 방울이 날아와요. 모래 언덕 꼭대기의 딱정벌레는 머리를 낮추고 등을 바람 쪽으로 세웠어요. 등에 맺힌 물방울이 점점 커지며 입 쪽으로 굴러 내려와요. 오른쪽 동그라미는 2001년 논문이 설명한 등의 돌기를 크게 그린 모습으로, 돌기 꼭대기마다 물방울이 맺혀 있어요.';
    // 휴대폰: 딱정벌레를 왼쪽으로 당기고, 크게 그린 등의 돌기를 아래로 내려요
    var phone = defs +
      '<path class="dg-sand" d="M0,250 C90,241 180,222 252,214 C285,217 310,222 330,227 V292 H0 Z"/>' +
      winds(10, 42) +
      mist([[60, 104], [78, 130], [66, 162], [98, 106], [108, 150], [88, 190], [126, 122], [138, 168], [152, 100], [162, 138], [150, 202], [176, 118], [182, 164]]) +
      txt(16, 86, '바다에서 밀려온 안개', 'dg-label--muted') +
      '<g transform="translate(-82,0)">' + beetle + '</g>' +
      txt(16, 275, '머리를 낮추고 등을 바람 쪽으로 세운 자세') +
      '<g transform="translate(-380,290)">' + closeup + '</g>';
    var svg = svgBox('beetle', '0 0 660 280', '안개 쬐기 자세를 한 딱정벌레와 등의 돌기', about,
      defs +
      '<path class="dg-sand" d="M0,250 C120,240 230,222 330,214 C430,222 540,238 660,250 V280 H0 Z"/>' +
      winds(18, 78) + mist(fog) +
      txt(18, 86, '바다에서 밀려온 안개', 'dg-label--muted') +
      beetle +
      '<path class="dg-leader" d="M470,104 L362,108"/>' +
      closeup +
      txt(18, 268, '머리를 낮추고 등을 바람 쪽으로 세운 자세'),
      { box: '0 56 330 468', body: phone, desc: about.replace('오른쪽 동그라미', '아래 동그라미') });
    return {
      title: '등에 맺힌 안개가 입으로 굴러와요',
      html: svg,
      caption: '검은 몸은 안개 쬐기 자세를 한 딱정벌레예요. 동그라미 안은 2001년 논문이 설명한 등의 돌기를 크게 그린 것으로, 회색 선은 물을 튕기는 왁스예요. 2010년 연구는 이런 돌기보다 자세가 물 모으기에 더 중요하다고 보았어요.'
    };
  };

  /* ---------------------------------------------------------- 선인장 가시 */
  N.diagrams.cactus = function () {
    // 줄기에 붙은 가시 하나. 뿌리(root)에서 끝(tip)까지 가늘어지고, 홈은 g1에서 g2까지, 미늘은 b1부터 있어요.
    function spine(root, tip, g1, g2, b1, drops) {
      function half(x) { return 20 * (tip - x) / (tip - root); }
      var s = '<rect class="dg-stem" x="0" y="44" width="' + (root + 2) + '" height="132" rx="6"/>';
      for (var i = 0; i < 6; i++) {
        var tx = root + 6 + i * 6;
        s += '<path class="dg-trichome" d="M' + tx + ',108 q-4,-8 2,-14 M' + tx + ',152 q-4,8 2,14"/>';
      }
      s += '<path class="dg-spine" d="M' + root + ',110 L' + tip + ',130 L' + root + ',150 Z"/>';
      [-0.5, 0, 0.5].forEach(function (k) {
        s += '<path class="dg-groove" d="M' + g1 + ',' + r1(130 + k * half(g1)) + ' L' + g2 + ',' + r1(130 + k * half(g2)) + '"/>';
      });
      for (var x = b1; x <= tip - 12; x += 12) {
        var h = half(x);
        s += '<path class="dg-barb" d="M' + x + ',' + r1(130 - h) + ' l-7,-5 M' + x + ',' + r1(130 + h) + ' l-7,5"/>';
      }
      return s + drops.map(function (d) {
        return '<circle class="dg-water dg-water--clear" cx="' + d[0] + '" cy="130" r="' + d[1] + '"/>';
      }).join('');
    }
    function bracket(x1, x2) { return '<path class="dg-bracket" d="M' + x1 + ',180 V186 H' + x2 + ' V180"/>'; }
    var defs = '<defs>' + marker('dg-ar-ct', 'dg-head') + '</defs>';
    var about = '왼쪽 줄기에 붙은 원뿔 모양 가시를 옆에서 본 모습이에요. 뾰족한 끝에는 작은 물방울이, 굵은 뿌리 쪽으로 갈수록 큰 물방울이 맺혀 있고, 물방울은 굵은 쪽으로 움직여요. 가시는 끝의 미늘, 가운데의 홈, 뿌리의 솜털 세 부분으로 나뉘어요.';
    // 휴대폰: 가시를 짧게 그리고, 세 부분이 하는 일은 그림 아래에 차례로 적어요
    var phone = defs +
      spine(30, 318, 96, 252, 268, [[298, 5], [246, 9], [184, 14], [108, 21]]) +
      '<path class="dg-flow" d="M300,74 H72" marker-end="url(#dg-ar-ct)"/>' + txt(186, 60, '물방울이 굵은 쪽으로 움직여요', null, 'middle') +
      bracket(32, 84) + bracket(92, 252) + bracket(260, 318) +
      txt(32, 208, '뿌리', 'dg-label--strong') + txt(172, 208, '가운데', 'dg-label--strong', 'middle') + txt(318, 208, '끝', 'dg-label--strong', 'end') +
      txt(16, 242, '뿌리: 솜털이 물을 빨아들여요', 'dg-label--muted') +
      txt(16, 264, '가운데: 뿌리 쪽으로 넓어지는 홈', 'dg-label--muted') +
      txt(16, 286, '끝: 미늘이 안개를 붙잡아요', 'dg-label--muted');
    var svg = svgBox('cactus', '0 0 660 240', '원뿔 모양 선인장 가시 위에서 물방울이 움직이는 모습', about,
      defs +
      spine(50, 620, 150, 520, 545, [[580, 6], [480, 10], [360, 15], [220, 23]]) +
      '<path class="dg-flow" d="M570,74 H110" marker-end="url(#dg-ar-ct)"/>' + txt(340, 62, '물방울이 굵은 쪽으로 움직여요', null, 'middle') +
      bracket(52, 140) + bracket(150, 520) + bracket(530, 620) +
      txt(52, 208, '뿌리', 'dg-label--strong') + txt(52, 228, '솜털이 물을 빨아들여요', 'dg-label--muted') +
      txt(335, 208, '가운데', 'dg-label--strong', 'middle') + txt(335, 228, '뿌리 쪽으로 넓어지는 홈', 'dg-label--muted', 'middle') +
      txt(620, 208, '끝', 'dg-label--strong', 'end') + txt(620, 228, '미늘이 안개를 붙잡아요', 'dg-label--muted', 'end'),
      { box: '0 40 330 256', body: phone, desc: about });
    return {
      title: '원뿔 가시가 물방울을 뿌리 쪽으로 보내요',
      html: svg + pair(
        tag('가는 쪽') + '물방울 표면이 더 많이 휘어 있어 안쪽 압력이 높아요.',
        tag('굵은 쪽', 'nature') + '덜 휘어 있어 압력이 낮아요. 그래서 물방울은 굵은 쪽으로 밀려가요. 이것이 라플라스 압력의 차이예요.'),
      caption: '가시 하나를 옆에서 본 모습이에요. 굵기와 물방울 크기는 알아보기 쉽게 과장했어요.'
    };
  };

  /* ---------- 새 사례 10개에 쓰는 도우미 ---------- */
  // 원의 일부. 각도는 도(0 = 오른쪽, 90 = 아래)
  function arcPath(cx, cy, r, a0, a1) {
    var p0 = [cx + r * Math.cos(a0 * Math.PI / 180), cy + r * Math.sin(a0 * Math.PI / 180)];
    var p1 = [cx + r * Math.cos(a1 * Math.PI / 180), cy + r * Math.sin(a1 * Math.PI / 180)];
    return 'M' + pt(p0) + ' A' + r + ',' + r + ' 0 0,1 ' + pt(p1);
  }
  // 두 점 사이의 지그재그 용수철
  function springPath(a, b, n, amp) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy);
    var ux = dx / len, uy = dy / len, nx = -uy, ny = ux, lead = Math.min(10, len * 0.12);
    var d = 'M' + pt(a) + ' L' + pt([a[0] + ux * lead, a[1] + uy * lead]);
    var step = (len - 2 * lead) / n;
    for (var i = 0; i < n; i++) {
      var s = lead + step * (i + 0.5), side = i % 2 ? -1 : 1;
      d += ' L' + pt([a[0] + ux * s + nx * amp * side, a[1] + uy * s + ny * amp * side]);
    }
    return d + ' L' + pt([b[0] - ux * lead, b[1] - uy * lead]) + ' L' + pt(b);
  }
  // 사인 물결
  function wavePath(x0, y0, len, amp, lambda, phase) {
    var pts = [];
    for (var x = 0; x <= len; x += 4) pts.push([x0 + x, y0 - amp * Math.sin(2 * Math.PI * x / lambda + phase)]);
    return 'M' + pts.map(pt).join(' L');
  }
  function arrowLine(x1, y1, x2, y2, cls, mk) {
    return '<path class="' + cls + '" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" marker-end="url(#' + mk + ')"/>';
  }

  /* ---------------------------------------------------------- 카멜레온 */
  N.diagrams.chameleon = function () {
    function lattice(x0, y0, w, h, s) {
      var out = '', row = 0;
      for (var y = y0; y <= y0 + h + 0.1; y += s * 0.866, row++) {
        for (var x = x0 + (row % 2 ? s / 2 : 0); x <= x0 + w + 0.1; x += s) {
          out += '<circle class="dg-crystal" cx="' + r1(x) + '" cy="' + r1(y) + '" r="4.5"/>';
        }
      }
      return out;
    }
    function panel(x, s, kind, title, swatch, outText) {
      return txt(x + 20, 30, title, 'dg-label--big') +
        '<rect class="dg-swatch dg-swatch--' + kind + '" x="' + (x + 20) + '" y="44" width="36" height="20" rx="4"/>' +
        txt(x + 64, 60, swatch, 'dg-label--muted') +
        '<rect class="dg-pigment" x="' + (x + 20) + '" y="116" width="270" height="12" rx="4"/>' +
        txt(x + 155, 108, '노란 색소', 'dg-label--pigment', 'middle') +
        '<rect class="dg-cellbox" x="' + (x + 20) + '" y="132" width="270" height="110" rx="10"/>' +
        lattice(x + 44, 150, 222, 76, s) +
        arrowLine(x + 40, 84, x + 120, 140, 'dg-flow', 'dg-ar-ch-in') + txt(x + 40, 100, '햇빛', 'dg-label--muted', 'end') +
        arrowLine(x + 182, 140, x + 262, 84, 'dg-refl dg-refl--' + kind, 'dg-ar-ch-' + kind) +
        txt(x + 270, 80, outText, 'dg-label--' + kind, 'end');
    }
    var svg = svgBox('chameleon', '0 0 660 300', '카멜레온 피부 속 결정의 간격과 되돌아오는 빛',
      '왼쪽은 쉬고 있을 때예요. 피부 세포 속 작은 결정들이 촘촘하게 늘어서 있고, 햇빛 가운데 파란빛을 되돌려요. 이 파란빛이 위쪽의 노란 색소와 겹쳐 피부가 초록으로 보여요. 오른쪽은 흥분했을 때예요. 결정 크기는 그대로인데 결정 사이가 벌어져, 되돌리는 빛이 노랑·주황 쪽으로 옮겨 가요.',
      '<defs>' + marker('dg-ar-ch-in', 'dg-head') + marker('dg-ar-ch-blue', 'dg-head dg-head--blue') + marker('dg-ar-ch-orange', 'dg-head dg-head--orange') + '</defs>' +
      panel(0, 17, 'blue', '쉴 때', '피부가 초록으로 보여요', '파란빛') +
      panel(340, 25, 'orange', '흥분할 때', '피부가 노랑, 주황으로 보여요', '노란빛, 주황빛') +
      txt(20, 266, '결정이 촘촘해요') + txt(360, 266, '결정 사이가 벌어져요', 'dg-label--nature') +
      txt(20, 288, '세포 하나를 크게 본 모습', 'dg-label--muted') +
      '<line class="dg-divider" x1="330" y1="14" x2="330" y2="280"/>');
    return {
      title: '결정 사이의 간격이 되돌리는 빛의 색을 정해요',
      html: svg + pair(
        tag('쉴 때') + '결정이 촘촘하면 파란빛을 되돌려요. 위에 있는 노란 색소와 겹쳐 피부가 초록으로 보여요.',
        tag('흥분할 때', 'nature') + '결정 사이가 벌어지면, 되돌리는 빛이 노랑·주황 쪽으로 옮겨 가요. 결정 크기는 그대로이고, 간격만 바뀌어도 색이 바뀌어요.'),
      caption: '하얀 동그라미가 피부 세포 속의 아주 작은 결정이고, 그 위의 노란 띠는 노란 색소가 든 세포예요. 실제 결정 사이 간격은 1 µm의 몇 분의 1 정도로, 그림은 아주 크게 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 캥거루 */
  N.diagrams.kangaroo = function () {
    // j: 엉덩이, 무릎, 발목, 발끝. 힘줄은 정강이 뒤쪽(종아리)에서 발뒤꿈치까지 이어져요.
    function leg(ox, j, coils, amp) {
      var hip = [ox + j[0][0], j[0][1]], knee = [ox + j[1][0], j[1][1]], ankle = [ox + j[2][0], j[2][1]], toe = [ox + j[3][0], j[3][1]];
      var vx = ankle[0] - knee[0], vy = ankle[1] - knee[1], vl = Math.sqrt(vx * vx + vy * vy);
      var bx = vy / vl, by = -vx / vl;                    // 정강이의 뒤쪽 방향
      if (bx > 0) { bx = -bx; by = -by; }
      var fx = toe[0] - ankle[0], fy = toe[1] - ankle[1], fl = Math.sqrt(fx * fx + fy * fy);
      var heel = [ankle[0] - 20 * fx / fl, ankle[1] - 20 * fy / fl];
      var calf = [knee[0] + 0.22 * vx + 16 * bx, knee[1] + 0.22 * vy + 16 * by];
      return '<path class="dg-limb" d="M' + pt(hip) + ' L' + pt(knee) + ' L' + pt(ankle) + ' L' + pt(toe) + '"/>' +
        '<path class="dg-limb dg-limb--heel" d="M' + pt(ankle) + ' L' + pt(heel) + '"/>' +
        '<circle class="dg-joint" cx="' + hip[0] + '" cy="' + hip[1] + '" r="10"/>' +
        '<path class="dg-spring" d="' + springPath(calf, heel, coils, amp) + '"/>' +
        '<circle class="dg-contact" cx="' + r1(calf[0]) + '" cy="' + r1(calf[1]) + '" r="4"/>' +
        '<circle class="dg-contact" cx="' + r1(heel[0]) + '" cy="' + r1(heel[1]) + '" r="4"/>';
    }
    var svg = svgBox('kangaroo', '0 0 660 290', '캥거루가 땅에 닿을 때와 박찰 때의 다리 힘줄',
      '왼쪽은 땅에 닿을 때예요. 발목이 굽으면서 종아리에서 뒤꿈치까지 이어진 힘줄이 팽팽하게 당겨지며 늘어나요. 오른쪽은 땅을 박찰 때예요. 늘어났던 힘줄이 원래 길이로 돌아가며, 담아 둔 에너지로 몸을 밀어 올려요.',
      '<defs>' + marker('dg-ar-kg', 'dg-head') + '</defs>' +
      '<rect class="dg-ground" x="0" y="240" width="660" height="48"/>' +
      leg(0, [[170, 92], [214, 150], [144, 206], [292, 238]], 10, 7) +
      leg(330, [[170, 70], [204, 136], [158, 213], [306, 238]], 10, 7) +
      arrowLine(170, 40, 170, 74, 'dg-flow dg-flow--big', 'dg-ar-kg') +
      arrowLine(500, 52, 500, 18, 'dg-flow dg-flow--big', 'dg-ar-kg') +
      txt(20, 30, '땅에 닿을 때', 'dg-label--big') + txt(350, 30, '땅을 박찰 때', 'dg-label--big') +
      txt(184, 56, '내려앉는 힘', 'dg-label--muted') +
      '<path class="dg-leader" d="M70,140 L150,174"/>' + txt(20, 124, '힘줄', 'dg-label--strong') + txt(20, 144, '팽팽하게 늘어나요', 'dg-label--muted') +
      '<path class="dg-leader" d="M404,140 L478,166"/>' + txt(350, 124, '힘줄', 'dg-label--strong') + txt(350, 144, '되돌아가요', 'dg-label--nature') +
      txt(20, 276, '늘어나며 에너지를 담아요') + txt(350, 276, '되돌아가며 담은 에너지를 돌려줘요', 'dg-label--nature') +
      divider(14, 236));
    return {
      title: '다리 힘줄이 용수철처럼 에너지를 담았다가 돌려줘요',
      html: svg + pair(
        tag('땅에 닿을 때') + '떨어지던 몸이 발을 세게 눌러 발목이 굽고, 뒤꿈치에 붙은 긴 힘줄이 팽팽하게 당겨지며 에너지를 담아요.',
        tag('땅을 박찰 때', 'nature') + '늘어났던 힘줄이 원래 길이로 돌아가며 담아 둔 에너지를 돌려줘요. 그래서 근육이 몸을 띄우는 일을 매번 처음부터 다 하지 않아도 돼요.'),
      caption: '다리뼈는 굵은 선, 힘줄은 용수철로 단순하게 그렸어요. 실제 힘줄은 감긴 모양이 아니라 굵고 긴 끈이에요. 늘어나는 정도도 알아보기 쉽게 크게 그렸어요. 실제 힘줄은 길이의 몇 %쯤만 늘어나요.'
    };
  };

  /* ---------------------------------------------------------- 코끼리 코 */
  N.diagrams.elephant = function () {
    function tube(x, y, w, h, extra) {
      var lines = '';
      for (var i = 1; i < 4; i++) lines += '<path class="dg-musc" d="M' + (x + h / 2) + ',' + r1(y + h * i / 4) + ' H' + (x + w - h / 2) + '"/>';
      for (var k = x + h / 2 + 10; k < x + w - h / 2; k += 18) lines += '<path class="dg-musc dg-musc--ring" d="M' + k + ',' + (y + 3) + ' V' + (y + h - 3) + '"/>';
      return '<rect class="dg-trunk" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '"/>' + lines + (extra || '');
    }
    var squeeze = '';
    [86, 126, 166].forEach(function (x) {
      squeeze += arrowLine(x, 66, x, 80, 'dg-flow dg-flow--nature', 'dg-ar-el-n') + arrowLine(x, 162, x, 148, 'dg-flow dg-flow--nature', 'dg-ar-el-n');
    });
    // 오른쪽: 굽는 안쪽(아래쪽)의 긴 근육이 줄어들어 굽은 코. 바깥쪽은 늘어나요.
    var bend = smooth([[372, 80], [430, 86], [490, 110], [536, 152], [560, 204], [562, 236]]);
    var svg = svgBox('elephant', '0 0 660 290', '근육만으로 늘어나고 굽는 코끼리 코',
      '왼쪽은 코를 가로지르는 근육이 줄어드는 모습이에요. 근육이 빽빽한 코는 부피가 거의 그대로라서, 가늘어진 만큼 길어져요. 오른쪽은 굽는 안쪽에서 길게 뻗은 근육이 줄어든 모습이에요. 안쪽은 짧아지고 바깥쪽은 늘어나서, 줄어든 안쪽으로 코가 굽어요.',
      '<defs>' + marker('dg-ar-el', 'dg-head') + marker('dg-ar-el-n', 'dg-head dg-head--nature') + '</defs>' +
      tube(40, 82, 170, 64) + squeeze +
      arrowLine(126, 170, 126, 196, 'dg-flow', 'dg-ar-el') +
      tube(40, 206, 244, 52) +
      '<path class="dg-trunkline" d="' + bend + '"/>' +
      '<path class="dg-musc dg-musc--off" d="' + smooth([[374, 66], [432, 70], [497, 96], [548, 142], [576, 200]]) + '"/>' +
      '<path class="dg-musc dg-musc--on" d="' + smooth([[372, 96], [426, 103], [482, 125], [522, 162], [544, 210]]) + '"/>' +
      txt(20, 30, '늘이기', 'dg-label--big') + txt(350, 30, '굽히기', 'dg-label--big') +
      txt(40, 58, '가로지르는 근육이 줄어들어요', 'dg-label--nature') +
      txt(40, 274, '가늘어진 만큼 길어져요') +
      txt(470, 160, '안쪽 근육이', 'dg-label--nature', 'end') + txt(470, 180, '줄어들어요', 'dg-label--nature', 'end') +
      txt(566, 110, '바깥쪽은', 'dg-label--muted') + txt(566, 130, '늘어나요', 'dg-label--muted') +
      txt(356, 236, '줄어든 안쪽으로') + txt(356, 256, '굽어요') +
      divider(14, 280));
    return {
      title: '뼈 없이 근육만으로 늘이고 굽혀요',
      html: svg + pair(
        tag('늘이기') + '근육은 스스로 줄어들 수만 있어요. 콧구멍에서 겉으로 뻗어 코를 가로지르는 근육이 줄어들면 코가 가늘어져요. 부피는 거의 그대로라서, 긴 물풍선 전체를 고르게 쥘 때처럼 그만큼 길어져요.',
        tag('굽히기', 'nature') + '굽는 안쪽에서 코를 따라 길게 뻗은 근육이 줄어들고, 바깥쪽은 가로지르는 근육이 줄어들어 길게 늘어나요. 그래서 코가 안쪽으로 굽어요. 비스듬히 뻗은 근육까지 함께 쓰면 비틀 수도 있어요.'),
      caption: '코를 옆에서 본 단순한 그림이에요. 가로줄은 코를 따라 길게 뻗은 근육, 세로줄은 콧구멍에서 겉으로 뻗어 코를 가로지르는 근육이에요.'
    };
  };

  /* ---------------------------------------------------------- 박쥐 */
  N.diagrams.bat = function () {
    var wingUp = 'M92,134 L72,66 Q64,84 56,86 Q56,100 45,106 Q53,118 46,128 Q60,128 68,136 Z';
    var wingDown = wingUp.replace(/(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/g, function (m, x, _a, y) { return x + ',' + (280 - Number(y)); });
    var bat = '<path class="dg-batbody" d="' + wingUp + '"/><path class="dg-batbody" d="' + wingDown + '"/>' +
      '<ellipse class="dg-batbody" cx="80" cy="140" rx="20" ry="8"/><circle class="dg-batbody" cx="103" cy="140" r="8"/>' +
      '<path class="dg-batbody" d="M104,133 L110,125 L110,134 Z M104,147 L110,155 L110,146 Z"/>';
    var call = '', echo = '';
    [26, 50, 74, 98].forEach(function (r) { call += '<path class="dg-call" d="' + arcPath(112, 140, r, -28, 28) + '"/>'; });
    [20, 40, 60].forEach(function (r) { echo += '<path class="dg-echo" d="' + arcPath(262, 140, r, 152, 208) + '"/>'; });
    var moth = '<ellipse class="dg-moth" cx="272" cy="132" rx="11" ry="7" transform="rotate(-30 272 132)"/>' +
      '<ellipse class="dg-moth" cx="272" cy="148" rx="11" ry="7" transform="rotate(30 272 148)"/>' +
      '<ellipse class="dg-batbody" cx="268" cy="140" rx="9" ry="3"/>';
    // 오른쪽: 초음파 지팡이
    var cane = '<path class="dg-cane" d="M392,62 L540,256"/>' +
      '<path class="dg-grip" d="M392,62 L414,91"/>' +
      '<rect class="dg-sensor" x="414" y="92" width="34" height="22" rx="4" transform="rotate(53 431 103)"/>' +
      '<circle class="dg-btn" cx="398" cy="70" r="4"/><circle class="dg-btn" cx="405" cy="80" r="4"/>' +
      '<path class="dg-buzz" d="M386,62 q-6,6 0,12 M380,58 q-9,10 0,20"/>';
    var beams = '';
    [28, 52, 76].forEach(function (r) {
      beams += '<path class="dg-beam" d="' + arcPath(446, 112, r, -12, 12) + '"/>' +
        '<path class="dg-beam" d="' + arcPath(446, 112, r, -58, -38) + '"/>';
    });
    var obstacles = '<path class="dg-branch" d="M560,36 L652,30 M600,34 L618,52"/>' +
      '<rect class="dg-box" x="582" y="98" width="40" height="40" rx="3"/>';
    var svg = svgBox('bat', '0 0 660 290', '박쥐가 메아리로 먹이를 찾는 방법과 초음파 지팡이',
      '왼쪽에서 박쥐가 앞으로 소리를 내보내고, 나방에 부딪혀 돌아오는 메아리를 들어요. 메아리가 늦게 오면 멀리 있고, 두 귀에 닿는 차이로 방향을 알아요. 오른쪽 초음파 지팡이는 앞과 위로 초음파를 내보내, 돌아온 메아리로 장애물을 알아내고 손잡이의 단추를 떨리게 해요.',
      '<defs>' + marker('dg-ar-bt', 'dg-head') + '</defs>' +
      bat + call + echo + moth +
      txt(20, 30, '박쥐', 'dg-label--big') + txt(350, 30, '초음파 지팡이', 'dg-label--big') +
      txt(150, 72, '소리를 내보내요') + txt(196, 222, '메아리가 돌아와요', 'dg-label--nature') +
      txt(20, 244, '메아리가 늦게 오면 멀리,', 'dg-label--muted') + txt(20, 264, '빨리 오면 가까이 있어요.', 'dg-label--muted') +
      txt(20, 284, '두 귀에 닿는 차이로 방향을 알아요', 'dg-label--muted') +
      cane + beams + obstacles +
      txt(508, 196, '앞과 위로', 'dg-label--human') + txt(508, 216, '초음파를 내보내요', 'dg-label--human') +
      txt(350, 264, '손잡이 단추가 떨려', 'dg-label--muted') + txt(350, 284, '장애물을 알려 줘요', 'dg-label--muted') +
      divider(14, 286));
    return {
      title: '소리를 보내고 메아리를 들어요',
      html: svg + pair(
        tag('박쥐', 'nature') + '높은 소리를 내보내고, 먹이나 벽에 부딪혀 돌아오는 메아리를 들어요. 메아리가 돌아오는 시간으로 거리를, 두 귀에 닿는 작은 차이로 방향을 알아차려요.',
        tag('초음파 지팡이', 'human') + '손잡이에 든 센서 두 개가 초음파를 내보내고 메아리를 받아, 앞이나 머리 높이의 장애물을 손잡이 단추의 떨림으로 알려 줘요.'),
      caption: '소리의 퍼짐은 동그란 선으로 단순하게 그렸어요. 박쥐와 지팡이가 내는 초음파는 사람 귀에 들리지 않아요.'
    };
  };

  /* ---------------------------------------------------------- 올빼미 */
  N.diagrams.owl = function () {
    var foil = 'M0,0 C10,-16 50,-22 100,-17 C150,-12 190,-4 210,0 C190,4 150,7 100,8 C50,9 10,7 0,0 Z';
    var tilt = -6 * Math.PI / 180;
    function at(x, y, p) {          // 날개 안의 점을 그림 좌표로
      return [r1(x + p[0] * Math.cos(tilt) - p[1] * Math.sin(tilt)), r1(y + p[0] * Math.sin(tilt) + p[1] * Math.cos(tilt))];
    }
    function top(px) { return px < 135 ? -17 + (px - 100) * 0.12 : -12.8 + (px - 135) * 0.155; }
    // 날개 뒤쪽 절반에서 겹친 깃털 두 장. 보통 새는 비벼지는 자리, 올빼미는 그 사이의 벨벳 털
    function wing(x, y, owl) {
      var g = '<path class="dg-foil" d="' + foil + '"/>' +
        '<path class="dg-feather" d="M96,-14 Q140,-10 182,-4"/><path class="dg-feather" d="M124,-6 Q166,-3 206,1"/>';
      if (owl) {
        for (var i = 0; i < 11; i++) { var vx = 132 + i * 5; g += '<path class="dg-velvet" d="M' + vx + ',' + r1(top(vx) - 0.5) + ' l1.5,-5"/>'; }
      } else {
        var z = '';
        for (var k = 0; k < 9; k++) { var zx = 134 + k * 5; z += (k ? ' L' : 'M') + zx + ',' + r1(top(zx) - 5 - (k % 2 ? 5 : 0)); }
        g += '<path class="dg-zig" d="' + z + '"/>';
      }
      return '<g transform="translate(' + x + ',' + y + ') rotate(-6)">' + g + '</g>';
    }
    // 작은 소용돌이(흐트러진 공기). 날개 둘레 여기저기에 생겨요
    function swirl(cx, cy) {
      return '<path class="dg-eddy dg-eddy--small" d="M' + (cx - 7) + ',' + cy + ' A7,7 0 1,1 ' + cx + ',' + (cy + 7) + '" marker-end="url(#dg-ar-ow-s)"/>';
    }
    // 소리: 넓고 성긴 호 = 낮은 소리(날개 전체에서), 짧고 촘촘한 호 = 높은 소리(깃털이 비벼지는 곳에서)
    function sounds(dx, lows, highs) {
      var s = '', mid = at(20 + dx, 120, [105, 8]), rub = at(20 + dx, 120, [154, -20]);
      for (var l = 0; l < lows; l++) s += '<path class="dg-wave dg-wave--low" d="' + arcPath(mid[0], mid[1] + 2, 34 + l * 24, 48, 132) + '"/>';
      for (var h = 0; h < highs; h++) s += '<path class="dg-wave dg-wave--high" d="' + arcPath(rub[0], rub[1] - 4, 10 + h * 5, -112, -68) + '"/>';
      return s;
    }
    var comb = '';
    for (var i = 0; i < 6; i++) comb += '<path class="dg-comb" d="M' + (368 - i % 2 * 2) + ',' + (120 + i * 3) + ' l-12,' + (-6 + i * 2.4) + '"/>';
    var svg = svgBox('owl', '0 0 660 300', '보통 새의 날개와 올빼미 날개에서 소리가 나는 곳',
      '왼쪽 보통 새는 더 빠르게 날아 날개 둘레에서 공기 소리가 커지고, 날개를 저을 때는 겹친 깃털끼리 스치는 소리도 나요. 오른쪽 올빼미는 큰 날개로 천천히 날고, 깃털이 겹친 곳의 벨벳 털이 스치는 소리를 줄여요. 맨 바깥 깃털 앞쪽의 톱니는 날개를 크게 세울 때 흐름을 바꿔요. 올빼미와 다른 새가 비슷한 빠르기로 미끄러지듯 날 때 재 보면, 낮은 소리는 비슷하고 높은 소리는 올빼미 쪽이 몇 dB 작아요.',
      '<defs>' + marker('dg-ar-ow', 'dg-head') +
      '<marker id="dg-ar-ow-s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path class="dg-head" d="M0,0 L10,5 L0,10 Z"/></marker></defs>' +
      // 흐름 화살표의 길이 = 나는 빠르기
      arrowLine(20, 62, 150, 62, 'dg-flow dg-flow--light', 'dg-ar-ow') + arrowLine(370, 62, 430, 62, 'dg-flow dg-flow--light', 'dg-ar-ow') +
      wing(20, 120, false) + swirl(66, 86) + swirl(118, 78) + swirl(252, 104) + sounds(0, 2, 5) +
      wing(368, 120, true) + comb + '<g class="dg-faint">' + swirl(466, 78) + swirl(600, 104) + '</g>' + sounds(348, 1, 1) +
      txt(20, 30, '보통 새의 날개', 'dg-label--big') + txt(350, 30, '올빼미 날개', 'dg-label--big') +
      txt(206, 58, '높은 소리', 'dg-label--muted') + txt(80, 166, '낮은 소리', 'dg-label--muted', 'end') +
      txt(548, 70, '높은 소리', 'dg-label--muted') + txt(442, 158, '낮은 소리', 'dg-label--muted', 'end') +
      '<path class="dg-leader" d="M360,138 L360,196"/>' + txt(352, 214, '맨 바깥 깃털 앞쪽의 톱니', 'dg-label--nature') +
      '<path class="dg-leader" d="M556,96 L604,226"/>' + txt(646, 244, '깃털이 겹친 곳의 벨벳 털', 'dg-label--nature', 'end') +
      txt(20, 284, '빠르게: 공기 소리와 깃털 스치는 소리') + txt(350, 284, '천천히: 공기 소리도, 스치는 소리도 작아요', 'dg-label--nature') +
      divider(14, 292));
    return {
      title: '천천히 날고, 깃털끼리 조용히 스쳐요',
      html: svg + pair(
        tag('보통 날개') + '빠르게 날수록 날개 둘레에서 공기가 흐트러지며 나는 소리가 커져요. 날개를 저을 때는 겹친 깃털끼리 비벼지는 ‘사각사각’ 소리도 나요.',
        tag('올빼미 날개', 'nature') + '큰 날개로 천천히 날아 공기 소리가 작아요. 깃털 윗면의 벨벳 털은 깃털끼리 스치는 소리를 줄이고, 맨 바깥 깃털 앞쪽의 톱니는 날개를 크게 세울 때 윗면의 흐름을 바꿔요.'),
      caption: '날개를 옆에서 본 단순한 그림이에요. 흐름 화살표의 길이는 나는 빠르기, 동그란 화살표는 흐트러진 공기(소용돌이)예요. 넓게 퍼지는 선은 낮은 소리, 짧고 촘촘한 선은 높은 소리예요. 깃털 가장자리의 술이 하는 일은 아직 연구 중이라 그리지 않았어요. 올빼미와 다른 새가 비슷한 빠르기로 미끄러지듯 날 때 재 보면, 낮은 소리는 비슷하고 높은 소리만 올빼미 쪽이 몇 dB 작아요.'
    };
  };

  /* ---------------------------------------------------------- 모르포나비 */
  N.diagrams.morpho = function () {
    var tree = '<rect class="dg-scale" x="40" y="236" width="250" height="12" rx="3"/>' +
      '<rect class="dg-ridge" x="160" y="86" width="8" height="152"/>';
    var refl = '';
    for (var i = 0; i < 7; i++) {
      var y = 96 + i * 20, off = i % 2 ? 6 : -6;
      tree += '<rect class="dg-lamella" x="' + (118 + off) + '" y="' + y + '" width="92" height="6" rx="2"/>';
      refl += '<path class="dg-refl dg-refl--blue" d="M' + (186 + off) + ',' + y + ' L' + (250 + off) + ',' + (y - 56) + '"/>';
    }
    var right = '';
    function wv(y, ph, cls, lam) { return '<path class="dg-wave2 ' + cls + '" d="' + wavePath(380, y, 150, 9, lam || 50, ph) + '"/>'; }
    right += wv(84, 0, 'dg-wave2--blue') + wv(104, 0, 'dg-wave2--blue') +
      '<path class="dg-flow" d="M540,94 H566" marker-end="url(#dg-ar-mp)"/>' +
      '<path class="dg-wave2 dg-wave2--blue dg-wave2--sum" d="' + wavePath(574, 94, 66, 18, 50, 0) + '"/>' +
      wv(190, 0, 'dg-wave2--red', 70) + wv(210, Math.PI, 'dg-wave2--red', 70) +
      '<path class="dg-flow" d="M540,200 H566" marker-end="url(#dg-ar-mp)"/>' +
      '<path class="dg-wave2 dg-wave2--red dg-wave2--flat" d="M574,200 H640"/>';
    var svg = svgBox('morpho', '0 0 660 290', '모르포나비 날개 비늘의 겹겹 구조와 빛의 겹침',
      '왼쪽은 날개 비늘 위에 솟은 가는 줄 하나를 자른 모습이에요. 얇은 선반이 여러 겹 쌓여 있고, 선반마다 빛이 조금씩 되돌아와요. 그 가운데 파란빛이 서로 더해져 세게 나가요. 오른쪽 위는 박자가 맞는 파란빛 두 줄기가 겹쳐 세지는 모습, 아래는 박자가 정반대인 빨간빛 두 줄기가 겹쳐 서로 지워지는 모습이에요. 빨간빛은 물결 간격이 파란빛보다 길어요.',
      '<defs>' + marker('dg-ar-mp', 'dg-head') + marker('dg-ar-mp-in', 'dg-head') + '</defs>' +
      tree + '<path class="dg-flow" d="M44,50 L118,92" marker-end="url(#dg-ar-mp-in)"/>' + refl + right +
      txt(20, 30, '비늘 위의 줄 하나', 'dg-label--big') + txt(350, 30, '빛이 겹칠 때', 'dg-label--big') +
      txt(26, 82, '햇빛', 'dg-label--muted') + txt(296, 40, '파란빛', 'dg-label--blue', 'end') +
      txt(40, 274, '얇은 선반이 여러 겹', 'dg-label--muted') +
      txt(380, 140, '파란빛: 박자가 맞아 세져요', 'dg-label--blue') +
      txt(380, 246, '빨간빛: 박자가 어긋나 서로 지워져요', 'dg-label--muted') +
      divider(14, 280));
    return {
      title: '얇은 선반이 겹쳐 파란빛만 세게 되돌려요',
      html: svg + pair(
        tag('겹겹의 선반', 'nature') + '줄에 쌓인 얇은 선반마다 빛이 조금씩 되돌아와요. 선반과 그 사이 공기층의 두께가 파란빛의 물결 간격에 맞아서, 파란빛만 박자가 맞아 서로 더해져 세져요.',
        tag('빛의 겹침') + '박자가 맞는 빛은 겹쳐 세지고, 어긋난 빛은 서로 지워지거나 약해져요. 되돌아오지 못한 빛은 선반을 지나 아래로 빠져나가요. 그래서 파란 색소 없이도 눈부신 파란색이 나요.'),
      caption: '실제 선반 하나의 두께는 머리카락 굵기의 수백분의 1이에요. 빛의 물결은 알아보기 쉽게 그렸어요. 실제로는 줄이 아주 가늘어서, 되돌아온 파란빛이 한 방향이 아니라 넓게 퍼져요.'
    };
  };

  /* ---------------------------------------------------------- 기러기 V자 비행 */
  N.diagrams.geese = function () {
    function goose(x, y, lead) {
      return '<path class="dg-goosewing" d="M' + (x - 26) + ',' + (y + 9) + ' Q' + (x - 12) + ',' + (y - 2) + ' ' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 2) + ' ' + (x + 26) + ',' + (y + 9) + '"/>' +
        '<ellipse class="dg-goose" cx="' + x + '" cy="' + (y + 4) + '" rx="5" ry="13"/>' +
        '<circle class="dg-goose" cx="' + x + '" cy="' + (y - 12) + '" r="4"/>' +
        (lead ? '' : '');
    }
    // 날개 끝끼리 맞닿게: 뒤 새의 안쪽 날개 끝이 앞 새의 날개 끝 바로 뒤에 와요 (날개 반폭 26)
    var birds = [[165, 74], [113, 122], [61, 170], [217, 122], [269, 170]];
    var left = '';
    birds.forEach(function (b, i) {
      left += '<path class="dg-wake" d="M' + (b[0] - 26) + ',' + (b[1] + 14) + ' V' + (b[1] + 44) + ' M' + (b[0] + 26) + ',' + (b[1] + 14) + ' V' + (b[1] + 44) + '"/>';
    });
    birds.forEach(function (b, i) { left += goose(b[0], b[1], i === 0); });
    // 오른쪽: 뒤에서 본 앞 새의 날개와 날개 끝 소용돌이
    function swirl(cx, cy, cw) {
      return '<path class="dg-eddy" d="' + (cw ? arcPath(cx, cy, 16, 200, 520) : arcPath(cx, cy, 16, -20, -340)) + '"/>';
    }
    // 두 새는 같은 종이라 같은 크기로 그려요. 뒤 새의 안쪽 날개 끝(516)이 앞 새의 날개 끝(520) 바로 안쪽, 소용돌이 밑에 와요.
    var right = '<path class="dg-wingback" d="M400,112 H520"/><circle class="dg-goose" cx="460" cy="112" r="7"/>' +
      '<path class="dg-wingback" d="M516,150 H636"/><circle class="dg-goose" cx="576" cy="150" r="7"/>' +
      '<circle class="dg-vortex-c" cx="400" cy="124" r="15"/><circle class="dg-vortex-c" cx="520" cy="124" r="15"/>' +
      arrowLine(430, 130, 430, 168, 'dg-flow dg-flow--cool', 'dg-ar-gs-down') + arrowLine(490, 130, 490, 168, 'dg-flow dg-flow--cool', 'dg-ar-gs-down') +
      arrowLine(542, 196, 542, 160, 'dg-flow dg-flow--up', 'dg-ar-gs-up') + arrowLine(380, 196, 380, 160, 'dg-flow dg-flow--up', 'dg-ar-gs-up');
    var svg = svgBox('geese', '0 0 660 290', '기러기 V자 대형과 날개 끝 뒤의 공기 흐름',
      '왼쪽은 위에서 본 V자 대형이에요. 새마다 날개 끝 뒤로 공기가 소용돌이치며 이어져요. 오른쪽은 뒤에서 본 모습이에요. 앞 새의 날개 바로 뒤에서는 공기가 내려가고, 날개 끝 바깥에서는 공기가 올라가요. 뒤 새는 그 올라가는 공기에 날개 끝을 얹어요.',
      '<defs>' + marker('dg-ar-gs-down', 'dg-head dg-head--cool') + marker('dg-ar-gs-up', 'dg-head dg-head--nature') + '</defs>' +
      left + right +
      txt(20, 30, '위에서 본 V자', 'dg-label--big') + txt(350, 30, '뒤에서 본 모습', 'dg-label--big') +
      txt(20, 252, '날개 끝마다 소용돌이가 뒤로 이어져요', 'dg-label--muted') +
      txt(460, 92, '앞 새', null, 'middle') + txt(576, 136, '뒤 새', null, 'middle') +
      txt(460, 190, '내려가는 공기', 'dg-label--muted', 'middle') +
      txt(542, 220, '올라가는 공기', 'dg-label--nature', 'middle') +
      txt(350, 264, '뒤 새는 올라가는 공기에', 'dg-label--nature') + txt(350, 284, '날개 끝을 얹어요', 'dg-label--nature') +
      divider(14, 286));
    return {
      title: '앞 새의 날개 끝 바깥에서 올라가는 공기를 타요',
      html: svg + pair(
        tag('앞 새') + '날개가 몸을 들어 올리는 동안 날개 아래의 공기가 날개 끝을 돌아 위로 말려 올라가요. 날개 바로 뒤는 공기가 내려가고, 날개 끝 바깥은 올라가요.',
        tag('뒤 새', 'nature') + '비스듬히 뒤에서, 자기 날개 끝이 앞 새의 날개 끝과 맞닿거나 살짝 겹치게 자리를 잡아요. 그러면 앞 새 쪽 날개 끝이 올라가는 공기에 얹혀, 날갯짓을 덜 해도 몸이 떠 있어요.', true),
      caption: '새와 공기의 흐름은 단순하게 그렸어요. 실제로는 날갯짓에 따라 소용돌이도 물결치듯 오르내려요. 붉은볼따오기 연구에서 뒤 새는 앞 새보다 조금 늦게 날개를 쳐서, 앞 새의 날개 끝이 지나간 길을 따라갔어요.'
    };
  };

  /* ---------------------------------------------------------- 문어 빨판 */
  N.diagrams.octopus = function () {
    // 빨판 하나를 세로로 자른 모습. 위는 문어 다리, 아래로 열린 접시와 위쪽의 둥근 방이 좁은 목으로 이어져요.
    function sucker(cx, attached) {
      var bottom = attached ? 214 : 202, half = attached ? 100 : 96, cavity, dome;
      var body = 'M' + (cx - half) + ',58 V' + (bottom - 12) + ' Q' + (cx - half) + ',' + bottom + ' ' + (cx - half + 12) + ',' + bottom +
        ' H' + (cx + half - 12) + ' Q' + (cx + half) + ',' + bottom + ' ' + (cx + half) + ',' + (bottom - 12) + ' V58 Z';
      if (attached) {
        // 접시는 바닥을 따라 납작하게 펴지고, 돌기는 좁은 목의 위쪽 벽에 닿아요
        cavity = 'M' + (cx - 88) + ',214 Q' + (cx - 84) + ',203 ' + (cx - 64) + ',202 H' + (cx - 10) + ' V192 A30,30 0 1,1 ' + (cx + 10) + ',192 V202 H' + (cx + 64) +
          ' Q' + (cx + 84) + ',203 ' + (cx + 88) + ',214 Z';
        dome = '<circle class="dg-dome" cx="' + cx + '" cy="179.5" r="16"/>' + '<path class="dg-minus" d="M' + (cx + 30) + ',208 h12"/>';
      } else {
        var bowl = 78, neckY = 150, rad = 34, neck = 18;
        cavity = 'M' + (cx - bowl) + ',' + bottom + ' Q' + (cx - bowl + 8) + ',' + (neckY + 10) + ' ' + (cx - neck) + ',' + neckY +
          ' A' + rad + ',' + rad + ' 0 1,1 ' + (cx + neck) + ',' + neckY + ' Q' + (cx + bowl - 8) + ',' + (neckY + 10) + ' ' + (cx + bowl) + ',' + bottom + ' Z';
        dome = '<circle class="dg-dome" cx="' + cx + '" cy="' + r1(neckY - Math.sqrt(rad * rad - neck * neck) - rad + 6) + '" r="14"/>';
      }
      return '<rect class="dg-flesh" x="' + (cx - 140) + '" y="40" width="280" height="24"/>' +
        '<path class="dg-flesh" d="' + body + '"/>' +
        '<path class="dg-cavity" d="' + cavity + '"/>' + dome;
    }
    var svg = svgBox('octopus', '0 0 660 290', '문어 빨판의 단면: 닿기 전과 붙었을 때',
      '왼쪽은 빨판이 바닥에 닿기 전이에요. 아래로 열린 넓은 접시와 위쪽의 둥근 방이 좁은 목으로 이어지고, 방 천장에 볼록한 돌기가 있어요. 오른쪽은 붙었을 때예요. 접시가 바닥을 따라 납작하게 펴지며 가장자리가 틈을 막고, 돌기가 좁은 목의 위쪽 벽에 닿아 목을 막아요.',
      '<rect class="dg-rock" x="0" y="214" width="660" height="40"/>' +
      sucker(150, false) + sucker(474, true) +
      txt(20, 30, '닿기 전', 'dg-label--big') + txt(350, 30, '붙었을 때', 'dg-label--big') +
      '<path class="dg-leader" d="M162,92 L250,92"/>' + txt(256, 97, '돌기') +
      '<path class="dg-leader" d="M178,124 L250,120"/>' + txt(256, 124, '방') +
      '<path class="dg-leader" d="M150,180 L250,140"/>' + txt(256, 145, '접시') +
      '<path class="dg-leader" d="M496,150 L576,100"/>' + txt(580, 104, '위 칸(물)') +
      '<path class="dg-leader" d="M490,184 L576,146"/>' + txt(580, 150, '돌기가', 'dg-label--nature') + txt(580, 170, '목을 막아요', 'dg-label--nature') +
      '<path class="dg-leader" d="M548,208 L576,194"/>' + txt(580, 192, '아래 칸:') + txt(580, 210, '낮은 압력') +
      txt(20, 276, '접시와 방이 좁은 목으로 이어져요', 'dg-label--muted') +
      txt(350, 276, '가장자리가 바닥에 꼭 닿아요', 'dg-label--nature') +
      divider(14, 210));
    return {
      title: '빨판 속 돌기가 좁은 목을 막아요',
      html: svg + pair(
        tag('닿기 전') + '빨판은 아래쪽 넓은 접시와 위쪽 둥근 방으로 되어 있고, 둘은 좁은 목으로 이어져요. 방 천장에는 볼록한 돌기가 있어요.',
        tag('붙었을 때', 'nature') + '가장자리가 틈을 막은 채 근육이 방을 넓히려 해요. 갇힌 물의 압력이 낮아져 빨판이 바닥에 눌려 붙고, 돌기가 좁은 목을 막아요. 연구진은 그 덕분에 근육이 쉬어도 오래 붙어 있을 수 있다고 봐요.'),
      caption: '참문어 빨판 하나를 세로로 자른 단순한 그림이에요. 실제 빨판의 크기는 몇 mm에서 몇 cm까지 다양해요. 돌기가 목을 막은 뒤 근육이 쉬어도 붙어 있다는 것은 연구진의 가설이에요.'
    };
  };

  /* ---------------------------------------------------------- 거미줄 */
  N.diagrams.spidersilk = function () {
    var squig = '';
    [[60, 120], [86, 150], [70, 168], [100, 122], [52, 146], [110, 152]].forEach(function (p, i) {
      squig += '<path class="dg-chain" d="M' + p[0] + ',' + p[1] + ' q5,-8 10,0 t10,0 t10,0"/>';
    });
    var aligned = '';
    [134, 140, 146].forEach(function (y) { aligned += '<path class="dg-chain dg-chain--on" d="M210,' + y + ' H262"/>'; });
    var gland = '<ellipse class="dg-gland" cx="84" cy="144" rx="62" ry="48"/>' + squig +
      '<path class="dg-gland" d="M140,128 C180,128 200,132 240,136 C262,138 280,140 292,141 L292,147 C280,148 262,150 240,152 C200,156 180,160 140,160 Z"/>' + aligned +
      '<path class="dg-fiber" d="M292,144 H322" marker-end="url(#dg-ar-sp)"/>' +
      '<rect x="150" y="170" width="140" height="8" rx="4" fill="url(#dg-acid-sp)"/>';
    function strand(y, pulled) {
      var s = '<path class="dg-fiberband" d="M360,' + (y - 20) + ' H640 V' + (y + 20) + ' H360 Z"/>';
      var xs = pulled ? [380, 446, 512, 578] : [384, 438, 492, 546, 600];
      xs.forEach(function (x, i) {
        s += '<rect class="dg-block" x="' + x + '" y="' + (y - 9) + '" width="22" height="18" rx="3"/>';
        var nx = xs[i + 1];
        if (nx) s += pulled
          ? '<path class="dg-chain dg-chain--on" d="M' + (x + 22) + ',' + (y - 4) + ' H' + nx + ' M' + (x + 22) + ',' + (y + 4) + ' H' + nx + '"/>'
          : '<path class="dg-chain" d="M' + (x + 22) + ',' + (y - 3) + ' q8,-10 16,0 t16,0 M' + (x + 22) + ',' + (y + 5) + ' q8,8 16,0 t16,0"/>';
      });
      return s;
    }
    var svg = svgBox('spidersilk', '0 0 660 290', '거미가 실을 만드는 과정과 실 속의 구조',
      '왼쪽은 거미 몸속 실샘이에요. 물에 녹은 단백질이 가늘어지는 관을 지나며 산성으로 바뀌고, 당겨지면서 한 방향으로 늘어서 실이 돼요. 오른쪽은 실 속을 크게 본 모습이에요. 단단한 결정 조각들 사이를 꼬불꼬불한 사슬이 잇고 있고, 잡아당기면 사슬이 펴지며 늘어나요.',
      '<defs>' + marker('dg-ar-sp', 'dg-head') +
      '<linearGradient id="dg-acid-sp" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#F1E6C6"/><stop offset="1" stop-color="#C46F1C"/></linearGradient></defs>' + gland + strand(120, false) + strand(214, true) +
      '<path class="dg-flow" d="M500,150 V176" marker-end="url(#dg-ar-sp)"/>' + txt(512, 168, '잡아당기면', 'dg-label--muted') +
      txt(20, 30, '실 만들기', 'dg-label--big') + txt(350, 30, '실 속을 크게 보면', 'dg-label--big') +
      txt(84, 214, '물에 녹은 단백질', null, 'middle') + txt(236, 100, '한 방향으로 늘어서요', 'dg-label--nature', 'middle') + txt(326, 126, '당겨서 뽑아요', 'dg-label--nature', 'end') +
      txt(150, 196, 'pH 7.6', 'dg-label--muted') + txt(290, 196, 'pH 5.7', 'dg-label--muted', 'end') +
      txt(228, 220, '점점 산성으로 바뀌어요', 'dg-label--orange', 'middle') + txt(320, 170, '실', 'dg-label--strong', 'end') +
      txt(20, 264, '상온에서, 물에 녹인 단백질로 만들어요', 'dg-label--nature') +
      txt(360, 84, '단단한 결정 조각과 꼬불꼬불한 사슬') + txt(360, 262, '사슬이 펴지며 늘어나요', 'dg-label--nature') +
      divider(14, 280));
    return {
      title: '물에 녹은 단백질이 질긴 실이 돼요',
      html: svg + pair(
        tag('실 만들기', 'nature') + '거미는 몸속 실샘에 물에 녹은 단백질을 담아 둬요. 이 액체가 점점 가늘어지는 관을 지나며 산성으로 바뀌고, 당겨지면서 분자가 한 방향으로 늘어서요. 관 벽은 물을 빨아들이는 것으로 보여요. 액체는 1초도 안 되어 실로 굳어요.',
        tag('실 속') + '단단한 결정 조각이 사슬들을 묶어 힘을 버티고, 그 사이의 꼬불꼬불한 사슬이 펴지며 늘어나요. 그래서 세면서도 잘 늘어나, 끊어지기 전까지 충격을 많이 받아내요.'),
      caption: '실샘과 실 속 구조를 아주 단순하게 그렸어요. 실제 결정 조각의 크기는 몇 nm밖에 안 돼요.'
    };
  };

  /* ---------------------------------------------------------- 개 코 */
  N.diagrams.dognose = function () {
    function nose(cx) {
      return '<path class="dg-nosepad" d="M' + (cx - 64) + ',150 Q' + (cx - 60) + ',112 ' + cx + ',110 Q' + (cx + 60) + ',112 ' + (cx + 64) + ',150 Q' + (cx + 66) + ',192 ' + cx + ',198 Q' + (cx - 66) + ',192 ' + (cx - 64) + ',150 Z"/>' +
        '<ellipse class="dg-nostril" cx="' + (cx - 26) + '" cy="140" rx="13" ry="10"/>' +
        '<ellipse class="dg-nostril" cx="' + (cx + 26) + '" cy="140" rx="13" ry="10"/>' +
        '<path class="dg-slit" d="M' + (cx - 36) + ',146 Q' + (cx - 46) + ',160 ' + (cx - 54) + ',176"/>' +
        '<path class="dg-slit" d="M' + (cx + 36) + ',146 Q' + (cx + 46) + ',160 ' + (cx + 54) + ',176"/>' +
        '<path class="dg-muzzle" d="M' + (cx - 70) + ',200 Q' + cx + ',232 ' + (cx + 70) + ',200"/>';
    }
    // 들이쉴 때: 콧구멍 앞 1~2 cm 안의 공기만 사방에서 빨려 들어와요
    var inhale = '';
    [139, 191].forEach(function (nx) {
      // 콧구멍 바로 앞의 좁은 반원 안에서만 공기가 모여들어요
      inhale += '<path class="dg-reach" d="' + arcPath(nx, 111, 24, 180, 360) + ' Z"/>';
      [-150, -90, -30].forEach(function (a) {
        var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
        inhale += arrowLine(r1(nx + 21 * c), r1(111 + 21 * s), r1(nx + 6 * c), r1(111 + 6 * s), 'dg-flow dg-flow--inhale', 'dg-ar-dn-s');
      });
    });
    var exhale = '<path class="dg-flow dg-flow--warm" d="M439,176 Q420,206 392,232" marker-end="url(#dg-ar-dn-w)"/>' +
      '<path class="dg-flow dg-flow--warm" d="M551,176 Q570,206 598,232" marker-end="url(#dg-ar-dn-w)"/>' +
      '<path class="dg-flow dg-flow--pull" d="M470,40 Q470,70 476,100" marker-end="url(#dg-ar-dn-n)"/>' +
      '<path class="dg-flow dg-flow--pull" d="M520,40 Q520,70 514,100" marker-end="url(#dg-ar-dn-n)"/>' +
      '<path class="dg-flow dg-flow--pull" d="M420,60 Q440,86 456,106" marker-end="url(#dg-ar-dn-n)"/>' +
      '<path class="dg-flow dg-flow--pull" d="M570,60 Q550,86 534,106" marker-end="url(#dg-ar-dn-n)"/>';
    var svg = svgBox('dognose', '0 0 660 290', '개가 냄새를 맡을 때 콧구멍 둘레의 공기 흐름',
      '개의 코를 위에서 내려다본 모습이에요. 왼쪽은 들이쉴 때예요. 콧구멍 앞 1~2 cm 안의 공기가 사방에서 콧구멍으로 빨려 들어가요. 오른쪽은 내쉴 때예요. 숨이 콧구멍 옆의 틈으로 빠져 옆과 아래로 뿜어지고, 이 바람이 앞쪽의 공기를 코 쪽으로 끌어와요.',
      '<defs>' + marker('dg-ar-dn-n', 'dg-head dg-head--nature') + marker('dg-ar-dn-w', 'dg-head dg-head--warm') +
      '<marker id="dg-ar-dn-s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto-start-reverse"><path class="dg-head dg-head--pale" d="M0,0 L10,5 L0,10 Z"/></marker></defs>' +
      nose(165) + inhale + nose(495) + exhale +
      txt(20, 30, '들이쉴 때', 'dg-label--big') + txt(350, 30, '내쉴 때', 'dg-label--big') +
      txt(20, 58, '코앞 1~2 cm 공기를', 'dg-label--nature') + txt(20, 78, '사방에서 들이켜요', 'dg-label--nature') +
      txt(350, 264, '옆 틈으로 내쉰 숨이') + txt(350, 284, '앞쪽 냄새를 끌어와요', 'dg-label--nature') +
      txt(20, 264, '코를 위에서 내려다본 모습', 'dg-label--muted') + txt(20, 284, '위쪽이 코의 앞이에요', 'dg-label--muted') +
      divider(14, 286));
    return {
      title: '내쉰 숨이 앞쪽 냄새를 끌어와요',
      html: svg + pair(
        tag('들이쉴 때') + '콧구멍 앞 1~2 cm 안의 공기만 사방에서 빨려 들어와요. 들어간 공기의 일부는 냄새를 맡는 코 뒤쪽 깊은 곳으로 따로 가요.',
        tag('내쉴 때', 'nature') + '숨은 콧구멍 옆으로 난 틈을 지나 옆과 아래로 빠져나가요. 그래서 코 바로 앞의 냄새를 날려 보내지 않고, 오히려 앞쪽 공기를 코 쪽으로 끌어와요.'),
      caption: '코를 위에서 본 단순한 그림이에요. 내쉰 숨은 아래쪽으로도 뿜어지지만, 위에서 본 그림이라 보이지 않아요. 화살표의 길이와 굵기는 실제 바람의 세기와 다를 수 있어요.'
    };
  };

  /* ---------------------------------------------------------- 빅토리아수련 */
  N.diagrams.victoria = function () {
    var CX = 165, HW = 145;
    // 한가운데를 눌렀을 때 판이 휘는 모양. 가운데가 가장 깊게 내려가요.
    function sag(x, D) { var r = (x - CX) / HW; return D * Math.pow(1 - r * r, 2); }
    // 휘어진 판 (위 곡선과 아래 곡선을 이은 띠)
    function band(y0, t, D) {
      var top = [], bot = [];
      for (var x = CX - HW; x <= CX + HW; x += 5) {
        top.push([x, y0 + sag(x, D)]);
        bot.unshift([x, y0 + t + sag(x, D)]);
      }
      return 'M' + top.concat(bot).map(pt).join(' L') + ' Z';
    }
    // 판 아래 잎맥을 가운데로 자른 모습: 가운데는 깊고, 가장자리로 갈수록 고르게 얕아져요
    function ribs(y0, D, H0, HL) {
      var top = [], bot = [];
      for (var x = CX - HW; x <= CX + HW; x += 5) {
        var r = Math.abs(x - CX) / HW, y = y0 + sag(x, D);
        top.push([x, y]);
        bot.unshift([x, y + HL + (H0 - HL) * (1 - r)]);
      }
      return 'M' + top.concat(bot).map(pt).join(' L') + ' Z';
    }
    // 오른쪽: 잎을 아래에서 본 잎맥 (가운데 C, 반지름 R)
    var C = [500, 160], R = 108;
    function polar(r, deg) {
      var a = deg * Math.PI / 180;
      return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)];
    }
    function vein(p, q, n) { return '<path class="dg-vein dg-vein--' + n + '" d="M' + pt(p) + ' L' + pt(q) + '"/>'; }
    var rings = '', veins = '';
    [24, 38, 52, 66, 80, 94].forEach(function (r) {
      rings += '<circle class="dg-crossrib" cx="' + C[0] + '" cy="' + C[1] + '" r="' + r + '"/>';
    });
    for (var k = 0; k < 8; k++) {
      // 위아래로 이어진 가운데 잎맥 둘은 셋으로, 나머지는 둘로 갈라져요
      var th = k * 45, kids = (th === 90 || th === 270) ? [-12, 0, 12] : [-9, 9];
      veins += vein(polar(8, th), polar(40, th), 1);
      kids.forEach(function (d1) {
        var a1 = th + d1;
        veins += vein(polar(40, th), polar(72, a1), 2);
        veins += vein(polar(72, a1), polar(R - 4, a1 - 4), 3) + vein(polar(72, a1), polar(R - 4, a1 + 4), 3);
      });
    }
    var svg = svgBox('victoria', '0 0 660 300', '두께가 고른 판과 빅토리아수련 잎을 옆에서 자른 모습, 그리고 아래에서 본 잎맥',
      '왼쪽 위는 같은 양의 재료로 만든 두께가 고른 판이 물에 떠 있고, 한가운데를 누르자 크게 휜 모습이에요. 왼쪽 아래는 빅토리아수련 잎이에요. 얇은 판 아래에 잎맥이 가운데는 깊고 가장자리로 갈수록 얕게 붙어 있고, 같은 힘으로 눌러도 조금만 휘어요. 오른쪽은 2022년 연구진이 잰 크루지아나빅토리아수련 잎을 아래에서 본 모습으로, 가운데에서 굵은 잎맥 8개가 뻗어 나가며 갈라지고 가는 잎맥이 둥글게 가로질러 그물을 이뤄요.',
      '<defs>' + marker('dg-ar-victoria-push', 'dg-head') + '</defs>' +
      txt(20, 26, '같은 양의 재료, 같은 힘으로 누르면', 'dg-label--strong') +
      // 두께가 고른 판
      '<rect class="dg-pool" x="20" y="82" width="290" height="38"/>' +
      '<path class="dg-plate" d="' + band(76, 6, 20) + '"/>' +
      '<path class="dg-flow dg-flow--big" d="M165,40 L165,88" marker-end="url(#dg-ar-victoria-push)"/>' +
      txt(20, 56, '두께가 고른 판', 'dg-label--strong') +
      txt(20, 142, '가운데가 크게 휘어요', 'dg-label--muted') +
      // 빅토리아수련 잎
      '<rect class="dg-pool" x="20" y="202" width="290" height="60"/>' +
      '<rect class="dg-stem" x="161" y="238" width="8" height="24"/>' +
      '<path class="dg-rib" d="' + ribs(202.5, 4, 34, 3) + '"/>' +
      '<path class="dg-lamina" d="' + band(200, 2.5, 4) + '"/>' +
      '<path class="dg-rim" d="M21,200 V186 M309,200 V186"/>' +
      '<path class="dg-flow dg-flow--big" d="M165,160 L165,196" marker-end="url(#dg-ar-victoria-push)"/>' +
      txt(20, 172, '빅토리아수련 잎', 'dg-label--nature') +
      txt(310, 172, '판 두께 약 1 mm', null, 'end') + '<path class="dg-leader" d="M232,177 L232,199"/>' +
      txt(28, 194, '테두리', 'dg-label--muted') +
      '<path class="dg-leader" d="M226,222 L243,238"/>' + txt(247, 244, '잎맥', 'dg-label--strong') +
      txt(176, 258, '잎자루', 'dg-label--muted') +
      txt(20, 288, '같은 힘에 약 5~10배 덜 휘어요', 'dg-label--nature') +
      // 아래에서 본 잎맥
      txt(350, 26, '아래에서 본 잎맥', 'dg-label--strong') +
      '<circle class="dg-leafback" cx="' + C[0] + '" cy="' + C[1] + '" r="' + R + '"/>' +
      rings + veins +
      '<circle class="dg-stem" cx="' + C[0] + '" cy="' + C[1] + '" r="7"/>' +
      txt(350, 46, '잎맥 사이 약 4 cm', 'dg-label--muted') + '<path class="dg-leader" d="M410,52 L462,73"/>' +
      txt(650, 46, '굵은 잎맥 8개', 'dg-label--nature', 'end') + '<path class="dg-leader" d="M600,52 L523,136"/>' +
      txt(350, 292, '갈라질수록 가늘고 많아져요', 'dg-label--nature') +
      divider(14, 290));
    return {
      title: '같은 재료를 잎맥으로 모으면',
      html: svg + pair(
        tag('두께가 고른 판') + '같은 양의 재료를 판 전체에 고르게 펴면 어디나 두께가 같아요. 한가운데를 누르면 크게 휘어요.',
        tag('빅토리아수련 잎', 'nature') + '판은 약 1 mm로 얇게 두고, 재료를 아래쪽 잎맥으로 모았어요. 잎맥은 가운데에서 가장 깊고, 가장자리로 갈수록 얕아지며 여러 갈래로 나뉘어요. 눌린 잎을 물의 부력이 아래에서 함께 밀어 올려요.', true),
      caption: '눌린 판과 잎은 한가운데로 잘라 옆에서 본 모습이에요. 잎은 굵은 잎맥을 따라 잘랐어요. 판과 잎맥의 두께, 휘는 정도는 알아보기 쉽게 크게 그렸어요. ‘5~10배’는 2022년 연구에서 물에 띄운 잎(반지름 약 41 cm)을 눌러 잰 값과, 같은 양의 재료로 만든 두께가 고른 판을 계산한 값을 견준 거예요. 아래에서 본 잎맥은 2022년 연구진이 잰 크루지아나빅토리아수련 잎을 바탕으로 잎맥이 갈라지는 방식만 단순하게 그렸고, 실제 잎맥은 더 여러 번 갈라져요.'
    };
  };

  /* ---------------------------------------------------------- 솔방울 */
  N.diagrams.pinecone = function () {
    // 솔방울 비늘 한 장을 옆에서 본 모습. 왼쪽은 젖었을 때(닫힘), 오른쪽은 말랐을 때(열림)
    // 비늘의 가운데 선은 3차 베지어 곡선이에요. 아래층(바깥쪽)은 곡선의 법선 (-dy, dx) 쪽(+)에 그려요.
    function bez(p, t) {
      var u = 1 - t;
      return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
              u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]];
    }
    function norm(p, t) {
      var u = 1 - t;
      var dx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
      var dy = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
      var len = Math.sqrt(dx * dx + dy * dy);
      return [-dy / len, dx / len];
    }
    // 가운데 선에서 a부터 b까지 떨어진 띠. 끝으로 갈수록 가늘어져요.
    function band(p, a, b, cls) {
      var one = [], two = [], n = 28;
      for (var i = 0; i <= n; i++) {
        var t = i / n, q = bez(p, t), nv = norm(p, t), k = t > 0.75 ? 1 - (t - 0.75) * 2.4 : 1;
        one.push([q[0] + nv[0] * a * k, q[1] + nv[1] * a * k]);
        two.push([q[0] + nv[0] * b * k, q[1] + nv[1] * b * k]);
      }
      return '<path class="' + cls + '" d="M' + one.map(pt).join(' L') + ' L' + two.reverse().map(pt).join(' L') + ' Z"/>';
    }
    // 가운데 선에서 off만큼 떨어져 나란히 가는 선 (화살표용)
    function along(p, off, t0, t1) {
      var pts = [];
      for (var i = 0; i <= 12; i++) {
        var t = t0 + (t1 - t0) * i / 12, q = bez(p, t), nv = norm(p, t);
        pts.push([q[0] + nv[0] * off, q[1] + nv[1] * off]);
      }
      return 'M' + pts.map(pt).join(' L');
    }
    function scale(p) { return band(p, -11, 0, 'dg-pc-fiber') + band(p, 0, 11, 'dg-pc-active'); }
    function drop(x, y) {
      return '<path class="dg-water" d="M' + x + ',' + (y - 9) + ' C' + (x + 6) + ',' + (y - 1) + ' ' + (x + 6) + ',' + (y + 5) + ' ' + x + ',' + (y + 5) +
        ' C' + (x - 6) + ',' + (y + 5) + ' ' + (x - 6) + ',' + (y - 1) + ' ' + x + ',' + (y - 9) + ' Z"/>';
    }
    // 날개 달린 씨앗. rot은 날개가 향하는 각도(도)
    function seed(x, y, rot) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
        '<path class="dg-pc-wing" d="M2,-3 C14,-9 30,-7 34,0 C30,6 14,8 2,3 Z"/>' +
        '<ellipse class="dg-pc-seed" cx="0" cy="0" rx="6" ry="4.5"/></g>';
    }
    function sun(cx, cy) {
      var s = '<circle class="dg-sun" cx="' + cx + '" cy="' + cy + '" r="13"/>';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += '<path class="dg-sunray" d="M' + pt([cx + 19 * Math.cos(a), cy + 19 * Math.sin(a)]) + ' L' + pt([cx + 26 * Math.cos(a), cy + 26 * Math.sin(a)]) + '"/>';
      }
      return s;
    }
    var wet = [[56, 214], [116, 210], [146, 152], [126, 84]];
    var dry = [[386, 206], [440, 208], [496, 218], [560, 240]];
    var hoops = '';
    for (var hx = 376; hx <= 504; hx += 12) hoops += '<path class="dg-pc-hoop" d="M' + hx + ',355 L' + hx + ',377"/>';
    var svg = svgBox('pinecone', '0 0 660 414', '솔방울 비늘이 젖었을 때와 말랐을 때',
      '왼쪽은 젖었을 때예요. 비늘 아래층이 물을 먹고 길어져, 비늘이 솔방울 축 쪽으로 휘어 닫히고 씨앗을 감싸요. 오른쪽은 말랐을 때예요. 아래층이 줄어들어 비늘이 바깥으로 젖혀지고, 날개 달린 씨앗이 빠져나와 바람을 타요. 아래에는 아래층 세포 하나를 크게 본 모습이 있어요. 셀룰로스 실이 코르셋처럼 감고 있어서 세포가 주로 길이로 늘어난다고 알려져 있어요.',
      '<defs>' + marker('dg-ar-pinecone-n', 'dg-head--nature') + marker('dg-ar-pinecone-k', 'dg-head') + '</defs>' +
      // 왼쪽: 젖었을 때
      '<rect class="dg-pc-axis" x="40" y="50" width="16" height="214" rx="8"/>' +
      scale(wet) + seed(72, 188, -72) +
      drop(204, 74) + drop(232, 98) + drop(260, 70) + drop(288, 100) +
      '<path class="dg-flow dg-flow--nature" d="' + along(wet, 24, 0.3, 0.8) + '" marker-start="url(#dg-ar-pinecone-n)" marker-end="url(#dg-ar-pinecone-n)"/>' +
      txt(20, 30, '젖었을 때', 'dg-label--big') +
      txt(62, 66, '솔방울 축', 'dg-label--muted') +
      txt(64, 140, '씨앗', 'dg-label--muted') +
      txt(176, 150, '물을 먹은 아래층이', 'dg-label--nature') + txt(176, 170, '길어져요', 'dg-label--nature') +
      txt(20, 302, '비늘이 축 쪽으로 휘어 닫혀요', 'dg-label--nature') +
      // 오른쪽: 말랐을 때
      '<rect class="dg-pc-axis" x="370" y="50" width="16" height="214" rx="8"/>' +
      scale(dry) + sun(612, 66) + seed(470, 128, -20) +
      '<path class="dg-flow dg-flow--pull" d="M420,196 L452,150" marker-end="url(#dg-ar-pinecone-n)"/>' +
      '<path class="dg-flow" d="' + along(dry, 24, 0.12, 0.42) + '" marker-end="url(#dg-ar-pinecone-k)"/>' +
      '<path class="dg-flow" d="' + along(dry, 24, 0.86, 0.56) + '" marker-end="url(#dg-ar-pinecone-k)"/>' +
      txt(350, 30, '말랐을 때', 'dg-label--big') +
      txt(392, 66, '솔방울 축', 'dg-label--muted') +
      txt(486, 160, '씨앗이 바람을 타요', 'dg-label--muted') +
      txt(474, 280, '물이 빠진 아래층이 줄어들어요', null, 'middle') +
      txt(350, 302, '비늘이 젖혀져 열려요', 'dg-label--nature') +
      divider(14, 310) +
      // 아래: 두 층 설명과 아래층 세포 하나
      '<rect class="dg-pc-fiber" x="20" y="334" width="22" height="13" rx="2"/>' + txt(50, 345, '위층: 거의 늘지 않는 섬유 다발') +
      '<rect class="dg-pc-active" x="20" y="360" width="22" height="13" rx="2"/>' + txt(50, 371, '아래층: 물을 먹으면 길어지는 세포층') +
      txt(350, 340, '아래층 세포 하나를 크게 보면', 'dg-label--strong') +
      '<rect class="dg-pc-cell" x="362" y="352" width="156" height="28" rx="14"/>' + hoops +
      '<path class="dg-flow dg-flow--nature" d="M358,366 L340,366" marker-end="url(#dg-ar-pinecone-n)"/>' +
      '<path class="dg-flow dg-flow--nature" d="M522,366 L544,366" marker-end="url(#dg-ar-pinecone-n)"/>' +
      txt(552, 371, '길어져요', 'dg-label--nature') +
      txt(362, 402, '코르셋처럼 감은 셀룰로스 실', 'dg-label--muted'));
    return {
      title: '비늘 아래층이 늘었다 줄었다 하며 휘어요',
      html: svg + pair(
        tag('젖었을 때') + '아래층 세포가 물을 먹고 길이로 늘어나요. 위층 섬유 다발은 거의 늘지 않으니, 비늘이 위층 쪽으로 휘어 솔방울이 닫혀요. 씨앗은 비늘 사이에 갇혀 있어요.',
        tag('말랐을 때', 'nature') + '아래층이 물을 내놓고 줄어들어요. 비늘이 아래로 젖혀지며 솔방울이 열리고, 날개 달린 씨앗이 빠져나와 바람을 타요.'),
      caption: '솔방울 비늘 한 장을 옆에서 본 모습을 아주 단순하게 그렸어요. 실제로는 비늘 밑동 가까운 곳에서 아래층이 가장 두꺼워요. 위층의 섬유 다발은 밑동에서 굵은 한 가닥으로 시작해, 비늘 끝 쪽으로 가며 여러 가닥으로 갈라져 갈색 조직 속에 박혀 있어요. 표피와 갈색 조직은 빼고, 휘는 정도는 알아보기 쉽게 크게 그렸어요. 아래층은 길이로 늘어나는 모습만 그렸지만, 2022년 측정에서는 두께도 늘었어요. 색은 두 층을 나누려고 칠한 것이에요.'
    };
  };

  /* ---------------------------------------------------------- 나뭇가지 밑동 */
  N.diagrams.treebranch = function () {
    // 왼쪽: 줄기에 붙은 가지를 옆에서 본 모습. 가지 반폭 16, 가지 축은 (120,168)에서 (270,80)까지
    var wood = '<path class="dg-wood" d="M40,44 H120 V108 C120,132 134.3,141 155,128.9 L261.9,66.2 A16,16 0 0,1 278.1,93.8 L179.8,151.5 C149.6,169.2 120,200 120,240 V270 H40 Z"/>';
    // 해마다 덧입힌 나무 층. 겉면과 나란히 가지에서 줄기로 이어져요
    var rings = '<path class="dg-ring" d="M193.5,135.4 L176.3,145.5 C146.1,163.2 113,200 113,240 V262"/>' +
      '<path class="dg-ring" d="M190,129.3 L172.7,139.4 C142.5,157.1 106,200 106,240 V262"/>';
    // 점선: 모서리가 꺾여 있다고 할 때의 모양
    var ghostL = '<path class="dg-ghost" d="M120,108 V149.4 L155,128.9"/>' +
      '<path class="dg-ghost" d="M179.8,151.5 L120,186.6 V240"/>';
    var flowL = '<path class="dg-flow dg-flow--nature" d="M259,79.5 L167,133.5 C138,150 80,170 74,204 V262" marker-end="url(#dg-ar-treebranch-nature)"/>' +
      '<path class="dg-flow dg-flow--nature" d="M261,92.2 L175,142.7 C150,157 100,180 94,212 V262" marker-end="url(#dg-ar-treebranch-nature)"/>';
    function hot(x, y) {
      return '<circle class="dg-hotglow" cx="' + x + '" cy="' + y + '" r="11"/>' +
        '<circle class="dg-hot" cx="' + x + '" cy="' + y + '" r="4"/>';
    }
    // 오른쪽: 바닥판에 기둥이 붙은 부품. 파란 부분은 CAO가 덧붙인 재료
    var part = '<path class="dg-steel" d="M360,222 H476 V70 H524 V222 H640 V258 H360 Z"/>';
    var grown = '<path class="dg-grown" d="M476,148 C476,190 446,222 410,222 L476,222 Z"/>' +
      '<path class="dg-grown" d="M524,148 C524,190 554,222 590,222 L524,222 Z"/>' +
      '<path class="dg-grown-edge" d="M476,148 C476,190 446,222 410,222"/>' +
      '<path class="dg-grown-edge" d="M524,148 C524,190 554,222 590,222"/>';
    var ghostR = '<path class="dg-ghost" d="M476,148 V222 H410"/>' +
      '<path class="dg-ghost" d="M524,148 V222 H590"/>';
    var flowR = '<path class="dg-flow dg-flow--sea" d="M492,96 V176 C492,206 470,232 402,240" marker-end="url(#dg-ar-treebranch-sea)"/>' +
      '<path class="dg-flow dg-flow--sea" d="M508,96 V176 C508,206 530,232 598,240" marker-end="url(#dg-ar-treebranch-sea)"/>';
    var svg = svgBox('treebranch', '0 0 660 300', '가지 밑동과 기계 부품의 모서리',
      '왼쪽은 나무줄기에 가지가 붙은 모습을 옆에서 본 그림이에요. 가지 밑동이 불룩하게 부풀어 가지와 줄기 사이를 둥글게 잇고, 가지에서 줄기로 힘이 흐르는 선이 꺾이지 않고 이어져요. 주황 점선은 모서리가 꺾여 있다고 할 때의 모양이고, 그 꺾인 곳에 힘이 몰려요. 오른쪽은 바닥판에 기둥이 붙은 기계 부품이에요. 주황 점선으로 그린 처음 모양은 모서리가 꺾여 있고, CAO가 그 모서리에 재료를 덧붙여 둥글게 메웠어요.',
      '<defs>' + marker('dg-ar-treebranch-warm', 'dg-head dg-head--warm') +
      marker('dg-ar-treebranch-nature', 'dg-head dg-head--nature') +
      marker('dg-ar-treebranch-sea', 'dg-head dg-head--sea') + '</defs>' +
      wood + rings + ghostL + flowL + hot(120, 186.6) + hot(120, 149.4) +
      arrowLine(255, 34, 255, 62, 'dg-flow dg-flow--warm', 'dg-ar-treebranch-warm') +
      part + grown + ghostR + flowR + hot(476, 222) +
      arrowLine(424, 84, 470, 84, 'dg-flow dg-flow--warm', 'dg-ar-treebranch-warm') +
      '<path class="dg-leader" d="M186,208 L141,188"/>' +
      '<path class="dg-leader" d="M146,247 L125,195"/>' +
      '<path class="dg-leader" d="M556,172 L536,206"/>' +
      '<path class="dg-leader" d="M448,202 L470,217"/>' +
      txt(20, 30, '가지 밑동', 'dg-label--big') + txt(350, 30, '부품의 모서리', 'dg-label--big') +
      txt(244, 50, '바람과 제 무게', 'dg-label--muted', 'end') +
      txt(190, 214, '불룩한 가지 깃', 'dg-label--nature') +
      txt(150, 260, '모서리가 꺾여 있다면', 'dg-label--orange') +
      txt(150, 280, '이런 곳에 힘이 몰려요', 'dg-label--orange') +
      txt(418, 89, '미는 힘', 'dg-label--muted', 'end') +
      txt(548, 148, 'CAO가', 'dg-label--human') + txt(548, 168, '덧붙인 재료', 'dg-label--human') +
      txt(446, 180, '처음 모양에서', 'dg-label--orange', 'end') +
      txt(446, 200, '힘이 몰리던 곳', 'dg-label--orange', 'end') +
      txt(360, 284, '주황 점선은 처음 모양이에요', 'dg-label--muted') +
      divider(14, 290));
    return {
      title: '꺾인 모서리를 둥글게 메워요',
      html: svg + pair(
        tag('자연', 'nature') + '나무는 해마다 새 나무를 덧입혀 가지 밑동을 불룩하게 감싸요. 가지와 줄기가 꺾인 곳 없이 둥글게 이어져, 바람에 흔들릴 때 생기는 힘이 한 점에 몰리지 않고 줄기로 퍼져요.',
        tag('사람', 'human') + '마테크가 만든 컴퓨터 설계법 CAO는 부품 속 힘을 계산해, 힘이 몰리는 모서리는 나무가 자라듯 조금씩 부풀리고 힘을 덜 받는 곳은 줄여요. 이 일을 되풀이하면 꺾인 모서리가 둥글게 메워져요.'),
      caption: '가지 밑동과 기계 부품을 옆에서 본 단순한 그림이에요. 주황 점선은 모서리가 꺾여 있다고 할 때의 모양이고, 가지 밑동 안의 가는 두 선은 해마다 덧입힌 나무 층이에요. 힘의 흐름을 나타낸 선은 짐작해 그린 것이고, 덧붙인 재료의 두께는 알아보기 쉽게 과장했어요. 가지 밑동에서 힘이 고르게 퍼진다는 것은, 독일가문비 가지 밑동 하나가 늘어나는 정도를 잰 2006년 실험에서 연구진이 내린 해석이에요.'
    };
  };

  /* ---------------------------------------------------------- 살비니아 */
  N.diagrams.salvinia = function () {
    // 왼쪽: 물에 잠긴 잎을 옆에서 자른 모습이에요. 털 끝(노란 점)이 물 표면을 붙들고, 털 사이에 공기가 갇혀요.
    var tipY = 114, baseY = 170, leafY = 232;
    var surface = 'M20,120 Q41,126 62,114 Q113.5,142 165,114 Q216.5,142 268,114 Q289,126 310,120';
    var left = '<path class="dg-pool" d="M20,48 H310 V120 Q289,126 268,114 Q216.5,142 165,114 Q113.5,142 62,114 Q41,126 20,120 Z"/>' +
      '<path class="dg-air" d="' + surface + ' V' + leafY + ' H20 Z"/>' +
      '<path class="dg-waterline" d="' + surface + '"/>' +
      '<rect class="dg-surface" x="20" y="' + leafY + '" width="290" height="16"/>';
    [62, 165, 268].forEach(function (x) {
      left += '<path class="dg-hairline dg-hairline--mid" d="M' + x + ',' + leafY + ' V' + baseY + '"/>';
      [-32, -12, 12, 32].forEach(function (w) {
        left += '<path class="dg-hairline" d="M' + x + ',' + baseY + ' C' + (x + w) + ',160 ' + (x + w) + ',128 ' + x + ',' + (tipY + 4) + '"/>';
      });
      left += '<circle class="dg-contact" cx="' + x + '" cy="' + tipY + '" r="4.5"/>';
    });
    left += '<path class="dg-spring" d="' + springPath([216.5, 182], [216.5, 226], 7, 7) + '"/>' +
      '<rect class="dg-frame" x="20" y="48" width="290" height="200"/>';

    // 오른쪽: 물이 왼쪽에서 오른쪽으로 흐를 때 바닥 가까이의 물 빠르기예요. 화살표가 길수록 빨라요.
    var rows = [198, 174, 150, 126, 102, 78];
    var bare = [24, 44, 62, 78, 92, 104], slip = [42, 58, 72, 86, 96, 104];
    function profile(x0, lens, start) {
      var out = '<path class="dg-leader" d="M' + x0 + ',70 V' + leafY + '"/>', pts = [start];
      rows.forEach(function (y, i) {
        out += arrowLine(x0, y, x0 + lens[i], y, 'dg-flow', 'dg-ar-salvinia-flow');
        pts.push([x0 + lens[i], y]);
      });
      pts.reverse();
      return out + '<path class="dg-flow dg-flow--light" d="' + smooth(pts) + '"/>';
    }
    var right = '<rect class="dg-pool" x="350" y="70" width="130" height="162"/>' +
      '<rect class="dg-skin" x="350" y="' + leafY + '" width="130" height="16"/>' +
      '<rect class="dg-pool" x="510" y="70" width="130" height="140"/>' +
      '<rect class="dg-air" x="510" y="210" width="130" height="22"/>' +
      '<path class="dg-waterline" d="M510,210 H640"/>' +
      '<rect class="dg-skin" x="510" y="' + leafY + '" width="130" height="16"/>' +
      txt(600, 226, '공기', 'dg-label--muted', 'middle') +
      profile(356, bare, [356, leafY]) + profile(516, slip, [544, 210]);

    var svg = svgBox('salvinia', '0 0 660 290', '물에 잠긴 살비니아 잎과 공기층 위의 물 흐름',
      '왼쪽은 물에 잠긴 살비니아 잎을 옆에서 자른 모습이에요. 잎 위에 거품기 모양 털 세 개가 서 있고, 털 끝의 노란 점에 물 표면이 붙들려 털 사이에 공기층이 갇혀 있어요. 털 사이의 용수철 표시는 갇힌 공기가 용수철처럼 버틴다는 뜻이에요. 오른쪽은 물이 흐를 때 바닥 가까이의 물 빠르기를 화살표로 나타냈어요. 맨 바닥에서는 바닥에 닿은 물이 멈추고, 공기층이 있으면 공기층에 닿은 물도 움직여요.',
      '<defs>' + marker('dg-ar-salvinia-flow', 'dg-head') + '</defs>' + left + right +
      txt(20, 30, '물에 잠긴 잎', 'dg-label--big') + txt(350, 30, '물이 흐를 때', 'dg-label--big') +
      txt(32, 82, '물') +
      '<path class="dg-leader" d="M170,109 L186,91"/>' + txt(190, 87, '물을 붙드는 털 끝', 'dg-label--nature') +
      txt(113.5, 206, '공기층', 'dg-label--strong', 'middle') +
      txt(350, 60, '맨 바닥', 'dg-label--strong') + txt(510, 60, '공기층 위', 'dg-label--strong') +
      txt(20, 264, '털 끝이 물 표면을 붙들고', 'dg-label--nature') +
      txt(20, 284, '갇힌 공기가 용수철처럼 버텨요', 'dg-label--nature') +
      txt(350, 264, '바닥 물은 멈춰요', 'dg-label--muted') +
      txt(510, 264, '물이 미끄러져요', 'dg-label--nature') + txt(510, 284, '마찰이 줄어요', 'dg-label--nature') +
      divider(14, 286));

    return {
      title: '털 끝과 갇힌 공기가 공기층을 지켜요',
      html: svg + pair(
        tag('물에 잠긴 잎', 'nature') + '왁스로 덮인 털이 물을 튕겨, 물이 털 사이로 스며들지 못해요. 왁스가 없는 털 끝(노란 점)은 물 표면을 살짝 붙들고, 털 사이에 갇힌 공기는 눌리면 되밀어 내며 공기층을 지켜요.',
        tag('물이 흐를 때') + '맨 바닥에서는 바닥에 닿은 물이 멈춰 있어서, 그 위의 물도 끌려 느려져요. 공기층이 있으면 물이 공기 위로 미끄러져 덜 붙잡히고, 그만큼 마찰이 줄어요.'),
      caption: '살비니아 잎 윗면을 옆에서 자른 단순한 그림이에요. 실제 털은 높이가 2 mm 남짓이고 훨씬 빽빽해요. 2020년 연구에 따르면 털 끝이 물 표면을 붙드는 힘은 공기층을 지키는 힘의 약 1%이고, 연구진은 나머지를 갇힌 공기가 용수철처럼 버티는 힘으로 보았어요. 화살표는 물의 빠르기를 나타내고, 공기층 위의 차이는 알아보기 쉽게 과장했어요.'
    };
  };

  /* ---------------------------------------------------------- 새의 발 */
  N.diagrams.birdperch = function () {
    // 횃대 세 개를 옆에서 자른 모습이에요. 지름 6 mm, 19 mm, 38 mm를 1 mm = 2.4로 줄여 그렸어요.
    // front, back: 발이 닿은 뒤 앞뒤 발가락이 감싸는 각도(도). 2019년 eLife 논문이 잰 감싼 비율(110% 넘게, 약 50%, 25% 미만)에 맞췄어요.
    // ax: 왼쪽(닿기 전) 그림에서 횃대의 가로 위치예요. 활짝 편 발끼리 겹치지 않게 오른쪽 그림(x + 330)과 조금 다르게 놓았어요.
    var CY = 190;
    var perches = [
      { x: 62, ax: 52, r: 7.2, size: '6 mm', front: 205, back: 200, say: '한 바퀴 넘게' },
      { x: 146, ax: 150, r: 22.8, size: '19 mm', front: 95, back: 85, say: '절반쯤' },
      { x: 254, ax: 262, r: 45.6, size: '38 mm', front: 45, back: 40, say: '4분의 1도 안 돼요' }
    ];
    // 원을 따라가는 점들. 각도는 도(0 = 오른쪽, 90 = 아래)이고, 반지름이 r0에서 rEnd로 조금씩 바뀌어요.
    function ring(cx, r0, rEnd, a0, a1) {
      var pts = [], n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 6));
      for (var i = 0; i <= n; i++) {
        var t = i / n, a = (a0 + (a1 - a0) * t) * Math.PI / 180, r = r0 + (rEnd - r0) * t;
        pts.push([cx + r * Math.cos(a), CY + r * Math.sin(a)]);
      }
      return pts;
    }
    function poly(pts, cls, extra) { return '<path class="' + cls + '" d="M' + pts.map(pt).join(' L') + '"' + (extra || '') + '/>'; }
    // 발가락 끝의 발톱: 발가락이 가던 쪽으로 조금 더 나아가며 횃대 쪽으로 굽어요. 노란 점은 발톱 끝이 닿는 곳이에요.
    function claw(cx, rr, r, a, dir, touch) {
      var tip = ring(cx, rr, Math.max(r + 1.5, rr - 6), a, a + dir * (8 / rr) * 180 / Math.PI), end = tip[tip.length - 1];
      return poly(tip, 'dg-claw') +
        (touch ? '<circle class="dg-contact" cx="' + r1(end[0]) + '" cy="' + r1(end[1]) + '" r="2.8"/>' : '');
    }
    // 닿기 전: 세 횃대 위로 똑같이 거의 활짝 편 발(앞뒤 발가락 사이 약 150도)이 다가가요.
    // 2019년 eLife 논문에서 패럿렛은 닿기 약 0.03초 전에 발을 가장 활짝 폈고(평균 172도), 닿을 때까지 약 24도 다시 오므렸어요.
    function approach(p) {
      var x = p.ax, y = Math.round(CY - p.r - 58);
      var f = smooth([[x, y], [x + 13, y + 2.5], [x + 26, y + 6], [x + 37, y + 10]]);
      var b = smooth([[x, y], [x - 12, y + 2.5], [x - 24, y + 5.5], [x - 34, y + 9]]);
      return '<circle class="dg-perch" cx="' + x + '" cy="' + CY + '" r="' + p.r + '"/>' +
        '<path class="dg-shank" d="M' + x + ',' + y + ' L' + (x - 4) + ',' + (y - 40) + '"/>' +
        '<path class="dg-toe" d="' + b + '"/><path class="dg-toe" d="' + f + '"/>' +
        '<path class="dg-claw" d="M' + (x + 37) + ',' + (y + 10) + ' Q' + (x + 42) + ',' + (y + 11.5) + ' ' + (x + 43) + ',' + (y + 16) + '"/>' +
        '<path class="dg-claw" d="M' + (x - 34) + ',' + (y + 9) + ' Q' + (x - 39) + ',' + (y + 10.5) + ' ' + (x - 40) + ',' + (y + 15) + '"/>' +
        '<circle class="dg-knuckle" cx="' + x + '" cy="' + y + '" r="5"/>';
    }
    // 닿은 뒤: 발가락이 횃대를 감싸요. 한 바퀴를 넘으면 겹치는 발가락을 조금 바깥쪽에 그려요.
    function wrapped(p, ox) {
      var cx = p.x + ox, rr = p.r + 5, top = r1(CY - rr), over = p.front + p.back > 360;
      var fEnd = rr + (over ? 4 : 0), bEnd = rr + (over ? 8 : 0);
      return '<circle class="dg-perch" cx="' + cx + '" cy="' + CY + '" r="' + p.r + '"/>' +
        '<path class="dg-shank" d="M' + cx + ',' + top + ' L' + (cx - 4) + ',' + r1(top - 40) + '"/>' +
        poly(ring(cx, rr, bEnd, -90, -90 - p.back), 'dg-toe') + poly(ring(cx, rr, fEnd, -90, -90 + p.front), 'dg-toe') +
        claw(cx, bEnd, p.r, -90 - p.back, -1, !over) + claw(cx, fEnd, p.r, -90 + p.front, 1, !over) +
        '<circle class="dg-knuckle" cx="' + cx + '" cy="' + top + '" r="5"/>';
    }
    // 가장 굵은 횃대에서 발톱을 끄는 방향: 발톱을 오므리면 발톱 끝이 겉면을 긁으며 발 쪽(위쪽)으로 끌려 와요
    function drag(cx, r, a0, a1) {
      return poly(ring(cx, r + 12, r + 12, a0, a1), 'dg-flow dg-flow--nature', ' marker-end="url(#dg-ar-birdperch-n)"');
    }
    var left = '', right = '', big = perches[2];
    perches.forEach(function (p) {
      left += approach(p) + txt(p.ax, 262, p.size, 'dg-label--muted', 'middle');
      right += wrapped(p, 330) + txt(p.x + 330, 262, p.size, 'dg-label--muted', 'middle') +
        txt(p.x + 330, 286, p.say, 'dg-label--nature', 'middle');
    });
    right += drag(big.x + 330, big.r, -10, -30) + drag(big.x + 330, big.r, -170, -150);
    var svg = svgBox('birdperch', '0 0 660 300', '퍼시픽 패럿렛의 발이 굵기가 다른 세 횃대에 닿기 전과 닿은 뒤',
      '왼쪽은 발이 닿기 직전이에요. 지름 6 mm, 19 mm, 38 mm인 세 횃대 위로 똑같이 거의 활짝 편 발이 다가가요. 오른쪽은 발이 닿은 뒤예요. 가장 가는 횃대는 발가락이 한 바퀴 넘게 감싸고, 가운데 횃대는 절반쯤, 가장 굵은 횃대는 4분의 1도 감싸지 못해 발톱을 끌며 걸 곳을 찾아요.',
      '<defs>' + marker('dg-ar-birdperch-n', 'dg-head dg-head--nature') + '</defs>' +
      left + right +
      txt(20, 30, '닿기 전', 'dg-label--big') + txt(350, 30, '닿은 뒤', 'dg-label--big') +
      txt(20, 56, '어느 횃대든 거의 같은 모양이에요') +
      txt(165, 286, '발가락을 거의 활짝 펴고 다가가요', 'dg-label--muted', 'middle') +
      txt(350, 56, '닿고 약 0.02초 만에 감싸요') +
      txt(350, 78, '굵은 횃대에선 발톱을 더 끌어요', 'dg-label--nature') +
      divider(14, 292));
    return {
      title: '닿기 전에는 거의 같고, 닿은 뒤에 달라져요',
      html: svg + pair(
        tag('닿기 전') + '패럿렛은 닿기 약 0.1초 전부터 발가락을 펴기 시작해 약 0.03초 전에 가장 활짝 펴고, 닿을 때까지 조금 다시 오므려요. 횃대가 가늘든 굵든, 매끈하든 거칠든 여기까지는 발 모양이 거의 같아요.',
        tag('닿은 뒤', 'nature') + '발이 닿으면 약 0.02초 만에 발가락이 횃대를 감싸요. 가는 횃대는 한 바퀴 넘게 감싸지만, 굵은 횃대는 4분의 1도 못 감싸요. 그래서 굵거나 미끄러운 횃대에서는 발톱을 더 많이 오므리며 끌어 걸 곳을 찾아요.'),
      caption: '횃대를 옆에서 자른 모습과 발을 단순하게 그려서, 크기 비율과 발톱 모양은 실제와 달라요. 패럿렛은 발가락이 앞뒤로 2개씩이지만, 옆에서 보면 겹쳐 보여서 하나씩만 그렸어요. 감싸는 정도와 시간은 2019년 연구에서 패럿렛 3마리로 얻은 값이에요. 6 mm 횃대는 닿은 뒤 발가락 끝이 가려져서, 감싸는 시간은 다른 횃대에서 잰 값이에요. 노란 점은 발톱 끝이 닿는 곳, 초록 화살표는 발톱 끝이 겉면을 긁으며 끌려가는 방향이에요.'
    };
  };
})();
