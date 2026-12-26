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

    // 왼쪽: 굵은 털 하나. 털끝이 평평해서 벽의 가장 높은 곳에만 닿아요.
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
      '왼쪽은 사각 벽돌로, 오른쪽은 육각형 벽돌로 쌓은 벽이에요. 두 벽은 크기가 같고, 같은 자리에 창문이 하나씩 있어요. 벽 끝과 창문 둘레를 맞추려고 자른 조각은 사각 벽돌 벽이 ' + a.n + '개, 육각형 벽돌 벽이 ' + b.n + '개예요. 벽돌 사이를 메운 가로줄눈은 사각 벽돌 벽에서는 곧게 이어지고, 육각형 벽돌 벽에서는 지그재그로 이어져요.',
      txt(21, 32, '사각 벽돌 벽', 'dg-label--big') + txt(351, 32, '육각형 벽돌 벽', 'dg-label--big') +
      a.svg + b.svg +
      key(21, 256, a.n, '가로줄눈이 곧게 이어져요') + key(351, 256, b.n, '가로줄눈이 지그재그예요') +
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
    var svg = svgBox('birdbone', '0 0 660 266', '꽉 찬 막대와 속이 빈 관의 단면, 그리고 뼛속 버팀대',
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
      '왼쪽은 쉬고 있을 때예요. 피부 세포 속 작은 결정들이 촘촘하게 늘어서 있고, 햇빛 가운데 파란빛을 되돌려요. 이 파란빛이 위쪽의 노란 색소와 겹쳐 피부가 초록으로 보여요. 오른쪽은 흥분했을 때예요. 결정 크기는 그대로인데 결정 사이가 벌어져, 되돌리는 빛이 노랑과 주황 쪽으로 옮겨 가요.',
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
        tag('흥분할 때', 'nature') + '결정 사이가 벌어지면, 되돌리는 빛이 노랑과 주황 쪽으로 옮겨 가요. 결정 크기는 그대로이고, 간격만 바뀌어도 색이 바뀌어요.'),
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
        tag('실 속') + '단단한 결정 조각이 사슬들을 묶어 힘을 버티고, 그 사이의 꼬불꼬불한 사슬이 펴지며 늘어나요. 그래서 세면서도 잘 늘어나, 끊어지기 전까지 충격을 많이 받아 내요.'),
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
    // 왼쪽: 물에 잠긴 잎을 옆에서 자른 모습이에요. 털끝(노란 점)이 물 표면을 붙들고, 털 사이에 공기가 갇혀요.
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
      '왼쪽은 물에 잠긴 살비니아 잎을 옆에서 자른 모습이에요. 잎 위에 거품기 모양 털 세 개가 서 있고, 털끝의 노란 점에 물 표면이 붙들려 털 사이에 공기층이 갇혀 있어요. 털 사이의 용수철 표시는 갇힌 공기가 용수철처럼 버틴다는 뜻이에요. 오른쪽은 물이 흐를 때 바닥 가까이의 물 빠르기를 화살표로 나타냈어요. 맨바닥에서는 바닥에 닿은 물이 멈추고, 공기층이 있으면 공기층에 닿은 물도 움직여요.',
      '<defs>' + marker('dg-ar-salvinia-flow', 'dg-head') + '</defs>' + left + right +
      txt(20, 30, '물에 잠긴 잎', 'dg-label--big') + txt(350, 30, '물이 흐를 때', 'dg-label--big') +
      txt(32, 82, '물') +
      '<path class="dg-leader" d="M170,109 L186,91"/>' + txt(190, 87, '물을 붙드는 털끝', 'dg-label--nature') +
      txt(113.5, 206, '공기층', 'dg-label--strong', 'middle') +
      txt(350, 60, '맨바닥', 'dg-label--strong') + txt(510, 60, '공기층 위', 'dg-label--strong') +
      txt(20, 264, '털끝이 물 표면을 붙들고', 'dg-label--nature') +
      txt(20, 284, '갇힌 공기가 용수철처럼 버텨요', 'dg-label--nature') +
      txt(350, 264, '바닥 물은 멈춰요', 'dg-label--muted') +
      txt(510, 264, '물이 미끄러져요', 'dg-label--nature') + txt(510, 284, '마찰이 줄어요', 'dg-label--nature') +
      divider(14, 286));

    return {
      title: '털끝과 갇힌 공기가 공기층을 지켜요',
      html: svg + pair(
        tag('물에 잠긴 잎', 'nature') + '왁스로 덮인 털이 물을 튕겨, 물이 털 사이로 스며들지 못해요. 왁스가 없는 털끝(노란 점)은 물 표면을 살짝 붙들고, 털 사이에 갇힌 공기는 눌리면 되밀어 내며 공기층을 지켜요.',
        tag('물이 흐를 때') + '맨바닥에서는 바닥에 닿은 물이 멈춰 있어서, 그 위의 물도 끌려 느려져요. 공기층이 있으면 물이 공기 위로 미끄러져 덜 붙잡히고, 그만큼 마찰이 줄어요.'),
      caption: '살비니아 잎 윗면을 옆에서 자른 단순한 그림이에요. 실제 털은 높이가 2 mm 남짓이고 훨씬 빽빽해요. 2020년 연구에 따르면 털끝이 물 표면을 붙드는 힘은 공기층을 지키는 힘의 약 1%이고, 연구진은 나머지를 갇힌 공기가 용수철처럼 버티는 힘으로 보았어요. 화살표는 물의 빠르기를 나타내고, 공기층 위의 차이는 알아보기 쉽게 과장했어요.'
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

  /* ---------------------------------------------------------- 개미의 냄새 길 */
  // 두 길은 반쪽 타원이에요. 긴 길의 길이가 짧은 길의 2배가 되도록 높이를 골랐어요.
  // 개미와 냄새 점의 자리는 길을 따라 잰 거리(0 = 집 쪽 갈림길, 1 = 먹이 쪽 갈림길)로 정해요.
  // 처음 그림의 두 길에서는 다섯 마리씩 같은 때에 떠나 같은 빠르기로 걸어요. 그래서 짧은 길에서는 두 마리가 벌써 돌아서요.
  N.diagrams.anttrail = function () {
    var CX = 165, CY = 182, A = 90, UP = -40, DOWN = 173;
    // 길을 따라 고르게 나눈 점과 방향
    function road(b) {
      var n = 240, raw = [], len = [0], i;
      for (i = 0; i <= n; i++) {
        var t = Math.PI * (1 - i / n);
        raw.push([CX + A * Math.cos(t), CY + b * Math.sin(t)]);
        if (i) len.push(len[i - 1] + Math.sqrt(Math.pow(raw[i][0] - raw[i - 1][0], 2) + Math.pow(raw[i][1] - raw[i - 1][1], 2)));
      }
      return {
        d: 'M' + raw.filter(function (p, k) { return k % 8 === 0; }).map(pt).join(' L'),
        // s 자리의 점. side만큼 길 가운데에서 바깥쪽으로 벗어나요.
        at: function (s, side) {
          var want = s * len[n], k = 1;
          while (k < n && len[k] < want) k++;
          var p = raw[k - 1], q = raw[k], f = (want - len[k - 1]) / (len[k] - len[k - 1]);
          var dx = q[0] - p[0], dy = q[1] - p[1], m = Math.sqrt(dx * dx + dy * dy), o = b < 0 ? 1 : -1;
          return [p[0] + dx * f + o * dy / m * side, p[1] + dy * f - o * dx / m * side, Math.atan2(dy, dx) * 180 / Math.PI];
        }
      };
    }
    var SHORT = road(UP), LONG = road(DOWN);
    // 위에서 본 개미. back이면 집 쪽을 보고, 노란 먹이 방울을 물어요.
    function ant(p, x0, back) {
      return '<g transform="translate(' + r1(p[0] + x0) + ',' + r1(p[1]) + ') rotate(' + r1(p[2] + (back ? 180 : 0)) + ')">' +
        '<ellipse class="dg-antgap" cx="0" cy="0" rx="13" ry="6"/>' + (back ? '<circle class="dg-sun" cx="12.5" cy="0" r="3.4"/>' : '') +
        '<path class="dg-antleg" d="M1,-1 L4,-7 M0,-1 L-1,-7.5 M-1,-1 L-6,-7 M1,1 L4,7 M0,1 L-1,7.5 M-1,1 L-6,7 M7,-1.4 L9.5,-5 L13,-5.4 M7,1.4 L9.5,5 L13,5.4"/>' +
        '<ellipse class="dg-antbody" cx="-6.4" cy="0" rx="4.8" ry="3.4"/><ellipse class="dg-antbody" cx="0" cy="0" rx="3.4" ry="1.9"/><ellipse class="dg-antbody" cx="6" cy="0" rx="3" ry="2.7"/></g>';
    }
    function ants(way, list, side, x0, back) { return list.map(function (s) { return ant(way.at(s, side), x0, back); }).join(''); }
    // 냄새 점: from에서 to까지 고르게 놓되, 조금씩 어긋나게 해요
    function scent(way, from, to, n, side, x0, cls) {
      var out = [];
      for (var i = 0; i < n; i++) {
        var p = way.at(from + (to - from) * (i + 0.5) / n, side + ((i * 7) % 5 - 2) * 0.9);
        out.push([r1(p[0] + x0), r1(p[1])]);
      }
      return circles(out, cls, 2.1);
    }
    function bridge(x0) {
      var line = 'M' + (x0 + 40) + ',' + CY + ' H' + (x0 + 75) + ' M' + (x0 + 255) + ',' + CY + ' H' + (x0 + 290);
      function move(d) { return d.replace(/(-?[\d.]+),/g, function (_, x) { return r1(+x + x0) + ','; }); }
      function all(cls) { return '<path class="' + cls + '" d="' + line + '"/><path class="' + cls + '" d="' + move(SHORT.d) + '"/><path class="' + cls + '" d="' + move(LONG.d) + '"/>'; }
      return all('dg-antroad dg-antroad--edge') + all('dg-antroad') +
        '<ellipse class="dg-ground" cx="' + (x0 + 36) + '" cy="' + CY + '" rx="20" ry="15"/><ellipse class="dg-antbody" cx="' + (x0 + 36) + '" cy="' + CY + '" rx="8" ry="5"/>' +
        '<circle class="dg-contact" cx="' + (x0 + 296) + '" cy="' + CY + '" r="13"/>' +
        txt(x0 + 36, CY + 36, '집', 'dg-label--strong', 'middle') + txt(x0 + 296, CY + 36, '먹이', 'dg-label--strong', 'middle');
    }
    function arrow(way, a, b, side, x0) {
      var p = []; for (var i = 0; i <= 8; i++) { var q = way.at(a + (b - a) * i / 8, side); p.push([q[0] + x0, q[1]]); }
      return '<path class="dg-flow dg-flow--nature" d="' + smooth(p) + '" marker-end="url(#dg-ar-anttrail-n)"/>';
    }
    var R = 330;
    // 집과 갈림길, 갈림길과 먹이 사이에 남은 냄새
    function ends(x0, rows) {
      var out = [];
      [57, 65, 266, 274].forEach(function (x) { rows.forEach(function (y) { out.push([x + x0 + (y % 3), CY + y]); }); });
      return circles(out, 'dg-scent', 2.1);
    }
    var left = bridge(0) + ends(0, [-5, 5]) +
      scent(SHORT, 0, 1, 15, -7, 0, 'dg-scent') + scent(SHORT, 0.42, 1, 9, 7, 0, 'dg-scent') + scent(LONG, 0, 0.79, 23, 0, 0, 'dg-scent') +
      ants(SHORT, [0.14, 0.5, 0.84], -7, 0) + ants(SHORT, [0.42, 0.72], 7, 0, true) +
      ants(LONG, [0.07, 0.25, 0.42, 0.64, 0.79], 0, 0) +
      arrow(SHORT, 0.72, 0.36, 26, 0) +
      txt(165, 74, '짧은 길 5마리', 'dg-label--nature', 'middle') + txt(165, 96, '2마리는 벌써 돌아와요', '', 'middle') +
      txt(165, 246, '긴 길 5마리', 'dg-label--strong', 'middle') + txt(165, 268, '2배 길어요', '', 'middle') + txt(165, 290, '아직 가는 중', '', 'middle');
    var right = bridge(R) + ends(R, [-9, -3, 3, 9]) +
      scent(SHORT, 0, 1, 30, -10, R, 'dg-scent') + scent(SHORT, 0, 1, 30, -3.5, R, 'dg-scent') + scent(SHORT, 0, 1, 30, 3.5, R, 'dg-scent') + scent(SHORT, 0, 1, 30, 10, R, 'dg-scent') +
      scent(LONG, 0, 1, 40, 0, R, 'dg-scent') +
      ants(SHORT, [0.13, 0.32, 0.5, 0.68, 0.87], -7, R) + ants(SHORT, [0.22, 0.41, 0.6, 0.79], 7, R, true) + ants(LONG, [0.5], 0, R) +
      txt(R + 165, 74, '짧은 길 9마리', 'dg-label--nature', 'middle') + txt(R + 165, 96, '냄새가 진해서 자꾸 모여요', '', 'middle') +
      txt(R + 165, 246, '긴 길 1마리', 'dg-label--strong', 'middle') + txt(R + 165, 268, '냄새가 덜 쌓였어요', '', 'middle');
    var svg = svgBox('anttrail', '0 0 660 384', '집과 먹이를 잇는 두 갈래 길에서, 처음에는 개미가 반반씩 가고 나중에는 거의 모두 짧은 길로 가는 모습',
      '왼쪽은 처음 몇 분이에요. 집과 먹이 사이에 위로 휜 짧은 길과 아래로 크게 돌아가는 2배 긴 길이 있어요. 개미가 다섯 마리씩 나뉘어 갔어요. 짧은 길에서는 두 마리가 벌써 먹이를 물고 돌아오고, 긴 길의 다섯 마리는 모두 아직 가는 중이에요. 초록 점으로 그린 냄새는 짧은 길에 더 촘촘해요. 오른쪽은 30분 뒤예요. 짧은 길에는 냄새 점이 빽빽하고 개미 아홉 마리가 오가요. 긴 길에도 냄새 점이 남아 있지만 짧은 길보다 훨씬 드문드문하고, 개미는 한 마리뿐이에요.',
      '<defs>' + marker('dg-ar-anttrail-n', 'dg-head dg-head--nature') + '</defs>' +
      txt(20, 28, '처음 몇 분', 'dg-label--big') + left +
      txt(350, 28, '30분 뒤', 'dg-label--big') + right +
      divider(12, 374));
    return {
      title: '개미가 먼저 돌아온 길에 냄새가 더 빨리 쌓여요',
      html: svg + pair(
        tag('처음 몇 분') + '두 길을 비슷하게 골라요. 하지만 짧은 길로 간 개미가 먼저 돌아오며 냄새를 한 번 더 남겨요.',
        tag('30분 뒤') + '갈림길에 온 개미가 냄새가 진한 짧은 길을 더 자주 골라요. 그 개미도 냄새를 보태니 더 진해져요.'),
      caption: '초록 점은 눈에 보이지 않는 냄새예요. 노란 방울은 먹이에서 돌아오는 개미라는 표시예요. 1989년에 발표한 실험을 간단히 그렸어요. 마릿수와 점의 수는 보기이고, 모두 같은 빠르기로 걷게 그렸어요. 실제 실험에서는 1분에 40~90마리쯤 건넜고, 이런 두 갈래 길이 두 번 이어져 있었어요.'
    };
  };

  /* ---------------------------------------------------------- 황색망사점균 */
  // 관이 만나는 자리 83곳과, 처음에 있던 관 117개예요.
  // 어느 관이 굵어지고 사라지는지는 2010년 논문의 규칙(dD/dt = f(|Q|) - D)을 이 그물에서 돌려 계산했어요.
  N.diagrams.slimemould = function () {
    var P = ('96,84 80,53 124,69 117,202 151,189 111,199 148,165 161,199 92,37 60,54 117,36 129,56 116,16 83,16 18,128 24,136 18,121 175,199 193,180 146,120 ' +
      '143,90 117,119 158,152 120,159 247,65 258,36 232,60 252,80 244,149 244,176 243,122 265,151 264,192 228,208 273,176 255,19 215,180 178,149 210,145 215,113 ' +
      '222,206 184,109 70,99 69,126 59,137 85,133 66,109 56,8 168,78 180,86 164,54 157,50 154,24 189,42 24,83 24,60 27,106 8,178 12,195 25,163 ' +
      '25,205 52,190 102,201 111,164 81,187 51,14 223,28 224,109 263,85 272,109 267,117 207,70 193,32 174,13 214,23 61,201 48,170 81,170 93,160 58,163 ' +
      '277,141 52,76 33,17').split(' ').map(function (s) { return s.split(',').map(Number); });
    var FOOD = [55, 12, 25, 29, 19, 61], TOP = 46;
    // 사라진 관
    var GONE = '2 0 1,4 6 22 19,8 13 47 65 9 81 54,6 23 21 0 42 81,24 26 71 53 50 48 49 41 37 18,28 31 80 70 30,31 34 32 33 40 36,32 29 38 39,38 37 22,43 46 42,48 20,' +
      '11 51 52,51 50,59 57 58 60 61,5 63 23,27 68 69 70,26 66,72 53,64 77 78 45,77 79,49 71 67,63 78,46 56,15 44,55 82 65';
    // 남은 관: 굵은 관, 조금 가늘어진 관, 가장 가는 관
    var THICK = '10 12,19 41 39 67,10 8 1 9 55,61 76,29 28 30 67,10 11 2 20 19,25 24 27 67';
    var MID = '55 54 56 16 14 15 59 76,19 21 45 43 44 79 76,12 52 73 72 74 66 35 25';
    var THIN = '29 36 18 17 7 4 3 5 62 64 75 61';
    function lines(list, x0) {
      return list.split(',').map(function (c) {
        return c.split(' ').map(function (i) { return [P[i][0] + x0, P[i][1] + TOP]; });
      });
    }
    function straight(list, x0, cls) {
      return '<path class="' + cls + '" d="' + lines(list, x0).map(function (c) { return 'M' + c.map(pt).join(' L'); }).join(' ') + '"/>';
    }
    function curved(list, x0, cls) {
      return '<path class="' + cls + '" d="' + lines(list, x0).map(smooth).join(' ') + '"/>';
    }
    function food(x0) { return circles(FOOD.map(function (i) { return [P[i][0] + x0, P[i][1] + TOP]; }), 'dg-contact', 8); }
    // 크게 본 관. 흐름은 앞뒤로 오가서 화살촉이 양쪽에 있어요.
    function tube(x1, x2, y, h) { return '<rect class="dg-tubewall" x="' + x1 + '" y="' + (y - h / 2) + '" width="' + (x2 - x1) + '" height="' + h + '" rx="' + (h / 2) + '"/>'; }
    function flow(x1, x2, y, cls) { return '<path class="dg-flow ' + cls + '" d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" marker-start="url(#dg-ar-slimemould)" marker-end="url(#dg-ar-slimemould)"/>'; }

    var L = 20, R = 350;
    var svg = svgBox('slimemould', '0 0 660 380', '처음에는 가느다란 관이 사방으로 이어지고, 시간이 지나면 먹이를 잇는 굵은 관과 예비 관 몇 개가 남은 모습',
      '왼쪽은 처음 모습이에요. 노란 먹이 여섯 곳 사이를 똑같이 가느다란 관이 그물처럼 촘촘히 메워요. 왼쪽 아래는 굵기가 같은 관 두 개를 크게 본 모습으로, 하나에는 많이 흐르고 하나에는 적게 흘러요. 오른쪽은 시간이 지난 모습이에요. 먹이 자리는 그대로인데, 먹이를 잇는 굵은 관 몇 개와 돌아가는 예비 관 몇 개가 남고 나머지는 사라졌어요. 오른쪽 아래는 많이 흐르던 관이 더 굵어지고, 적게 흐르던 관이 가늘어져 사라져 가는 모습이에요.',
      '<defs>' + marker('dg-ar-slimemould', 'dg-head') + '</defs>' +
      txt(20, 26, '처음', 'dg-label--big') +
      straight(GONE + ',' + THICK + ',' + MID + ',' + THIN, L, 'dg-vein dg-vein--3') + food(L) +
      txt(310, 26, '먹이', 'dg-label--strong', 'end') + '<path class="dg-leader" d="M290,34 L281,70"/>' +
      txt(20, 284, '가느다란 관이 사방으로 이어져요', 'dg-label--nature') +
      txt(20, 325, '많이 흐르는 관') + tube(164, 310, 320, 22) + flow(184, 290, 320, 'dg-flow--mid') +
      txt(20, 363, '적게 흐르는 관') + tube(164, 310, 358, 22) + flow(223, 251, 358, 'dg-flow--light') +
      // 시간이 지나면
      txt(350, 26, '시간이 지나면', 'dg-label--big') +
      straight(GONE, R, 'dg-vein-gone') + curved(THIN, R, 'dg-vein dg-vein--3') + curved(MID, R, 'dg-vein dg-vein--2') + curved(THICK, R, 'dg-vein dg-vein--0') + food(R) +
      txt(350, 284, '굵은 길과 예비 길이 남아요', 'dg-label--nature') + '<path class="dg-leader" d="M438,267 L433,239"/>' +
      txt(350, 325, '많이 흘러 굵어져요') + tube(494, 640, 320, 34) + flow(520, 614, 320, 'dg-flow--big') +
      txt(350, 363, '적게 흘러 사라져요') + '<path class="dg-vein dg-vein--3 dg-vein-fade" d="M498,358 H640"/>' +
      divider(14, 366));
    return {
      title: '많이 흐르는 관만 굵어지면',
      html: svg + pair(
        tag('처음') + '몸을 넓게 펼쳐 먹이 여섯 곳을 모두 덮어요. 굵기는 비슷하지만, 관마다 흐르는 양은 달라요.',
        tag('시간이 지나면') + '많이 흐르는 관은 굵어지고, 적게 흐르는 관은 가늘어지다 사라져요. 먹이를 잇는 굵은 길이 남고, 돌아가는 예비 길도 몇 개 남았어요.'),
      caption: '먹이 여섯 곳의 자리는 두 그림이 같아요. 어느 관이 남는지는 2010년 논문의 규칙을 이 그물에 넣어 계산했어요. 진짜 점균의 관은 훨씬 더 많고, 남는 그물도 할 때마다 달라요. 굵기는 알아보기 쉽게 세 단계로 그렸어요. 관 속의 액체는 앞뒤로 오가서 화살표가 양쪽을 가리켜요.'
    };
  };

  /* ---------------------------------------------------------- 덩굴식물의 줄기 끝 */
  N.diagrams.vinetip = function () {
    // 위에서 내려다본 모습. 두 줄은 같은 자리의 앞뒤 순간이라, 노란 점의 가로 위치가 똑같아야 해요.
    var ROW1 = 102, ROW2 = 236;
    // 길을 좁히는 돌 두 개. gap은 가운데 틈의 절반이에요.
    function stones(x, cy, gap) {
      function one(s) {
        function p(dx, dy) { return r1(x + dx) + ',' + r1(cy + s * (gap + dy)); }
        return '<path class="dg-rock" d="M' + p(6, 1) + ' C' + p(-5, 6) + ' ' + p(-3, 24) + ' ' + p(12, 28) +
          ' C' + p(28, 32) + ' ' + p(46, 29) + ' ' + p(53, 20) + ' C' + p(60, 10) + ' ' + p(54, 2) + ' ' + p(44, 0) +
          ' C' + p(32, -2) + ' ' + p(18, -2) + ' ' + p(6, 1) + ' Z"/>';
      }
      return one(-1) + one(1);
    }
    // 잎 한 장. deg는 줄기에서 벌어진 방향이에요.
    function leaf(x, y, len, deg) {
      var w = len * 0.34;
      return '<path class="dg-stem" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')" d="M0,0 C' +
        r1(len * 0.2) + ',' + r1(-w) + ' ' + r1(len * 0.7) + ',' + r1(-w) + ' ' + len + ',0 C' +
        r1(len * 0.7) + ',' + r1(w) + ' ' + r1(len * 0.2) + ',' + r1(w) + ' 0,0 Z"/>';
    }
    function leaves(cy, list) {
      return list.map(function (l) { return leaf(l[0], cy + l[1], l[2], l[3]); }).join('');
    }
    function line(cy, cls, pts) {
      return '<path class="' + cls + '" d="' + smooth(pts.map(function (p) { return [p[0], cy + p[1]]; })) + '"/>';
    }
    var laid = [[20, 2], [56, 5], [92, 0], [130, 3]];
    var oldLeaves = [[40, 4, 25, -58], [66, 4, 25, 56], [108, 1, 23, -56], [128, 3, 21, 54]];
    var plant =
      stones(190, ROW1, 11) + stones(190, ROW2, 11) +
      leaves(ROW1, oldLeaves.concat([[146, 2, 13, -48], [154, 1, 11, 42], [160, 0, 13, -14], [160, 0, 12, 18]])) +
      line(ROW1, 'dg-branch', laid) + line(ROW1, 'dg-vt-young', [[130, 3], [146, 2], [162, 0]]) +
      leaves(ROW2, oldLeaves.concat([[160, 1, 22, -54], [180, 0, 20, 56], [258, 1, 18, -52], [270, 0, 15, 50], [280, -1, 12, -46], [292, -1, 13, -14], [292, -1, 12, 18]])) +
      line(ROW2, 'dg-branch', laid.concat([[162, 0], [192, -2], [222, 1], [250, 2]])) + line(ROW2, 'dg-vt-young', [[250, 2], [272, 0], [294, -1]]);

    // 로봇을 길게 자른 모습. 겉면은 회색, 속에 접어 둔 관은 물총새색이에요.
    var HALF = 18, IN = 5;
    function robot(cy, tip) {
      function side(s) {
        var out = cy + s * HALF, inn = cy + s * IN, rad = (HALF - IN) / 2;
        var turn = ' H' + (tip - rad) + ' A' + rad + ',' + rad + ' 0 0,' + (s < 0 ? 0 : 1) + ' ';
        return '<path class="dg-seabg" d="M388,' + inn + turn + (tip - rad) + ',' + out + ' H388 Z"/>' +
          '<path class="dg-vt-skin" d="M388,' + out + ' H' + (tip - rad) + '"/>' +
          '<path class="dg-beam" d="M388,' + inn + turn + (tip - rad) + ',' + out + '"/>';
      }
      return side(-1) + side(1) +
        '<rect class="dg-box" x="350" y="' + (cy - 25) + '" width="38" height="50" rx="4"/><circle class="dg-beam" cx="369" cy="' + cy + '" r="12"/><circle class="dg-beam" cx="369" cy="' + cy + '" r="6"/>';
    }
    function turnArrow(cy, tip, s) {
      return '<path class="dg-flow dg-vt-turn" d="M' + (tip + 2) + ',' + (cy + s * 4) + ' C' + (tip + 14) + ',' + (cy + s * 5) + ' ' + (tip + 16) + ',' + (cy + s * 14) + ' ' + (tip + 10) + ',' + (cy + s * 27) + '" marker-end="url(#dg-ar-vinetip-h)"/>';
    }
    var vine = stones(524, ROW1, 20) + stones(524, ROW2, 20) + robot(ROW1, 498) + robot(ROW2, 620) +
      turnArrow(ROW2, 620, -1) + turnArrow(ROW2, 620, 1) +
      arrowLine(486, ROW2, 512, ROW2, 'dg-flow dg-vt-turn', 'dg-ar-vinetip-h');

    // 두 순간에 자리가 같은 점
    function still(x, dy) {
      return '<path class="dg-leader" d="M' + x + ',' + (ROW1 + dy + 7) + ' V' + (ROW2 + dy - 7) + '"/>' +
        '<circle class="dg-contact" cx="' + x + '" cy="' + (ROW1 + dy) + '" r="6"/><circle class="dg-contact" cx="' + x + '" cy="' + (ROW2 + dy) + '" r="6"/>' +
        txt(x + 10, 173, '이 점은 그대로예요', 'dg-label--strong');
    }
    var svg = svgBox('vinetip', '0 0 660 318', '끝만 나아가는 덩굴과 바인 로봇',
      '왼쪽은 덩굴이에요. 처음에는 줄기 끝이 두 돌 앞에 있고, 2주 뒤에는 끝이 돌 틈을 지나 더 멀리 나가 있어요. 다 자란 줄기에 찍은 노란 점은 두 순간에 같은 자리예요. 오른쪽은 바인 로봇을 길게 자른 모습이에요. 공기를 넣으면 속에 접어 둔 관이 끝에서 바깥으로 뒤집혀 나와 겉면이 되면서, 끝이 돌 틈을 지나가요. 남은 관은 상자 속에 감겨 있어요. 겉면에 찍은 노란 점은 두 순간에 같은 자리예요.',
      '<defs>' + marker('dg-ar-vinetip-h', 'dg-sensor') + '</defs>' +
      plant + vine + still(92, 0) + still(462, -HALF) +
      txt(20, 30, '덩굴', 'dg-label--big') + txt(350, 30, '바인 로봇', 'dg-label--big') +
      txt(20, 66, '어느 날', 'dg-label--muted') + txt(20, 200, '2주 뒤', 'dg-label--muted') +
      txt(350, 66, '처음', 'dg-label--muted') + txt(350, 200, '공기를 넣으면', 'dg-label--muted') +
      txt(217, ROW1 - 21, '돌', '', 'middle') + txt(553, ROW1 - 30, '돌', '', 'middle') +
      txt(20, 280, '다 자란 줄기', 'dg-label--muted') + txt(310, 210, '어린줄기', 'dg-label--nature', 'end') +
      '<path class="dg-leader" d="M424,' + (ROW1 + 4) + ' V136"/>' + txt(400, 150, '접어 둔 관', '', 'middle') +
      '<path class="dg-leader" d="M424,' + (ROW2 + 12) + ' V266"/>' + txt(424, 280, '공기', '', 'middle') +
      txt(310, 308, '끝 쪽만 길어져요', 'dg-label--nature', 'end') + txt(640, 308, '끝에서 뒤집혀 나와요', 'dg-label--human', 'end') +
      divider(14, 306));
    return {
      title: '끝만 나아가고, 놓인 몸은 그대로 있어요',
      html: svg + pair(
        tag('덩굴', 'nature') + '초록색 어린줄기만 길어져요. 노란 점이 찍힌 다 자란 줄기는 2주 뒤에도 그 자리에 있어서, 돌에 쓸리지 않아요.',
        tag('바인 로봇', 'human') + '공기를 넣으면 속에 접어 둔 관이 끝에서 뒤집혀 나와 새 겉면이 돼요. 먼저 나온 겉면은 그 자리에 있고, 안쪽 관만 움직여요.'),
      caption: '위에서 내려다본 단순한 그림이에요. 로봇은 속이 보이게 길게 잘라 그렸어요. 안쪽 관은 알아보기 쉽게 벌려 그렸어요. 남은 관은 상자 속에 감겨 있어요. 걸리는 시간과 크기는 서로 달라요.'
    };
  };

  /* ---------------------------------------------------------- 배좀벌레조개 */
  N.diagrams.shipworm = function () {
    var MID = 158, TOP = 108, BOT = 208;
    function no(x, y, n, human) {
      return '<circle class="dg-stepno' + (human ? ' dg-stepno--human' : '') + '" cx="' + x + '" cy="' + y + '" r="10"/>' +
        txt(x, y + 5.4, n, 'dg-steptext', 'middle');
    }
    function list(x, lines, human) {
      return lines.map(function (s, i) {
        var y = 274 + i * 26;
        return no(x + 10, y - 5, i + 1, human) + txt(x + 28, y, s);
      }).join('');
    }
    function lead(x1, y1, x2, y2) { return '<path class="dg-leader" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '"/>'; }

    /* 나무를 파는 조개. 굴 앞 끝은 (240, MID)를 가운데로 한 반지름 50의 둥근 벽 */
    var CX = 240, wall = [[62, 5], [88, 13], [116, 27], [146, 42], [174, 49], [206, 50]];
    function side(k, inset) { return smooth(wall.map(function (p) { return [p[0], MID + k * (p[1] - inset)]; })); }
    function on(r, a) { return [CX + r * Math.cos(a * Math.PI / 180), MID + r * Math.sin(a * Math.PI / 180)]; }
    var back = smooth(wall.map(function (p) { return [p[0], MID + p[1]]; }).reverse()).replace(/^M[^ ]+/, '');
    var hole = side(-1, 0) + ' L' + CX + ',' + TOP + ' A50,50 0 0,1 ' + CX + ',' + BOT + ' L206,' + BOT + back + ' Z';
    var grain = [[66, 78, 90, 8], [66, 236, 60, -5], [214, 82, 96, -6]].map(function (g) {
      return '<path class="dg-woodgrain" d="M' + g[0] + ',' + g[1] + ' q' + g[2] / 2 + ',' + g[3] + ' ' + g[2] + ',0"/>';
    }).join('');
    var teeth = '';
    for (var a = -78; a <= -14; a += 12) teeth += '<path class="dg-valve" d="M' + pt(on(40, a - 6)) + ' L' + pt(on(49, a + 1)) + ' L' + pt(on(40, a + 6)) + ' Z"/>';
    var shell = 'M222,123 C228,117 234,117 ' + pt(on(41, -88)) + ' A41,41 0 0,1 ' + pt(on(41, -5)) + ' L262,158 L260,192 C250,199 236,200 226,194 C217,172 216,144 222,123 Z';
    var foot = 'M256,160 C270,158 279,166 ' + pt(on(49, 26)) + ' A49,49 0 0,1 ' + pt(on(49, 62)) + ' C254,203 248,198 250,186 Z';
    var body = 'M60,155 C90,150 112,135 146,127 C176,122 206,122 232,124 L232,192 C206,194 176,194 146,189 C112,181 90,166 60,161 Z';
    var left =
      '<rect class="dg-pool" x="14" y="44" width="48" height="208"/>' +
      '<rect class="dg-wood" x="62" y="44" width="254" height="208"/>' + grain +
      '<path class="dg-burrow" d="' + hole + '"/>' +
      [-1, 1].map(function (k) { return '<path class="dg-limeedge" d="' + side(k, 3) + '"/><path class="dg-lime" d="' + side(k, 3) + '"/>'; }).join('') +
      '<path class="dg-limenew" d="M182,111.6 L206,111"/><path class="dg-limenew" d="M182,204.4 L206,205"/>' +
      '<path class="dg-clam" d="M64,155 L44,146 L42,150 L62,159 Z"/><path class="dg-clam" d="M64,157 L42,163 L43,167 L64,161 Z"/>' +
      '<path class="dg-clam" d="' + body + '"/><path class="dg-clam" d="' + foot + '"/>' +
      '<path class="dg-valve" d="' + shell + '"/>' + teeth +
      '<path class="dg-shellridge" d="M230,122 C223,144 223,172 230,194"/><path class="dg-shellridge" d="M240,121 C233,142 233,174 240,195"/><path class="dg-shellridge" d="M250,123 C243,142 243,172 249,193"/><path class="dg-shellridge" d="M256,156 C256,144 260,136 266,131"/>' +
      circles([on(46, 1), on(46.5, 9), on(41, 6), on(45.5, 17)], 'dg-dust', 1.7) +
      txt(38, 66, '바다', null, 'middle') + txt(306, 66, '나무', null, 'end') +
      txt(150, 163, '부드러운 몸', null, 'middle') +
      lead(158, 208, 158, 224) + txt(158, 240, '석회 벽', null, 'middle') +
      lead(236, 200, 232, 224) + txt(230, 240, '껍데기', null, 'middle') +
      lead(272, 196, 280, 224) + txt(282, 240, '발', null, 'middle') +
      no(286, 108, 1) + no(303, 136, 2) + no(194, 90, 3) +
      '<path class="dg-flow dg-flow--nature" d="M295,158 H310" marker-end="url(#dg-ar-shipworm-n)"/>';

    /* 강 밑을 파는 실드. 앞을 막은 널빤지 하나를 떼고 파는 순간 */
    var bricks = '', cells = '', boards = '';
    for (var i = 0; i < 5; i++) {
      [TOP, BOT - 13].forEach(function (y) {
        bricks += '<rect class="' + (i === 4 ? 'dg-bricknew' : 'dg-brick') + '" x="' + (344 + i * 24) + '" y="' + y + '" width="24" height="13"/>';
      });
    }
    function man(x, floor, hx, hy) {
      return '<circle class="dg-workerhead" cx="' + x + '" cy="' + (floor - 26) + '" r="4.4"/>' +
        '<path class="dg-worker" d="M' + (x - 4) + ',' + (floor - 1) + ' L' + x + ',' + (floor - 10) + ' L' + (x + 4) + ',' + (floor - 1) + ' M' + x + ',' + (floor - 10) + ' V' + (floor - 20) +
        ' L' + (x + hx / 2) + ',' + (floor - 15 + hy / 3) + ' L' + (x + hx) + ',' + (floor - 18 + hy) + '"/>';
    }
    for (var c = 0; c < 3; c++) {
      var y0 = TOP + 2 + c * 32, dig = c === 1;
      cells += '<rect class="dg-cellframe" x="506" y="' + y0 + '" width="42" height="32"/>' + man(520, y0 + 30, dig ? 44 : 28, dig ? 1 : 0);
      for (var b = 0; b < 4; b++) if (!(dig && b === 1)) boards += '<rect class="dg-board" x="552" y="' + (y0 + b * 8) + '" width="6" height="8"/>';
    }
    var right =
      '<rect class="dg-pool" x="344" y="44" width="302" height="32"/><path class="dg-waterline" d="' + wavePath(345, 48, 300, 1.8, 25, 0) + '"/>' +
      '<rect class="dg-ground" x="344" y="76" width="302" height="176"/>' +
      '<rect class="dg-hollow" x="344" y="' + TOP + '" width="214" height="' + (BOT - TOP) + '"/><rect class="dg-tunnel" x="557" y="149" width="18" height="11"/><rect class="dg-hollow" x="550" y="150" width="10" height="9"/>' +
      bricks +
      '<path class="dg-screw" d="M465,' + (TOP + 7) + ' H505"/><path class="dg-screw" d="M465,' + (BOT - 7) + ' H505"/>' +
      '<path class="dg-cellframe" d="M470,' + (TOP - 2) + ' H558 M470,' + (BOT + 2) + ' H558"/>' +
      cells + boards + man(480, 197, -19, 14) +
      circles([[571, 163], [576, 167], [566, 166]], 'dg-dust', 1.7) +
      txt(356, 68, '템스강') + txt(638, 98, '강바닥 흙', null, 'end') +
      txt(396, 240, '벽돌 벽', null, 'middle') + lead(485, 204, 482, 224) + txt(481, 240, '나사', null, 'middle') + txt(530, 240, '실드', null, 'middle') +
      no(584, 136, 1, true) + no(618, 136, 2, true) + no(452, 90, 3, true) +
      '<path class="dg-flow dg-flow--sea" d="M600,158 H632" marker-end="url(#dg-ar-shipworm-h)"/>';

    var svg = svgBox('shipworm', '0 0 660 338', '앞을 조금 파고 바로 뒤에 벽을 만드는 조개와 실드',
      '왼쪽은 나무 속 배좀벌레조개예요. 발로 굴 벽을 붙잡고, 톱니가 난 껍데기로 앞쪽 나무를 조금 갈아요. 몸이 조금 나아가면 바로 뒤에 석회를 발라 벽을 만들어요. 오른쪽은 템스강 밑의 실드예요. 3층으로 된 틀 안에서 사람이 널빤지 하나를 떼고 흙을 조금 파요. 나사가 벽돌 벽을 밀며 틀을 앞으로 보내면, 바로 뒤에 벽돌 벽을 이어 쌓아요.',
      '<defs>' + marker('dg-ar-shipworm-n', 'dg-head dg-head--nature') + marker('dg-ar-shipworm-h', 'dg-head dg-head--sea') + '</defs>' +
      txt(14, 32, '배좀벌레조개', 'dg-label--big') + txt(344, 32, '브루넬의 실드', 'dg-label--big') +
      left + right + divider(14, 326) +
      list(14, ['껍데기로 앞을 조금 갈아요', '앞으로 조금 나아가요', '바로 뒤에 석회를 발라요']) +
      list(344, ['널빤지를 하나 떼고 조금 파요', '나사로 벽을 밀며 나아가요', '바로 뒤에 벽돌 벽을 쌓아요'], true));
    return {
      title: '앞을 조금 파고, 바로 뒤에 벽을 만들어요',
      html: svg + pair(
        tag('배좀벌레조개', 'nature') + '굴을 파는 맨 앞만 벽이 없어요. 나머지는 석회 벽이 둘러싸요. 이 벽이 부드러운 몸을 지켜 준다고 해요.',
        tag('브루넬의 실드', 'human') + '흙이 드러나는 곳은 널빤지를 뗀 자리와 벽돌을 쌓기 직전의 좁은 틈뿐이에요. 나머지는 실드와 벽돌 벽이 무른 흙과 강물을 막아 줘요.'),
      caption: '노란 곳이 방금 만든 벽이에요. 옆에서 자른 모습이고, 조개의 몸은 짧게, 톱니와 파낸 자리는 크게 그렸어요. 조개의 굴에는 바닷물이 차 있어요. 진짜 크기는 아주 달라요. 조개가 다 자라도 굴은 지름이 1 cm쯤이고, 실드는 높이가 6.5 m쯤이에요. 이런 틀 열두 개를 나란히 세워 썼어요. 조개의 이름을 붙인, 돌면서 파는 기계는 이것과 다른 기계예요.'
    };
  };

  /* ---------------------------------------------------------- 무당벌레의 뒷날개 */
  // 위 줄은 꺾였을 때, 아래 줄은 펴졌을 때. 노란 점이 꺾이는 자리이고, 노란 동그라미는 그 자리를 자른 면이에요.
  // 칠성무당벌레예요. 점은 딱지날개마다 세 개, 맨 앞의 한 개는 두 장에 걸쳐 있어 반만 보여요. 뒷날개가 보이도록 한쪽 딱지날개를 빼고 그려요.
  // 꺾이는 자리는 날개뿌리에서 46%와 77%쯤이에요(Sun 외 2018 그림 2의 HW1~3).
  // 자른 면은 날개맥이 아래로 오목(같은 논문 그림 2j), 쇠 줄자는 쓸 때처럼 위로 오목해요. 이쪽으로 둔 쇠 줄자가 아래로 누르는 힘에 더 잘 버텨요.
  // 접힌 날개맥이 납작해지는 모습은 직접 본 것이 아니에요. 쇠 줄자와 Baek 외 2020의 설명을 따랐고, 그림 설명에도 적었어요.
  N.diagrams.hindwing = function () {
    function lady(cx, cy) {
      function at(dx, dy) { return (cx + dx) + ',' + (cy + dy); }
      var legs = [[-34, -44, -56, -58], [-54, -8, -66, -6], [-46, 38, -62, 48]].map(function (l) {
        return 'M' + at(l[0], l[1]) + ' L' + at(l[2], l[3]) + ' M' + at(-l[0], l[1]) + ' L' + at(-l[2], l[3]);
      }).join(' ');
      return '<path class="dg-ladyleg" d="' + legs + ' M' + at(-6, -82) + ' L' + at(-15, -92) + ' M' + at(6, -82) + ' L' + at(15, -92) + '"/>' +
        '<ellipse class="dg-ladyhead" cx="' + cx + '" cy="' + (cy - 76) + '" rx="14" ry="9"/>' +
        '<ellipse class="dg-ladybelly" cx="' + cx + '" cy="' + cy + '" rx="58" ry="66"/>' +
        '<path class="dg-elytron" d="M' + at(0, -66) + ' A58,66 0 0 0 ' + at(0, 66) + ' Z"/>' +
        '<path class="dg-ladyspot" d="M' + at(0, -47) + ' A7,7 0 0 0 ' + at(0, -33) + ' Z"/>' +
        circles([[cx - 38, cy - 13], [cx - 17, cy + 5], [cx - 24, cy + 35]], 'dg-ladyspot', 6.5) +
        '<path class="dg-ladyhead" d="M' + at(-31, -56) + ' Q' + at(-28, -76) + ' ' + at(0, -76) + ' Q' + at(28, -76) + ' ' + at(31, -56) + ' Q' + at(0, -44) + ' ' + at(-31, -56) + ' Z"/>';
    }
    // 노란 점(from)에서 동그라미까지 선을 긋고, 동그라미 안에 자른 면을 그려요
    function lens(cx, cy, from, section) {
      var dx = from[0] - cx, dy = from[1] - cy, l = Math.sqrt(dx * dx + dy * dy);
      return '<path class="dg-lensline" d="M' + pt(from) + ' L' + pt([cx + 32 * dx / l, cy + 32 * dy / l]) + '"/>' +
        '<circle class="dg-lens" cx="' + cx + '" cy="' + cy + '" r="32"/>' + section;
    }
    function dots(list) { return circles(list, 'dg-contact', 6); }
    function tapeCase(y) { return '<rect class="dg-tapecase" x="350" y="' + y + '" width="48" height="48" rx="10"/><circle class="dg-tapecase" cx="374" cy="' + (y + 24) + '" r="12"/>'; }

    var folded = lady(88, 166) +
      '<path class="dg-membrane" d="M119,109 Q144,130 144,164 Q143,196 126,214 Q112,227 96,222 L93,164 Z"/>' +
      '<path class="dg-vein dg-vein--wing" d="M119,112 Q141,148 138,192 Q137,203 130,194 L103,155 Q95,144 98,158 L108,196"/>' +
      lens(240, 140, [138, 196], '<path class="dg-vein dg-vein--wing" d="M219,140 L261,140"/>') +
      dots([[138, 196], [98, 149]]);

    var open = lady(88, 374) +
      '<path class="dg-membrane" d="M119,318 Q208,310 298,328 Q316,336 294,350 Q246,382 190,378 Q146,374 124,350 Z"/>' +
      '<path class="dg-foldline" d="M201,317 L190,378 M257,323 L268,366"/>' +
      '<path class="dg-vein dg-vein--wing" d="M119,321 Q208,313 298,330"/>' +
      lens(240, 266, [201, 318], '<path class="dg-vein dg-vein--wing" d="M220,275 Q240,249 260,275"/>') +
      dots([[201, 318], [257, 323]]);

    var bent =
      '<path class="dg-tape" d="M396,134 L446,134 Q470,134 465,156 L451,216"/>' + tapeCase(96) +
      lens(570, 140, [464, 141], '<path class="dg-chord" d="M549,140 L591,140"/>') +
      dots([[464, 141]]);

    var straight =
      '<path class="dg-tape dg-tape--ghost" d="M446,328 Q470,328 465,350 L451,410"/>' +
      '<path class="dg-tape" d="M396,328 L543,328"/>' + tapeCase(290) +
      '<path class="dg-flow dg-flow--sea" d="M468,406 Q528,402 541,346" marker-end="url(#dg-ar-hindwing)"/>' +
      lens(570, 266, [464, 328], '<path class="dg-chord" d="M550,258 Q570,284 590,258"/>') +
      dots([[464, 328]]);

    var svg = svgBox('hindwing', '0 0 660 466', '꺾였을 때와 펴졌을 때의 무당벌레 뒷날개와 쇠 줄자',
      '왼쪽은 위에서 본 무당벌레예요. 뒷날개가 보이도록 딱지날개 한 장을 빼고 그렸어요. 접었을 때는 앞쪽 가장자리의 굵은 날개맥이 두 곳에서 꺾여 Z 모양이고, 꺾인 자리를 자른 면은 납작해요. 펴졌을 때는 날개맥이 곧게 뻗고, 같은 자리를 자른 면이 아래로 오목해요. 오른쪽은 쇠 줄자예요. 띠를 꺾었을 때는 꺾인 자리가 납작하고, 놓았을 때는 띠가 튕기듯 곧게 펴지며 자른 면이 위로 오목해져요.',
      '<defs>' + marker('dg-ar-hindwing', 'dg-head--sea') + '</defs>' +
      folded + open + bent + straight +
      txt(20, 32, '무당벌레의 뒷날개', 'dg-label--big') + txt(350, 32, '쇠 줄자', 'dg-label--big') +
      txt(20, 64, '접었을 때', 'dg-label--nature') + txt(350, 64, '꺾었을 때', 'dg-label--human') +
      txt(240, 198, '납작해져요', 'dg-label--strong', 'middle') + txt(240, 219, '에너지가 담겨요', '', 'middle') +
      txt(570, 198, '납작해져요', 'dg-label--strong', 'middle') + txt(570, 219, '에너지가 담겨요', '', 'middle') +
      txt(20, 262, '펴졌을 때', 'dg-label--nature') + txt(350, 262, '놓았을 때', 'dg-label--human') +
      txt(200, 262, '오목하고', 'dg-label--strong', 'end') + txt(200, 283, '빳빳해요', '', 'end') +
      txt(530, 262, '오목하고', 'dg-label--strong', 'end') + txt(530, 283, '빳빳해요', '', 'end') +
      txt(229, 355, '뒷날개', '', 'middle') + txt(166, 412, '굵은 선은 날개맥', 'dg-label--muted') +
      '<path class="dg-leader" d="M48,408 L48,441"/>' + txt(20, 456, '딱지날개', 'dg-label--muted') +
      txt(500, 436, '튕기듯 펴져요', 'dg-label--human') +
      divider(14, 452));
    return {
      title: '꺾으면 납작해지고, 놓으면 다시 오목해지며 펴져요',
      html: svg + pair(
        tag('무당벌레', 'nature') + '날개를 접으면 굵은 날개맥이 노란 점에서 꺾이며 에너지를 담는 것으로 보여요. 날 때는 곧게 펴지고, 오목하게 휜 모양 덕분에 빳빳해져요.',
        tag('쇠 줄자', 'human') + '띠를 꺾으면 꺾인 자리만 납작해지며 에너지를 담아요. 놓으면 튕기듯 펴지고, 그 자리가 다시 오목해져요.'),
      caption: '노란 동그라미는 노란 점 자리를 자른 면을 크게 그린 거예요. 날개맥은 아래쪽이, 쇠 줄자는 쓸 때처럼 위쪽이 오목해요. 접힌 날개맥이 납작해지는 모습은 쇠 줄자와 2020년 논문의 설명을 따라 그렸어요. 뒷날개가 보이도록 딱지날개 한 장은 뺐어요. 실제 날개에는 접히는 선이 더 많아요.'
    };
  };

  /* ---------------------------------------------------------- 고양이의 눈과 뇌 */
  N.diagrams.catvision = function () {
    // 45도로 기운 짧은 선. d가 1이면 ／, -1이면 ＼
    function slant(x, y, h, d, cls) {
      return '<line class="' + cls + '" x1="' + (x - h) + '" y1="' + (y + d * h) + '" x2="' + (x + h) + '" y2="' + (y - d * h) + '"/>';
    }
    // 고양이 얼굴. 너비는 약 64 × s. 귀의 두 비탈은 크게 본 귀처럼 45도예요
    var FACE = 'M-31,-22 L-19,-34 L-6,-21 Q0,-23 6,-21 L19,-34 L31,-22 C33,-10 33,2 28,11 C22,21 12,26 0,26 C-12,26 -22,21 -28,11 C-33,2 -33,-10 -31,-22 Z';
    function face(cx, cy, s, cls) {
      return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
        '<path class="dg-catface" d="' + FACE + '"/><path class="dg-catline ' + cls + '" d="' + FACE + '"/>' +
        '<ellipse class="dg-eye" cx="-11" cy="-1" rx="3" ry="4.4"/><ellipse class="dg-eye" cx="11" cy="-1" rx="3" ry="4.4"/>' +
        '<path class="dg-eye" d="M-3.4,8 L3.4,8 L0,12 Z"/>' +
        '<path class="dg-catline dg-catline--thin ' + cls + '" d="M-12,12 L-34,8 M-12,16 L-33,18 M12,12 L34,8 M12,16 L33,18"/></g>';
    }
    var mkN = 'dg-ar-catvision-n', mkS = 'dg-ar-catvision-s';
    var out = '<defs>' + marker(mkN, 'dg-head--nature') + marker(mkS, 'dg-head--sea') + '</defs>' + divider(20, 392);

    /* 고양이의 뇌: 네모난 작은 창 여섯 개, 창마다 단순 세포(작은 동그라미) 하나, 셋씩 복합 세포(큰 동그라미)로 */
    var yW = 112, yS = 188, yC = 268;
    out += txt(20, 28, '고양이의 뇌', 'dg-label--big dg-label--nature') +
      '<rect class="dg-peepzone" x="14" y="48" width="188" height="92" rx="8"/>' +
      '<path class="dg-catear" d="M37,139 L44,132 L108,68 L172,132 Q184,137 201,134 L201,139 Z"/><path class="dg-catline" d="M38,138 L44,132 L108,68 L172,132 Q184,137 201,134"/>' +
      txt(22, 67, '크게 본 귀', 'dg-label--muted');
    [[36, 1, 0], [64, 1, 1], [92, 1, 0], [124, -1, 0], [152, -1, 1], [180, -1, 0]].forEach(function (w) {
      var x = w[0], d = w[1], on = w[2], c = d > 0 ? 64 : 152;
      out += '<rect class="dg-peep" x="' + (x - 12) + '" y="' + (yW - 12) + '" width="24" height="24" rx="3"/>' + (on ? slant(x, yW, 9, d, 'dg-catline') : '');
      out += on ? arrowLine(x, yW + 16, x, yS - 17, 'dg-flow dg-flow--nature', mkN) : '<path class="dg-leader" d="M' + x + ',' + (yW + 16) + ' L' + x + ',' + (yS - 16) + '"/>';
      out += '<circle class="dg-nerve' + (on ? ' dg-nerve--on' : '') + '" cx="' + x + '" cy="' + yS + '" r="13"/>' + slant(x, yS, 6, d, 'dg-nerveline' + (on ? ' dg-nerveline--on' : ''));
      out += on ? arrowLine(x, yS + 16, x, yC - 25, 'dg-flow dg-flow--nature', mkN) : '<path class="dg-leader" d="M' + x + ',' + (yS + 16) + ' L' + (c + (x - c) * 0.55) + ',' + (yC - 21) + '"/>';
    });
    [[64, 1], [152, -1]].forEach(function (c) {
      out += '<circle class="dg-nerve dg-nerve--on" cx="' + c[0] + '" cy="' + yC + '" r="21"/>' + slant(c[0], yC, 9.5, c[1], 'dg-nerveline dg-nerveline--on');
    });
    out += '<path class="dg-flow dg-flow--pull" d="M72,292 L88,314" marker-end="url(#' + mkN + ')"/><path class="dg-flow dg-flow--pull" d="M144,292 L128,314" marker-end="url(#' + mkN + ')"/>' +
      face(108, 358, 0.95, '');
    out += face(264, 66, 0.72, 'dg-catline--thin') + '<rect class="dg-peep dg-peep--frame" x="237" y="38" width="28" height="15" rx="3"/>' +
      '<path class="dg-peepray" d="M237,39 L203,51 M237,52 L203,90"/>' +
      txt(208, 116, '작은 창마다') + txt(208, 136, '세포가 하나씩') +
      txt(208, 184, '단순 세포', 'dg-label--nature') + txt(208, 204, '짧은 선을 찾아요') +
      txt(208, 264, '복합 세포', 'dg-label--nature') + txt(208, 284, '같은 선을 모아요') +
      txt(208, 350, '모양이 돼요') + txt(208, 370, '아직 연구 중', 'dg-label--muted');

    /* 컴퓨터 프로그램: 같은 창 하나를 사진 위로 밀어요 */
    var gx = 352, gy = 46, s = 15, W = 11, H = 6, r, c;
    out += txt(350, 28, '컴퓨터 프로그램', 'dg-label--big dg-label--human');
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) {
      var far = Math.abs(c - 5), kind = far === r - 1 || (r === 5 && c === 10) ? ' dg-px--dark' : far < r - 1 ? ' dg-px--mid' : '';
      out += '<rect class="dg-px' + kind + '" x="' + (gx + c * s) + '" y="' + (gy + r * s) + '" width="' + s + '" height="' + s + '"/>';
    }
    out += '<rect class="dg-peep dg-peep--frame" x="' + (gx + 2 * s) + '" y="' + (gy + 2 * s) + '" width="45" height="45" rx="3"/>' +
      '<rect class="dg-peep dg-peep--next" x="' + (gx + 6 * s) + '" y="' + (gy + 2 * s) + '" width="45" height="45" rx="3"/>' +
      arrowLine(384, 147, 484, 147, 'dg-flow dg-flow--sea', mkS);
    // 선마다 모눈 하나: 창에 그 방향 선이 꽉 찬 자리만 색칠해요
    [[352, 1], [441, -1]].forEach(function (m) {
      var x0 = m[0], d = m[1], mx = x0 + 27, my = 173, k = 5.2;
      out += '<rect class="dg-peep" x="' + x0 + '" y="178" width="22" height="22" rx="3"/>' + slant(x0 + 11, 189, 6, d, 'dg-catline dg-catline--photo');
      for (var i = 0; i < H; i++) for (var j = 0; j < W; j++) {
        var hit = i >= 2 && i <= 4 && j === 5 - d * (i - 1);
        out += '<rect class="dg-px' + (hit ? ' dg-px--hit' : '') + '" x="' + r1(mx + j * k) + '" y="' + r1(my + i * k) + '" width="' + k + '" height="' + k + '"/>';
      }
      out += arrowLine(x0 + 42, 210, x0 + 42, yC - 25, 'dg-flow dg-flow--sea', mkS) +
        '<rect class="dg-nerve dg-nerve--code" x="' + (x0 + 22) + '" y="' + (yC - 20) + '" width="40" height="40" rx="6"/>' + slant(x0 + 42, yC, 9.5, d, 'dg-nerveline dg-nerveline--on');
    });
    out += arrowLine(402, 292, 418, 314, 'dg-flow dg-flow--sea', mkS) + arrowLine(475, 292, 459, 314, 'dg-flow dg-flow--sea', mkS) +
      face(438, 358, 0.95, 'dg-catline--photo') +
      txt(538, 88, '같은 창 하나를') + txt(538, 108, '밀며 봐요') +
      txt(538, 184, '찾은 자리를') + txt(538, 204, '칠해요') +
      txt(538, 264, '가까운 것끼리') + txt(538, 284, '모아요') +
      txt(538, 350, '여러 층 모으면') + txt(538, 370, '‘고양이’', 'dg-label--human');

    var svg = svgBox('catvision', '0 0 660 400', '작은 창으로 짧은 선부터 찾아 모으는 두 가지 방법',
      '왼쪽은 고양이의 뇌예요. 크게 본 고양이 귀의 두 비탈 위에 네모난 작은 창 여섯 개가 있고, 창마다 단순 세포가 하나씩 이어져 있어요. 좋아하는 방향의 선이 창에 들어온 단순 세포 두 개만 켜졌어요. 같은 방향을 찾는 단순 세포가 셋씩 더 큰 복합 세포 하나로 모이고, 거기서 점선이 고양이 얼굴로 이어져요. 오른쪽은 컴퓨터 프로그램이에요. 네모 칸으로 나눈 귀 사진 위로 같은 창 하나를 밀고, 선의 방향마다 찾은 자리를 작은 모눈에 칠해요. 가까운 자리끼리 모으고 여러 층을 거쳐 고양이라는 답에 이르러요.', out);
    return {
      title: '작은 창으로 짧은 선부터 찾기',
      html: svg + pair(
        tag('고양이의 뇌', 'nature') + '창마다 세포가 따로 있어요. 좋아하는 방향의 선이 제 창에 들어온 단순 세포만 켜져요. 귀가 옆으로 조금 옮겨 가면 이웃 단순 세포가 켜지고, 복합 세포는 그대로 켜져 있어요.',
        tag('컴퓨터 프로그램', 'human') + '창 하나를 사진 끝까지 밀며 같은 선을 찾아요. 찾은 자리는 모눈에 칠해요. 찾고 모으는 일을 여러 층 되풀이해 ‘고양이’라는 답에 이르러요.'),
      caption: '세포와 창을 아주 조금만 그렸어요. 진짜 뇌와 프로그램에는 훨씬 많아요. 단순 세포에서 복합 세포로 모이는 길은 허블과 비셀의 짐작을 따라 그렸고, 초록 점선은 아직 다 밝혀지지 않은 단계예요.'
    };
  };

  N.diagrams.tardigrade = function () {
    // 여린 부품 셋: 접힌 리본, 고리, 감긴 실. 젖었을 때와 그물이 붙든 때는 모양과 자리가 같아요
    function parts(cls, x, y, s) {
      function p(list) { return '<path class="' + cls + '" d="' + smooth(list.map(function (q) { return [x + q[0] * s, y + q[1] * s]; })) + '"/>'; }
      return p([[2, 1], [10, -10], [15, 6], [23, -9], [28, 7], [36, -4]]) +
        '<circle class="' + cls + '" cx="' + r1(x - 14 * s) + '" cy="' + r1(y + 25 * s) + '" r="' + r1(10.5 * s) + '"/>' +
        p([[-32, -8], [-21, -2], [-9, -10], [-10, -24], [-23, -27], [-30, -19], [-22, -13], [-16, -18]]);
    }
    // 물이 빠져 움푹움푹 찌그러진 세포: 점들을 부드럽게 이은 닫힌 줄
    function blob(p) {
      var n = p.length, d = 'M' + p[0][0] + ',' + p[0][1], i, a, b, c, e;
      for (i = 0; i < n; i++) {
        a = p[(i + n - 1) % n]; b = p[i]; c = p[(i + 1) % n]; e = p[(i + 2) % n];
        d += ' C' + r1(b[0] + (c[0] - a[0]) / 6) + ',' + r1(b[1] + (c[1] - a[1]) / 6) + ' ' + r1(c[0] - (e[0] - b[0]) / 6) + ',' + r1(c[1] - (e[1] - b[1]) / 6) + ' ' + c[0] + ',' + c[1];
      }
      return '<path class="dg-tg-crumple" d="' + d + ' Z"/>';
    }
    function threads(x, y) {
      return [[8, -30, 20], [27, -21, -35], [-37, 9, 70], [-13, 5, -20], [11, 18, 40], [29, 21, -25], [8, 38, 5], [-2, -14, 80]].map(function (t) {
        return '<path class="dg-tg-thread" transform="translate(' + (x + t[0]) + ' ' + (y + t[1]) + ') rotate(' + t[2] + ')" d="M-7,0 q3.5,-5 7,0 t7,0"/>';
      }).join('');
    }
    function net(x, y, s) {
      var a = [[-48, -22, 0, -34, 48, -20], [-50, -4, 0, -4, 50, -12], [-50, 12, 2, 20, 50, 10], [-44, 32, 0, 32, 46, 28],
        [-34, -44, -44, 0, -30, 44], [-14, -50, 0, 0, -18, 50], [6, -50, 2, 6, 14, 50], [26, -46, 18, 4, 32, 44],
        [-50, -30, 0, 10, 30, 50], [48, -34, 6, 4, -36, 46]];
      return a.map(function (l) {
        l = l.map(function (n, i) { return r1((i % 2 ? y : x) + n * s); });
        return '<path class="dg-tg-net" d="M' + l[0] + ',' + l[1] + ' Q' + l[2] + ',' + l[3] + ' ' + l[4] + ',' + l[5] + '"/>';
      }).join('');
    }
    // 작은 시험관. top은 채운 것의 윗면
    function tube(x, y, fill, top) {
      return '<path class="dg-tg-tube" d="M' + (x - 26) + ',' + (y - 44) + ' V' + (y + 8) + ' L' + (x - 9) + ',' + (y + 45) + ' Q' + x + ',' + (y + 53) + ' ' + (x + 9) + ',' + (y + 45) + ' L' + (x + 26) + ',' + (y + 8) + ' V' + (y - 44) + ' Z"/>' +
        (fill ? '<path class="' + fill + '" d="M' + (x - 24) + ',' + (y + top) + ' V' + (y + 8) + ' L' + (x - 8) + ',' + (y + 43) + ' Q' + x + ',' + (y + 50) + ' ' + (x + 8) + ',' + (y + 43) + ' L' + (x + 24) + ',' + (y + 8) + ' V' + (y + top) + ' Z"/>' : '') +
        '<rect class="dg-tg-tube" x="' + (x - 31) + '" y="' + (y - 52) + '" width="62" height="9" rx="3.5"/>';
    }
    // RNA 한 가닥: 물결 줄 한쪽에 짧은 이가 나란히
    function rna(x, y) {
      var line = [], teeth = '', i;
      function h(n) { return Math.sin(n / 17 * Math.PI) * -5; }
      for (i = -18; i <= 18; i += 4) line.push([x + i, y + h(i)]);
      for (i = -15; i <= 15; i += 6) teeth += 'M' + r1(x + i) + ',' + r1(y + h(i)) + ' v8 ';
      return '<path class="dg-tg-part" d="' + smooth(line) + '"/><path class="dg-tg-tooth" d="' + teeth + '"/>';
    }
    function bits(x, y) {
      return [[-13, 13, 25], [3, 9, -40], [14, 16, 65], [-4, 22, 80], [7, 28, 15], [-3, 38, -30]].map(function (b) {
        return '<path class="dg-tg-part" transform="translate(' + (x + b[0]) + ' ' + (y + b[1]) + ') rotate(' + b[2] + ')" d="M-3.5,0 h7"/>';
      }).join('');
    }
    function dots(x, y) {
      return circles([[-15, -16], [0, -18], [14, -15], [-18, -8], [19, -7], [-13, 17], [1, 19], [14, 15], [-5, 31], [6, 33]].map(function (d) { return [x + d[0], y + d[1]]; }), 'dg-tg-dot', 2.8);
    }
    var y1 = 126, y2 = 310;
    var left =
      txt(165, 27, '물곰의 세포', 'dg-label--nature', 'middle') +
      txt(20, 60, '그물이 없다면', 'dg-label--strong') +
      '<circle class="dg-tg-cell" cx="84" cy="' + y1 + '" r="50"/>' + parts('dg-tg-part', 84, y1, 1) +
      blob([[205, 131], [211, 113], [226, 107], [238, 116], [250, 104], [266, 108], [271, 119], [288, 122], [289, 139], [274, 145], [264, 157], [251, 148], [234, 156], [224, 144], [210, 147]]) +
      '<path class="dg-tg-wrinkle" d="M238,116 q3,5 1,10 M271,119 q-6,1 -8,6 M251,148 q-1,-5 -5,-7 M224,144 q2,-5 -1,-9"/>' +
      '<path class="dg-tg-part" d="' + smooth([[222, 131], [232, 121], [240, 136], [252, 121], [261, 137], [271, 129]]) + '"/>' +
      '<ellipse class="dg-tg-part" cx="248" cy="131" rx="14" ry="5.5" transform="rotate(24 248 131)"/>' +
      '<path class="dg-tg-part" d="' + smooth([[231, 140], [241, 126], [251, 142], [242, 143], [262, 124]]) + '"/>' +
      arrowLine(142, y1, 194, y1, 'dg-flow', 'dg-ar-tardigrade-ink') + txt(167, y1 - 13, '마르면', '', 'middle') +
      txt(84, 199, '여린 부품', 'dg-tg-name', 'middle') + txt(248, 199, '찌그러지고 엉겨요', '', 'middle') +
      '<line class="dg-tg-rule" x1="20" y1="217" x2="310" y2="217"/>' +
      txt(20, 245, '그물이 붙들면', 'dg-label--strong') +
      '<circle class="dg-tg-cell" cx="84" cy="' + y2 + '" r="50"/>' + threads(84, y2) + parts('dg-tg-part', 84, y2, 1) +
      '<clipPath id="dg-tg-clip"><circle cx="248" cy="' + y2 + '" r="39"/></clipPath>' +
      '<circle class="dg-tg-dry" cx="248" cy="' + y2 + '" r="39"/><g clip-path="url(#dg-tg-clip)">' + net(248, y2, 0.8) + '</g>' + parts('dg-tg-halo', 248, y2, 0.78) + parts('dg-tg-part', 248, y2, 0.78) +
      arrowLine(142, y2 - 12, 198, y2 - 12, 'dg-flow', 'dg-ar-tardigrade-ink') + txt(169, y2 - 25, '마르면', '', 'middle') +
      arrowLine(198, y2 + 14, 142, y2 + 14, 'dg-flow dg-flow--nature', 'dg-ar-tardigrade-nature') + txt(169, y2 + 37, '물이 오면', 'dg-label--nature', 'middle') +
      txt(84, 383, '흩어진 단백질', 'dg-label--nature', 'middle') + txt(248, 383, '모양이 남아요', '', 'middle');
    var right =
      txt(495, 27, '시험관 속 RNA', 'dg-label--human', 'middle') +
      txt(350, 60, '그냥 말려 두면', 'dg-label--strong') +
      tube(414, y1, 'dg-water', -24) + rna(414, y1 + 1) +
      tube(578, y1, '') + bits(578, y1) +
      arrowLine(464, y1, 526, y1, 'dg-flow', 'dg-ar-tardigrade-ink') + txt(495, y1 - 13, '넉 달 뒤', '', 'middle') +
      txt(414, 199, 'RNA', 'dg-tg-name', 'middle') + txt(578, 199, '조각나요', '', 'middle') +
      '<line class="dg-tg-rule" x1="350" y1="217" x2="640" y2="217"/>' +
      txt(350, 245, '지켜 주는 물질과 함께 말리면', 'dg-label--strong') +
      tube(414, y2, 'dg-water', -24) + dots(414, y2) + rna(414, y2 + 1) +
      tube(578, y2, 'dg-tg-amber', -9) + rna(578, y2 + 7) +
      arrowLine(464, y2 - 12, 526, y2 - 12, 'dg-flow', 'dg-ar-tardigrade-ink') + txt(495, y2 - 25, '마르면', '', 'middle') +
      arrowLine(526, y2 + 14, 464, y2 + 14, 'dg-flow dg-flow--sea', 'dg-ar-tardigrade-sea') + txt(495, y2 + 37, '물을 넣으면', 'dg-label--human', 'middle') +
      txt(414, 383, '녹아 있는 물질', 'dg-label--pigment', 'middle') + txt(578, 383, '유리처럼 감싸요', '', 'middle');
    var svg = svgBox('tardigrade', '0 0 660 398', '마를 때 여린 부품을 붙드는 물곰의 단백질 그물과, RNA를 감싸는 물질',
      '왼쪽은 물곰의 세포예요. 그물이 없다면, 물이 빠질 때 세포가 찌그러지고 여린 부품들이 서로 엉겨요. 그물이 붙들면, 물속에 흩어져 있던 단백질이 마르면서 그물로 이어져 부품들을 제자리에 붙들어요. 물이 오면 그물이 다시 풀려요. 오른쪽은 작은 시험관 속 RNA예요. 그냥 말려서 넉 달을 두면 RNA가 조각나요. 지켜 주는 물질과 함께 말리면, 그 물질이 유리처럼 RNA를 감싸 모양이 그대로 남아요. 물을 넣으면 다시 녹아 나와요.',
      '<defs>' + marker('dg-ar-tardigrade-ink', 'dg-head') + marker('dg-ar-tardigrade-sea', 'dg-head dg-head--sea') + marker('dg-ar-tardigrade-nature', 'dg-head dg-head--nature') + '</defs>' + left + right + divider(14, 388));
    return {
      title: '물 대신 붙들어 주면, 말라도 모양이 남아요',
      html: svg + pair(
        tag('물곰의 세포', 'nature') + '물이 줄면 흩어져 있던 단백질이 그물로 이어져 여린 부품을 붙들어요. 물이 돌아오면 그물이 풀려요.',
        tag('시험관 속 RNA', 'human') + 'RNA는 잘 조각나는 여린 물질이에요. 지켜 주는 물질과 함께 말리면, 그 물질이 유리처럼 감싸요. 물을 넣으면 다시 쓸 수 있어요.'),
      caption: '실제 세포에는 부품이 훨씬 많아요. 물곰의 몸은 마르면 이 그림보다 훨씬 더 쪼그라들어요. 그물은 단백질만 따로 만들어 보거나 다른 동물의 세포가 만들게 한 실험을 바탕으로 그렸어요. 물곰 몸속에서도 똑같은지는 아직 연구하고 있어요. RNA 쪽은 약품을 만든 회사가 말린 RNA를 50 °C에 넉 달 둔 시험을 그렸어요.'
    };
  };

  /* ---------------------------------------------------------- 남극 물고기 */
  N.diagrams.antarcticfish = function () {
    // 얼음 알갱이의 자리와 기운 각도. 두 쪽이 똑같아요
    var seeds = [[36, 70, 8], [86, 84, 25], [128, 54, 0], [174, 82, 18], [214, 50, 40], [256, 80, 5], [78, 30, 50], [262, 26, 30]];
    // 같은 자리에서 서로 맞닿을 때까지 자란 모양
    var grown = [
      [[7, 7], [15, 7], [65, 60], [54, 97], [7, 97]], [[125, 97], [57, 97], [67, 60], [96, 56]],
      [[121, 7], [168, 7], [169, 36], [132, 97], [128, 97], [98, 55]], [[214, 97], [135, 97], [170, 38], [214, 93]],
      [[170, 7], [221, 7], [243, 51], [215, 91], [171, 36]], [[283, 57], [283, 97], [217, 97], [216, 93], [245, 53]],
      [[18, 7], [118, 7], [96, 54], [66, 58]], [[224, 7], [283, 7], [283, 54], [245, 50]]
    ];
    function hex(cx, cy, r, turn) {
      var p = [];
      for (var a = 0; a < 6; a++) p.push([cx + r * Math.cos((a * 60 + turn) * Math.PI / 180), cy + r * Math.sin((a * 60 + turn) * Math.PI / 180)]);
      return p;
    }
    function poly(p, cls) { return '<path class="' + cls + '" d="M' + p.map(pt).join(' L') + ' Z"/>'; }
    // 물에 뜬 얼음 알갱이. 단백질은 여섯 옆면에 앉아요
    function crystals(x0, y0, guarded) {
      return '<rect class="dg-pool" x="' + x0 + '" y="' + y0 + '" width="290" height="104" rx="8"/>' + seeds.map(function (s) {
        var cx = x0 + s[0], cy = y0 + s[1];
        return poly(hex(cx, cy, 12, s[2]), 'dg-crystal') +
          (guarded ? circles(hex(cx, cy, 11, s[2] + 30).map(function (q) { return [r1(q[0]), r1(q[1])]; }), 'dg-iceprot', 3.6) : '');
      }).join('');
    }
    // 얼음 겉을 크게 본 동그라미. 아래가 얼음, 위가 물이에요
    function lens(id, x0, guarded) {
      var cx = x0 + 66, cy = 211, r = 55, y = cy + 9, front = 'M' + (cx - 84) + ',' + y, more = '';
      if (guarded) {
        // 단백질 사이의 얼음만 물 쪽으로 볼록하게 나와요
        [-28, 28, 84].forEach(function (d) { front += ' A32,32 0 0,1 ' + (cx + d) + ',' + y; });
        more = circles([[cx - 28, y - 5], [cx + 28, y - 5]], 'dg-iceprot', 8.5);
      } else {
        front += ' H' + (cx + 84);
        [-26, 0, 26].forEach(function (d) { more += arrowLine(cx + d, y - 5, cx + d, y - 23, 'dg-flow', 'dg-ar-antarcticfish-up'); });
      }
      return '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>' +
        '<path class="dg-leader" d="M' + (x0 + 22) + ',114 L' + (cx - 52) + ',' + (cy - 20) + ' M' + (x0 + 50) + ',114 L' + (cx + 34) + ',' + (cy - 44) + '"/>' +
        '<circle class="dg-icelook" cx="' + (x0 + 36) + '" cy="106" r="17"/>' +
        '<g clip-path="url(#' + id + ')"><rect class="dg-pool" x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '"/>' +
        '<path class="dg-icefront" d="' + front + ' V' + (cy + 70) + ' H' + (cx - 84) + ' Z"/></g>' + more +
        '<circle class="dg-icelens" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
        txt(cx, cy - 28, '물', 'dg-label--muted', 'middle') + txt(cx, cy + 37, '얼음', 'dg-label--muted', 'middle');
    }
    function down(x0) { return arrowLine(x0 + 200, 246, x0 + 200, 268, 'dg-flow', 'dg-ar-antarcticfish-down'); }
    var L = 20, R = 350;
    var left = txt(L, 24, '단백질이 없는 피라면', 'dg-label--big') + crystals(L, 36, false) +
      txt(L + 170, 57, '얼음 알갱이', '', 'middle') + '<path class="dg-leader" d="M' + (L + 160) + ',62 L' + (L + 140) + ',80"/>' +
      lens('dg-cl-antarcticfish-1', L, false) + txt(L + 138, 200, '물이 계속 붙어', '') + txt(L + 138, 222, '얼음이 자라요', '') + down(L) +
      '<rect class="dg-pool" x="' + L + '" y="276" width="290" height="104" rx="8"/>' +
      grown.map(function (g) { return poly(g.map(function (q) { return [L + q[0], 276 + q[1]]; }), 'dg-crystal'); }).join('') +
      seeds.map(function (s) { return poly(hex(L + s[0], 276 + s[1], 12, s[2]), 'dg-iceseed'); }).join('');
    var right = txt(R, 24, '남극 물고기의 피', 'dg-label--big dg-label--nature') + crystals(R, 36, true) +
      txt(R + 170, 57, '단백질', 'dg-label--nature', 'middle') + '<path class="dg-leader" d="M' + (R + 160) + ',62 L' + (R + 141) + ',82"/>' +
      lens('dg-cl-antarcticfish-2', R, true) + txt(R + 138, 200, '볼록하게 휘어서', '') + txt(R + 138, 222, '더 자라기 어려워요', '') + down(R) + crystals(R, 276, true);
    return {
      title: '얼음을 없애지 않고, 자라지 못하게',
      html: svgBox('antarcticfish', '0 0 660 390', '단백질이 없는 피와 남극 물고기의 피에서 얼음 알갱이가 달라지는 모습',
        '왼쪽은 단백질이 없는 피예요. 얼음 겉에 물이 계속 붙어, 작은 얼음 알갱이들이 서로 맞닿을 때까지 자라요. 오른쪽은 남극 물고기의 피예요. 얼음 알갱이의 옆면마다 초록색 단백질이 앉아 있어요. 단백질 사이의 얼음이 볼록하게 휘어서 더 자라지 못하고, 알갱이는 작은 채로 남아요.',
        '<defs>' + marker('dg-ar-antarcticfish-up', 'dg-head') + marker('dg-ar-antarcticfish-down', 'dg-head') + '</defs>' + left + right + divider(12, 380)) +
        pair(tag('단백질이 없는 피라면') + '얼음 알갱이가 서로 맞닿을 때까지 자라요. 그러면 온몸이 얼어 버려요.',
          tag('남극 물고기의 피', 'nature') + '단백질이 얼음 알갱이에 앉아요. 얼음은 그대로 있지만 작은 채로 남고, 피는 얼지 않고 계속 흘러요.'),
      caption: '피에서 물과 얼음, 단백질만 그렸어요. 동그라미는 얼음 겉을 크게 본 모습이에요. 점선 육각형은 처음 크기예요. 단백질은 알아보기 쉽게 크고 적게 그렸어요. 진짜 단백질은 얼음 알갱이보다 훨씬 작고, 수가 아주 많아요.'
    };
  };

  /* ---------------------------------------------------------- 전기가오리 */
  N.diagrams.electricray = function () {
    // + 와 − 표시. 글자 대신 선으로 그려 어디서나 또렷해요.
    function sign(x, y, plus) {
      return '<circle class="dg-pole" cx="' + x + '" cy="' + y + '" r="7.5"/>' +
        '<path class="dg-poleline" d="M' + (x - 4) + ',' + y + ' h8' + (plus ? ' M' + x + ',' + (y - 4) + ' v8' : '') + '"/>';
    }
    // 노란 칸: 한 칸이 전지 하나의 전압이에요. 위로 갈수록 한 칸씩 늘어요.
    function steps(x, y, n, s, cls) {
      var out = '', i;
      for (i = 0; i < n; i++) out += '<rect class="dg-contact" x="' + r1(x + i * 10.5) + '" y="' + (y - 7) + '" width="10.5" height="14"/>';
      return out + txt(r1(x + n * 10.5 + 7), y + 5, s, cls);
    }
    var ray = '', pile = '', i, yb;
    var low = ['0.06 V', '0.12 V', '0.18 V', '0.24 V', '0.30 V'], high = ['0.8 V', '1.6 V', '2.4 V', '3.2 V', '4.0 V'];
    for (i = 0; i < 5; i++) {
      yb = 326 - i * 42; // 아래에서 위로 쌓아요
      ray += '<rect class="dg-raycell" x="112" y="' + (yb - 32) + '" width="88" height="22" rx="7"/>' +
        sign(156, yb - 32, true) + sign(156, yb - 10, false) + steps(210, yb - 21, i + 1, low[i], 'dg-label--nature');
      pile += '<rect class="dg-zinc" x="424" y="' + (yb - 16) + '" width="88" height="16" rx="2"/>' +
        '<rect class="dg-wetpaper" x="426" y="' + (yb - 26) + '" width="84" height="10"/>' +
        '<rect class="dg-copper" x="424" y="' + (yb - 42) + '" width="88" height="16" rx="2"/>' +
        sign(468, yb - 34, true) + sign(468, yb - 8, false) + steps(522, yb - 21, i + 1, high[i], 'dg-label--human');
    }
    // 위에서 본 가오리: 둥근 몸, 작은 배지느러미, 짧은 꼬리. 머리 양옆의 진한 곳이 전기 기관이에요.
    var body = '<path class="dg-raybody" d="M53,268 L45,287 Q56,293 67,287 L59,268 Z"/>' +
      '<path class="dg-raybody" d="M47,232 Q50,260 53,272 L59,272 Q62,260 65,232 Z"/>' +
      '<path class="dg-raybody" d="M41,212 Q31,236 45,240 L67,240 Q81,236 71,212 Z"/>' +
      '<ellipse class="dg-raybody" cx="56" cy="190" rx="36" ry="33"/>' +
      '<ellipse class="dg-rayorgan" cx="35" cy="190" rx="9" ry="18" transform="rotate(10 35 190)"/>' +
      '<ellipse class="dg-rayorgan" cx="77" cy="190" rx="9" ry="18" transform="rotate(-10 77 190)"/>' +
      '<circle class="dg-eye" cx="51" cy="171" r="2.2"/><circle class="dg-eye" cx="61" cy="171" r="2.2"/>' +
      '<path class="dg-rayfin" d="M56,246 v8 M56,260 v6"/>';
    var svg = svgBox('electricray', '0 0 660 360', '전기가오리의 세포 기둥과 볼타 전지',
      '왼쪽은 전기가오리예요. 위에서 본 몸의 머리 양옆에 전기 기관이 있고, 그 속의 세포 기둥 하나를 옆에서 크게 그렸어요. 납작한 세포가 층층이 포개져 있고, 세포마다 등 쪽이 플러스, 배 쪽이 마이너스예요. 배 쪽에서부터 0.06 V, 0.12 V, 0.18 V로 전압이 더해지고, 1,000개쯤 쌓으면 약 60 V가 돼요. 오른쪽은 볼타 전지예요. 아연, 젖은 종이, 구리가 한 층이고, 다섯 층을 쌓았어요. 전압은 0.8 V부터 4 V까지 더해져요.',
      txt(20, 30, '전기가오리', 'dg-label--big') + txt(350, 30, '볼타 전지', 'dg-label--big') +
      body + '<path class="dg-leader" d="M80,186 L110,118 M80,194 L110,314"/><circle class="dg-contact" cx="77" cy="190" r="5"/>' + ray +
      '<circle class="dg-eye" cx="156" cy="96" r="2"/><circle class="dg-eye" cx="156" cy="103" r="2"/><circle class="dg-eye" cx="156" cy="110" r="2"/>' +
      txt(112, 60, '1,000개쯤 쌓으면 약 60 V', 'dg-label--strong') + txt(156, 86, '등 쪽', 'dg-label--muted', 'middle') + txt(156, 345, '배 쪽', 'dg-label--muted', 'middle') +
      pile + txt(424, 100, '다섯 층을 쌓으면 약 4 V', 'dg-label--strong') +
      '<path class="dg-leader" d="M382,278 L422,291 M412,305 L424,305 M382,332 L422,319"/>' +
      txt(350, 283, '구리') + txt(350, 310, '젖은 종이') + txt(350, 337, '아연') +
      divider(14, 350));
    return {
      title: '작은 전지를 쌓아 전압을 더해요',
      html: svg + pair(
        tag('전기가오리', 'nature') + '납작한 세포 하나가 약 0.06 V를 내요. 모두 등 쪽이 +, 배 쪽이 −라서, 층층이 쌓이면 노란 칸처럼 전압이 하나씩 더해져요.',
        tag('볼타 전지', 'human') + '아연, 젖은 종이, 구리 한 층이 작은 전지예요. 늘 같은 순서로 쌓아야 전압이 층층이 더해져요.'),
      caption: '전기가오리는 위에서, 세포 기둥과 볼타 전지는 옆에서 본 모습이에요. 전기를 내는 순간을 그렸어요. 진짜 세포는 종이보다 얇아요. 노란 칸은 크기가 같지만, 전기가오리 쪽은 한 칸이 0.06 V, 볼타 전지 쪽은 0.8 V예요. 가오리의 숫자는 대서양에 사는 큰 종의 값이고, 볼타 전지의 숫자는 요즘 동전과 아연을 입힌 쇠고리로 잰 값이에요.'
    };
  };

  /* ---------------------------------------------------------- 나뭇잎 */
  N.diagrams.leaf = function () {
    var mk = 'dg-ar-leaf';
    // 전자: 두 그림에서 똑같은 노란 점. 지나간 자리는 흐리게
    function e(x, y, faint) {
      return '<circle class="dg-contact' + (faint ? ' dg-faint' : '') + '" cx="' + x + '" cy="' + y + '" r="6.5"/>';
    }
    // 점 a에서 점 b로 건네는 짧은 화살표
    function hop(a, b, from, to) {
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
      return arrowLine(r1(a[0] + ux * from), r1(a[1] + uy * from), r1(b[0] - ux * to), r1(b[1] - uy * to), 'dg-flow', mk);
    }
    // 두 그림이 함께 쓰는 부분. 자리도 색도 같아서 같은 세 걸음이 보여요. x는 반쪽 그림이 시작하는 자리
    function steps(x, title, pigment, takers, source) {
      var line = [[119, 171], [161, 157], [203, 143], [245, 129]].map(function (p) { return [x + p[0], p[1]]; });
      var jump = [x + 84, 131], out = '';
      out += txt(x + 20, 30, title, 'dg-label--big') + e(x + 262, 25) + txt(x + 274, 30, '전자');
      // 1 빛
      out += '<circle class="dg-sun" cx="' + (x + 36) + '" cy="62" r="10"/>';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        out += '<path class="dg-sunray" d="M' + pt([x + 36 + 14 * Math.cos(a), 62 + 14 * Math.sin(a)]) + ' L' + pt([x + 36 + 18 * Math.cos(a), 62 + 18 * Math.sin(a)]) + '"/>';
      }
      out += arrowLine(x + 45, 88, x + 57, 152, 'dg-ray', mk + '-sun') + txt(x + 66, 67, '1 빛을 받아요', 'dg-label--strong');
      // 2 넘기기
      out += circles(line, 'dg-crystal', 22) +
        '<circle class="dg-surface" cx="' + (x + 72) + '" cy="182" r="26"/>' + txt(x + 72, 186, pigment, '', 'middle');
      out += arrowLine(x + 76, 155, x + 81, 141, 'dg-flow', mk) + hop(jump, line[0], 9, 13) + e(jump[0], jump[1]);
      line.forEach(function (p, n) { out += e(p[0], p[1], true) + (n < 3 ? hop(p, line[n + 1], 9, 13) : ''); });
      out += txt(x + 186, 193, '2 얼른 넘겨요', 'dg-label--strong') + txt(x + 186, 213, takers, 'dg-label--muted');
      // 3 빈자리
      out += '<circle class="dg-lf-hole" cx="' + (x + 72) + '" cy="203" r="6.5"/>' +
        arrowLine(x + 72, 274, x + 72, 215, 'dg-flow', mk) + e(x + 72, 246) +
        txt(x + 90, 251, '3 빈자리를 채워요', 'dg-label--strong') + txt(x + 90, 294, source, 'dg-label--muted');
      return out;
    }
    var leaf = '<rect class="dg-lf-membrane" x="20" y="107" width="290" height="115"/>' +
      '<rect class="dg-pool" x="20" y="222" width="290" height="90"/>' +
      steps(0, '나뭇잎', '엽록소', '받아 넘기는 분자들', '물') +
      txt(101, 126, '엽록체 속 막', 'dg-label--muted') +
      '<path class="dg-water" d="M72,276 C78,284 80,288 80,292 A8,8 0 1,1 64,292 C64,288 66,284 72,276 Z"/>' +
      arrowLine(110, 289, 204, 289, 'dg-flow dg-flow--light', mk + '-light') +
      circles([[228, 268], [246, 256], [262, 270]], 'dg-lf-bubble', 6) + txt(216, 296, '산소가 남아요') +
      arrowLine(247, 120, 254, 95, 'dg-flow', mk) + txt(308, 85, '양분 만들기', 'dg-label--nature', 'end');
    var glow = '';
    [-160, -125, -90, -55, -20].forEach(function (d) {
      var a = d * Math.PI / 180;
      glow += '<path class="dg-sunray" d="M' + pt([600 + 17 * Math.cos(a), 68 + 17 * Math.sin(a)]) + ' L' + pt([600 + 22 * Math.cos(a), 68 + 22 * Math.sin(a)]) + '"/>';
    });
    var cell = '<rect class="dg-pool" x="350" y="107" width="268" height="197"/>' +
      steps(330, '색소 태양전지', '염료', '하얀 알갱이들', '전해질') +
      '<rect class="dg-window" x="350" y="99" width="268" height="8"/><rect class="dg-window" x="350" y="304" width="268" height="8"/>' +
      '<path class="dg-flow dg-flow--sea" d="M577,120 V103 H600 V90" marker-end="url(#' + mk + '-sea)"/>' +
      '<path class="dg-flow dg-flow--sea" d="M608,84 H636 V308 H414" marker-end="url(#' + mk + '-sea)"/>' +
      '<rect class="dg-steel" x="594" y="79" width="12" height="7"/><circle class="dg-btn" cx="600" cy="68" r="12"/>' + glow +
      txt(570, 73, '전등', 'dg-label--human', 'end') + e(636, 196) +
      '<circle class="dg-water" cx="402" cy="296" r="8"/>' + txt(612, 286, '한 바퀴 돌아와요', '', 'end');
    var svg = svgBox('leaf', '0 0 660 322', '나뭇잎과 색소 태양전지가 함께 걷는 세 걸음',
      '왼쪽은 나뭇잎 엽록체 속의 막이에요. 햇빛이 엽록소에 닿으면 전자가 튀어 오르고, 옆에 줄지어 있는 분자들이 전자를 차례로 넘겨 양분 만들기로 보내요. 엽록소의 빈자리는 아래쪽 물에서 온 전자가 채우고, 산소가 남아요. 오른쪽은 색소 태양전지예요. 빛이 염료에 닿으면 전자가 튀어 오르고, 맞붙은 하얀 알갱이들이 전자를 유리판으로 넘겨요. 전자는 전선을 따라 전등을 켜고 아래 유리판으로 돌아와요. 염료의 빈자리는 전해질이 나른 전자가 채워요.',
      '<defs>' + marker(mk, 'dg-head') + marker(mk + '-sun', 'dg-head--sun') + marker(mk + '-sea', 'dg-head--sea') + marker(mk + '-light', 'dg-head') + '</defs>' +
      leaf + cell + divider(14, 312));
    return {
      title: '나뭇잎과 색소 태양전지는 같은 세 걸음을 걸어요',
      html: svg + pair(
        tag('나뭇잎', 'nature') + '엽록소에서 전자가 튀어 오르면 옆 분자들이 얼른 받아 넘겨요. 빈자리는 물에서 온 전자가 채워요. 넘긴 전자의 에너지는 양분을 만드는 데 써요.',
        tag('색소 태양전지', 'human') + '염료(물들이는 색소)에서 전자가 튀어 오르면 하얀 이산화타이타늄 알갱이들이 받아 전선으로 보내요. 전자는 전등을 켜고 돌아와요. 빈자리는 전해질이 채워요.'),
      caption: '같은 일을 하는 것끼리 같은 색으로 그렸어요. 크기와 거리는 실제와 달라요. 전자가 위로 올라가게 그렸지만, 넘겨질 때마다 에너지가 늘어나는 것은 아니에요. 잎에서 빛을 받아 엽록소에 에너지를 보내는 색소 수백 개는 그리지 않았어요. 실제 잎에서는 넘기는 분자도 더 많고, 가는 길에 빛을 한 번 더 받아요. 실제 전지에는 알갱이가 훨씬 많고, 염료의 색도 여러 가지예요.'
    };
  };

  /* ------------------------------------------------------------ 나방 눈 */
  N.diagrams.motheye = function () {
    // 크기 비율은 실제에 가까워요. 5 nm를 1로 그려서 돌기 높이 250 nm = 50, 간격 약 200 nm = 41.4, 빛 물결 하나 550 nm = 110
    var IN = 35 * Math.PI / 180, WAVE = 110, GLASS = 1.52, TOP = 165, FOOT = 215, FLAT = 190, END = 282;
    // 매끈하면 한 자리에서 갑자기, 돌기가 있으면 끝에서 밑동까지 서서히 공기(1)가 눈(1.52)으로 바뀌어요
    function sudden(y) { return y < FLAT ? 1 : GLASS; }
    function gradual(y) { return 1 + (GLASS - 1) * Math.max(0, Math.min(1, (y - TOP) / (FOOT - TOP))); }
    // 빛이 지나는 길을 조금씩 이어 가요. 눈 쪽으로 갈수록 물결이 짧아지고 길이 아래로 꺾여요
    function light(x, y0, y1, index) {
      var list = [], along = 0, phase = 0, step = 0.5;
      for (var y = y0; y <= y1; y += step) {
        var n = index(y), a = Math.asin(Math.sin(IN) / n), ds = step / Math.cos(a);
        list.push({ x: x, y: y, a: a, s: along, p: phase });
        x += Math.tan(a) * step; along += ds; phase += 2 * Math.PI * n * ds / WAVE;
      }
      return list;
    }
    // 길을 따라 물결을 그려요. 끝에서는 물결을 재워서 화살표가 길 방향을 가리켜요
    function wave(list, amp, up) {
      var all = list[list.length - 1].s;
      return list.filter(function (_, i) { return i % 4 === 0 || i === list.length - 1; }).map(function (q, i) {
        var rest = Math.max(0, Math.min(1, (all - q.s - 10) / 26)), h = amp * rest * rest * (3 - 2 * rest) * Math.sin(q.p);
        return (i ? 'L' : 'M') + pt([q.x + Math.cos(q.a) * h, up ? 2 * FLAT - q.y + Math.sin(q.a) * h : q.y - Math.sin(q.a) * h]);
      }).join(' ');
    }
    function draw(d, cls) {
      return '<path class="dg-me-halo" d="' + d + '"/><path class="dg-ray ' + cls + '" d="' + d + '" marker-end="url(#dg-ar-motheye-ray)"/>';
    }
    var into = light(62, 58, END, sudden), hit = into.filter(function (q) { return q.y <= FLAT; }).pop();
    var back = light(hit.x + 5, FLAT + 7, FLAT + 92, function () { return 1; });
    var soft = light(392, 58, END, gradual);
    var bumps = '', n = 7, w = 290 / n;
    for (var i = 0; i < n; i++) bumps += (i ? ' ' : 'M350,' + FOOT + ' ') + 'Q' + pt([350 + w * (i + 0.5), 2 * TOP - FOOT]) + ' ' + pt([350 + w * (i + 1), FOOT]);
    // 돌기 위 공기에 눕혀 놓은 빛 물결 하나. 공기 속 길이(WAVE) 그대로라서 돌기 두세 개와 견줄 수 있어요
    var one = 'M522,142';
    for (var k = 1; k <= 22; k++) one += ' L' + pt([522 + WAVE * k / 22, 142 - 9 * Math.sin(2 * Math.PI * k / 22)]);
    var body = '<defs>' + marker('dg-ar-motheye-ray', 'dg-head dg-head--sun') +
      '<linearGradient id="dg-motheye-soft" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#EEF4F6"/><stop offset="1" stop-color="#8DB58F"/></linearGradient></defs>' +
      '<rect class="dg-insetbg" x="20" y="44" width="290" height="' + (FLAT - 44) + '"/><rect class="dg-surface" x="20" y="' + FLAT + '" width="290" height="' + (300 - FLAT) + '"/>' +
      '<rect class="dg-insetbg" x="350" y="44" width="290" height="' + (TOP - 43) + '"/><rect x="350" y="' + TOP + '" width="290" height="50" fill="url(#dg-motheye-soft)"/><rect class="dg-surface" x="350" y="' + (FOOT - 1) + '" width="290" height="' + (301 - FOOT) + '"/>' +
      '<path class="dg-me-bump" d="' + bumps + '"/>' +
      draw(wave(back, 3.5, true), 'dg-me-weak') + draw(wave(into, 9), 'dg-me-light') + draw(wave(soft, 9), 'dg-me-light') +
      txt(20, 28, '매끈한 눈이라면', 'dg-label--strong') + txt(350, 28, '돌기로 덮인 나방 눈', 'dg-label--nature') +
      txt(32, 78, '빛', 'dg-label--strong') + txt(362, 78, '빛', 'dg-label--strong') +
      txt(32, 178, '공기') + txt(32, 288, '눈') + txt(362, 153, '공기') + txt(362, 288, '눈') +
      txt(302, 84, '조금 튕겨요', null, 'end') + txt(302, 178, '갑자기 바뀌어요', 'dg-label--strong', 'end') +
      txt(632, 84, '거의 안 튕겨요', null, 'end') + txt(632, 238, '서서히 바뀌어요', 'dg-label--strong', 'end') +
      '<path class="dg-bracket" d="M522,128 V162 M632,128 V162"/><path class="dg-ray dg-me-light" d="' + one + '"/>' + txt(577, 119, '빛 물결 하나', null, 'middle') +
      divider(14, 300);
    return {
      title: '빛은 갑자기 바뀌는 곳에서 튕겨요',
      html: svgBox('motheye', '0 0 660 310', '매끈한 눈과 돌기로 덮인 나방 눈에 빛이 닿는 모습',
        '왼쪽은 매끈한 눈이에요. 공기와 눈의 경계가 또렷하고, 물결선으로 그린 빛이 그 자리에서 조금 튕겨 나와요. 오른쪽은 작은 돌기로 덮인 나방 눈이에요. 돌기 끝에서 밑동까지 색이 서서히 짙어지고, 빛은 부드럽게 휘며 거의 다 눈 안으로 들어가요. 돌기 위에 눕혀 놓은 빛 물결 하나는 돌기 두세 개를 나란히 놓은 만큼 길어요.',
        body) + pair(
        tag('매끈하면') + '공기에서 눈으로 갑자기 바뀌어요. 바로 그 자리에서 빛 일부가 튕겨요.',
        tag('돌기가 있으면', 'nature') + '아래로 갈수록 공기가 줄고 눈이 늘어요. 또렷한 경계가 없어서 빛이 거의 다 들어가요.'),
      caption: '돌기와 빛 물결의 크기 비율은 실제에 가깝게 그렸어요. 빛 물결 하나는 돌기 두세 개를 나란히 놓은 만큼 길어요. 튕기는 빛만 잘 보이게 키웠어요. 원래는 100 가운데 4쯤이에요.'
    };
  };

  /* ---------------------------------------------------------- 바닷가재 눈 */
  // 각도는 눈으로 맞추지 않고 계산해요.
  // 가운데가 C이고 겉면의 반지름이 R인 공에 거울 벽이 바큇살처럼 서 있어요. 빛 다발의 축에서 d도 벌어진 벽을
  // C에서 R × cos d만큼 떨어진 곳에서 만나면, 빛이 벽과 이루는 각은 들어올 때도 나갈 때도 d예요.
  // 튕긴 빛은 축 위에서 C에서 R / 2만큼 떨어진 점을 지나요. 그래서 이웃한 두 벽에서 한 번씩 튕긴 빛은 반지름이 절반인 둥근 면에 모여요.
  N.diagrams.lobstereye = function () {
    var RAD = Math.PI / 180;
    // C에서 rho만큼 떨어진 점. a는 똑바로 위에서 시계 방향으로 잰 각도(도)
    function at(C, rho, a) { return [C[0] + rho * Math.sin(a * RAD), C[1] - rho * Math.cos(a * RAD)]; }
    function line(p, q, cls, mk) {
      return '<path class="' + cls + '" d="M' + pt(p) + ' L' + pt(q) + '"' + (mk ? ' marker-end="url(#' + mk + ')"' : '') + '/>';
    }
    function dot(p, r) { return '<circle class="dg-contact" cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="' + r + '"/>'; }
    // 대롱이 박힌 두꺼운 껍질
    function shell(C, R, L, a, cls) {
      var big = 2 * a > 180 ? 1 : 0, q = R - L;
      return '<path class="' + cls + '" d="M' + pt(at(C, R, -a)) + ' A' + R + ',' + R + ' 0 ' + big + ',1 ' + pt(at(C, R, a)) +
        ' L' + pt(at(C, q, a)) + ' A' + r1(q) + ',' + r1(q) + ' 0 ' + big + ',0 ' + pt(at(C, q, -a)) + ' Z"/>';
    }
    // 바큇살처럼 선 거울 벽
    function walls(C, R, L, step, n, cls) {
      var s = '';
      for (var i = -n; i < n; i++) s += line(at(C, R, (i + 0.5) * step), at(C, R - L, (i + 0.5) * step), cls);
      return s;
    }
    // a쪽에서 온 빛 다발. ds는 부딪히는 벽들의 각도, far는 빛이 보이기 시작하는 거리.
    // 한 점에 모이는 빛만 그려요. 벽에 닿지 않고 지나가는 빛(d가 0에 가까운 빛)은 그리지 않아요
    function beam(C, R, a, ds, far, cls, mk) {
      var F = at(C, R / 2, a), ux = Math.sin(a * RAD), uy = Math.cos(a * RAD), s = '', hits = '';
      ds.forEach(function (d) {
        var c = Math.cos(d * RAD), H = at(C, R * c, a + d), up = far - R * c * c;
        var from = [H[0] + up * ux, H[1] - up * uy], mid = [from[0] - 22 * ux, from[1] + 22 * uy];
        s += line(from, mid, cls, mk) + '<path class="' + cls + '" d="M' + pt(mid) + ' L' + pt(H) + ' L' + pt(F) + '"/>';
        hits += dot(H, 3);
      });
      return s + hits + dot(F, 6);
    }
    function lead(p, q) { return line(p, q, 'dg-leader'); }

    // ---- 눈
    var A = [165, 216], RA = 106, LA = 33;
    var eye = '<path class="dg-bone" d="M128,306 C132,318 134,326 134,340 L196,340 C196,326 198,318 202,306 Z"/>' +
      '<circle class="dg-bone" cx="165" cy="216" r="106"/><circle class="dg-air" cx="165" cy="216" r="73"/>' +
      shell(A, RA, LA, 105, 'dg-pc-cell') + walls(A, RA, LA, 10, 11, 'dg-vein dg-vein--3') +
      '<path class="dg-rim" d="' + arcPath(165, 216, RA / 2, -172, -8) + '"/>' +
      beam(A, RA, -30, [-25, -15, 15, 25], RA + 42, 'dg-ray', 'dg-ar-lobstereye-a') +
      beam(A, RA, 30, [-25, -15, 15, 25], RA + 42, 'dg-ir', 'dg-ar-lobstereye-b') +
      txt(165, 232, '빛을 느끼는 면', '', 'middle') +
      txt(165, 268, '거울 벽', 'dg-label--nature', 'middle') +
      lead([138, 262], at(A, RA - LA + 4, -95)) + lead([192, 262], at(A, RA - LA + 4, 95));

    // ---- 엑스선 망원경
    var B = [495, 364], RB = 250, LB = 66;
    var i0 = at(B, RB - LB, -32.5), i1 = at(B, RB - LB, 32.5);
    var scope = '<path class="dg-steel" d="M' + pt(i0) + ' L432,292 L558,292 L' + pt(i1) + ' Z"/>' +
      shell(B, RB, LB, 32.5, 'dg-window') + walls(B, RB, LB, 5, 7, 'dg-bracket') +
      '<path class="dg-chord" d="' + arcPath(495, 364, RB / 2, -90 - 25, -90 + 25) + '"/>' +
      beam(B, RB, -15, [-12.5, -7.5, 7.5, 12.5], RB + 40, 'dg-beam', 'dg-ar-lobstereye-c') +
      beam(B, RB, 15, [-12.5, -7.5, 7.5, 12.5], RB + 40, 'dg-refl--blue dg-flow', 'dg-ar-lobstereye-d') +
      txt(495, 279, '엑스선을 느끼는 면', '', 'middle') +
      txt(350, 292, '네모 구멍을', 'dg-label--human') + txt(350, 311, '뚫은 유리판', 'dg-label--human') +
      lead([370, 275], [376, 188]);

    // ---- 대롱 하나를 입구에서 들여다본 모습. 이웃한 두 벽에서 한 번씩 튕겨요
    var x = 36, y = 388, w = 84;
    var p0 = [x + 0.12 * w, y + 0.74 * w], p1 = [x + w, y + 0.25 * w];
    var k = (p0[1] - p1[1]) / (p1[0] - p0[0]);                      // 첫 길의 기울기
    var p2 = [p1[0] - 0.25 * w / k, y], p3 = [x + 0.06 * w, 0];      // 벽에 부딪히면 그 벽과 직각인 방향만 뒤집혀요
    p3[1] = y + (p2[0] - p3[0]) * k;
    var mouth = '<rect class="dg-pc-cell" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>' +
      '<path class="dg-ray" d="M' + pt(p0) + ' L' + pt(p1) + ' L' + pt(p2) + ' L' + pt(p3) + '" marker-end="url(#dg-ar-lobstereye-a)"/>' +
      dot(p1, 4) + dot(p2, 4) +
      txt(20, 372, '입구에서 본 대롱 하나', 'dg-label--strong') +
      txt(138, 404, '두 벽에서 튕기면') + txt(138, 425, '옆으로 가던 방향만') + txt(138, 446, '뒤집히고, 안쪽으로는') + txt(138, 467, '계속 들어가요');

    // ---- 엑스선과 거울: 똑바로 만나면 속으로 파고들고, 스치면 튕겨요
    var graze = '<rect class="dg-window" x="358" y="426" width="276" height="30"/>' +
      '<path class="dg-beam" d="M388,384 L388,446" marker-end="url(#dg-ar-lobstereye-c)"/>' +
      '<path class="dg-beam" d="M462,410 L548,426 L634,410" marker-end="url(#dg-ar-lobstereye-c)"/>' + dot([548, 426], 4) +
      txt(350, 372, '엑스선과 거울', 'dg-label--strong') +
      txt(358, 476, '똑바로 만나면 파고들어요') + txt(548, 398, '스치면 튕겨요', '', 'middle');

    var svg = svgBox('lobstereye', '0 0 660 484', '거울 대롱이 빛을 한 점에 모으는 모습',
      '왼쪽은 새우와 바닷가재의 눈이에요. 둥근 눈의 겉에 거울 벽을 가진 대롱이 바큇살처럼 서 있어요. 한쪽에서 온 빛 가운데 이웃한 두 벽에서 한 번씩 튕긴 빛이 한 점에 모이고, 다른 쪽에서 온 빛은 다른 점에 모여요. 그 아래에는 대롱 하나를 입구에서 본 네모가 있어요. 빛이 이웃한 두 벽에서 한 번씩 튕기면, 옆으로 가던 방향만 뒤집히고 안쪽으로는 계속 들어가요. 오른쪽은 엑스선 망원경이에요. 둥글게 휜 유리판의 네모 구멍 벽에서 엑스선이 튕겨, 온 쪽에 따라 다른 점에 모여요. 그 아래에는 거울이 있어요. 똑바로 만난 엑스선은 거울 속으로 파고들고, 얕게 스친 엑스선은 튕겨요.',
      '<defs>' + marker('dg-ar-lobstereye-a', 'dg-head--sun') + marker('dg-ar-lobstereye-b', 'dg-head--warm') +
      marker('dg-ar-lobstereye-c', 'dg-head--sea') + marker('dg-ar-lobstereye-d', 'dg-head--blue') + '</defs>' +
      eye + mouth + scope + graze +
      txt(20, 30, '새우와 바닷가재의 눈', 'dg-label--big') + txt(350, 30, '엑스선 망원경', 'dg-label--big') +
      txt(76, 56, '한쪽에서 온 빛', 'dg-label--muted', 'middle') + txt(252, 56, '다른 쪽에서 온 빛', 'dg-label--muted', 'middle') +
      txt(418, 56, '한쪽 하늘의 엑스선', 'dg-label--muted', 'middle') + txt(572, 56, '다른 쪽 하늘의 엑스선', 'dg-label--muted', 'middle') +
      divider(14, 474));
    return {
      title: '거울 대롱이 빛을 한 점에 모아요',
      html: svg + pair(
        tag('새우와 바닷가재', 'nature') + '대롱마다 기울기가 조금씩 달라서, 이웃한 두 벽에서 한 번씩 튕긴 빛이 같은 점에 모여요. 빛이 온 쪽이 다르면 모이는 점도 달라요.',
        tag('엑스선 망원경', 'human') + '엑스선은 거울과 똑바로 만나면 속으로 파고들지만, 매끈한 벽을 스치면 튕겨요. 그래서 구멍의 벽으로 눈과 똑같이 모을 수 있어요.'),
      caption: '알아보기 쉽게 대롱 수를 크게 줄였고, 한 점에 모이는 빛만 그렸어요. 큰 그림은 납작하게 자른 모습이라, 빛이 튕기는 두 벽 가운데 하나만 보여요. 엑스선이 벽과 이루는 각도는 크게, 유리판의 구멍은 짧고 굵게 그렸어요. 실제로는 각도가 1도 안팎이고, 구멍은 길이가 너비의 수십 배예요.'
    };
  };

  /* ---------------------------------------------------------- 민들레 */
  N.diagrams.dandelion = function () {
    // 옆모습도, 위에서 본 모습도, 구멍 없는 원반도 모두 1 mm를 9 px로 그려요.
    var K = 9, cx = 165, cy = 234, i;
    // 옆에서 본 갓털. 털마다 둘레 방향(az)과 위로 들린 각도(el)를 정해 옆모습으로 옮겨요. 얕은 그릇 모양이 돼요.
    var side = '', len = 6.95 * K;
    [[6, 13, 0], [18, 13, 7], [30, 11, 0], [42, 9, 10]].forEach(function (ring) {
      for (i = 0; i < ring[1]; i++) {
        var az = (ring[2] + 180 * i / (ring[1] - 1) * (1 - ring[2] / 90)) * Math.PI / 180, el = ring[0] * Math.PI / 180;
        side += 'M' + cx + ',' + cy + ' L' + pt([cx + len * Math.cos(el) * Math.cos(az), cy - len * Math.sin(el)]) + ' ';
      }
    });
    // 위에서 본 갓털. 너비 13.8 mm, 털 100가닥
    var top = '', tx = 424, dx = 566, ty = 144;
    for (i = 0; i < 100; i++) {
      var a = i * 3.6 * Math.PI / 180, r = K * (i % 2 ? 6.9 : 6.5);
      top += 'M' + tx + ',' + ty + ' L' + pt([tx + r * Math.cos(a), ty + r * Math.sin(a)]) + ' ';
    }
    // 고리를 세로로 자른 소용돌이 하나. 바깥쪽은 위로, 안쪽은 아래로 돌아요. s는 1(한쪽) 또는 -1(다른 쪽)
    function whirl(x, y, rx, ry, s) {
      function p(px, py) { return pt([x + s * px, y + py]); }
      var sweep = s > 0 ? 1 : 0, arc = ' A' + rx + ',' + ry + ' 0 0,' + sweep + ' ';
      return '<path class="dg-dl-whirl" d="M' + p(0, ry) + arc + p(-rx, 0) + '" marker-end="url(#dg-ar-dandelion-ring)"/>' +
        '<path class="dg-dl-whirl" d="M' + p(-rx, 0) + arc + p(0, -ry) + '"/>' +
        '<path class="dg-dl-whirl" d="M' + p(0, -ry) + arc + p(rx, 0) + '" marker-end="url(#dg-ar-dandelion-ring)"/>' +
        '<path class="dg-dl-whirl" d="M' + p(rx, 0) + arc + p(0, ry) + '"/>';
    }
    function air(d, thin) {
      return '<path class="dg-flow dg-flow--cool' + (thin ? ' dg-dl-thin' : '') + '" d="' + d + '" marker-end="url(#dg-ar-dandelion-air)"/>';
    }
    var left =
      // 둘레로 돌아가는 공기. 털 사이로 조금 새어 나오는 공기는 갓털 위에 겹쳐 그려요
      air('M106,374 C100,330 81,282 81,236 C81,184 108,152 110,96') + air('M224,374 C230,330 249,282 249,236 C249,184 222,152 220,96') +
      // 씨앗
      '<path class="dg-dl-stalk" d="M165,234 C166,262 163,290 165,314"/>' +
      '<path class="dg-pc-seed" d="M165,311 C171,317 171,332 165.5,346 L164.5,346 C159,332 159,317 165,311 Z"/>' +
      arrowLine(165, 354, 165, 380, 'dg-flow', 'dg-ar-dandelion-fall') +
      '<path class="dg-dl-hair" d="' + side + '"/>' +
      air('M140,374 C146,320 149,240 129,186', true) + air('M190,374 C184,320 181,240 201,186', true) +
      // 공기 고리
      '<path class="dg-dl-bubble" d="M165,81 C187,92 204,114 204,136 C204,160 187,176 165,181 C143,176 126,160 126,136 C126,114 143,92 165,81 Z"/>' +
      whirl(146, 134, 12, 33, 1) + whirl(184, 134, 12, 33, -1);
    var right =
      '<path class="dg-dl-hair dg-dl-hair--top" d="' + top + '"/><circle class="dg-dl-disc" cx="' + dx + '" cy="' + ty + '" r="38.7"/>' +
      '<circle class="dg-dl-mass" cx="' + tx + '" cy="342" r="18"/><circle class="dg-dl-disc" cx="' + dx + '" cy="342" r="38.7"/>';
    var svg = svgBox('dandelion', '0 0 660 410', '떨어지는 민들레 씨앗과, 같은 빠르기로 떨어지는 구멍 없는 원반',
      '왼쪽은 떨어지는 민들레 씨앗을 옆에서 본 모습이에요. 자루 끝에 가는 털이 얕은 그릇처럼 펼쳐져 있어요. 아래에서 온 공기는 둘레로 많이 돌아가고, 털 사이로는 조금만 새어 나와요. 갓털 위에는 갓털에 닿지 않는 공기 고리가 떠 있어요. 고리의 바깥쪽은 올라가고 안쪽은 내려와요. 오른쪽은 위에서 본 모습이에요. 너비 13.8 mm인 갓털과 너비 8.6 mm인 구멍 없는 원반은 같은 무게를 달면 같은 빠르기로 떨어져요. 털이 덮은 넓이를 모두 모으면 원반 넓이의 4분의 1이 안 돼요.',
      '<defs>' + marker('dg-ar-dandelion-air', 'dg-head--cool') + marker('dg-ar-dandelion-ring', 'dg-head--sun') + marker('dg-ar-dandelion-fall', 'dg-head') + '</defs>' +
      left + right +
      txt(20, 30, '옆에서 본 모습', 'dg-label--big') +
      txt(165, 68, '공기 고리를 자른 모습', 'dg-label--pigment', 'middle') +
      txt(20, 196, '둘레로') + txt(20, 216, '많이') +
      txt(98, 262, '갓털', 'dg-label--nature') +
      txt(192, 306, '조금만') +
      txt(109, 338, '씨앗', 'dg-label--strong') +
      txt(106, 402, '공기', 'dg-label--muted', 'middle') + txt(165, 402, '떨어져요', 'dg-label--strong', 'middle') + txt(224, 402, '공기', 'dg-label--muted', 'middle') +
      txt(350, 30, '위에서 본 모습', 'dg-label--big') +
      txt(495, 64, '같은 무게를 달고 같은 빠르기로 떨어져요', 'dg-label--strong', 'middle') +
      txt(507, 151, '=', 'dg-label--big', 'middle') +
      txt(tx, 230, '갓털', 'dg-label--nature', 'middle') + txt(tx, 250, '너비 13.8 mm', 'dg-label--muted', 'middle') +
      txt(dx, 230, '구멍 없는 원반', 'dg-label--strong', 'middle') + txt(dx, 250, '너비 8.6 mm', 'dg-label--muted', 'middle') +
      txt(495, 290, '덮은 넓이만 모아 보면', 'dg-label--strong', 'middle') +
      txt(tx, 400, '털 전부', 'dg-label--nature', 'middle') + txt(dx, 400, '원반', 'dg-label--strong', 'middle') +
      divider(14, 404));
    return {
      title: '빈틈이 92%인데도 공기가 잘 지나가지 못해요',
      html: svg + pair(
        tag('빈틈투성이 갓털', 'nature') + '떨어지는 씨앗에서 보면, 공기가 아래에서 위로 스쳐 가요. 가는 털 사이로는 조금만 새어 나오고, 많은 공기가 둘레로 돌아가요. 갓털 위에는 닿지 않는 공기 고리가 함께 따라와요.',
        tag('구멍 없는 원반과 견주면') + '계산해 보면 같은 무게를 달았을 때 떨어지는 빠르기가 같아요. 그런데 털이 덮은 넓이를 다 모아도 원반의 4분의 1이 안 돼요.'),
      caption: '공기 고리는 눈에 보이지 않아요. 도넛 같은 고리를 세로로 자른 모습이라 소용돌이가 둘로 보여요. 털은 모두 실제보다 굵게 그렸고, 옆모습에서는 개수도 줄였어요. 갓털과 원반의 크기는 서로 같은 비율이에요.'
    };
  };

  /* ---------------------------------------------------------- 공작갯가재 */
  // 섬유층을 한 장씩 떼어 놓고 비스듬히 내려다본 그림이에요.
  // deg는 위에서 봤을 때 섬유가 누운 방향이에요 (0 = 가로, 90 = 앞뒤)
  N.diagrams.mantisshrimp = function () {
    var RX = 74, RY = 30, STEP = 55, TH = 7;
    function at(cx, cy, deg, u, v) {
      var a = deg * Math.PI / 180;
      return [cx + RX * (u * Math.cos(a) - v * Math.sin(a)), cy - RY * (u * Math.sin(a) + v * Math.cos(a))];
    }
    function line(cls, a, b, w) {
      return '<path class="' + cls + '" d="M' + pt(a) + ' L' + pt(b) + '"' + (w ? ' stroke-width="' + w + '"' : '') + '/>';
    }
    // 온전한 층. crack이 있으면 섬유를 따라 그만큼 금이 가요
    function whole(cx, cy, th, cls, inside) {
      return '<path class="' + cls + '-side" d="M' + (cx - RX) + ',' + cy + ' v' + th + ' a' + RX + ',' + RY + ' 0 0,0 ' + (2 * RX) + ',0 v-' + th + ' Z"/>' +
        '<ellipse class="' + cls + '" cx="' + cx + '" cy="' + cy + '" rx="' + RX + '" ry="' + RY + '"/>' + inside;
    }
    function turned(cx, cy, deg, crack, w) {
      var s = '', v, h;
      for (v = -0.9; v < 1; v += 0.2) {
        h = Math.sqrt(1 - v * v);
        s += line('dg-hairline', at(cx, cy, deg, -h, v), at(cx, cy, deg, h, v));
      }
      if (crack) s += line('dg-ms-crack', at(cx, cy, deg, -crack, 0), at(cx, cy, deg, crack, 0), w);
      return whole(cx, cy, TH, 'dg-ms-layer', s);
    }
    // 섬유를 따라 끝에서 끝까지 쪼개진 층. 금이 앞쪽 옆면까지 이어져요
    function split(cx, cy) {
      var s = '', v, h, a = at(cx, cy, 60, -1, 0);
      for (v = -0.9; v < 1; v += 0.2) {
        h = Math.sqrt(1 - v * v);
        s += line('dg-ms-fiber', at(cx, cy, 60, -h, v), at(cx, cy, 60, h, v));
      }
      return whole(cx, cy, TH, 'dg-ms-plate', s + line('dg-ms-crack', a, at(cx, cy, 60, 1, 0), 5) + line('dg-ms-crack', a, [a[0], a[1] + TH], 5));
    }
    var i, plate = '', club = '', y0 = 122;
    for (i = 5; i >= 0; i--) plate += split(110, y0 + STEP * i);
    var layers = [[60, 0.84, 5], [30, 0.68, 4.4], [0, 0.5, 3.8], [-30, 0.28, 3.2], [-60, 0, 0]];
    for (i = 4; i >= 0; i--) club += turned(440, y0 + STEP * (i + 1), layers[i][0], layers[i][1], layers[i][2]);
    club += whole(440, y0 - 8, 16, 'dg-ms-cap',
      [[-16, 44], [-5, 62], [6, 62], [17, 44]].map(function (w) {
        return '<path class="dg-ms-wave" d="' + wavePath(440 - w[1], y0 - 8 + w[0], 2 * w[1], 3, 24, 0) + '"/>';
      }).join(''));

    // 위에서 본 금의 길
    function above(cx, cy, r, lines) {
      return '<circle class="dg-ms-view" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' + lines.map(function (l) {
        var a = l[0] * Math.PI / 180, c = l[1] * r * Math.cos(a), s = l[1] * r * Math.sin(a);
        return line('dg-ms-crack', [cx - c, cy + s], [cx + c, cy - s], l[2]);
      }).join('');
    }
    var hit = 'dg-ar-mantisshrimp-hit';
    var svg = svgBox('mantisshrimp', '0 0 660 450',
      '한 방향으로 쌓은 층과 조금씩 돌려 쌓은 층에서 금이 가는 길',
      '왼쪽은 섬유를 모두 한 방향으로 놓은 판이에요. 금이 섬유 사이로 곧장 내려가 판이 두 쪽으로 쪼개졌어요. 오른쪽은 공작갯가재의 주먹 속이에요. 단단한 바깥층 아래에서 시작된 금이 층마다 섬유를 따라 방향을 틀며 점점 짧아지고, 맨 아래층까지는 가지 못해요.',
      '<defs>' + marker(hit, 'dg-head') + '</defs>' +
      txt(20, 28, '모두 한 방향으로 쌓은 판', 'dg-label--big dg-label--human') +
      arrowLine(110, 46, 110, 82, 'dg-flow', hit) + txt(122, 68, '충격') +
      plate +
      txt(194, 122, '섬유층 한 겹', 'dg-label--muted') +
      txt(254, 184, '위에서 본 금', 'dg-label--muted', 'middle') +
      above(254, 242, 42, [[60, 0.98, 5]]) +
      txt(254, 308, '곧은길', 'dg-label--strong', 'middle') +
      '<path class="dg-leader" d="M220,386 L120,400"/>' +
      txt(254, 382, '끝까지', '', 'middle') + txt(254, 402, '쪼개져요', '', 'middle') +
      divider(20, 438) +
      txt(350, 28, '조금씩 돌려 쌓은 주먹 속', 'dg-label--big dg-label--nature') +
      arrowLine(440, 46, 440, 74, 'dg-flow', hit) + txt(452, 66, '충격') +
      club +
      txt(524, 122, '단단한 바깥층', 'dg-label--muted') +
      txt(584, 184, '위에서 본 금', 'dg-label--muted', 'middle') +
      above(584, 242, 42, [[-30, 0.3, 3.2], [0, 0.52, 3.8], [30, 0.72, 4.4], [60, 0.9, 5]]) +
      '<path class="dg-flow" d="' + arcPath(584, 242, 50, -52, 20) + '" marker-end="url(#' + hit + ')"/>' +
      txt(584, 308, '빙 도는 길', 'dg-label--strong', 'middle') +
      '<path class="dg-leader" d="M546,366 L468,344"/>' +
      txt(584, 372, '끝까지', '', 'middle') + txt(584, 392, '못 가요', '', 'middle'));
    return {
      title: '조금씩 돌려 쌓으면 금이 곧게 뻗지 못해요',
      html: svg + pair(
        tag('모두 한 방향으로 쌓은 판', 'human') + '금이 섬유 사이로 곧장 지나가요. 2014년에 발표한 시험에서, 이렇게 쌓은 탄소 섬유 판은 두 쪽으로 쪼개졌어요.',
        tag('조금씩 돌려 쌓은 주먹 속', 'nature') + '금이 섬유 사이로 가려면 층마다 방향을 틀어야 해요. 빙 돌며 에너지를 잃고 멈춰요.'),
      caption: '가는 줄은 섬유, 굵고 붉은 줄은 금이에요. 층은 떼어 놓고 그렸고, 금이 짧아지는 것은 에너지를 잃는다는 표시예요. 진짜 주먹은 층이 훨씬 얇고 많으며, 한 층에 1.6~6.2도쯤만 돌아가요. 그림에서는 알아보기 쉽게 30도씩 돌렸어요.'
    };
  };
})();
