/*
 * 질문 노트의 질문과 답
 *
 * id         주소에 쓰는 이름이에요 (questions.html#honeycomb-box)
 * question   질문이에요. 목록과 링크에 그대로 보여요
 * short      짧은 답이에요 (두세 문장)
 * diagram    설명 그림의 이름이에요 (diagrams.js)
 * why        까닭이에요. 한 문단씩 적어요
 * photo      사례에 이미 있는 사진이에요 { from: 사례 id, src: 파일 }. 없어도 돼요
 * trial      직접 해 보기예요 { title, steps, tip }
 * lesson     이 질문에서 배우는 것이에요
 * cases      함께 읽을 사례의 id예요. 그 사례의 '생각해 보기' 아래에도 이 질문이 떠요
 * sources    출처예요 { title, by, url, note }. 답에 적은 사실은 모두 여기서 확인할 수 있어야 해요
 */
window.NATURE = window.NATURE || {};

NATURE.questions = [
  {
    id: 'honeycomb-box',
    question: '종이상자 속을 벌집 모양으로 만들면 엄청 튼튼할까?',
    short: '늘 더 튼튼해지는 것은 아니에요. 큰 상자를 눌러 본 한 시험에서, 종이 벌집 판으로 만든 상자는 두꺼운 골판지 상자와 비슷한 무게를 버텼어요. 대신 벌집 판에 들어간 종이의 넓이는 골판지의 절반쯤이었어요.',
    diagram: 'honeybox',
    why: [
      '보통 종이상자의 벽은 골판지예요. 평평한 종이 사이에 물결 모양 종이를 끼워 붙인 판이에요. 상자를 세우면 물결 하나하나가 작은 기둥처럼 무게를 받쳐요. 그래서 평범한 상자도 꽤 많은 무게를 견뎌요.',
      '종이 벌집 판은 물결 대신 육각형 종이 방을 끼운 판이에요. 2020년 이집트의 한 연구에서는 골판지와 벌집 판으로 큰 상자를 각각 만들어 위에서 눌러 봤어요. 육각형 한 변이 4 mm인 벌집 판 상자는 490 kg, 종이가 일곱 겹인 골판지 상자는 510 kg까지 버텼어요. 육각형 한 변이 6 mm인 벌집 판 상자는 380 kg, 종이가 다섯 겹인 골판지 상자는 390 kg까지 버텼어요. 두 짝 모두 버틴 무게가 비슷했어요. 다만 시험 하나에서 나온 숫자이고, 시험한 조건도 자세히 적혀 있지 않아요. 집에 있는 작은 상자에는 맞지 않는 숫자이니, 상자 위에 올라서지는 마세요.',
      '그래도 벌집 판은 종이를 알뜰하게 쓰는 편이에요. 이 시험에서 판 1 m²를 만드는 데 들어간 종이의 넓이는 벌집 판이 4.3 m², 일곱 겹 골판지가 8.5 m²였어요. 종이의 무게까지는 적혀 있지 않아요. 두께와 무게가 비슷한 얇은 판끼리 견준 2012년 시험에서는, 눕혀서 눌러도 세워서 눌러도 벌집 판이 골판지보다 더 잘 버텼어요. 얼마나 더 버텼는지는 누구나 볼 수 있는 요약에 나와 있지 않아요.',
      '누르는 방향도 중요해요. 벌집은 방의 구멍 쪽에서 누르면 잘 버티지만, 옆에서 누르면 훨씬 약해요. 상자 벽에 넣은 벌집은 구멍이 벽의 안쪽과 바깥쪽을 향하니까, 상자를 위로 쌓으면 벌집이 옆에서 눌리는 셈이에요. 이때는 양쪽 겉종이가 힘을 많이 받고, 벌집은 겉종이가 휘지 않게 붙잡아 줘요. 육각형이 커지면 겉종이가 더 쉽게 휘어서 약해져요.',
      '벽이 아니라 상자의 빈 속을, 구멍이 위를 보는 벌집 칸막이로 채우면 어떨까요? 그러면 벌집이 잘 버티는 방향으로 무게를 받아요. 대신 물건을 넣을 자리가 줄어들어요. 얼마나 더 버티는지 잰 자료는 찾지 못했어요.',
      '벌집 판은 이미 큰 상자를 만드는 데 쓰이고, 상자 속을 채워 물건을 받치는 데도 쓰여요. 우리나라에는 골판지 속을 물결 대신 종이 육각기둥으로 채우는 특허도 있어요. 하지만 기계로 빠르게 접고 붙이기에는 골판지가 더 알맞아서, 보통 상자는 대부분 골판지로 만들어요.'
    ],
    photo: { from: 'honeycomb', src: 'assets/img/honeycomb-sandwich-panel.jpg' },
    trial: {
      title: '골판지를 두 방향으로 눌러 보기',
      steps: [
        '택배 상자의 잘린 면을 들여다봐요. 상자를 똑바로 세웠을 때 벽 속의 물결이 위아래로 서 있나요?',
        '어른과 함께 골판지를 너비 3 cm, 높이 6 cm인 조각 두 개로 잘라요. 하나는 물결이 위아래로 서게, 하나는 물결이 옆으로 눕게 잘라요.',
        '조각을 하나씩 세워 아래쪽을 한 손으로 잡고, 위에 얇은 책을 대고 다른 손으로 천천히 눌러요. 어느 쪽이 더 쉽게 찌그러지나요?'
      ],
      tip: '두께가 5 mm인 골판지를 시험한 연구에서는, 물결을 눕혀서 누르면 세워서 누를 때의 3분의 1쯤만 버텼어요. 같은 종이라도 힘이 오는 방향에 맞춰 세워야 튼튼해요.'
    },
    lesson: '벌집이 가장 잘하는 일은 재료를 아끼는 것이에요. 그래서 비행기 바닥처럼 가벼우면서 잘 휘지 않아야 하는 판에 잘 어울려요. 자연의 모양을 빌릴 때는 그 모양이 무엇을 잘하는지, 어느 쪽 힘에 강한지부터 살펴봐요.',
    cases: ['honeycomb', 'bird-bone'],
    sources: [
      { title: 'What is Corrugated?', by: '미국 골판지 상자 협회(Fibre Box Association)',
        url: 'https://www.fibrebox.org/what-is-corrugated',
        note: '골판지의 물결이 기둥처럼 무게를 받친다는 설명이 있어요.' },
      { title: 'Production lines of honeycomb paper panels as a substitute for corrugated cardboard for improving environmental impact and economic feasibility',
        by: 'Hager Ahmed Fahmy, International Design Journal 10권 1호, 2020',
        url: 'https://www.faa-design.com/download?v=10&i=33&id=1618&type=p',
        note: '큰 상자를 눌러 본 시험을 실은 논문이에요. 아랍어로 쓰였고, 버틴 무게는 표 3, 종이의 넓이는 표 4에 있어요. 상자를 몇 개씩 눌렀는지, 종이가 얼마나 무거운지는 적혀 있지 않아요.' },
      { title: 'Cellular Solids: Structure, Properties and Applications', by: 'MIT OpenCourseWare 3.054, 2015',
        url: 'https://ocw.mit.edu/courses/3-054-cellular-solids-structure-properties-and-applications-spring-2015/',
        note: '5강 자료에 벌집은 구멍 쪽에서 누를 때가 옆에서 누를 때보다 훨씬 강하다는 계산이 있어요.' },
      { title: 'Calculation of Honeycomb Paperboard Resistance to Edge Crush Test',
        by: 'Gabriela Kmita-Fudalej 외, Materials 13권, 2020', url: 'https://doi.org/10.3390/ma13071706',
        note: '벌집 판을 세워서 눌러 본 시험이에요. 육각형이 클수록 겉종이가 더 쉽게 휘어서 약해졌어요. 벌집 판은 큰 상자를 만드는 데도, 상자 속을 채우는 데도 쓰인다고 적혀 있어요.' },
      { title: 'Review of Testing Methods Dedicated for Sandwich Structures with Honeycomb Core',
        by: 'Arnold Jędral, Transactions on Aerospace Research, 2019', url: 'https://doi.org/10.2478/tar-2019-0006',
        note: '비행기에 쓰는 벌집 판의 시험 방법을 모은 글이에요. 판을 따라 누르거나 당기는 힘은 겉판이 받는다고 설명해요.' },
      { title: '허니콤 구조를 갖는 골판지', by: '대한민국 특허 10-2034508, 2019',
        url: 'https://patents.google.com/patent/KR102034508B1/ko',
        note: '골판지 속을 종이 육각기둥으로 채우는 방법이에요. 특허를 받았다고 더 튼튼하다는 증명이 되는 것은 아니에요.' },
      { title: 'Honeycomb Cardboard vs Corrugated Cardboard: What’s the Difference?', by: '영국의 상자 회사 RhinoPack',
        url: 'https://www.rhinopack.co.uk/post/honeycomb-cardboard-vs-corrugated-cardboard-what-s-the-difference',
        note: '배송 상자는 대부분 골판지이고, 기계로 빠르게 접고 붙이기에는 골판지가 더 알맞다고 설명해요. 상자를 파는 회사의 설명이고, 시험 결과는 나와 있지 않아요.' },
      { title: 'Compressive Performance Investigation between Thin Honeycomb Paperboard and Corrugated Paperboard of Flute A',
        by: 'Shi Bao Wen, Advanced Materials Research 487권, 2012', url: 'https://doi.org/10.4028/www.scientific.net/AMR.487.198',
        note: '두께와 밀도가 비슷한 벌집 판과 골판지를 눌러 견준 시험이에요. 요약만 누구나 볼 수 있어요.' },
      { title: 'Impact of core cell size on selected properties of honeycomb paperboard',
        by: 'Gabriela Kmita-Fudalej 외, BioResources 20권, 2025', url: 'https://doi.org/10.15376/biores.20.1.1981-1997',
        note: '위의 2012년 시험에서 잰 골판지의 값이 실려 있어요.' }
    ]
  },

  {
    id: 'hexagon-bricks',
    question: '육각형 벽돌로 집을 지으면 어떻게 될까?',
    short: '벽을 쌓을 수는 있어요. 하지만 육각형이라서 집이 더 튼튼해진다고는 아직 말할 수 없어요. 저절로 가벼워지지도 않고, 벽 끝과 창문 둘레에 맞춰 잘라야 하는 벽돌은 늘어나요.',
    diagram: 'hexwall',
    why: [
      '철근을 넣지 않은 벽돌 벽은 위에서 누르는 힘에는 강하지만, 지진처럼 옆에서 흔드는 힘에는 약해요. 이때 벽돌 사이를 메운 줄눈을 따라 금이 가기도 해요. 육각형으로 쌓으면 줄눈이 곧게 이어지지 않으니 더 잘 버틸 것 같아요.',
      '그런데 찾아낸 시험은 몇 개뿐이고, 결과도 엇갈려요. 2010년 우리나라 연구에서는 육각형 블록으로 쌓은 높이 1.4 m쯤의 벽을 옆으로 밀었어요. 연구팀은 버틴 힘을 넓이로 나눈 값이 사각 벽돌 벽보다 1.2배에서 1.9배 높다고 적었어요. 하지만 견준 사각 벽돌 벽은 다른 연구팀이 시험해 1988년에 발표한 것이라, 재료도 시험 방법도 넓이를 재는 방법도 달랐어요. 모양 덕분이라고 잘라 말할 수는 없어요. 육각형 벽도 결국 비스듬히 금이 가거나 줄눈이 미끄러지며 부서졌어요.',
      '위에서 누른 시험 두 개도 바로 견주기 어려워요. 2023년 이라크의 한 연구에서는 양옆을 쇠틀로 붙잡은 벽 조각에서 육각형 쪽이 더 버텼어요. 2024년 이라크의 다른 연구에서는 속이 빈 블록을 눌렀는데, 버틴 힘을 넓이로 나눈 값이 육각형에서는 사각형의 절반쯤이었어요. 이 육각형은 사다리꼴 블록 두 개를 위아래로 붙여 만든 것이었어요.',
      '같은 재료로 육각형 벽과 사각형 벽을 나란히 쌓아 옆으로 밀어 본 시험도, 육각형 벽돌로 집 한 채를 지어 시험한 자료도 찾지 못했어요. 진짜 집에 쓰려면 먼저 더 시험해 봐야 해요.',
      '더 가벼워지지도 않아요. 벌집이 가벼운 까닭은 얇은 벽 사이가 비어 있기 때문이에요. 속이 꽉 찬 육각형 벽돌에는 그런 빈 곳이 없어요. 재료와 무게를 줄이는 일은 보통 벽돌에 뚫은 구멍이 이미 하고 있어요.',
      '육각형을 벽돌이 아니라 방의 모양에 쓴 집은 있어요. 미국의 해나 하우스는 바닥을 육각형 칸으로 나누고 벽이 120도로 만나게 지어서, ‘벌집 집’이라고도 불려요. 벽돌은 보통 벽돌을 썼어요.'
    ],
    photo: { from: 'honeycomb', src: 'assets/img/honeycomb-cells-backlit.jpg' },
    trial: {
      title: '벽과 길에서 반쪽 조각 찾기',
      steps: [
        '벽돌로 지은 벽에서 벽 끝과 창문 둘레를 살펴봐요. 길이가 짧은 조각은 어디에 있나요? 짧아 보여도 자른 벽돌이 아니라, 온전한 벽돌의 짧은 옆면일 수도 있어요.',
        '벽돌 사이의 줄눈을 눈으로 따라가 봐요. 가로 줄눈과 세로 줄눈 가운데 어느 쪽이 더 길고 곧게 이어지나요?',
        '육각형 보도블록이 깔린 길을 만나면, 걸음을 멈추고 찻길에서 먼 쪽 가장자리를 봐요. 끝을 곧게 맞추려고 반으로 나눈 조각을 쓴 곳이 있나요?'
      ],
      tip: '찻길에서 떨어진 곳에서, 걸음을 멈추고 봐요. 남의 집 창문 안을 들여다보지는 않아요.'
    },
    lesson: '꿀벌은 적은 밀랍으로 많은 방을 지어야 하는 문제를 육각형으로 풀었어요. 모양을 빌리기 전에, 그 모양이 어떤 문제의 답이었는지부터 물어봐요.',
    cases: ['honeycomb', 'termite'],
    sources: [
      { title: 'Unreinforced Masonry Buildings and Earthquakes (FEMA P-774)', by: '미국 연방재난관리청(FEMA), 2009',
        url: 'https://mitigation.eeri.org/wp-content/uploads/femap774.pdf',
        note: '철근을 넣지 않은 벽돌 건물이 지진에 약한 까닭과, 줄눈을 따라 금이 간 모습을 설명해요.' },
      { title: '반복하중을 받는 육각형 블록 벽체 전단내력평가',
        by: '장극관, 서대원, 한태경, 한국구조물진단유지관리공학회 논문집 14권 6호, 2010',
        url: 'https://koreascience.kr/article/JAKO201034060626664.page',
        note: '실제의 절반 크기인 길쭉한 육각형 블록으로 쌓은 벽을 옆으로 밀었어요. 종류마다 벽이 하나씩이에요. 벽 양 끝은 잘린 블록으로 곧게 맞췄어요. 속이 빈 블록으로 쌓은 벽은 구멍을 뺀 넓이로, 견준 사각 벽돌 벽은 구멍을 빼지 않은 넓이로 나눴어요.' },
      { title: 'Experimental Investigations on the Behaviour of Unreinforced Masonry Walls under Seismically Induced Loads and Lessons Derived',
        by: 'Gert König 외, 제9차 세계 지진공학 회의 논문집 8권, 1988', url: 'https://www.iitk.ac.in/nicee/wcee/article/9_vol8_1117.pdf',
        note: '2010년 연구가 견준 사각 벽돌 벽을 시험한 글이에요. 석회와 모래로 만든 벽돌과 구멍이 많은 벽돌로 벽을 쌓아 위에서 누른 채, 실제 지진 기록에 맞춰 흔들었어요.' },
      { title: 'Developing Hydrostatic Beehive Brickwork',
        by: 'Samir M. Chassib 외, Civil and Environmental Engineering 19권, 2023', url: 'https://doi.org/10.2478/cee-2023-0020',
        note: '양옆을 쇠틀로 붙잡은 벽 조각 네 개를 위에서 눌렀어요. 육각형 쪽이 1.3배와 1.87배의 힘을 버텼어요.' },
      { title: 'Strength and Thermal Properties of Hollow Foamed Concrete Blocks considering Various Parameters',
        by: 'Abubaker Mohammed Sulaiman 외, Engineering, Technology & Applied Science Research 14권 6호, 2024',
        url: 'https://doi.org/10.48084/etasr.8888',
        note: '속이 빈 블록 두 개를 붙여 위에서 눌렀어요. 육각형은 사다리꼴 블록 두 개로 만들었어요. 어느 곳의 넓이로 나눴는지는 적혀 있지 않고, 벽 전체를 시험한 것도 아니에요.' },
      { title: 'Specifications for and Classification of Brick (Technical Notes 9A)', by: '미국 벽돌 산업 협회(Brick Industry Association), 2007',
        url: 'https://gobrick.com/media/file/9a-specifications-for-and-classification-of-brick.pdf',
        note: '벽돌에 구멍을 뚫으면 재료를 아끼고 무게를 줄일 수 있다고 설명해요.' },
      { title: 'Hanna-Honeycomb House', by: '미국 국립공원청(National Park Service)',
        url: 'https://www.nps.gov/places/hanna-honeycomb-house.htm',
        note: '바닥을 나누는 데 육각형과 120도 각을 썼다고 소개해요.' },
      { title: 'Hanna-Honeycomb House 등록 서류', by: '미국 국가사적지 등록부(National Register of Historic Places)',
        url: 'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/78000780.pdf',
        note: '쓴 재료에 보통 벽돌(common brick)이 적혀 있어요.' }
    ]
  }
];
