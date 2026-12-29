/*
 * 사례 데이터
 *
 * status: 'ready'  → 사례 페이지 전체를 보여줘요.
 *         'draft'  → 질문과 한 줄 소개만 있고 "준비 중"으로 보여줘요.
 *
 * 사진(photo)은 모두 실제 사진만 써요. AI로 만든 이미지는 쓰지 않아요.
 *   src가 없으면 "실제 사진 자리"로 표시되고, want에 찾을 사진을 적어 둬요.
 *   사진을 넣을 때는 src, size([가로, 세로]), credit(찍은 사람), license(이용 허락), sourceUrl(원본 주소)을 함께 적어요.
 *
 * 글 속의 [[낱말]]은 용어 풀이(glossary.js)와 연결되어, 마우스를 올리면 뜻이 떠요.
 *
 * way: 기능마다 '무엇으로 푸는지' 한 줄로 적어요. 사례 끝의 '같은 문제를 다르게 푼 이웃'에서 서로 견줘 보여요.
 * kin: 기능은 달라도 닮은 점이 있는 사례. why에 그 사례가 하는 일을 적어요.
 * note: 널리 퍼진 이야기와 다른 점. 긴 뒷이야기는 noteMore에 적어요. 눌러야 펼쳐져요.
 * outside.tip: 활동을 마친 뒤 읽을 덧붙임. 길면 배열로 나눠 적어요. 떠나기 전에 할 일은 steps의 맨 앞에 적어요.
 * outside.guides: 밖에서 지킬 안전 약속이 나온 기관의 안내 { title, url }. 활동 아래에 링크로 보여요. title은 '무엇(기관)' 꼴로 적어요.
 */
window.NATURE = window.NATURE || {};

NATURE.cases = [
  /* ------------------------------------------------------------ 연잎 */
  {
    id: 'lotus',
    status: 'ready',
    organism: '연꽃 (연잎)',
    sciName: 'Nelumbo nucifera',
    group: '식물',
    functions: ['repel-water', 'no-stick'],
    way: {
      'repel-water': '작은 돌기와 왁스로 물방울을 공처럼 세워 굴려요',
      'no-stick': '먼지가 잎 대신 물방울에 붙어, 함께 굴러떨어져요'
    },
    level: 'form',
    question: '연잎은 어떻게 비를 맞아도 젖지 않고, 진흙 속에서도 깨끗할까?',
    teaser: '잎 표면의 아주 작은 돌기가 물방울을 구슬처럼 굴려 먼지까지 쓸어 가요.',
    summary: {
      problem: '진흙 연못에서 자라는데, 잎에 먼지나 병균이 붙으면 햇빛을 덜 받고 병들기 쉬워요.',
      strategy: '잎 표면의 아주 작은 돌기와 왁스가 물방울을 공처럼 세우고, 굴러가는 물방울이 먼지를 쓸어 가요.',
      human: '빗물에 씻기도록 만든 외벽 페인트, 요구르트가 잘 묻지 않는 뚜껑'
    },
    observe: {
      text: '비가 그친 뒤 연잎을 보면 물이 잎에 스며들지 않고 동그란 구슬처럼 맺혀 있어요. 잎이 살짝 기울면 물방울이 데굴데굴 굴러떨어지고, 지나간 자리는 깨끗해져요.',
      photo: {
        src: 'assets/img/lotus-water-beads.jpg',
        size: [2475, 2033],
        alt: '넓은 연잎 위에 물방울이 구슬처럼 맺혀 굴러 내려가는 모습',
        caption: '연잎 위를 굴러 내려가는 물방울이에요. 잎에 스며들지 않고 구슬처럼 맺혀요.',
        credit: 'Derek Ramsey', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lotus_Nelumbo_nucifera_Water_Beads_2475px.jpg',
        want: '연잎 위에 구슬처럼 맺힌 물방울'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '물방울 하나',
        text: '겉보기에는 매끈한 잎이에요. 그런데 물방울은 잎에 거의 닿지 않은 것처럼 둥글어요.',
        photo: {
          src: 'assets/img/lotus-droplet.jpg',
          size: [4288, 2848],
          alt: '초록 잎 위에 거의 공 모양으로 맺힌 투명한 물방울 하나',
          caption: '잎 위에 맺힌 물방울 하나예요. 잎에 닿은 부분이 아주 작아서 거의 공 모양이에요. 연잎 효과를 밝힌 바르틀로트가 찍었어요.',
          credit: 'W. Barthlott, Lotus-Salvinia.de', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lotus-Effekt_(Droplet_on_Leaf)_%C2%A9_W._Barthlott,_Lotus-Salvinia.de.jpg',
          want: '잎 위에 맺힌 물방울 근접 사진'
        }
      },
      {
        label: '현미경으로',
        scale: '돌기 높이 약 10~20 µm',
        text: '잎 표면이 빽빽한 작은 돌기로 덮여 있어요. 머리카락 굵기(약 70 µm)보다 훨씬 작아요. 연잎처럼 물을 튕기는 토란잎도 마찬가지예요.',
        photo: {
          src: 'assets/img/taro-leaf-magnified.jpg',
          size: [2784, 4568],
          alt: '위는 물방울이 맺힌 토란잎, 아래는 잎 표면을 확대해 작은 점 같은 돌기가 빽빽한 모습',
          caption: '연잎처럼 물을 튕기는 토란잎이에요. 위는 물방울이 맺힌 잎, 아래는 잎 표면을 확대한 모습이에요. 아래 눈금 0에서 1까지가 1 mm예요.',
          credit: 'Namazu-tron', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lotus_effect_on_leaf_of_taro_and_leaf_magnify.jpg',
          want: '잎 표면의 돌기를 찍은 현미경 사진'
        }
      },
      {
        label: '전자현미경으로',
        scale: '왁스 결정 약 1 µm 이하',
        text: '돌기 하나하나가 다시 더 작은 왁스 결정으로 덮여 있어요. 거친 구조가 두 겹으로 겹쳐 있는 셈이에요.',
        photo: {
          src: 'assets/img/lotus-sem-planta-1997.jpg',
          size: [4288, 2848],
          alt: '주사전자현미경으로 본 연잎 표면. 둥근 돌기들이 솟아 있고 겉이 가는 결정으로 덮여 있어요',
          caption: '주사전자현미경으로 본 연잎 표면이에요. 솟아오른 돌기마다 더 가는 왁스 결정이 덮여 있어요. 왼쪽 위 눈금이 20 µm예요. 1997년 연잎 효과 논문에 실린 사진이에요.',
          credit: 'W. Barthlott & C. Neinhuis', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera_(Nelumbonaceae)_Foto_Barthlott_%26_Neinhuis_(published_in_Planta_1997).jpg',
          want: '주사전자현미경으로 찍은 연잎 돌기와 왁스 결정'
        }
      }
    ],
    how: {
      diagram: 'lotus',
      steps: [
        '잎을 덮은 [[왁스 결정]]은 물을 싫어하는 성질이 있어서, 물이 잎에 스며들지 않아요.',
        '돌기가 두 겹으로 겹친 거친 표면 덕분에 물방울은 돌기 끝에만 살짝 닿고, 그 아래에는 공기가 갇혀 있어요.',
        '닿는 면적이 아주 작으니 물방울이 공처럼 둥글게 서요. 이렇게 물을 아주 강하게 튕기는 성질을 [[초발수]]라고 하고, 그 정도는 [[접촉각]]으로 재요.',
        '잎이 조금만 기울어도 물방울이 굴러가면서, 돌기 끝에 얹혀 있던 먼지를 붙잡아 함께 떨어져요. 이것을 [[자가 세정]]이라고 해요.'
      ]
    },
    principle: '표면을 두 겹의 작은 돌기로 거칠게 만들고 물을 싫어하는 물질로 덮으면, 물방울이 닿는 면적이 줄어 공처럼 굴러가며 먼지를 쓸어 간다.',
    human: [
      {
        name: '빗물에 씻기도록 만든 외벽 페인트',
        text: '연잎처럼 거친 표면을 만드는 페인트예요. 만든 회사는 비가 오면 건물 벽의 먼지가 함께 씻겨 내려간다고 설명해요. 하지만 비가 벽에 고르게 닿지 않아 얼룩이 남는다고 말하는 전문가도 있어요. 1999년 독일에서 처음 나왔고, 2026년에도 팔고 있어요.',
        photo: {
          src: 'assets/img/lotus-paint-test.jpg',
          size: [1280, 853],
          alt: '유리판에 그물 무늬로 칠한 페인트 사이에, 파랗게 물들인 물이 구슬처럼 모여 있는 모습',
          caption: '물을 튕겨 내는 페인트를 유리판에 그물 무늬로 칠한 실험이에요. 파랗게 물들인 물이 페인트를 피해 칠하지 않은 칸에만 모였어요. 영국 UCL 연구진, 2015년.',
          credit: 'UCL MAPS/O. Usher', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Super-hydrophobic_paint_test.jpg',
          want: '물을 튕겨 내는 페인트 실험'
        }
      },
      {
        name: '꿀이 묻지 않는 숟가락',
        text: '연잎처럼 거친 표면을 입힌 숟가락이에요. 꿀을 떠도 숟가락에 묻지 않고 그대로 흘러내려요. 1994년 독일 본 대학에서 만든 시제품이에요.',
        photo: {
          src: 'assets/img/lotus-honey-spoon.jpg',
          size: [4288, 2848],
          alt: '하얀 숟가락 위의 꿀이 묻지 않고 동그랗게 모여 흘러내리는 모습',
          caption: '연잎 효과를 입힌 숟가락 위의 꿀이에요.',
          credit: 'W. Barthlott, Lotus-Salvinia.de', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lotus-Effekt_(Honey_spoon_3)_%C2%A9_W._Barthlott,_Lotus-Salvinia.de.jpg',
          want: '연잎 효과 숟가락'
        }
      },
      {
        name: '요구르트가 잘 묻지 않는 뚜껑',
        text: '뚜껑 안쪽에 연잎처럼 아주 작은 돌기를 만들어, 요구르트가 잘 달라붙지 않고 굴러떨어져요. 일본의 도요알루미늄(Toyo Aluminium)과 모리나가유업이 함께 만들어 2010년부터 요구르트에 썼어요.'
      },
      {
        name: '물을 튕기는 옷감',
        text: '섬유 표면을 거칠게 처리해 비를 튕겨 내는 우산과 등산복 원단이 연구되고 판매되고 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '잎을 닦는 데 따로 힘을 쓰지 않아요. 어차피 내리는 비가 청소를 대신해요.' },
        { id: 'form', note: '특별한 재료보다 표면의 모양이 핵심이에요.' }
      ],
      ethos: '연잎은 돌기와 왁스, 빗물만으로 이 일을 해내요. 그런데 물을 튕기게 하는 코팅 중에는 자연에서 잘 분해되지 않는 불소 화합물을 쓰는 것도 있어요. 모양뿐 아니라 재료까지 자연에게 배우는 것이 남은 숙제예요.'
    },
    papers: ['lotus-paper', 'lotus-leaf-2011'],
    sourcesNote: '이 페이지에서 접촉각 약 160°, 왁스 결정의 크기, 손가락으로 문지른 잎 이야기는 위의 2011년 논문에 나와요. 돌기 높이는 이 페이지가 그 논문의 단면 사진에서 직접 쟀어요. 위의 1997년 논문은 요약만 봤어요. 잎이 병균을 막는다는 이야기는 바르틀로트 등의 2017년 논문에, 숟가락이 시제품이라는 이야기와 재료보다 모양이 중요하다는 말은 바르틀로트의 2026년 논문에 나와요. 벽이 빗물에 씻긴다는 것은 페인트 회사 슈토(Sto)의 설명이고, 얼룩 이야기는 2016년 독일 기사에 실린 건축 전문가의 말이에요. 뚜껑은 모리나가유업의 2011년 발표와 도요알루미늄 누리집에서, 후춧가루 실험은 미국의 수업 자료 티치엔지니어링(TeachEngineering)에서 봤어요.',
    people: ['barthlott'],
    outside: {
      title: '토란잎과 양배추잎에 물 떨어뜨려 보기',
      steps: [
        '연잎이 없다면 시장이나 집 텃밭에서 토란잎이나 양배추의 바깥쪽 잎을 구해요. 둘 다 물을 잘 튕겨요. 토란은 즙이 살갗에 닿으면 가려울 수 있으니 장갑을 끼고 만지고, 날것을 입에 넣지 않아요.',
        '스포이트로 물방울을 떨어뜨리고, 눈높이를 잎에 맞춰 옆에서 물방울 모양을 봐요.',
        '잎 위에 후춧가루를 조금 뿌리고 잎을 기울여 물방울을 굴려 봐요. 지나간 자리는 어떻게 되나요?',
        '상추처럼 물이 잘 묻는 잎에도 똑같이 해 보고 비교해요.'
      ],
      tip: '양배추잎 표면을 손가락으로 세게 문지른 뒤 다시 해 보세요. 물을 덜 튕기게 돼요. 왜 그럴까요?',
      guides: [
        { title: '토란 손질하는 법(농식품정보누리)', url: 'https://www.foodnuri.go.kr/portal/bbs/B0000283/view.do?nttId=219911&menuNo=300063&pageIndex=7' }
      ]
    },
    think: '우리 주변에서 “저절로 깨끗해지면 좋겠다” 싶은 물건은 무엇인가요? 연잎의 원리를 어디에 쓸 수 있을까요?'
  },

  /* ------------------------------------------------------------ 우엉 열매 */
  {
    id: 'burdock',
    status: 'ready',
    organism: '우엉 열매',
    sciName: 'Arctium lappa',
    group: '식물',
    functions: ['attach'],
    way: { attach: '끝이 휜 갈고리 가시를 털에 걸어요' },
    kin: [{ id: 'dandelion', why: '같은 국화과인데, 씨앗을 동물 털 대신 바람에 실어 보내요' }],
    level: 'form',
    question: '우엉 열매는 어떻게 동물 털에 달라붙어 멀리 여행할까?',
    teaser: '가시 끝의 작은 갈고리가 털에 걸려요. 이 열매에서 벨크로가 태어났어요.',
    summary: {
      problem: '식물은 걸을 수 없어서, 씨앗을 멀리 보낼 방법이 필요해요.',
      strategy: '열매를 감싼 가시 끝이 작은 갈고리로 휘어 있어, 지나가는 동물의 털에 걸려 함께 이동해요.',
      human: '붙였다 뗐다 하는 벨크로(찍찍이)'
    },
    note: '벨크로 이야기에는 도꼬마리가 자주 등장하지만, 발명가 드 메스트랄이 관찰한 것은 우엉 열매였어요. 둘 다 갈고리 가시로 붙는 열매예요.',
    observe: {
      text: '가을에 산책을 다녀오면 바지나 강아지 털에 동그란 열매가 잔뜩 붙어 있곤 해요. 손으로 떼어 내려 하면 잘 떨어지지 않고, 털이 함께 딸려 와요.',
      photo: {
        src: 'assets/img/burdock-on-pony.jpg',
        size: [1752, 2300],
        alt: '조랑말의 길고 검은 털에 동그란 우엉 열매 여러 개가 엉겨 붙은 모습',
        caption: '조랑말 털에 엉겨 붙은 우엉 열매예요. 털에 실려 가다 떨어진 곳에서 싹을 틔워요.',
        credit: 'Lamiot', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bardane_sur_poney2.jpg',
        focus: 'center 72%',
        want: '동물 털이나 옷에 붙은 우엉 열매'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '열매 지름 약 2.5~4.5 cm',
        text: '가시가 빽빽하게 난 공 모양이에요.',
        photo: {
          src: 'assets/img/burdock-fruit.jpg',
          size: [6356, 4237],
          alt: '줄기 끝에 달린, 가시가 빽빽한 갈색 공 모양의 우엉 열매들',
          caption: '줄기에 달린 채 마른 우엉 열매예요. 일본 쓰쿠바 식물원에서 찍었어요.',
          credit: '小石川人晃', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fruit_of_Arctium_lappa_(at_Tsukuba_Botanical_Garden)_01.jpg',
          want: '우엉 열매 전체 모습'
        }
      },
      {
        label: '돋보기로',
        scale: '가시 끝',
        text: '가시 끝이 낚싯바늘처럼 휘어 있어요. 이 갈고리가 털에 걸려요.',
        photo: {
          src: 'assets/img/burdock-hook.jpg',
          size: [749, 499],
          alt: '검은 배경 앞에서 끝이 갈고리처럼 휘어진 가시 하나를 크게 찍은 모습',
          caption: '우엉과 가까운 친척(Arctium minus) 열매의 가시 하나를 크게 찍었어요. 끝의 갈고리 입구는 0.5 mm도 안 돼요.',
          credit: 'El Grafo', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Arctium_minus_bract_spine.jpg',
          want: '우엉 열매 가시 끝 갈고리 접사 사진'
        }
      },
      {
        label: '벨크로와 비교',
        scale: '벨크로 확대',
        text: '벨크로의 한쪽 면에는 갈고리가, 다른 쪽 면에는 작은 고리가 빽빽해요. 열매와 털의 관계를 그대로 옮겼어요.',
        photo: {
          src: 'assets/img/velcro-micrograph.jpg',
          size: [1600, 1200],
          alt: '현미경으로 본 벨크로. 한쪽의 갈고리들과 다른 쪽의 가는 고리들이 서로 걸려 있는 모습',
          caption: '벨크로의 갈고리 면과 고리 면을 떼어 내는 순간을 현미경으로 찍었어요.',
          credit: 'Trazyanderson', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Velcro_photomicrograph.jpg',
          want: '벨크로 갈고리 면과 고리 면 확대 사진'
        }
      }
    ],
    how: {
      diagram: 'burdock',
      steps: [
        '우엉 열매의 가시는 끝이 갈고리처럼 휘어 있어요.',
        '동물의 털이나 옷의 실은 구불구불한 고리처럼 생겼어요. 갈고리가 이 고리에 걸려요.',
        '갈고리 하나만 걸릴 때보다 여러 개가 한꺼번에 걸릴 때 훨씬 단단히 붙어요.',
        '동물이 털을 고르거나 비비면 열매가 떨어지고, 씨앗은 새로운 곳에서 싹을 틔워요.'
      ]
    },
    principle: '한쪽에는 휘어지는 갈고리를, 다른 쪽에는 고리를 잔뜩 두면, 누르기만 해도 붙고 힘을 주어 당기면 떨어져 여러 번 다시 쓸 수 있다.',
    human: [
      {
        name: '벨크로',
        text: '조르주 드 메스트랄이 우엉 열매처럼 서로 걸려 붙는 천을 만들었어요. 1951년 스위스에 특허를 신청해 1954년에 받았고, 1955년에는 미국 특허도 받았어요. 미국 특허의 그림에서는 갈고리 털이 난 같은 천 두 장을 맞대어 붙였지만, 오늘날 흔한 벨크로는 갈고리 면과 고리 면을 따로 만들어 짝지어요. 이름은 프랑스어 벨루르(벨벳)와 크로셰(갈고리)에서 따왔어요.',
        photo: {
          src: 'assets/img/velcro-straps.jpg',
          size: [4847, 3072],
          alt: '하얀 바탕 위에 돌돌 말린 검은 벨크로 끈 두 개',
          caption: '물건을 묶는 데 쓰는 벨크로 끈이에요.',
          credit: 'Jacek Halicki', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:2023_Opaski_rzepowe.jpg',
          want: '벨크로 테이프'
        }
      },
      {
        name: '우주에서 물건 고정하기',
        text: '미국 아폴로 계획에서 무중력 상태의 물건을 고정하는 데 쓰이면서 널리 알려졌어요.'
      },
      {
        name: '신발과 의료용 보호대',
        text: '단추나 끈보다 빠르고 쉽게 여닫을 수 있어서 어린이와 노인, 환자를 위한 물건에 많이 쓰여요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '씨앗은 스스로 움직이는 데 힘을 쓰지 않아요. 이미 돌아다니는 동물의 힘을 빌려 여행해요.' },
        { id: 'form', note: '접착제 없이 갈고리 모양만으로 붙어요.' }
      ],
      ethos: '우엉 열매는 할 일을 마치면 흙으로 돌아가지만, 대부분의 벨크로는 나일론이나 폴리에스터 같은 플라스틱이라 잘 썩지 않아요. 자연으로 돌아가는 재료로 만든 갈고리 테이프도 발표됐지만, 널리 쓰이게 하는 것이 다음 과제예요.'
    },
    papers: ['velcro-patent'],
    sourcesNote: '이 페이지에서 드 메스트랄이 본 것이 우엉 열매였다는 이야기는 스위스 특허청(IGE), 세계지식재산기구(WIPO), 벨크로 회사의 글에 나와요. 미국물리학회 소식지(2004)처럼 도꼬마리였다고 적은 글도 있어요. 위의 특허에는 우엉 이야기가 없어요. 스위스 특허의 해는 295638호 특허에서, 열매 크기는 미국 식물 누리집 고 보타니(Go Botany)에서, 아폴로 이야기는 미국 항공우주국(NASA)의 답변에서 봤어요. 자연으로 돌아가는 갈고리 테이프는 일본 회사 구라레(Kuraray)의 2024년 미국 특허(제11,980,259호)에 나와요.',
    people: ['demestral'],
    outside: {
      title: '가을 산책길에서 갈고리 열매 찾기',
      steps: [
        '가을에 긴소매 옷과 긴바지를 입고, 어른과 함께 공원이나 숲 가장자리의 길을 걸어요. 발목보다 높은 풀숲에는 들어가지 않아요. 걷고 나서 옷과 신발을 살펴보면, 길가 풀에 스칠 때 붙은 도꼬마리나 도깨비바늘 열매를 찾을 수도 있어요.',
        '장갑을 끼고 열매를 떼어, 돋보기로 가시 끝 모양을 관찰해요. 갈고리인지, 화살촉처럼 거꾸로 난 가시인지 비교해 보세요.',
        '열매를 면 티셔츠, 털실, 매끈한 비닐에 각각 붙여 봐요. 어디에 가장 잘 붙나요? 얼굴이나 머리카락 쪽으로는 던지지 않아요.'
      ],
      tip: [
        '관찰을 마친 열매는 걸었던 길가에 돌려놓아요. 씨앗이 여행을 마칠 수 있게요. 도꼬마리 열매에는 독이 있으니 입에 넣지 않아요.',
        '가을에는 풀숲의 진드기가 쯔쯔가무시증 같은 병을 옮길 수 있으니, 집에 오면 옷을 털어 빨고 몸을 씻어요. 두 주 안에 열이 나거나 발진이 생기면 바로 병원에 가서, 풀숲 근처에 다녀왔다고 말해요.'
      ],
      guides: [
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' },
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' },
        { title: '도꼬마리 씨앗의 독(미국 수도권 독극물 센터, 영어)', url: 'https://poison.org/articles/are-cocklebur-seeds-safe-to-eat-203' }
      ]
    },
    think: '갈고리와 고리처럼 “두 개가 짝을 이뤄 붙는” 방식은 또 어디에 쓸 수 있을까요?'
  },

  /* ------------------------------------------------------------ 물총새 */
  {
    id: 'kingfisher',
    status: 'ready',
    organism: '물총새',
    sciName: 'Alcedo atthis',
    group: '동물',
    functions: ['reduce-drag', 'quiet'],
    way: { 'reduce-drag': '조금씩 굵어지는 긴 부리로 물을 부드럽게 갈라요', quiet: '부리를 닮은 앞모습 덕분에 고속열차의 터널 소음이 줄었어요' },
    level: 'form',
    question: '물총새는 어떻게 물보라를 거의 일으키지 않고 물속으로 뛰어들까?',
    teaser: '조금씩 굵어지는 긴 부리가 물을 부드럽게 갈라요. 이 부리를 닮은 고속열차 앞모습은 터널 소음을 줄였어요.',
    summary: {
      problem: '공기에서 물로 뛰어들 때 갑자기 커지는 저항을 이겨야 물고기를 잡을 수 있어요.',
      strategy: '길고 뾰족한 부리가 끝에서부터 조금씩 굵어져, 물을 한꺼번에 밀지 않고 부드럽게 갈라요.',
      human: '일본 고속열차 500계 신칸센의 앞모습'
    },
    observe: {
      text: '물총새는 물가 나뭇가지에 앉아 있다가 물고기를 보면 쏜살같이 물속으로 뛰어들어요. 고속 카메라로 보면 물보라가 놀랄 만큼 작아요. 우리나라에서는 주로 여름에 하천과 저수지에서 볼 수 있어요.',
      photo: {
        src: 'assets/img/kingfisher-diving.jpg',
        size: [565, 852],
        alt: '물총새가 부리를 아래로 곧게 세우고 물을 향해 뛰어드는 순간',
        caption: '물고기를 보고 물속으로 뛰어드는 물총새예요. 부리부터 곧게 내리꽂아요.',
        credit: 'Ryan Cheng', license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Alcedo_atthis_-diving-8e.jpg',
        focus: 'center 25%',
        want: '물속으로 뛰어드는 물총새'
      }
    },
    zoom: [
      {
        label: '물총새',
        scale: '몸길이 약 17 cm',
        text: '참새보다 조금 큰 새예요. 몸에 비해 부리가 아주 길어요.',
        photo: {
          src: 'assets/img/kingfisher-perched.jpg',
          size: [2000, 2000],
          alt: '나뭇가지에 앉아 옆을 보는 물총새. 파란 등과 주황색 배, 긴 부리가 보여요',
          caption: '나뭇가지에 앉은 물총새예요. 독일 마르부르크에서 찍었어요.',
          credit: 'Andreas Trepte', license: 'CC BY-SA 2.5',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Common_Kingfisher_Alcedo_atthis.jpg',
          want: '나뭇가지에 앉은 물총새'
        }
      },
      {
        label: '부리 옆모습',
        scale: '부리',
        text: '부리는 끝에서 머리 쪽으로 갈수록 조금씩 굵어져요. 굵기가 갑자기 변하는 곳이 없어요.',
        photo: {
          src: 'assets/img/kingfisher-beak.jpg',
          size: [2866, 2866],
          alt: '옆모습의 물총새. 길고 뾰족한 부리가 끝에서 머리 쪽으로 조금씩 굵어져요',
          caption: '물총새 암컷의 옆모습이에요. 부리 끝에서 머리까지 굵기가 고르게 늘어나요. 헝가리에서 찍었어요.',
          credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Common_kingfisher_(Alcedo_atthis_ispida)_female.jpg',
          want: '물총새 부리 옆모습 근접 사진'
        }
      },
      {
        label: '500계 신칸센',
        scale: '앞부분 길이 약 15 m',
        text: '물총새 부리처럼 앞부분이 길고 조금씩 굵어지는 모양이에요.',
        photo: {
          src: 'assets/img/shinkansen-500-nose.jpg',
          size: [2560, 1920],
          alt: '박물관에 전시된 500계 신칸센 맨 앞 칸. 길고 뾰족한 앞부분이 보여요',
          caption: '교토 철도 박물관에 전시된 500계 신칸센의 맨 앞 칸이에요.',
          credit: 'Tokumeigakarinoaoshima', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kyoto_Railway_Museum_(14)_-_JR_WEST_Shinkansen_Series_500_car_521-1.jpg',
          want: '500계 신칸센의 앞모습'
        }
      }
    ],
    how: {
      diagram: 'kingfisher',
      steps: [
        '고속열차가 시속 300 km 가까운 속도로 좁은 터널에 들어가면, 앞쪽 공기가 피할 곳 없이 한꺼번에 눌려요.',
        '눌린 공기는 압력 파도가 되어 터널 반대편 출구로 튀어나오며 “펑” 하는 큰 소리를 내요. 이것을 [[터널 소음]]이라고 해요.',
        '앞부분이 물총새 부리처럼 길고 조금씩 굵어지면, 공기가 한꺼번에 눌리지 않고 천천히 밀려나 압력 파도가 약해져요.',
        '새 앞모습으로 터널 소음이 줄었어요. 500계는 300계보다 더 빨리 달리면서도 전기를 약 13~15% 덜 썼어요. 다만 나카쓰는 전기를 아낀 주된 까닭이 앞모습이 아니라, 둥근 차체 단면 덕분에 [[공기 저항]]이 줄어든 것이라고 설명했어요.'
      ]
    },
    principle: '앞부분의 굵기를 갑자기가 아니라 조금씩 늘리면, 앞에 있는 공기나 물이 한꺼번에 눌리지 않고 부드럽게 비켜나 저항과 충격이 줄어든다.',
    human: [
      {
        name: '500계 신칸센의 앞부분',
        text: '일본 철도회사 JR 서일본의 엔지니어이자 들새 관찰가였던 나카쓰 에이지가 물총새 부리에서 실마리를 얻었어요. 500계는 1997년부터 달렸어요. JR 서일본은 2027년 1월 13일 정기 운행을 끝내고, 2027년 7월에는 모든 영업 운행을 마칠 예정이라고 발표했어요.',
        photo: {
          src: 'assets/img/shinkansen-500-departing.jpg',
          size: [2160, 1440],
          alt: '역 승강장을 떠나는 500계 신칸센의 앞모습',
          caption: '도쿄역을 떠나는 500계 신칸센이에요.',
          credit: 'Tennen-Gas', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:JR_West_500_024.jpg',
          want: '달리는 500계 신칸센'
        }
      },
      {
        name: '올빼미 깃털과 팬터그래프',
        text: '같은 열차의 [[팬터그래프]]에는 조용히 나는 올빼미의 깃털을 참고한 톱니 모양 돌기를 달아 바람 소리를 줄였어요. 이 팬터그래프는 2008~2010년 열차를 8칸으로 줄여 고칠 때 다른 것으로 바뀌어, 지금은 쓰이지 않아요.'
      },
      {
        name: '펭귄 몸과 팬터그래프 받침',
        text: '팬터그래프를 받치는 부분은 물속에서 저항이 적은 펭귄의 몸 모양을 참고했다는 이야기가 널리 퍼져 있어요. 하지만 나카쓰 에이지가 직접 쓴 글과 JR 서일본의 기술 자료에서는 펭귄 이야기를 찾지 못했어요. 이 부분도 2008~2010년 팬터그래프를 바꿀 때 함께 바뀌어, 지금은 쓰이지 않아요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '부리 모양 하나로 공기와 물, 두 환경 모두에서 잘 움직여요.' },
        { id: 'energy', note: '저항이 줄면 같은 거리를 가는 데 드는 에너지가 줄어요.' }
      ],
      ethos: '이 이야기에서 눈여겨볼 점은 해답을 찾은 엔지니어가 들새를 관찰하던 사람이었다는 거예요. 자연을 가까이서 오래 본 사람이 해답을 알아봤어요.'
    },
    papers: ['nakatsu-500-2002', 'nakatsu-500-2018', 'jrw-500-1997', 'train-nose-1996'],
    sourcesNote: '500계 이야기는 시험 주행을 이끈 나카쓰 에이지의 강연과 글로 널리 알려졌어요. 위의 2002년 글과 2018년 글은 나카쓰가 직접 쓴 것이고, 1997년 글은 JR 서일본의 기술자 요시에 노리히코가 500계를 소개한 거예요. 1996년 논문은 500계를 개발하던 무렵, 일본 철도종합기술연구소 연구진이 터널 소음을 줄이는 앞모습을 찾은 연구예요. 23,000 kWh와 20,000 kWh는 나카쓰가 전한 JR 서일본의 측정값이에요. 전기를 아낀 까닭으로 나카쓰는 둥근 차체 단면을 꼽았지만, 1997년 글은 더 뾰족해진 앞모습, 300계보다 약 10% 작아진 단면, 매끈하게 다듬은 겉면을 함께 꼽았어요.',
    people: ['nakatsu'],
    outside: {
      title: '산책길에서 물총새 찾아보기',
      steps: [
        '여름에 어른과 함께 하천이나 저수지의 산책길을 걸으며, 물 위로 뻗은 나뭇가지를 살펴봐요. 청록색 등과 주황색 배가 보이면 물총새예요. 산책길을 벗어나 물 가까이 내려가지 않고, 물건이 물에 빠져도 건지러 가지 않아요.',
        '물총새가 뛰어드는 순간을 지켜보고, 물보라가 얼마나 튀는지 눈여겨봐요. 집에 오면 물을 담은 대야에 작은 돌을 떨어뜨려 그 물보라와 비교해 보세요.',
        '이번에는 같은 양의 찰흙을 하나는 뭉툭하게, 하나는 뾰족하게 빚어요. 같은 높이에서 대야에 떨어뜨리고, 튀는 물의 양을 비교해 봐요.'
      ],
      tip: [
        '비가 많이 온 날에도, 그 뒤 물이 불어 있는 동안에도 물가에 가지 않아요. 가장 더운 시간도 피해요.',
        '새는 멀리서 쌍안경으로 보고, 둥지 근처에는 가까이 가지 않아요. 쌍안경으로는 절대 해를 보지 말아요. 눈을 크게 다칠 수 있어요.'
      ],
      guides: [
        { title: '여름철 물놀이 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=summerWaterPlay&menuSn=4' },
        { title: '호우 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=heavyRain&menuSn=4' },
        { title: '해를 볼 때의 안전(미국 항공우주국 NASA, 영어)', url: 'https://science.nasa.gov/eclipses/safety/' }
      ]
    },
    think: '자동차, 자전거 헬멧, 배처럼 “앞부분의 모양”이 중요한 물건은 또 무엇이 있을까요?'
  },

  /* ------------------------------------------------------------ 게코도마뱀 */
  {
    id: 'gecko',
    status: 'ready',
    organism: '게코도마뱀',
    sciName: 'Gekko gecko',
    group: '동물',
    functions: ['attach'],
    way: { attach: '아주 가는 털 수백만 가닥을 벽에 바짝 대요' },
    kin: [
      { id: 'electric-ray', why: '아주 약한 전기를 내는 세포를 층층이 쌓아 센 전기를 내요' },
      { id: 'pitcher-plant', why: '입구에 얇은 물막을 둘러, 개미 발이 붙지 못하게 해요' }
    ],
    level: 'form',
    question: '게코도마뱀은 어떻게 유리 벽을 거꾸로 걸을까?',
    teaser: '발가락 밑의 아주 가는 털 수백만 가닥이 벽에 바짝 다가가 붙어요. 접착제도 물기도 없이요.',
    summary: {
      problem: '나무줄기, 바위, 매끈한 잎 위를 재빨리 오르내리며 먹이를 잡고 천적을 피해야 해요.',
      strategy: '발가락 밑의 털이 끝에서 수백 갈래로 갈라져 벽에 아주 가까이 닿아요. 이렇게 가까워지면 분자 사이의 약한 끌림이 수없이 모여 몸을 붙잡아요.',
      human: '접착제 없이 붙었다 떨어지는 게코 테이프, 벽을 오르는 로봇, 우주에서 쓸 집게'
    },
    observe: {
      text: '게코도마뱀은 유리창이나 천장에 거꾸로 매달려도 떨어지지 않아요. 그런데 발을 뗄 때는 발가락을 끝부터 말아 올리듯 순식간에 떼어 내요. 붙을 때도 떨어질 때도 힘을 거의 쓰지 않는 것처럼 보여요.',
      photo: {
          src: 'assets/img/gecko-underside-glass.jpg',
          size: [1465, 1877],
          alt: '유리 벽에 붙은 게코도마뱀을 아래에서 본 모습',
          caption: '유리에 붙은 게코도마뱀을 아래에서 찍었어요. 넓적한 발가락이 유리에 바짝 붙어 있어요.',
          credit: 'Sibinpthomas',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gecko_feet.jpg',
          want: '유리 벽에 붙은 게코도마뱀을 아래에서 본 모습'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 30 cm',
        text: '토케이게코는 게코도마뱀 가운데 큰 편이에요. 발가락 끝이 넓적하고, 밑면에 가로줄 무늬가 있어요.',
        photo: {
          src: 'assets/img/gecko-tokay.jpg',
          size: [1600, 1200],
          alt: '파란 벽에 붙은 토케이게코',
          caption: '벽에 붙은 토케이게코예요. 태국 팍총에서 찍었어요.',
          credit: 'Bernard DUPONT from FRANCE',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tokay_Gecko_(Gekko_gecko)_(7109782823).jpg',
          want: '토케이게코 전체 모습'
        }
      },
      {
        label: '발가락 밑면',
        scale: '털 길이 약 0.1 mm',
        text: '가로줄처럼 보이는 것은 얇은 주름 판이에요. 판마다 아주 가는 털([[강모]])이 빽빽하게 나 있어요. 발가락 전체에 수백만 가닥이에요.',
        photo: {
          src: 'assets/img/gecko-toe-pads.jpg',
          size: [1871, 1955],
          alt: '유리 위 게코도마뱀 발바닥의 가로줄 주름 판',
          caption: '유리 벽을 걷는 게코도마뱀의 발바닥이에요. 발가락마다 가로줄 같은 주름 판이 보여요.',
          credit: 'Bjørn Christian Tørrissen',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gecko_foot_on_glass.JPG',
          want: '게코도마뱀 발가락 밑면의 주름 판 근접 사진'
        }
      },
      {
        label: '전자현미경으로',
        scale: '털끝 약 0.2 µm',
        text: '털 한 가닥의 끝은 다시 수백 갈래로 갈라지고, 갈래 끝은 납작한 주걱 모양이에요. 주걱 하나의 너비는 약 0.2 µm로, 눈에 보이는 빛의 파장보다도 작아요.',
        photo: {
          src: 'assets/img/gecko-setae-sem.jpg',
          size: [2141, 1604],
          alt: '게코도마뱀 허물의 발가락 털과 몸 피부를 전자현미경으로 본 네 장의 사진',
          caption: '게코도마뱀이 벗은 허물을 전자현미경으로 봤어요. 위 두 장(a, b)은 발가락, 아래 두 장(c, d)은 열 배 가까이 더 크게 본 몸 피부예요. 몸에는 아주 짧은 돌기만 있고, 긴 털(강모)은 발가락에만 숲처럼 빽빽해요. 막대는 위가 10 µm, 아래가 1 µm예요. 위 사진으로는 털끝의 주걱까지 보이지 않아요.',
          credit: 'Jain 외 4명 (2015), Scientific Reports 그림 1',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/srep09594',
          want: '전자현미경으로 본 게코도마뱀의 강모와 주걱'
        }
      }
    ],
    how: {
      diagram: 'gecko',
      steps: [
        '두 물체가 아주 가까이 다가가면 분자 사이에 서로 살짝 끌어당기는 힘이 생겨요. 이것을 [[반데르발스 힘]]이라고 해요. 너무 약해서 평소에는 느끼지 못해요.',
        '굵은 털 하나는 울퉁불퉁한 벽에 몇 군데만 닿아요. 하지만 털끝이 수백 갈래로 갈라지면, 갈래마다 벽의 굴곡을 따라 바짝 다가갈 수 있어요.',
        '수백만 가닥의 [[강모]]와 그 끝의 셀 수 없이 많은 주걱이 저마다 조금씩 끌어당기니, 모두 합치면 몸무게를 넉넉히 버티는 힘이 돼요. 유리 같은 표면에서는 반데르발스 힘보다 다른 끌림의 몫이 더 크다는 2021년 연구도 있어요.',
        '붙는 힘은 털을 벽에 나란히 당길 때 강하고, 털이 벽과 이루는 각도가 커지면 약해져요. 그래서 발가락을 끝부터 말아 올리면 힘을 거의 들이지 않고 떨어져요.'
      ]
    },
    principle: '하나의 굵은 접촉을 아주 많은 가는 접촉으로 쪼개면, 끈끈한 물질 없이도 표면에 단단히 붙고, 당기는 각도만 바꿔 쉽게 뗄 수 있다.',
    human: [
      {
        name: '게코 테이프',
        text: '2003년 영국 맨체스터 대학 연구진이 플라스틱으로 아주 가는 기둥을 빽빽하게 세운 테이프를 만들었어요. 접착제 없이도 붙었다 떨어졌지만, 오래 쓰지는 못했어요. 지금은 같은 원리의 패드로 유리나 금속판을 집어 드는 공장용 로봇 집게가 팔리고 있어요.'
      },
      {
        name: '벽을 오르는 로봇',
        text: '미국 스탠퍼드 대학의 로봇 “스티키봇”은 게코 발을 흉내 낸 발바닥으로 유리 벽을 올랐어요.'
      },
      {
        name: '우주에서 쓸 집게',
        text: '접착제와 달리 마르지 않고 진공에서도 붙기 때문에, 미국 스탠퍼드 대학과 미국 항공우주국(NASA) 제트추진연구소는 2017년 게코 원리로 떠다니는 물건을 잡는 집게 시제품을 함께 만들었어요. 2021년에는 국제우주정거장 안에서 로봇이 이런 집게로 벽에 붙는 시험도 했지만, 우주정거장 밖에서 쓰는 것은 아직 연구 단계예요.',
        photo: {
          src: 'assets/img/gecko-gripper-iss.jpg',
          size: [1280, 1920],
          alt: '국제우주정거장 안에서 거꾸로 뜬 우주비행사 아래로, 옆에 검은 팔이 달린 노란 상자 모양 로봇이 떠 있는 모습',
          caption: '2021년 4월 국제우주정거장에서 우주비행사 빅터 글로버가, 게코 원리의 접착 패드 집게를 단 로봇 ‘애스트로비’(노란 상자)를 시험하는 모습이에요.',
          credit: 'NASA', license: 'Public domain',
          licenseUrl: '',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Iss064e059451.jpg',
          want: '게코 원리의 집게'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '접착제라는 재료 대신 털의 모양과 크기로 붙어요.' },
        { id: 'energy', note: '붙을 때도 뗄 때도 힘을 거의 쓰지 않아요. 털의 각도만 바꾸면 돼요.' }
      ],
      ethos: '게코의 털은 수없이 붙였다 떼도 붙는 힘이 줄지 않고, 걷는 동안 먼지도 저절로 털려 나가요. 사람이 만든 게코 테이프는 아직 먼지에 약하고, 오래 쓰면 힘이 떨어져요. 매끈한 표면에서 게코 발만큼 스스로 깨끗해지는 테이프가 2014년에 실험실에서 나왔지만, 지금 팔리는 로봇 집게는 패드를 닦아 가며 써야 해요.'
    },
    papers: ['gecko-paper', 'gecko-vdw'],
    sourcesNote: '이 페이지에서 털의 수와 크기, 떼는 각도는 위의 두 논문에 나와요. 2000년 논문은 요약만 봤어요. 유리 같은 표면에서 다른 끌림이 일한다는 이야기는 Singla 외 6명(2021), 걸으며 발이 깨끗해진다는 이야기는 Hansen과 Autumn(2005)의 논문에 나와요. 습기와 정전기가 얼마나 보태는지는 연구마다 결과가 달라요. 2003년 게코 테이프, 2014년 스스로 깨끗해지는 테이프, 2022년에 나온 우주정거장 시험 논문도 요약에서 봤어요. 파는 로봇 집게 이야기는 만든 회사 온로봇(OnRobot)의 설명이에요.',
    people: ['full', 'cutkosky'],
    outside: {
      title: '테이프를 떼는 각도에 따라 드는 힘 비교하기',
      steps: [
        '마스킹테이프를 책상에 같은 길이로 두 줄 붙이고 손으로 꾹 눌러요.',
        '하나는 테이프 끝을 책상과 거의 나란하게 낮게 당겨 봐요.',
        '다른 하나는 테이프 끝을 세워서, 끝부터 말아 올리듯 떼어 봐요. 어느 쪽이 더 쉽게 떨어지나요? 게코가 발가락을 말아 올리는 까닭을 생각해 봐요.'
      ],
      tip: '여름밤 남부 지방에서는 창문 불빛 근처에서 도마뱀붙이를 만날 수도 있어요. 잡지 말고 유리 너머로 발바닥을 관찰해요.'
    },
    think: '접착제 없이 붙였다 뗐다 여러 번 쓸 수 있는 방법이 있다면, 어디에 쓰고 싶나요?'
  },

  /* ------------------------------------------------------------ 홍합 */
  {
    id: 'mussel',
    status: 'ready',
    organism: '홍합',
    sciName: 'Mytilus edulis',
    group: '바다 생물',
    functions: ['attach'],
    way: { attach: '젖은 바위에도 붙는 접착판을 실 끝에 달아요' },
    kin: [{ id: 'shipworm', why: '같은 조개 무리인데, 껍데기로 나무를 긁어 굴을 파요' }],
    level: 'process',
    question: '홍합은 어떻게 파도 속에서도 바위에 붙어 있을까?',
    teaser: '발에서 실(족사)을 뽑아 바위에 붙여요. 실 끝의 접착판은 젖은 바위에도 달라붙어요.',
    summary: {
      problem: '파도가 치는 바닷가 바위에 붙어 살아야 해요. 그런데 물속에서는 보통의 접착제가 잘 붙지 않아요.',
      strategy: '발에서 가는 실을 여러 가닥 뽑아, 실 끝의 작은 접착판을 바위에 붙여요. 접착판의 단백질에는 [[도파]]라는 성분이 많아 젖은 바위에도 달라붙어요.',
      human: '도파민을 녹인 물에 담그기만 하면 거의 모든 물체를 덮는 코팅, 젖은 몸속에서 피를 멎게 하는 수술용 패드'
    },
    observe: {
      text: '썰물 때 바닷가 바위를 보면 홍합이 다닥다닥 붙어 있어요. 손으로 당겨도 잘 안 떨어지고, 껍데기 틈으로 수염 같은 실 뭉치가 딸려 나와요. 이 실이 [[족사]]예요.',
      photo: {
          src: 'assets/img/mussel-rocks.jpg',
          size: [2272, 1704],
          alt: '바닷가 바위에 붙어 자라는 어린 홍합들',
          caption: '스코틀랜드 바닷가 바위에 붙어 자라는 어린 홍합들이에요.',
          credit: 'Jock from Linlithgow, Scotland, UK',
          license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mytilus_edulis_(2575833503).jpg',
          want: '바닷가 바위에 다닥다닥 붙은 홍합'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '껍데기 길이 약 5~10 cm',
        text: '진한 남색 껍데기 두 장이 맞물려 있어요. 껍데기 틈으로 실 뭉치가 나와 바위에 닿아 있어요.',
        photo: {
          src: 'assets/img/mussel-byssus-rock.jpg',
          size: [1200, 1800],
          alt: '족사로 바위에 붙은 홍합',
          caption: '바위에 붙은 홍합이에요. 껍데기 틈으로 나온 족사가 바위를 붙잡고 있어요. 미국 샌프란시스코 오션 비치에서 찍었어요.',
          credit: 'Brocken Inaglory',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mytilus_with_byssus.jpg',
          want: '홍합 껍데기와 족사'
        }
      },
      {
        label: '실 한 가닥',
        scale: '족사',
        text: '실은 발에서 한 가닥씩 만들어져요. 바위 쪽은 뻣뻣하고 몸 쪽은 잘 늘어나서, 파도가 세게 당겨도 충격을 나눠 받아요.',
        photo: {
          src: 'assets/img/mussel-byssus-threads.jpg',
          size: [1024, 679],
          alt: '홍합에서 뻗어 나온 족사 다발',
          caption: '홍합에서 뻗어 나온 족사 다발이에요.',
          credit: 'jkirkhart35',
          license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mussel_%26_Byssal_Threads.jpg',
          want: '홍합의 족사 근접 사진'
        }
      },
      {
        label: '접착판',
        scale: '실 끝',
        text: '실 끝은 작은 원반처럼 퍼져 바위에 붙어요. 이 접착판의 단백질에는 [[도파]]가 많아요. 도파는 젖은 표면에도 달라붙는 데 큰 역할을 해요.',
        photo: {
          src: 'assets/img/mussel-byssus-figure.jpg',
          size: [946, 696],
          alt: '족사를 붙이는 홍합, 홍합 발의 CT 영상, 족사 각 부분의 전자현미경 사진을 모은 논문 그림',
          caption: '홍합이 족사를 만드는 과정을 모은 논문 그림이에요. 왼쪽(a)은 투명한 판에 족사를 붙이는 홍합, 가운데(b)는 홍합 발을 CT로 찍은 영상이에요. 오른쪽(c)의 노란 실은 족사를 그린 그림이고, 동그라미 안은 전자현미경 사진이에요. 맨 아래 초록 동그라미가 스펀지처럼 구멍이 숭숭 난 접착판 속이에요.',
          credit: 'Priemel 외 3명 (2017), Nature Communications 그림 1',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/ncomms14539',
          want: '족사 끝 접착판 확대 사진'
        }
      }
    ],
    how: {
      diagram: 'mussel',
      steps: [
        '홍합은 발을 바위에 대고, 발 아래쪽 홈에 여러 단백질을 쏟아 내 실 한 가닥을 빚어요. 틀에 부어 모양을 만드는 것과 비슷해요.',
        '실 끝의 접착판에는 [[도파]]가 많은 단백질이 있어요. 도파는 젖은 바위 표면에도 단단히 결합해요. 하지만 도파 혼자 하는 일은 아니에요. 함께 든 라이신(lysine)이라는 성분이 바위 표면의 소금기를 밀어내고, 홍합은 발로 덮은 곳을 산성으로 만들어 도파가 산소에 망가지지 않게 지켜요.',
        '실 한 가닥의 바위 쪽은 뻣뻣하고 몸 쪽은 잘 늘어나요. 파도가 세게 당기면 뻣뻣한 쪽도 함께 늘어나며 충격을 흡수해요.',
        '여러 가닥이 여러 방향으로 뻗어 있어서, 어느 쪽에서 파도가 쳐도 힘이 여러 실로 나뉘어요.'
      ]
    },
    principle: '젖은 표면에도 결합하는 성분을 접착제에 넣고, 뻣뻣한 부분과 늘어나는 부분을 이어 충격을 나누면, 물속에서도 오래 붙어 있을 수 있다.',
    human: [
      {
        name: '용액에 담그는 코팅',
        text: '2007년 미국 노스웨스턴 대학 연구진은 홍합 접착 단백질의 성분을 닮은 도파민 용액에 물건을 담그기만 하면, 금속과 플라스틱, 도자기까지 거의 모든 표면에 얇은 막이 생긴다는 것을 보여 줬어요. 이 막 위에 다른 기능을 덧입힐 수 있어요.'
      },
      {
        name: '젖은 곳에 쓰는 의료용 접착제',
        text: '피와 체액으로 젖은 몸속에서 상처를 붙이거나 피를 멈추게 하는 접착제도 홍합에게 배워 만들어요. 수술할 때 붙여 피를 멎게 하는 우리나라 패드는 2019년에 식품의약품안전처 허가를 받았고, 빛으로 굳혀 상처를 붙이는 접착제는 사람 몸에서 시험하는 단계까지 왔어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'local', note: '바닷물 속이라는 조건에 맞춰, 젖은 곳에서도 붙는 화학을 써요.' },
        { id: 'form', note: '실 한 가닥 안에서도 뻣뻣한 곳과 늘어나는 곳을 나눠 파도의 충격을 받아 내요.' }
      ],
      ethos: '홍합은 차가운 바닷물 속에서 몸이 만든 단백질로 접착제를 만들어요. 독한 용매나 높은 열이 필요 없어요. 사람이 만드는 많은 접착제는 석유에서 얻은 원료와 독한 용매를 쓰고, 붙인 물건을 나중에 재활용하기 어렵게 만들어요.'
    },
    papers: ['mussel-dopa', 'mussel-coating', 'mussel-footwork'],
    sourcesNote: '이 페이지에서 실의 뻣뻣한 쪽과 늘어나는 쪽, 산성으로 만드는 발, 도파 혼자 하는 일이 아니라는 말은 위의 2017년 논문에 나와요. 1981년 논문은 요약만 봤어요. 라이신은 Maier 외 4명(2015)의 논문 요약에서, 뻣뻣한 쪽도 늘어나며 충격을 받아 낸다는 이야기는 Areyano 외 7명(2022)의 논문에서 봤어요. 우리나라 패드는 「바이오스펙테이터」(2019), 빛으로 굳히는 접착제는 「코메디닷컴」(2026) 기사로 확인했어요. 연구에 쓴 홍합은 대부분 유럽과 북아메리카의 종이에요. 우리 바닷가에 사는 지중해담치(Mytilus galloprovincialis)는 이들과 아주 가까운 종이에요.',
    people: ['benyus'],
    outside: {
      title: '바닷가 바위에서 홍합의 실 살펴보기',
      steps: [
        '떠나기 전에 어른과 함께 국립해양조사원 누리집에서 물이 가장 많이 빠지는 시간을 찾아봐요. 파도가 높거나 날씨 특보가 내린 날에는 가지 않아요.',
        '바닷가에는 꼭 어른과 함께 가요. 물이 빠졌을 때 신발을 신고 모래밭에 서서, 낮은 바위에 홍합이 모여 붙은 곳을 찾아요. 바위와 방파제, 그 앞에 쌓인 콘크리트 덩어리(테트라포드)에는 올라가지 않아요. 물이 다시 들어오기 전에 모래밭에서 나와요.',
        '껍데기 틈에서 바위로 뻗은 실을 찾아, 몇 가닥인지, 어느 방향으로 뻗었는지 눈으로만 살펴봐요. 틈에 손을 넣지 않아요.',
        '고무장갑을 끼고, 시장에서 산 홍합의 수염을 당겨 봐요. 껍데기 가장자리에 베이지 않게 조심해요. 어느 부분이 잘 늘어나고, 어느 부분이 뻣뻣한가요? 만진 뒤에는 비누로 손을 씻어요.'
      ],
      tip: '바위에 붙어 사는 홍합은 떼어 내지 말고 관찰만 해요. 떨어진 홍합은 실을 처음부터 다시 만들어야 해요. 바위틈에서 작은 문어를 보면 독이 있을 수 있으니, 만지지 말고 어른에게 알려요. 죽은 해파리도 쏠 수 있으니 만지지 않아요.',
      guides: [
        { title: '바닷물이 들고 나는 시간(국립해양조사원 스마트 조석예보)', url: 'https://www.khoa.go.kr/swtc/main.do' },
        { title: '연안 안전사고 안내(해양경찰청)', url: 'https://www.kcg.go.kr/kcg/na/ntt/selectNttInfo.do?nttSn=31689' },
        { title: '여름철 물놀이 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=summerWaterPlay&menuSn=4' },
        { title: '파란고리문어류 물림 사고(국립수산과학원)', url: 'https://www.nifs.go.kr/news/actionNewsView.do?MENU_ID=M0000307&NEWS_SEQ=2058&NEWS_D_DATE_BEGIN=2010-01-01&NEWS_D_DATE_END=2024-01-12&PARENT_NEWS_HG_CODE=&NEWS_D_SUBJECT=&selectPage=149' },
        { title: '비브리오패혈증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/310858/artclView.do' }
      ]
    },
    think: '물속이나 비 오는 날에도 잘 붙어야 하는 물건은 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 소금쟁이 */
  {
    id: 'water-strider',
    status: 'ready',
    organism: '소금쟁이',
    sciName: 'Gerridae',
    group: '곤충',
    functions: ['repel-water'],
    way: { 'repel-water': '가는 털 사이에 공기를 가둬 물에 젖지 않아요' },
    kin: [{ id: 'moon-jellyfish', why: '헤엄치며 만든 물 고리가, 쉬는 동안 몸을 한 번 더 밀어 줘요' }],
    level: 'form',
    question: '소금쟁이는 어떻게 물 위를 걸을까?',
    teaser: '다리를 덮은 아주 가는 털 사이에 공기가 갇혀, 다리가 젖지 않고 물 위에 떠요.',
    summary: {
      problem: '물 위에 떨어진 곤충을 잡아먹고 살아요. 물에 빠져 몸이 젖으면 다시 올라오기 힘들어요.',
      strategy: '다리에 아주 가는 털이 비스듬히 빽빽하게 나 있고, 털마다 더 가는 홈이 파여 있어요. 털 사이에 공기가 갇혀 다리가 젖지 않고, 물의 [[표면 장력]]이 다리를 받쳐요.',
      human: '물 위를 걷고 뛰어오르는 작은 로봇, 물에 젖지 않는 표면 연구'
    },
    observe: {
      text: '연못이나 느린 개울에서 소금쟁이가 물 위를 미끄러지듯 다녀요. 맑은 날 바닥을 보면 다리가 닿은 자리마다 동그란 그림자가 생겨요. 다리가 물을 뚫지 않고 살짝 눌러 오목한 자국을 만들기 때문이에요.',
      photo: {
          src: 'assets/img/strider-pond-skaters.jpg',
          size: [3976, 2651],
          alt: '개울 물 위에 떠 있는 소금쟁이 여러 마리',
          caption: '개울 물 위의 소금쟁이들이에요. 영국 햄프셔에서 찍었어요.',
          credit: 'Charles J. Sharp',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pond_skaters_(Gerris_lacustris).jpg',
          want: '물 위에 떠 있는 소금쟁이'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 1~2 cm',
        text: '긴 가운뎃다리와 뒷다리를 넓게 벌려 몸무게를 나눠 실어요. 짧은 앞다리로는 먹이를 붙잡아요.',
        photo: {
          src: 'assets/img/strider-adult.jpg',
          size: [1024, 768],
          alt: '긴 다리를 벌리고 물 위에 선 소금쟁이',
          caption: '긴 다리를 넓게 벌리고 물 위에 서 있는 소금쟁이예요.',
          credit: 'Bruce J. Marlin',
          license: 'CC BY-SA 2.5',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Water_strider_G_remigis.jpg',
          want: '소금쟁이 전체 모습'
        }
      },
      {
        label: '물 위의 그림자',
        scale: '다리가 만든 오목한 자국',
        text: '다리가 닿은 곳의 물이 오목하게 눌려 빛이 휘면서 바닥에 둥근 그림자가 생겨요. 다리는 물 표면을 뚫고 들어가지 않아요.',
        photo: {
          src: 'assets/img/strider-shadows.jpg',
          size: [3888, 2592],
          alt: '물결 사이로 바닥에 비친 소금쟁이 다리의 둥근 그림자',
          caption: '짝짓기 중인 소금쟁이(일부러 초점을 흐렸어요)가 만든 물결과 바닥에 비친 그림자예요. 다리가 누른 자리마다 둥근 그림자가 생겨요.',
          credit: 'Brocken Inaglory',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Surface_waves_and_water_striders.JPG',
          want: '소금쟁이 다리가 만든 물 표면의 오목한 자국이나 그림자'
        }
      },
      {
        label: '전자현미경으로',
        scale: '털 굵기 3 µm 이하',
        text: '다리에는 바늘 같은 털이 한 방향으로 비스듬히 빽빽하게 나 있어요. 털 하나하나에는 다시 아주 가는 홈이 길게 파여 있어요.',
        photo: {
          src: 'assets/img/strider-leg-hairs-sem.jpg',
          size: [660, 455],
          alt: '소금쟁이 가운뎃다리에 비스듬히 빽빽하게 난 털을 전자현미경으로 본 모습',
          caption: '소금쟁이 가운뎃다리를 전자현미경으로 봤어요. 길이 약 50 µm, 굵기 3 µm보다 가는 털이 한쪽으로 비스듬히 빽빽하게 나 있어요. 왼쪽 아래 막대가 50 µm예요.',
          credit: 'Uesugi 외 2명 (2023), Cyborg and Bionic Systems 그림 1',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.34133/cbsystems.0061',
          want: '전자현미경으로 본 소금쟁이 다리 털'
        }
      }
    ],
    how: {
      diagram: 'waterstrider',
      steps: [
        '물 표면에서는 물 분자끼리 서로 잡아당겨 얇은 막처럼 팽팽해요. 이것을 [[표면 장력]]이라고 해요.',
        '소금쟁이 다리의 털은 물을 싫어하고, 털과 털 사이, 털의 홈 속에 공기가 갇혀요. 그래서 물이 털 사이로 스며들지 못해요.',
        '젖지 않은 다리는 물을 뚫지 않고 표면을 오목하게 누르기만 해요. 물이 다시 평평해지려는 힘이 다리를 받쳐요. 다리 하나가 몸무게의 약 15배까지 버텨요.',
        '나아갈 때는 가운뎃다리로 물을 뒤로 밀어요. 이때 다리 뒤에 작은 소용돌이가 생기고, 그 반동으로 몸이 앞으로 미끄러져요.'
      ]
    },
    principle: '아주 가는 털을 빽빽하게 세우고 그 사이에 공기를 가두면, 물이 스며들지 못해 표면 장력만으로 무게를 받칠 수 있다.',
    human: [
      {
        name: '물 위를 미끄러지는 로봇',
        text: '2003년 미국 MIT 연구진은 소금쟁이가 물을 미는 방법을 밝히면서, 같은 원리로 물 위를 미끄러지는 작은 로봇을 만들었어요.'
      },
      {
        name: '물 위에서 뛰어오르는 로봇',
        text: '2015년 서울대학교와 미국 하버드 대학 연구진은 소금쟁이처럼 물 표면을 깨뜨리지 않고 뛰어오르는 곤충 로봇을 만들었어요.'
      },
      {
        name: '젖지 않는 표면',
        text: '털과 홈이 겹친 구조를 흉내 내, 물에 잘 뜨고 젖지 않는 재료가 연구되고 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '물을 튕기는 데 특별한 물질보다 털의 모양과 배열이 중요해요.' },
        { id: 'energy', note: '헤엄치지 않고 물의 표면 장력에 몸을 맡겨, 떠 있는 데 힘을 쓰지 않아요.' }
      ],
      ethos: '소금쟁이는 물 표면이 깨끗해야 살 수 있어요. 세제나 기름이 섞이면 [[표면 장력]]이 약해지고 털도 젖어서 물에 빠져요. 하지만 소금쟁이가 산다고 꼭 맑은 물은 아니에요. 맑은 2등급 물에도, 탁한 3등급 물에도 살아요.'
    },
    papers: ['strider-legs', 'strider-propulsion', 'strider-waterwalk'],
    sourcesNote: '이 페이지에서 털과 홈, 2003년 로봇은 위의 두 논문(2004, 2003) 요약에 나와요. 몸무게의 15배는 2004년 논문의 연구 팀이 함께 쓴 Feng 외 4명(2007)의 논문 요약에서, 다리를 물에 아주 천천히 눌러 쟀다는 말은 Uesugi 외 2명(2023)의 논문에서 봤어요. 세제를 넣으면 털이 젖어 가라앉는다는 이야기는 2010년 논문에서, 기름은 Black 외 3명(2021)의 논문 요약에서 봤어요. 물의 등급은 경상북도 민물고기연구센터 누리집에 나와요. 2015년 로봇은 지은이 대학 누리집에 있는 논문으로 확인했어요. 두 로봇은 연구용이고, 2026년 12월까지 파는 제품은 찾지 못했어요. 나아가는 힘에서 물결이 차지하는 몫은 연구마다 달라요.',
    people: ['cho-kyujin'],
    outside: {
      title: '물 위에 클립 띄우기',
      steps: [
        '그릇에 물을 받고, 휴지 조각 위에 클립을 얹어 살며시 물에 올려요. 휴지가 젖어 가라앉으면 클립만 물 위에 떠요.',
        '클립 둘레의 물이 오목하게 눌린 모습을 옆에서 봐요. 소금쟁이 다리 밑에서도 같은 일이 일어나요.',
        '그릇 가장자리에 주방 세제를 한 방울 떨어뜨려 봐요. 클립은 어떻게 되나요?'
      ],
      tip: '연못에서 소금쟁이를 보면 맑은 날 바닥에 비친 그림자를 찾아보세요. 다리마다 동그란 그림자가 있어요. 물가에서는 꼭 어른과 함께 있고, 몸을 물 쪽으로 내밀지 않아요.',
      guides: [
        { title: '여름철 물놀이 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=summerWaterPlay&menuSn=4' }
      ]
    },
    think: '물에 젖으면 안 되거나, 물 위에 떠 있어야 하는 물건은 무엇이 있을까요?'
  },

  /* ------------------------------------------------------------ 상어 피부 */
  {
    id: 'shark',
    status: 'ready',
    organism: '상어 피부',
    group: '바다 생물',
    functions: ['reduce-drag'],
    way: { 'reduce-drag': '비늘의 가는 홈이 소용돌이를 다스린다고 알려져 있어요' },
    kin: [{ id: 'manta-ray', why: '상어의 친척인 가오리인데, 비스듬한 빗살 거름망으로 먹이를 튕겨 모아요' }],
    level: 'form',
    question: '상어 피부는 왜 한쪽으로 쓸면 거칠까?',
    teaser: '피부를 덮은 이빨 같은 작은 비늘이 물 흐름을 바꿔요. 어떻게 돕는지는 아직 연구가 이어지고 있어요.',
    summary: {
      problem: '빠르게 헤엄치려면 몸을 스치는 물의 저항을 이겨야 해요.',
      strategy: '피부가 이빨과 같은 재료로 된 작은 비늘([[방패비늘]])로 덮여 있어요. 비늘 위의 가는 홈들이 몸 가까이에서 생기는 소용돌이를 다스린다고 알려져 있어요.',
      human: '비행기 몸체에 붙이는 홈 무늬 필름, 상어 피부를 본뜬 수영복'
    },
    note: '상어 피부가 물의 저항을 줄인다는 이야기는 널리 퍼져 있지만, 실제 효과와 원리는 아직 연구가 이어지고 있어요. 이 페이지는 실험으로 확인된 것과 아직 모르는 것을 나눠 적었어요.',
    observe: {
      text: '상어 피부를 머리에서 꼬리 쪽으로 쓸면 매끈하고, 꼬리에서 머리 쪽으로 쓸면 사포처럼 거칠어요. 옛날에는 상어 가죽을 실제로 사포처럼 쓰기도 했어요.',
      photo: {
          src: 'assets/img/shark-blacktip.jpg',
          size: [1530, 2048],
          alt: '수족관에서 헤엄치는 흑기흉상어',
          caption: '쿠웨이트 과학센터 수족관에서 헤엄치는 흑기흉상어예요.',
          credit: 'Salwa Farwaneh Dameh',
          license: 'CC0',
          licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blacktip_reef_shark_at_The_Scientific_Center_Kuwait.jpg',
          want: '물속에서 헤엄치는 상어'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '피부',
        text: '멀리서 보면 매끈한 회색 피부예요. 하지만 손으로 거꾸로 쓸면 아주 작은 가시가 걸리는 느낌이 나요.',
        photo: {
          src: 'assets/img/shark-skin-sandpaper.jpg',
          size: [7360, 4912],
          alt: '사포로 쓰던 말린 상어 가죽',
          caption: '말린 상어 가죽이에요. 옛날에는 나무를 매끈하게 다듬는 사포로 썼어요. 네덜란드 스테인하위스 향토 박물관.',
          credit: 'Anton Tiktak (naam volgens EXIF-metadata) / Collectie Groningen',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gedroogde_haaienhuid_als_schuurmiddel_-_Museum_Steenhuus_Niebert.jpg',
          want: '상어 피부 근접 사진'
        }
      },
      {
        label: '돋보기로',
        scale: '비늘 하나 1 mm보다 작아요',
        text: '피부는 작은 비늘이 기와처럼 겹쳐 덮고 있어요. 비늘 끝은 모두 꼬리 쪽을 향해요. 그래서 거꾸로 쓸면 걸려요.',
        photo: {
          src: 'assets/img/shark-skin-sem.jpg',
          size: [683, 418],
          alt: '기와처럼 겹친 상어 비늘을 전자현미경으로 50배 확대한 모습',
          caption: '상어 피부를 전자현미경으로 50배 확대했어요. 비늘이 기와처럼 겹쳐 있고, 비늘마다 꼬리 쪽으로 홈이 나 있어요. 오른쪽 동그라미는 홈의 등성이와 골을 더 크게 본 모습이에요.',
          credit: 'Pu 외 2명 (2016), Biology Open 그림 1',
          license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://doi.org/10.1242/bio.016899',
          want: '상어 방패비늘 확대 사진'
        }
      },
      {
        label: '전자현미경으로',
        scale: '비늘 위의 홈',
        text: '비늘 하나는 사람의 이빨처럼 단단한 겉층과 그 아래 상아질로 되어 있어요. 비늘 위에는 몸의 길이 방향으로 가는 홈이 몇 줄 나 있어요.',
        photo: {
          src: 'assets/img/shark-denticles-sem.jpg',
          size: [1379, 1014],
          alt: '전자현미경으로 본 레몬상어의 방패비늘',
          caption: '전자현미경으로 본 레몬상어의 방패비늘이에요. 비늘마다 흐름 방향으로 홈이 나 있어요.',
          credit: 'Pascal Deynat/Odontobase',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Denticules_cutan%C3%A9s_du_requin_citron_Negaprion_brevirostris_vus_au_microscope_%C3%A9lectronique_%C3%A0_balayage.jpg',
          want: '전자현미경으로 본 상어 비늘'
        }
      }
    ],
    how: {
      diagram: 'shark',
      steps: [
        '물속을 빠르게 지나가면 피부 바로 옆에서 물이 작은 소용돌이를 이루며 뒤섞여요. 이 소용돌이가 피부를 문지르면 저항이 커져요.',
        '비늘 위의 가는 홈은 흐름 방향으로 나란해요. 홈이 소용돌이가 옆으로 움직이는 것을 막아, 소용돌이가 피부에 덜 닿게 한다고 설명돼요.',
        '실험실에서 비슷한 홈 무늬([[리블렛]])를 새긴 판은 매끈한 판보다 마찰 저항이 몇 퍼센트 줄었어요.',
        '2012년 연구에서는 진짜 상어 피부를 휘어지게 움직였을 때, 비늘을 갈아 낸 같은 피부보다 평균 12% 빨리 나아갔어요. 딱딱한 판에 붙이면 효과가 없었어요. 비늘이 저항을 줄이는 것 말고도 앞으로 나아가는 힘을 키울 수 있다는 실마리도 나왔어요.',
        '2021년에는 비늘 모형을 붙인 판으로 저항을 쟀어요. 홈이 없는 비늘은 저항을 키웠고, 홈이 있는 비늘은 매끈한 판보다 저항이 최대 2% 적었어요. 연구 팀은 비늘 때문에 늘어나는 저항을 홈이 줄이거나 없애 준다고 봐요.'
      ]
    },
    principle: '흐름 방향으로 가는 홈을 촘촘히 새긴 표면은, 표면 가까이의 소용돌이가 옆으로 퍼지는 것을 막아 마찰 저항을 줄일 수 있다.',
    human: [
      {
        name: '비행기에 붙이는 홈 무늬 필름',
        text: '독일의 항공 정비 회사 루프트한자 테크닉과 화학회사 바스프는 상어 비늘의 홈을 본뜬 필름(에어로샤크)을 함께 만들었어요. 2019년 말 루프트한자의 보잉 747 여객기 몸체 아랫부분에 처음 붙여 시험했고, 2022년부터는 보잉 777 여객기의 몸체와 엔진 덮개에, 2023년부터는 화물기에도 이 필름을 붙였어요. 두 회사와 이 필름을 쓰는 항공사들은 연료를 약 1% 아낀다고 발표했지만, 독립된 기관이 따로 재서 확인한 결과는 2026년 12월까지 찾지 못했어요. 홈 무늬가 비행기 몸체의 마찰 저항을 몇 퍼센트 줄인다는 것 자체는 1980년대 미국 항공우주국(NASA)의 비행 시험에서도 확인됐어요.'
      },
      {
        name: '상어 피부 수영복',
        text: '2000년 무렵 상어 피부를 본뜬 수영복이 나와 화제가 됐어요. 하지만 2012년 실험에서는 이 수영복 천의 표면 무늬만으로는 빨라지는 효과가 뚜렷하지 않았어요.'
      },
      {
        name: '세균이 덜 붙는 표면',
        text: '상어 비늘 무늬를 닮은 아주 작은 무늬를 표면에 새기면 세균이 자리 잡기 어렵다는 실험실 연구가 있어, 병원 물품에 시도되고 있어요.',
        photo: {
          src: 'assets/img/sharklet-sem.jpg',
          size: [587, 409],
          alt: '전자현미경으로 본, 길이가 다른 가늘고 긴 홈들이 가로로 엇갈려 줄지어 파인 플라스틱 표면',
          caption: '상어 비늘 무늬를 본떠 아크릴 표면에 새긴 무늬(샤클렛)를 전자현미경으로 본 모습이에요. 이 표면의 무늬는 솟은 돌기가 아니라 안으로 파인 가늘고 긴 홈이에요. 맨 위 흰 막대의 길이가 20 µm예요.',
          credit: 'Mann 외 7명 (2014), Antimicrobial Resistance and Infection Control 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4166016/',
          want: '세균이 덜 붙는 돌기 무늬'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '몸 전체를 덮는 작은 비늘의 모양과 방향만으로 물 흐름을 바꿔요.' },
        { id: 'energy', note: '저항이 조금만 줄어도 먼 거리를 헤엄칠 때 아끼는 에너지가 커져요.' }
      ],
      ethos: '상어 피부 이야기는 “널리 알려진 이야기”를 그대로 믿지 말고 확인해야 한다는 것을 보여 줘요. 자연을 흉내 낸 제품이 자연과 같은 효과를 내는지는 실제로 재 봐야 알 수 있어요. 또 상어는 해마다 아주 많은 수가 잡히고 있어요. 배우려는 대상이 사라지지 않게 지키는 것도 생체모방의 일부예요.'
    },
    papers: ['shark-skin', 'shark-riblets'],
    sourcesNote: '이 페이지에서 12%와 딱딱한 판, 수영복 천 이야기는 위의 2012년 논문, 홈이 없는 비늘과 2% 이야기는 2021년 논문에 나와요. 비늘이 저항을 44~50% 키웠다는 컴퓨터 계산도 있어요. 이 계산(Boomsma와 Sotiropoulos, 2016)과 1980년대 NASA의 비행 시험(Walsh 외 2명, 1988)은 논문 요약에서 봤어요. NASA는 홈 연구가 한참 나아간 뒤에야 상어 비늘의 홈을 알았다고 1985년 책자에 적었어요. 필름을 붙인 때와 연료 1%는 만든 회사와 항공사의 발표예요. 세균이 덜 붙는다는 2014년 실험은 이 무늬를 파는 회사의 연구자들이 했어요.',
    people: [],
    outside: {
      title: '생선 비늘의 방향 느껴 보기',
      steps: [
        '시장이나 마트에서 비늘이 잘 보이는 생선을 살펴봐요. 상어 비늘은 생선 비늘과 재료가 다르지만, 방향이 있다는 점은 같아요.',
        '머리에서 꼬리 쪽으로, 꼬리에서 머리 쪽으로 손끝을 살며시 쓸어 느낌을 비교해요. 가게에서는 먼저 물어보고, 지느러미의 가시를 피해 몸통만 쓸어요. 손에 상처가 있으면 만지지 않아요. 만진 뒤에는 비누로 손을 씻어요.',
        '비늘이 어느 쪽을 향해 겹쳐 있는지 그려 보고, 헤엄치는 방향과 비교해 봐요.'
      ],
      tip: '아쿠아리움에는 상어 피부를 만져 볼 수 있는 표본을 둔 곳도 있어요. 살아 있는 상어는 만지지 않아요.'
    },
    think: '물이나 공기를 가르며 오래 움직이는 물건 가운데, 표면 무늬로 저항을 줄일 수 있는 것은 무엇일까요?'
  },

  /* ------------------------------------------------------------ 혹등고래 지느러미 */
  {
    id: 'humpback',
    status: 'ready',
    organism: '혹등고래 지느러미',
    sciName: 'Megaptera novaeangliae',
    group: '바다 생물',
    functions: ['reduce-drag'],
    way: { 'reduce-drag': '앞쪽 가장자리의 혹으로 물 흐름을 지느러미 표면에 붙잡아 둬요' },
    kin: [{ id: 'maple-seed', why: '날개 앞쪽에 공기 소용돌이를 붙잡아 두고, 빙글빙글 돌며 내려와요' }],
    level: 'form',
    question: '혹등고래 지느러미의 울퉁불퉁한 혹은 무슨 일을 할까?',
    teaser: '지느러미 앞쪽 가장자리의 혹이 물 흐름을 붙잡아, 큰 몸으로도 날렵하게 돌도록 돕는다고 봐요.',
    summary: {
      problem: '몸길이가 십몇 미터나 되는데, 작은 물고기 떼를 잡으려면 좁게 빙글빙글 돌아야 해요.',
      strategy: '긴 가슴지느러미의 앞쪽 가장자리에 혹이 줄지어 있어요. 혹이 물 흐름을 나누어, 지느러미를 크게 기울여도 흐름이 표면에서 덜 떨어져 나가게 해요.',
      human: '혹을 단 풍력 발전기 날개(시제품)와 큰 천장 선풍기 날개'
    },
    note: '혹이 고래를 날렵하게 만든다는 말은 모형 실험에서 미루어 짐작한 거예요. 살아 있는 고래에게서 혹의 몫을 따로 잰 연구는 찾지 못했어요. 좁게 도는 데에는 유난히 긴 가슴지느러미가 큰 몫을 해요. 혹이 언제나 좋은 것도 아니에요. 곧은 날개 조각에 혹을 달아 보니, 많이 기울이기 전에는 오히려 들어 올리는 힘이 줄고 저항이 늘었어요.',
    observe: {
      text: '혹등고래는 고래 가운데 가슴지느러미가 가장 길어요. 몸길이의 약 3분의 1로, 길게는 5 m에 이르러요. 물 위로 뛰어오를 때 보면 지느러미 앞쪽 가장자리가 울퉁불퉁해요.',
      photo: {
          src: 'assets/img/humpback-flipper-raised.jpg',
          size: [3725, 2521],
          alt: '물 위로 들어 올린 혹등고래의 흰 가슴지느러미',
          caption: '물 위로 들어 올린 혹등고래의 가슴지느러미예요. 가장자리에 울퉁불퉁한 혹이 줄지어 있어요.',
          credit: 'Milan Nykodym from Kutna Hora, Czech Republic',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Humpback_pectoral_fin_(19940758830).jpg',
          want: '물 위로 드러난 혹등고래의 긴 가슴지느러미'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 12~16 m',
        text: '혹등고래는 물고기 떼 아래에서 좁게 돌며 공기 방울을 뿜어 그물처럼 가둔 뒤, 떠올라 한입에 삼키기도 해요. 이렇게 좁게 돌 때 긴 지느러미가 방향타 노릇을 해요.',
        photo: {
          src: 'assets/img/humpback-breaching.jpg',
          size: [3261, 2174],
          alt: '물 위로 뛰어오른 혹등고래',
          caption: '물 위로 뛰어오른 혹등고래예요. 코스타리카 바예나 해양국립공원.',
          credit: 'Giles Laurent',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:001_Humpback_whale_breaching_in_Ballena_Marine_National_Park_Photo_by_Giles_Laurent.jpg',
          want: '물 위로 뛰어오른 혹등고래'
        }
      },
      {
        label: '지느러미',
        scale: '길이 최대 약 5 m',
        text: '지느러미의 앞쪽 가장자리를 따라 주먹 같은 혹이 줄지어 있어요. 뒤쪽 가장자리는 비교적 매끈해요.',
        photo: {
          src: 'assets/img/humpback-flipper-edge.jpg',
          size: [5345, 3563],
          alt: '물 위로 세워 든 혹등고래의 가슴지느러미',
          caption: '등을 대고 누워 가슴지느러미를 세워 든 혹등고래예요. 가장자리를 따라 혹이 늘어서 있어요.',
          credit: 'Eric Kilby',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Humpback_Whale_Fin_Raised.jpg',
          want: '혹등고래 지느러미 앞쪽 가장자리의 혹 근접 사진'
        }
      },
      {
        label: '혹을 단 날개',
        scale: '사람의 적용',
        text: '혹을 흉내 내 앞쪽 가장자리를 물결 모양으로 만든 날개예요. 기울기가 커지거나 바람 방향이 바뀌어도 힘을 덜 잃게 하려는 거예요.',
        photo: {
          src: 'assets/img/humpback-tubercle-model.jpg',
          size: [1920, 2560],
          alt: '앞쪽 가장자리에 혹을 단 지느러미 모형',
          caption: '혹등고래 지느러미의 혹을 본떠 만든 모형이에요.',
          credit: 'Nils Schlegel/Lucas Friese',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tubercle_model_Humpback_whale_flipper.jpg',
          want: '앞쪽 가장자리에 혹을 단 날개'
        }
      }
    ],
    how: {
      diagram: 'humpback',
      steps: [
        '날개나 지느러미를 흐름에 비스듬히 기울이면 들어 올리는 힘([[양력]])이 생겨요. 조금 더 기울일수록 힘이 커져요.',
        '그런데 너무 많이 기울이면 흐름이 표면에서 떨어져 나가 소용돌이가 되고, 힘이 갑자기 줄어요. 이것을 [[실속]]이라고 해요.',
        '혹이 줄지어 있으면 혹 사이 골짜기를 따라 흐름 방향으로 작은 소용돌이가 생겨요. 이 소용돌이가 바깥의 빠른 흐름을 표면 쪽으로 끌어와, 흐름이 떨어져 나가지 않게 붙잡는다고 봐요. 지느러미 끝에서 먼저 떨어져 나간 흐름이 몸통 쪽으로 번지지 못하게 막는다는 연구도 있어요.',
        '2004년 [[풍동]] 실험에서 혹을 단 지느러미 모형은 매끈한 모형보다 약 40% 더 기울여도 실속하지 않았고, 많이 기울였을 때 양력은 더 크고 저항은 더 작았어요.'
      ]
    },
    principle: '날개 앞쪽 가장자리를 물결 모양으로 만들면, 흐름을 표면에 붙잡아 두는 작은 소용돌이가 생겨 크게 기울여도 힘을 덜 잃는다.',
    human: [
      {
        name: '혹을 단 풍력 발전기 날개',
        text: '지느러미 혹을 연구한 미국의 생물학자 프랭크 피시는 동료와 회사 웨일파워를 세워, 앞쪽 가장자리에 혹을 단 풍력 발전기 날개 시제품을 만들어 2007~2008년 캐나다에서 시험했어요. 회사는 발전량이 늘었다고 발표했지만 같은 조건에서 비교한 시험은 아니었고, 이 날개를 단 발전기가 팔린 기록은 찾지 못했어요.'
      },
      {
        name: '큰 천장 선풍기 날개',
        text: '같은 원리를 공장과 축사에 다는 큰 천장 선풍기 날개에 쓴 제품이 2009년 캐나다에서 나왔고, 2018년에는 중국 회사도 팔고 있었어요. 캐나다 회사는 전기를 덜 쓴다고 광고했지만, 독립된 기관이 잰 결과는 찾지 못했어요. 이 회사는 2018년에 이 선풍기의 날개를 혹이 없는 ‘세일핀(Sailfin)’으로 바꿨고, 2026년 12월 지금도 이 날개를 써요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '혹이라는 작은 모양 변화만으로 흐름을 다스려요. 움직이는 장치가 하나도 없어요.' },
        { id: 'energy', note: '흐름이 떨어져 나가지 않으면, 같은 움직임에 드는 힘이 줄어요.' }
      ],
      ethos: '혹등고래는 한때 고래잡이로 수가 크게 줄었다가, 국제적인 보호 덕분에 많이 회복했어요. 지느러미의 비밀을 배울 수 있었던 것도 고래가 살아남았기 때문이에요.'
    },
    papers: ['humpback-flipper', 'humpback-turning'],
    sourcesNote: '이 페이지에서 고래가 실제로 도는 모습은 위의 2025년 논문에서 왔어요. 지느러미의 길이와 생김새는 피시와 배틀의 1995년 논문, 곧은 날개 조각 실험은 피시 외 2명의 2008년 글, 흐름이 안쪽으로 번지지 못하게 막는다는 설명은 서울대학교 연구진의 2018년 논문 요약에서 봤어요. 발전기 시험은 캐나다 풍력 에너지 연구소의 2008년 보고서, 선풍기는 유럽특허청(2018년)과 캐나다 회사의 누리집에서 확인했어요. 발전량이 늘고 전기를 덜 쓴다는 말은 회사의 주장이에요. 종이 날개처럼 작고 얇은 날개는 힘이 갑자기 빠지지 않는다는 이야기는 영국 셰필드 대학교 연구진의 2013년 논문에 나와요.',
    people: ['fish'],
    outside: {
      title: '선풍기 앞에서 종이 날개 기울여 보기',
      steps: [
        '두꺼운 종이를 손바닥만 하게 잘라, 앞쪽 가장자리를 살짝 둥글게 접어 날개를 만들어요.',
        '선풍기는 어른에게 켜 달라고 해요. 바람 앞에서 날개를 조금씩 기울이며, 날개가 위로 들리는 느낌이 어떻게 바뀌는지 느껴 봐요. 너무 많이 기울이면 위로 들리는 힘은 더 커지지 않고, 뒤로 밀리는 힘이 커져요. 선풍기 덮개 사이로 손가락이나 종이를 넣지 않아요.',
        '같은 날개의 앞쪽 가장자리를 가위로 물결 모양으로 오려서 다시 해 봐요. 차이가 느껴지나요? 느껴지지 않는다면 왜일까요?'
      ],
      tip: '고래를 볼 수 있는 바다로 여행을 간다면, 물 위로 올라온 지느러미의 가장자리를 눈여겨봐요.'
    },
    think: '바람이나 물살이 자주 바뀌는 곳에서 일하는 날개는 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 벌집 */
  {
    id: 'honeycomb',
    status: 'ready',
    organism: '벌집',
    sciName: 'Apis mellifera',
    group: '곤충',
    functions: ['light-strong', 'build'],
    way: {
      'light-strong': '육각형으로 나눠 벽을 가장 적게 써요',
      build: '몸에서 낸 밀랍으로, 벽을 함께 쓰는 육각형 방을 지어요'
    },
    kin: [{ id: 'bee-flight', why: '같은 꿀벌이, 흘러가는 풍경을 보며 나는 빠르기를 맞춰요' }],
    level: 'form',
    question: '꿀벌은 왜 육각형으로 방을 지을까?',
    teaser: '몸에서 낸 밀랍으로 육각형 방을 지어, 가장 적은 벽으로 공간을 빈틈없이 나눠요.',
    summary: {
      problem: '꿀을 저장하고 새끼를 키울 방이 아주 많이 필요해요. 그런데 방을 짓는 밀랍은 꿀을 많이 먹어야 겨우 조금 만들어져요.',
      strategy: '방을 육각형으로 지어 이웃 방과 벽을 함께 써요. 육각형은 같은 넓이를 빈틈없이 나누면서 벽의 길이가 가장 짧아요.',
      human: '비행기와 인공위성의 가볍고 튼튼한 벌집 판, 문짝과 가구 속 종이 벌집'
    },
    note: '꿀벌이 처음부터 반듯한 육각형을 짓는 것은 아니에요. 방은 처음에 벽이 휜 둥근 모양이었다가, 이웃 방과 맞닿으면서 육각형이 돼요. 따뜻해진 밀랍이 저절로 흘러 모양이 잡힌다는 설명과 벌들이 벽을 고쳐 간다는 설명이 맞서 왔는데, 2026년에 나온 실험은 벌들이 고쳐 간다는 쪽이에요.',
    observe: {
      text: '벌통에서 꺼낸 벌집 판을 보면 똑같은 육각형 방이 앞뒤로 빽빽하게 늘어서 있어요. 벽은 종이만큼 얇은데, 꿀이 가득 찬 판은 묵직한 무게를 견뎌요.',
      photo: {
          src: 'assets/img/honeycomb-frame-bees.jpg',
          size: [3264, 2448],
          alt: '꿀벌이 덮인 벌통의 벌집 틀',
          caption: '벌통에서 꺼낸 벌집 틀이에요. 꿀벌들이 육각형 방 위를 덮고 있어요.',
          credit: 'Onésime',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abeilles_et_ruches_07.JPG',
          want: '꿀벌이 덮인 육각형 벌집 판'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '벌집 판',
        text: '벌집 판은 양면에 방이 있어요. 방은 5~15도쯤 위로 기울어져 있어요. 꿀이 흘러내리지 않게 하려는 것이라고 오랫동안 여겨 왔어요. 하지만 벌집 판을 거꾸로 매달아도 꿀벌이 꿀을 똑같이 저장했다는 실험이 있어요.',
        photo: {
          src: 'assets/img/honeycomb-frame-honey.jpg',
          size: [3264, 2448],
          alt: '꿀이 채워진 벌집 판',
          caption: '꿀이 채워진 벌집 판이에요. 꿀이 찬 방은 밀랍 뚜껑으로 덮여 있어요.',
          credit: 'Onésime',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abeilles_et_ruches_20.JPG',
          want: '육각형 방이 늘어선 벌집 판'
        }
      },
      {
        label: '방 하나',
        scale: '일벌 방 너비 약 5 mm',
        text: '일벌을 키우는 방은 너비가 5 mm쯤이에요. 벽 두께는 0.1 mm 안팎으로 아주 얇아요. 벽 세 개가 만나는 곳은 거의 120도로 고르게 벌어져 있어요.',
        photo: {
          src: 'assets/img/honeycomb-cells-backlit.jpg',
          size: [3648, 2736],
          alt: '뒤에서 빛이 비치는 육각형 벌집 방',
          caption: '뒤에서 빛이 비치는 벌집이에요. 얇은 밀랍 벽이 육각형으로 이어져 있어요.',
          credit: 'Rajatyadavjaora',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_Fire_Honeycomb.jpg',
          want: '육각형 벌집 방 근접 사진'
        }
      },
      {
        label: '밀랍 만들기',
        scale: '밀랍 비늘',
        text: '일벌은 배 아래쪽 샘에서 얇은 밀랍 비늘을 만들어, 입으로 씹어 부드럽게 한 뒤 벽을 쌓아요. 수많은 일벌이 함께 한 판을 지어요.',
        photo: {
          src: 'assets/img/honeycomb-wild-bees.jpg',
          size: [3008, 2000],
          alt: '나무 구멍 밖으로 자라 나온 야생 벌집 위의 일벌들',
          caption: '속이 빈 나무 밖으로 자라 나온 야생 벌집이에요. 일벌들이 벌집 가장자리에 모여 있어요.',
          credit: 'Carly & Art',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Carly-Art_-_Wild_bee_hive_(by-sa).jpg',
          want: '벌집을 짓는 꿀벌이나 밀랍 비늘'
        }
      }
    ],
    how: {
      diagram: 'honeycomb',
      steps: [
        '바닥을 같은 크기의 방으로 빈틈없이 나눌 수 있는 정다각형은 정삼각형, 정사각형, 정육각형 세 가지뿐이에요. 동그란 방은 사이에 빈틈이 생겨요.',
        '셋 가운데 같은 넓이의 방을 만들 때 벽이 가장 짧은 것은 정육각형이에요. 벽이 짧으면 밀랍이 덜 들어요.',
        '육각형 방은 벽을 이웃 방과 함께 쓰고, 벽 세 개가 고르게 만나 힘을 나눠요. 그래서 얇은 벽으로도 판 전체가 튼튼해요.',
        '“평면을 같은 넓이로 나눌 때 육각형의 벽이 가장 짧다”는 생각은 고대부터 있었지만, 수학으로 완전히 증명된 것은 1999년이에요.'
      ]
    },
    principle: '공간을 같은 크기의 방으로 나눌 때 육각형으로 나누면 벽이 가장 적게 들고, 벽을 이웃과 함께 써서 가볍고 튼튼한 판이 된다.',
    human: [
      {
        name: '비행기의 벌집 판',
        text: '얇은 판 두 장 사이에 육각형 벌집 심을 넣은 판은 가벼우면서도 잘 휘지 않아요. 비행기 바닥과 날개 일부, 인공위성, 경주용 자동차에 쓰여요.',
        photo: {
          src: 'assets/img/honeycomb-sandwich-panel.jpg',
          size: [2576, 1713],
          alt: '얇은 판 두 장 사이에 육각형 심이 든 벌집 샌드위치 판',
          caption: 'NASA가 시험한 벌집 샌드위치 판이에요. 얇은 판 두 장 사이로 육각형 심이 보여요.',
          credit: 'NASA',
          license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Glare_honeycomb.jpg',
          want: '벌집 구조 샌드위치 판 단면'
        }
      },
      {
        name: '문짝과 가구 속',
        text: '가벼운 문짝이나 가구 판 속에는 종이로 만든 벌집 구조가 들어 있는 경우가 많아요. 이런 종이 벌집 판은 큰 포장 상자를 만드는 데도 쓰여요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '재료를 더 쓰는 대신 모양을 바꿔 튼튼함을 얻어요.' },
        { id: 'energy', note: '밀랍은 만들기 비싼 재료라, 벽을 가장 적게 쓰는 모양이 꿀을 아껴 줘요.' }
      ],
      ethos: '꿀벌은 몸에서 만든 밀랍으로 집을 짓고, 밀랍은 녹여서 다시 쓸 수 있어요. 사람이 만든 벌집 판은 재료에 따라 달라요. 종이로만 만든 판은 재활용하기 쉬운 편이지만, 여러 재료를 붙여 만든 판은 재활용하기 어려운 경우가 많아요. 또 꿀벌은 꽃가루받이로 우리 먹거리를 지켜 주는데, 요즘은 진드기와 날씨 때문에 겨울을 나지 못하는 꿀벌이 많아요. 배우는 것만큼 지키는 것도 중요해요.'
    },
    papers: ['honeycomb-proof', 'comb-tilt', 'comb-angles', 'growth-form'],
    sourcesNote: '이 페이지에서 육각형의 벽이 가장 짧다는 말은 위의 2001년 논문의 증명을 따랐어요. 평면을 나누는 이야기라서, 방의 바닥까지 넣은 입체로 따지면 조금 더 알뜰한 모양이 있어요. 거꾸로 매단 벌집 판 실험은 위의 2021년 논문의 요약에서 봤어요. 방이 기운 각도는 잰 사람마다 달라서, 중국 연구진의 2021년 논문(Yang 외)이 모아 둔 값을 따랐어요. 벽 두께는 2010년 논문(Zhang 외)에서, 벌집 판의 쓰임은 폴란드의 2019년과 2020년 논문에서 확인했어요. 농림축산식품부의 2025년 설명 자료에는 겨울을 나는 동안 꿀벌이 평균 24.9% 줄었다고 나와요. 유엔식량농업기구(FAO)의 어림으로는 세계의 벌통 수가 1990년보다 오히려 늘었어요.',
    people: ['thompson'],
    outside: {
      title: '같은 넓이, 다른 모양: 둘레 재기',
      steps: [
        '종이에 넓이가 모두 4 cm²인 세 도형을 그려요. 정삼각형은 한 변 약 3.04 cm, 정사각형은 한 변 2 cm, 정육각형은 한 변 약 1.24 cm예요.',
        '세 도형의 둘레를 자로 재거나 계산해 비교해요. 어느 모양의 둘레가 가장 짧나요? (정답: 정삼각형 약 9.1 cm, 정사각형 8 cm, 정육각형 약 7.4 cm)',
        '동전 여러 개를 빽빽하게 늘어놓아 봐요. 동그란 방 사이에는 빈틈이 생기나요?'
      ],
      tip: '가게에서 파는 벌집꿀로도 육각형 방을 자세히 볼 수 있어요. 돌이 지나지 않은 아기에게는 꿀을 먹이지 않아요. 살아 있는 벌집은 양봉장 체험처럼 안전한 곳에서 봐요.',
      guides: [
        { title: '한 살이 안 된 아기와 벌꿀(식품의약품안전처)', url: 'https://www.mfds.go.kr/brd/m_227/view.do?seq=27318' }
      ]
    },
    think: '가볍지만 튼튼해야 하는 물건 가운데, 속을 벌집처럼 채우면 좋을 것은 무엇일까요?'
  },

  /* ------------------------------------------------------------ 새의 뼈 */
  {
    id: 'bird-bone',
    status: 'ready',
    organism: '새의 뼈',
    group: '동물',
    functions: ['light-strong'],
    way: { 'light-strong': '속을 비우고, 큰 새는 얇은 벽을 버팀대로 받쳐요' },
    kin: [{ id: 'woodpecker', why: '가벼운 새인데도, 머리는 망치처럼 단단해서 때리는 힘을 잃지 않아요' }],
    level: 'form',
    question: '새의 뼈는 속이 비었는데 어떻게 튼튼할까?',
    teaser: '얇은 벽의 굵은 관 모양이라 잘 휘지 않고, 큰 새의 뼈 안쪽은 버팀대가 엇갈려 받쳐요.',
    summary: {
      problem: '날려면 몸이 가벼워야 하지만, 날개를 퍼덕이고 땅에 내려앉을 때의 큰 힘도 견뎌야 해요.',
      strategy: '날개와 다리의 긴 뼈가 속이 빈 관 모양이에요. 같은 재료로 굵은 관을 만들면 잘 휘지 않고, 큰 새의 뼈 안쪽은 가는 버팀대가 엇갈려 받쳐요.',
      human: '속이 빈 관으로 만든 자전거와 가벼운 비행기의 뼈대, 삼각형 버팀대로 짠 다리와 탑'
    },
    note: '새는 뼈대가 가벼워서 난다는 말이 널리 퍼져 있지만, 재어 보면 뼈대가 몸무게에서 차지하는 몫은 크기가 비슷한 포유류와 다르지 않아요. 속이 빈 뼈가 모두 공기로 차 있는 것도 아니에요. 새 60종의 위팔뼈 속을 찍어 본 2023년 연구에서, 21종은 뼛속이 말랑한 골수로 가득했어요.',
    observe: {
      text: '닭 뼈를 잘라 보면 뼈의 벽이 생각보다 얇아요. 날아다니는 큰 새의 날개뼈 가운데에는 속이 비어 공기로 차 있는 것도 있어요. 그런데도 이 뼈들은 힘찬 날갯짓을 날마다 견뎌요.',
      photo: {
          src: 'assets/img/bird-skeleton-museum.jpg',
          size: [4192, 2648],
          alt: '박물관 천장에 매달아 전시한 새의 뼈대',
          caption: '박물관 천장에 매달아 전시한 새의 뼈대예요. 영국 리버풀 대학의 옛 의학 박물관.',
          credit: 'Rodhullandemu',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bird_skeleton,_museum_in_Thompson_Yates_Building.jpg',
          want: '박물관에 전시된 새의 뼈대'
        }
    },
    zoom: [
      {
        label: '뼈대 전체',
        scale: '새의 뼈대',
        text: '새는 여러 뼈가 붙어 하나가 되었고, 앞다리는 날개가 되었어요. 날개를 움직이는 큰 근육이 붙는 가슴뼈 가운데에는 얇고 넓은 판이 솟아 있어요.',
        photo: {
          src: 'assets/img/bird-skeleton-pigeon.jpg',
          size: [3456, 4608],
          alt: '받침대 위에 세운 비둘기 뼈대 표본',
          caption: '비둘기 뼈대 표본이에요. 가슴 아래로 넓게 뻗은 것이 가슴뼈에 솟은 판이에요.',
          credit: 'YVC Biology Department',
          license: 'PDM-owner',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pigeon_Skeleton_(50669144222).jpg',
          want: '새의 뼈대 표본'
        }
      },
      {
        label: '뼈의 단면',
        scale: '속이 빈 관',
        text: '날개의 긴 뼈를 자르면 벽은 얇고 가운데는 비어 있어요. 빈 곳이 숨 쉬는 공기주머니와 이어진 뼈를 [[함기골]]이라고 해요.',
        photo: {
          src: 'assets/img/bird-bone-sections.jpg',
          size: [687, 916],
          alt: '여러 새의 뼈를 가로로 얇게 잘라 현미경으로 본 모습. 둥근 고리 모양의 얇은 벽 안쪽이 비어 있어요',
          caption: '칠면조, 올빼미, 비둘기, 벌새 같은 새 12종(A~L)의 뼈를 가로로 얇게 잘라 현미경으로 봤어요. 쌍마다 왼쪽이 날개의 위팔뼈, 오른쪽이 넓적다리뼈예요. 벽은 얇고 가운데는 비어 있어요. 단면마다 확대한 정도가 달라서, 단면 옆 흰 막대의 길이가 칠면조(A)에서는 1 mm, 벌새(L)에서는 0.1 mm예요. 색 테두리는 새끼가 알에서 깰 때 얼마나 자라 있는지에 따라 묶은 거예요.',
          credit: 'Atterholt 외 1명 (2021), PeerJ 그림 16', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.7717/peerj.12160',
          want: '속이 빈 새 뼈의 단면'
        }
      },
      {
        label: '안쪽 버팀대',
        scale: '가는 뼈 기둥',
        text: '독수리 같은 큰 새의 날개뼈 안쪽에는 가는 뼈 기둥이 비스듬히 엇갈려 벽을 받쳐요. 철교의 삼각형 버팀대와 닮았어요.',
        photo: {
          src: 'assets/img/hornbill-skull-section.jpg',
          size: [4206, 2803],
          alt: '세로로 자른 코뿔새 머리뼈. 속이 빈 뼈 안을 가는 뼈 기둥이 채우고 있다',
          caption: '코뿔새 머리뼈를 세로로 자른 표본이에요. 날개뼈는 아니지만, 속이 빈 뼈 안을 가는 뼈 기둥이 얽혀 받치는 모습을 볼 수 있어요. 영국 런던 자연사박물관.',
          credit: 'Emőke Dénes',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ma_-_Buceros_rhinoceros_-_1.jpg',
          want: '새 뼈 안쪽의 버팀대 구조'
        }
      }
    ],
    how: {
      diagram: 'birdbone',
      steps: [
        '막대를 휠 때 힘을 가장 많이 받는 곳은 바깥쪽 표면이고, 한가운데는 힘을 거의 받지 않아요.',
        '그래서 같은 양의 재료라면 속이 꽉 찬 가는 막대보다, 속을 비우고 굵게 만든 관이 훨씬 덜 휘어요. 그림 속 예에서는 약 4배 덜 휘어요.',
        '관의 벽이 너무 얇으면 쉽게 찌그러져요. 큰 새의 뼈 안쪽에서는 가는 버팀대가 삼각형을 이루며 벽을 받쳐 이것을 막는다고 봐요.',
        '2010년 연구에서 작은 새와 쥐 무리, 박쥐를 견주어 보니, 위팔뼈의 밀도(같은 부피의 무게)는 셋이 비슷했어요. 새의 뼈대는 가벼운 재료로 된 것이 아니라, 단단하고 무거운 재료를 아끼는 모양으로 쓴 거예요.'
      ]
    },
    principle: '같은 양의 재료라도 힘을 받지 않는 가운데를 비우고 바깥으로 옮기면 훨씬 덜 휘고, 얇아진 벽은 삼각형 버팀대로 받치면 된다.',
    human: [
      {
        name: '자전거와 가벼운 비행기의 뼈대',
        text: '자전거 뼈대, 가벼운 비행기의 뼈대, 건물의 기둥에 속이 빈 관을 써요. 같은 무게로 더 튼튼하게 만들 수 있어요.'
      },
      {
        name: '삼각형 버팀대로 짠 다리',
        text: '철교와 크레인, 송전탑은 가는 막대를 삼각형으로 엮어 힘을 나눠요. 생물학자 다시 웬트워스 톰프슨은 1942년에 고쳐 펴낸 『성장과 형태에 관하여』에서, 독수리 날개 끝 쪽 손뼈 속 버팀대가 비행기 날개 뼈대에 쓰는 삼각형 버팀대 구조(워런 트러스)와 꼭 닮았다고 소개했어요.',
        photo: {
          src: 'assets/img/warren-truss-bridge.jpg',
          size: [4896, 3264],
          alt: '철 막대를 삼각형으로 엮은 철교',
          caption: '뉴질랜드의 마누헤리키아 다리예요. 철 막대를 삼각형으로 엮었어요.',
          credit: 'Pseudopanax at English Wikipedia',
          license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Manuherikia_Bridge.jpg',
          want: '삼각형 버팀대(워런 트러스)로 짠 철교'
        }
      },
      {
        name: '속을 그물로 채운 부품',
        text: '3D 프린터로 부품 속을 뼈처럼 가는 기둥의 그물로 채워, 무게를 줄이면서 튼튼하게 만드는 방법이 쓰이고 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '더 가벼운 재료를 찾기보다, 있는 재료를 힘이 흐르는 곳에만 두었어요.' },
        { id: 'energy', note: '가벼운 몸은 날 때 드는 힘을 줄여 줘요.' }
      ],
      ethos: '뼈는 살아 있는 조직이라, 힘을 자주 받는 곳은 두꺼워지고 쓰지 않는 곳은 줄어들어요. 필요한 곳에만 재료를 더하는 셈이에요. 사람의 구조물은 한 번 만들면 바뀌지 않아서, 가장 큰 힘에 맞춰 넉넉하게 만들어요.'
    },
    papers: ['bird-bone-density', 'bird-bone-struts', 'growth-form'],
    sourcesNote: '이 페이지에서 뼈대가 몸무게에서 차지하는 몫은 1979년 논문(Prange 외 2명)의 요약과 위의 2010년 논문에서, 위팔뼈 속이 공기인지 골수인지는 영국 연구진의 2023년 논문(Burton 외 2명)에서 봤어요. 버팀대가 하는 일은 플라스틱 관으로 재어 본 위의 2017년 논문을 따랐어요. 2021년 학회 발표(요약)에서는 뼈를 본뜬 모형에서 버팀대를 빼도 뻣뻣함이 뚜렷하게 달라지지 않았어요. 독수리 손뼈는 톰프슨의 1942년 책 981쪽에 있어요. 강철 관으로 뼈대를 짠 가벼운 비행기는 미국 조종사 단체(AOPA)의 2021년 글, 종이 기둥은 영국 노섬브리아 대학교의 활동 안내에서 확인했어요. 펜에 감은 종이 관이 덜 휜다는 것은 계산한 결과이고, 직접 재어 보지는 않았어요.',
    people: ['thompson', 'mattheck', 'pawlyn'],
    outside: {
      title: '종이 한 장으로 기둥 세우기',
      steps: [
        'A4 종이 네 장을 준비해요. 한 장은 꽉 말아 가는 막대로, 한 장은 굵은 원통으로, 한 장은 삼각기둥으로 접어 테이프로 붙여요.',
        '원통과 삼각기둥을 바닥에 세우고, 위에 얇은 책을 한 권씩 올려 봐요. 어느 기둥이 더 많이 버티나요? 갑자기 무너지니 손과 발은 멀리 둬요.',
        '남은 한 장은 굵은 펜에 감아 테이프로 붙이고, 펜을 빼서 관을 만들어요. 이 관과 가는 막대를 눕혀서 양 끝을 받치고 가운데를 손가락으로 눌러 봐요. 어느 것이 덜 휘나요?',
        '굵은 원통도 눕혀서 살짝 눌러 봐요. 휘기도 전에 누른 자리가 쑥 들어가요. 벽이 너무 얇아서예요. 큰 새의 뼈에서는 버팀대가 이것을 막는다고 봐요.'
      ],
      tip: '치킨을 먹고 난 뒤 뼈를 깨끗이 씻어 말리면, 단면과 속 구조를 돋보기로 관찰할 수 있어요. 뼈는 어른에게 잘라 달라고 해요. 잘린 끝은 날카로우니 투명한 봉지에 넣어 봐요. 다 본 뒤에는 개가 먹지 않게 치우고 손을 씻어요.',
      guides: [
        { title: '닭 뼈 관찰 수업 안내(미국 항공우주국 NASA, 영어)', url: 'https://www.nasa.gov/wp-content/uploads/2018/05/bones_-_teacher.pdf' },
        { title: '반려견에게 위험한 음식(농촌진흥청)', url: 'https://www.nias.go.kr/companion/new_petBoardView.do?cmCode=M090814150850297&boardSeqNum=3300&columnName=null&searchStr=null&currPage=4' }
      ]
    },
    think: '같은 재료로 더 튼튼하게 만들고 싶은 물건이 있나요? 속을 비우거나 삼각형으로 엮어 볼 수 있을까요?'
  },

  /* ------------------------------------------------------------ 흰개미집 */
  {
    id: 'termite',
    status: 'ready',
    organism: '흰개미집',
    group: '곤충',
    functions: ['regulate-temp', 'build'],
    way: {
      'regulate-temp': '하루 동안 오르내리는 바깥 온도로 집 속 공기를 돌려요',
      build: '흙과 침을 섞어, 사람 키보다 높은 집을 쌓아요'
    },
    kin: [{ id: 'pinecone', why: '전기도 모터도 없이, 젖고 마르는 것만으로 비늘을 여닫아요' }],
    level: 'process',
    question: '흰개미집은 어떻게 에어컨 없이 숨을 쉴까?',
    teaser: '흙과 침을 섞어 높이 쌓은 집은, 하루 동안 오르내리는 바깥 온도 덕분에 속 공기가 저절로 돌아요.',
    summary: {
      problem: '수많은 흰개미가 땅속 둥지에 모여 살아요. 숨 쉬고 나온 이산화탄소를 내보내고 신선한 공기를 들여야 해요.',
      strategy: '흙으로 굴뚝 같은 높은 집을 지어요. 낮과 밤에 바깥쪽 벽과 가운데 굴뚝의 온도가 달라지면서, 집 속 공기가 저절로 오르내리며 바뀌어요.',
      human: '두꺼운 벽과 밤공기로 시원함을 지키는 짐바브웨의 이스트게이트 센터'
    },
    note: '흰개미집은 오랫동안 “온도를 일정하게 맞추는 천연 에어컨”으로 소개되었어요. 그 뒤 연구에서는 온도를 맞추는 일보다 공기를 바꾸는 일, 곧 숨쉬기가 더 중요한 역할이라는 결과가 나왔어요.',
    observe: {
      text: '아프리카와 인도의 들판에는 사람 키보다 높은 흙탑이 솟아 있어요. 흰개미가 흙과 침을 섞어 쌓은 집이에요. 겉으로는 큰 구멍이 보이지 않는 탑도 많은데, 땅속 둥지의 흰개미들은 숨이 막히지 않아요.',
      photo: {
          src: 'assets/img/termite-mound-namibia.jpg',
          size: [4928, 3264],
          alt: '들판에 솟은 붉은 흙의 흰개미집',
          caption: '나미비아 들판에 솟은 흰개미집이에요.',
          credit: 'Olga Ernst',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Termitenh%C3%BCgel_Namibia.jpg',
          want: '들판에 솟은 흰개미 흙탑'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '높이 수 m',
        text: '흙탑은 흰개미 한 마리 몸길이의 수백 배가 넘는 높이예요. 사람으로 치면 아주 높은 빌딩을 짓는 셈이에요.',
        photo: {
          src: 'assets/img/termite-mound-kenya.jpg',
          size: [3264, 2448],
          alt: '높이 약 3 m인 가늘고 높은 흰개미집',
          caption: '케냐 로키치오조 근처의 높이 약 3 m인 흰개미집이에요.',
          credit: 'Kreuzschnabel',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Termitenhuegel-kenia.jpg',
          want: '사람 키보다 높은 흰개미 흙탑'
        }
      },
      {
        label: '속을 들여다보면',
        scale: '굴뚝과 공기 길',
        text: '탑을 세로로 자르면 가운데 굵은 굴뚝과, 벽 가까이를 지나는 가는 통로들이 그물처럼 얽혀 있어요. 둥지는 땅 밑에 있어요.',
        photo: {
          src: 'assets/img/termite-mound-section.jpg',
          size: [3456, 4608],
          alt: '세로로 잘라 전시한 흰개미집의 단면',
          caption: '흰개미집의 땅 위 부분을 잘라 전시한 모습이에요. 속이 크고 작은 통로로 가득해요. 2015년 연구가 살핀 것과 같은 속(Odontotermes)이에요.',
          credit: 'Shyamal',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Section_of_Termite_mound.jpg',
          want: '흰개미집 내부 단면'
        }
      },
      {
        label: '흰개미와 버섯 밭',
        scale: '둥지 속',
        text: '어떤 흰개미는 둥지 안에서 버섯을 길러 먹어요. 흰개미와 버섯 모두 숨을 쉬니, 신선한 공기가 꼭 필요해요.',
        photo: {
          src: 'assets/img/termite-macrotermes.jpg',
          size: [2048, 1536],
          alt: '흙 위의 큰흰개미 무리',
          caption: '버섯을 길러 먹는 흰개미(Macrotermes michaelseni) 무리예요.',
          credit: 'Andrew Deacon',
          license: 'CC0',
          licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Macrotermes_michaelseni.jpg',
          want: '흰개미나 흰개미의 버섯 밭'
        }
      }
    ],
    how: {
      diagram: 'termite',
      steps: [
        '흰개미와 버섯이 숨을 쉬면 둥지에 이산화탄소가 쌓여요. 바람이 약한 날에도 공기를 바꿔야 해요.',
        '낮에는 바깥이 따뜻해지면서, 바깥쪽 벽의 가는 통로가 가운데 굵은 굴뚝보다 빨리 데워져요. 따뜻한 공기는 가벼우니 바깥 통로를 따라 오르고, 가운데 굴뚝으로 내려와요.',
        '밤에는 바깥쪽 벽이 먼저 식어서 흐름이 거꾸로 바뀌어요. 하루에 한 번씩 공기가 크게 돌며 둥지의 이산화탄소를 구멍 많은 흙벽 밖으로 내보내요.',
        '하루 동안 오르내리는 바깥 온도 자체가 공기를 돌리는 힘이 돼요. 따로 힘을 들이는 장치가 없어요.'
      ]
    },
    principle: '하루 동안 오르내리는 바깥 온도를, 빨리 데워지는 곳과 늦게 데워지는 곳의 차이로 바꾸면, 장치 없이도 공기를 돌릴 수 있다.',
    human: [
      {
        name: '이스트게이트 센터',
        text: '짐바브웨 하라레에 있는 상가와 사무실 건물이에요. 건축가 믹 피어스가 흰개미집에서 실마리를 얻어 1996년에 지었어요. 밤에는 팬으로 서늘한 바깥 공기를 불어 넣어 속이 빈 두꺼운 콘크리트 바닥을 식히고, 낮에는 식은 바닥이 들어오는 공기를 식혀요. 문을 연 뒤 처음 6개월 동안 잰 기록에서 사무실이 같은 넓이마다 쓴 전기는 에어컨을 단 하라레의 건물 6곳의 48~83%였어요. 흔히 듣는 “에너지를 10분의 1만 쓴다”는 말은 확인되지 않았어요.',
        photo: {
          src: 'assets/img/eastgate-centre.jpg',
          size: [1280, 853],
          alt: '옥상에 굴뚝이 많이 달린 이스트게이트 센터',
          caption: '짐바브웨 하라레의 이스트게이트 센터예요. 앞쪽에 옥상 굴뚝이 많이 달린 건물이에요.',
          credit: 'David Brazier',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Eastgate_Centre,_Harare,_Zimbabwe.jpg',
          want: '짐바브웨 하라레의 이스트게이트 센터'
        }
      },
      {
        name: '자연 환기 건물',
        text: '굴뚝처럼 데워진 공기가 오르는 힘과 밤공기를 이용해 기계 없이 공기를 바꾸는 건물이 여러 나라에서 지어지고 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'sunlight', note: '해가 뜨고 지며 바깥이 따뜻해졌다 식는 하루의 리듬을 그대로 공기를 돌리는 힘으로 써요.' },
        { id: 'local', note: '흙과 침이라는 그 자리의 재료로, 그 땅의 기후에 맞는 집을 지어요.' },
        { id: 'cooperation', note: '흰개미는 버섯을 길러 먹고, 버섯은 흰개미 덕분에 자라요. 집의 숨쉬기는 둘 모두를 살려요.' }
      ],
      ethos: '흰개미집 이야기는 생체모방의 바탕이 되는 지식도 계속 고쳐 쓰인다는 것을 보여 줘요. 처음 알려진 “흰개미 에어컨” 설명은 뒤의 연구로 바뀌었지만, 흰개미에게 배운 건물은 여전히 에너지를 아끼고 있어요. 자연에게 계속 다시 묻는 태도가 중요해요.'
    },
    papers: ['termite-ventilation'],
    sourcesNote: '바깥쪽 통로를 데우는 것은 집에 곧장 내리쬐는 햇볕이 아니라 하루 동안 오르내리는 바깥 온도라는 이야기는 위의 2015년 논문에 나와요. 잰 집은 거의 모두 볕이 잘 들지 않는 인도 숲에 있었어요. 같은 연구진의 2017년 논문은, 볕이 잘 드는 아프리카의 집은 해가 직접 데운다고 해요. 흰개미가 흙과 침을 섞어 집을 쌓는다는 이야기는 인도의 같은 종(Odontotermes obesus)을 살핀 다른 2017년 논문(「Scientific Reports」)에서 봤어요.',
    people: ['pearce', 'pawlyn'],
    outside: {
      title: '햇볕 드는 벽과 그늘진 벽의 온도 재기',
      steps: [
        '맑은 날, 햇볕이 드는 벽과 그늘진 벽의 온도를 온도계로 재요. 온도계가 없으면 손등을 잠깐만 대어 봐요. 금속이나 얇은 판으로 덮은 벽은 아주 뜨거울 수 있으니 손대지 않아요.',
        '아침, 한낮, 해 질 무렵에 같은 곳을 다시 재서 표로 적어요. 어느 쪽이 먼저 데워지고 먼저 식나요?',
        '집 안에서 위쪽 창문과 아래쪽 창문을 함께 열고, 얇은 휴지를 대어 공기가 어느 쪽으로 드나드는지 살펴봐요. 위쪽 창문은 어른에게 맡기고, 창밖으로 몸을 내밀거나 방충망에 기대지 않아요.'
      ],
      tip: '우리나라에도 흰개미가 살지만 흙탑은 짓지 않아요. 나무 속에 숨어 살아요.',
      guides: [
        { title: '맑은 날 건물 벽의 온도를 잰 연구(한국생태환경건축학회, 2006)', url: 'https://koreascience.kr/article/JAKO200630360545633.pdf' }
      ]
    },
    think: '내 방이나 교실은 하루 중 언제 가장 덥나요? 그 시간 차이를 이용할 방법이 있을까요?'
  },
  /* ------------------------------------------------------------ 사하라은개미 */
  {
    id: 'silver-ant',
    status: 'ready',
    organism: '사하라은개미',
    sciName: 'Cataglyphis bombycina',
    group: '곤충',
    functions: ['regulate-temp'],
    way: { 'regulate-temp': '은빛 털로 햇빛을 되비추고, 몸의 열은 하늘로 내보내요' },
    kin: [
      { id: 'morpho', why: '햇빛 가운데 파란빛만 골라 세게 되돌려요' },
      { id: 'antarctic-fish', why: '얼음이 떠 있는 바다에서도 피가 얼지 않아요' }
    ],
    level: 'form',
    question: '사하라은개미는 어떻게 뜨거운 사막 한낮을 견딜까?',
    teaser: '은빛 털이 햇빛을 되비추고, 몸의 열은 눈에 보이지 않는 빛으로 하늘에 내보내요.',
    summary: {
      problem: '모래 표면이 60 °C를 훌쩍 넘는 한낮에 밖으로 나와, 더위에 쓰러진 다른 곤충을 먹이로 찾아요. 천적인 도마뱀이 더위를 피해 숨는 시간이에요.',
      strategy: '몸 윗면과 옆면을 덮은 은빛 털은 단면이 삼각형이에요. 이 털이 햇빛을 거울처럼 되비추고, 몸에서 나오는 열은 [[적외선]]으로 하늘에 잘 내보내요.',
      human: '햇빛 아래에서도 저절로 시원해지는 냉각 필름과 페인트'
    },
    observe: {
      text: '사하라은개미는 한낮에 굴 밖으로 나와 모래 위를 아주 빠르게 달려요. 햇빛을 받으면 몸이 은처럼 반짝여요. 먹이를 찾으면 몇 분 만에 굴로 돌아가요.',
      photo: {
          src: 'assets/img/silver-ants-erg-chebbi.jpg',
          size: [2598, 1940],
          alt: '모래 위에서 먹이를 먹는 사하라은개미 무리',
          caption: '낙타진드기를 먹고 있는 사하라은개미 무리예요. 모로코 에르그 셰비 사막.',
          credit: 'Bjørn Christian Tørrissen',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saharan_Silver_Ants_Erg_Chebbi_2011.jpg',
          want: '모래 위의 사하라은개미'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 4~10 mm',
        text: '은빛으로 반짝이는 개미예요. 다리가 길어 몸을 뜨거운 모래에서 조금 높이 들고 달려요.',
        photo: {
          src: 'assets/img/silver-ant-specimen.jpg',
          size: [1050, 808],
          alt: '위에서 본 사하라은개미 표본',
          caption: '위에서 본 사하라은개미 표본이에요. 오른쪽 아래 막대가 1 mm예요.',
          credit: 'April Nobile',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cataglyphis_bombycinus_casent0102114_dorsal_1.jpg',
          want: '사하라은개미 근접 사진'
        }
      },
      {
        label: '털',
        scale: '털 한 가닥',
        text: '털은 단면이 삼각형이고, 윗면에는 가는 홈이 나 있어요. 털은 몸 윗면과 옆면을 빽빽하게 덮고, 배 쪽에는 없어요.',
        photo: {
          src: 'assets/img/silver-ant-hairs-sem.jpg',
          size: [671, 464],
          alt: '사하라은개미의 털을 전자현미경으로 본 네 장의 사진. 털의 단면이 삼각형이다',
          caption: '사하라은개미의 털을 전자현미경으로 봤어요. (a) 몸을 덮은 털, (b) 털을 잘라 본 삼각형 단면, (c) 윗면의 가는 홈, (d) 평평한 밑면이 모두 몸 쪽을 향해 나란히 놓인 털들이에요.',
          credit: 'Willot 외 3명 (2016), PLOS ONE 그림 2',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0152325',
          want: '전자현미경으로 본 사하라은개미의 삼각형 털'
        }
      },
      {
        label: '사막',
        scale: '모래 표면 60 °C 넘게',
        text: '사하라 사막의 한낮 모래 표면은 60 °C를 훌쩍 넘어요. 이 개미가 버틸 수 있는 몸 온도의 한계는 약 54 °C예요.',
        photo: {
          src: 'assets/img/sahara-dunes.jpg',
          size: [3000, 2000],
          alt: '사하라 사막의 모래 언덕',
          caption: '사하라 사막의 모래 언덕이에요. 모로코 에르그 셰비.',
          credit: 'Matthias Bethke',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:2008-03-23_Erg_Chebbi_((Marokko)_II.jpg',
          want: '한낮의 사하라 사막 모래 언덕'
        }
      }
    ],
    how: {
      diagram: 'silverant',
      steps: [
        '햇빛에는 눈에 보이는 빛과 [[적외선]]이 섞여 있어요. 몸이 이 빛을 흡수하면 데워져요.',
        '삼각형 털 속으로 들어간 빛은 평평한 밑면에서 밖으로 나가지 못하고 되튀어([[전반사]]), 위쪽으로 도로 나와요. 그래서 털로 덮인 몸은 은빛으로 보이고, 햇빛을 덜 흡수해요.',
        '데워진 물체는 눈에 보이지 않는 적외선을 내보내며 식어요. 은빛 털은 이 적외선을 잘 내보내서, 몸의 열이 맑은 하늘로 빠져나가요.',
        '빛을 되비추는 일과 열을 내보내는 일, 두 가지를 털 하나가 함께 해요. 그래서 털이 있는 개미는 햇빛을 흉내 낸 등불 아래에서, 털을 없앤 개미보다 몸이 덜 뜨거워졌어요.'
      ]
    },
    principle: '햇빛은 되비추고 몸의 열은 적외선으로 잘 내보내는 표면을 만들면, 전기를 쓰지 않고도 햇빛 아래에서 시원함을 지킬 수 있다.',
    human: [
      {
        name: '저절로 시원해지는 필름과 페인트',
        text: '햇빛을 거의 다 되비추고 열을 적외선으로 하늘에 내보내, 한낮에도 바깥 공기보다 차가워지는 필름과 페인트예요. 이것을 [[복사 냉각]]이라고 해요. 한낮의 복사 냉각은 은개미의 비밀이 밝혀지기 한 해 전인 2014년에 처음 성공했어요. 홍콩 회사 아이투쿨(i2Cool)은 은개미의 털에서 실마리를 얻어, 아주 작은 알갱이로 햇빛을 되비추는 페인트를 만들었다고 해요. 이 페인트는 2026년에도 팔고 있어요.'
      },
      {
        name: '건물 지붕과 인공위성',
        text: '햇빛을 막고 열을 내보내는 원리는 건물 지붕을 시원하게 하고, 우주에서 인공위성의 온도를 관리하는 데에도 쓰여요. 인공위성에는 1970년대에 이미 은을 입힌 필름을 붙였어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'sunlight', note: '햇빛을 피하기만 하지 않고, 되비추고 남은 열은 하늘로 내보내며 햇빛 아래에서 살아요.' },
        { id: 'limits', note: '몹시 뜨거운 사막이라는 한계가 털 하나로 빛을 다스리는 영리한 해법을 낳았어요.' },
        { id: 'form', note: '털의 단면 모양만으로 빛과 열을 다스려요.' }
      ],
      ethos: '에어컨은 집 안을 식히는 대신 바깥으로 열을 내보내고 많은 전기를 써요. 은개미는 전기 없이, 바깥을 더 뜨겁게 만들지도 않고 더위를 견뎌요. 더워지는 도시에서 꼭 배워야 할 방식이에요.'
    },
    papers: ['silver-ant', 'silver-ant-hair-optics'],
    sourcesNote: '이 페이지에서 위의 2015년 논문은 요약과 대학, 연구소의 글로만 봤어요. 빛이 털의 밑면에서 되튄다는 이야기는 위의 2016년 논문에 나와요. 털이 있을 때와 없을 때의 차이는 햇빛을 흉내 낸 등불 아래에서 쟀고, 2015년 연구 팀은 5~10도, 2016년 연구 팀은 90초 뒤 약 2 °C라고 했어요. 몸 온도의 한계와 몇 분 만에 돌아가는 모습은 Mitchell 외 2명(2026)의 논문에, 2014년의 첫 성공은 Raman 외 4명의 논문 요약에, 인공위성의 필름은 미국 항공우주국(NASA)의 1973년 보고서 요약에 나와요. 은개미에서 실마리를 얻었다는 말은 아이투쿨 누리집에 실린 회사의 설명이에요.',
    people: [],
    outside: {
      title: '감싼 색에 따라 데워지는 정도 비교하기',
      steps: [
        '같은 크기의 종이컵 세 개를 검은 종이, 흰 종이, 은박지로 각각 감싸요.',
        '컵에 같은 양의 물을 담고, 맑은 날 햇볕 아래 30분 동안 둬요.',
        '손을 넣어 보거나 온도계로 물의 온도를 비교해요. 어느 컵이 가장 덜 데워졌나요? 은개미의 털은 어떤 컵과 닮았을까요?'
      ],
      tip: '한여름 한낮에는 실험하는 사람도 그늘에서 물을 자주 마셔요.'
    },
    think: '여름에 뜨거워져서 곤란한 물건이나 장소는 무엇인가요? 은개미처럼 식힐 방법이 있을까요?'
  },

  /* ------------------------------------------------------------ 나미브사막거저리 */
  {
    id: 'namib-beetle',
    status: 'ready',
    organism: '나미브사막거저리',
    group: '곤충',
    functions: ['collect-water'],
    way: { 'collect-water': '안개 낀 새벽에 등을 세워, 등에 맺힌 물방울을 입 쪽으로 굴려 보내요' },
    kin: [{ id: 'lotus', why: '굴러가는 물방울이 잎의 먼지까지 쓸어 가요' }],
    level: 'form',
    question: '사막의 딱정벌레는 어떻게 안개를 마실까?',
    teaser: '안개 낀 새벽, 물구나무서듯 등을 세우면 등에 맺힌 물방울이 입으로 굴러와요.',
    summary: {
      problem: '비가 거의 오지 않는 나미브 사막에 살아요. 대신 바다에서 밀려오는 안개가 새벽에 자주 껴요.',
      strategy: '안개 낀 새벽에 모래 언덕 꼭대기에 올라 머리를 낮추고 등을 바람 쪽으로 세워요. 등에 부딪힌 안개 방울이 모여 커지면 입 쪽으로 굴러 내려와요.',
      human: '공기 속 물을 모으는 무늬 표면 연구'
    },
    note: '흔히 “나미브사막풍뎅이”로 알려졌지만 실제로는 거저리 무리의 딱정벌레예요. 2001년 논문은 등의 돌기 무늬가 물을 모은다고 보고했어요. 하지만 돌기가 있는 그 딱정벌레가 실제로 안개를 모으는 모습은 뒤의 연구에서 확인되지 않았어요. 나미브 사막에서 물구나무서듯 안개를 맞는 것으로 확인된 딱정벌레는 등이 거의 매끈한 두 종뿐이에요.',
    observe: {
      text: '나미브 사막에서는 대서양에서 밀려온 안개가 새벽에 모래 언덕을 덮어요. 이때 어떤 거저리는 언덕 꼭대기에 올라 머리를 바람 쪽으로 낮추고 엉덩이를 높이 들어요. 마치 물구나무를 서는 것 같아요.',
      photo: {
          src: 'assets/img/beetle-fog-basking.jpg',
          size: [4495, 2781],
          alt: '머리를 낮추고 엉덩이를 든 안개 쬐기 자세의 거저리 표본',
          caption: '안개를 모으는 자세로 세워 놓은 Onymacris unguicularis 표본이에요. 나미비아 월비스베이에서 채집했어요.',
          credit: 'Didier Descouens',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Onymacris_unguicularis_MHNT.jpg',
          want: '나미브 사막의 거저리(딱정벌레)'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 2 cm',
        text: '검은 몸에 긴 다리를 가진 딱정벌레예요. 다리가 길어 뜨거운 모래에서 몸을 들어 올릴 수 있어요.',
        photo: {
          src: 'assets/img/beetle-onymacris.jpg',
          size: [2951, 1967],
          alt: '모래 위의 검은 거저리',
          caption: '나미브 사막 모래 위의 거저리예요. 사진을 올린 이는 Onymacris unguicularis라고 적었어요. 하지만 앞의 표본 사진과 달리 등 전체에 굵은 줄과 주름이 있어, 다른 종일 수 있어요.',
          credit: 'Schnobby',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Onymacris_unguicularis_in_Namib_Desert.jpg',
          want: '나미브 사막 거저리 근접 사진'
        }
      },
      {
        label: '등의 돌기',
        scale: '딱지날개',
        text: '2001년 논문은 어떤 종의 등에 돌기가 흩어져 있고, 돌기 꼭대기는 물이 잘 붙고 그 사이는 왁스로 덮여 물을 튕긴다고 보고했어요. 작은 안개 방울이 꼭대기에 모여 커지면 굴러간다는 설명이에요.',
        photo: {
          src: 'assets/img/beetle-stenocara.jpg',
          size: [3091, 2354],
          alt: '등에 돌기가 있는 거저리',
          caption: '등에 돌기가 있는 Stenocara gracilipes예요. 2001년 논문은 연구한 딱정벌레를 이 속(Stenocara)이라고 적었지만, 2003년 나미브 사막 연구자들은 논문 사진 속 딱정벌레가 다른 무리인 Physosterna cribripes로 보인다고 지적했어요. 이 종은 요즘 Adesmia 속에 넣기도 해요.',
          credit: 'Diego Delso',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stenocara_gracilipes,_parque_nacional_de_Namib-Naukluft,_Namibia,_2018-08-05,_DD_59.jpg',
          want: '돌기가 있는 거저리의 등'
        }
      },
      {
        label: '안개',
        scale: '나미브 사막',
        text: '나미브 사막은 비가 거의 오지 않지만, 차가운 바닷물 위에서 생긴 안개가 바닷가에서 꽤 안쪽까지 자주 밀려와요.',
        photo: {
          src: 'assets/img/namib-fog.jpg',
          size: [2000, 1339],
          alt: '사막 너머로 밀려오는 아침 안개',
          caption: '대서양에서 밀려온 아침 안개예요. 나미비아 소수스블레이 근처.',
          credit: 'Moongateclimber',
          license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Oceanic_fog_sossusvlei4.jpg',
          want: '안개가 낀 나미브 사막의 모래 언덕'
        }
      }
    ],
    how: {
      diagram: 'beetle',
      steps: [
        '안개는 아주 작은 물방울이 공기 중에 떠 있는 거예요. 바람이 불면 이 방울들이 앞에 있는 물체에 부딪혀요.',
        '딱정벌레가 등을 바람 쪽으로 기울여 세우면, 안개 방울이 등에 부딪혀 달라붙어요.',
        '작은 방울들이 서로 합쳐지며 커져요. 무거워진 물방울은 기울어진 등을 따라 머리 쪽 입으로 굴러 내려와요.',
        '2001년 논문은 물이 잘 붙는 돌기 꼭대기와 물을 튕기는 바탕이 이 일을 돕는다고 보았어요. 하지만 2010년 연구는 네 종의 등이 모두 물을 튕기고, 물구나무를 서는 종에게는 등의 구조보다 그 자세로 안개를 맞는 행동이 더 중요하다고 보고했어요. 다만 2024년 실험에서는 매끈해 보이는 이 종의 등에도 아주 작은 줄과 돌기가 있었고, 이것을 메우자 달라붙는 안개 물이 절반쯤으로 줄었어요.'
      ]
    },
    principle: '물을 모으려는 표면을 바람 쪽으로 기울여 세우면, 공기 속 작은 물방울이 부딪혀 모이고, 무거워지면 원하는 곳으로 굴러 내려온다.',
    human: [
      {
        name: '물을 모으는 무늬 표면',
        text: '물을 튕기는 바탕 위에 물이 잘 붙는 점을 찍은 표면이 여러 연구실에서 만들어졌어요. 점에 물방울이 모여 커지면 굴러 내려와 한곳에 모여요.'
      },
      {
        name: '안개 그물',
        text: '칠레와 모로코의 산간 마을에서는 커다란 그물을 세워 안개에서 마실 물을 모아요. 딱정벌레를 흉내 낸 것은 아니지만, 바람 쪽으로 세운 표면에 안개 방울을 모은다는 원리가 같아요.',
        photo: {
          src: 'assets/img/fog-net-chile.jpg',
          size: [6000, 4000],
          alt: '안개 속에 세워 둔 넓은 그물',
          caption: '칠레 판데아수카르 국립공원의 안개 그물이에요. 안개가 그물에 닿아 물방울로 맺혀요.',
          credit: 'DLR_de',
          license: 'CC BY 3.0 de',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/de/deed.en',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pan_de_Azucar-_Wassergewinnung_Nebelfangnetze_(43106605115).jpeg',
          want: '안개에서 물을 모으는 그물'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'local', note: '비 대신 그 땅에 흔한 안개를 물로 써요.' },
        { id: 'limits', note: '물이 거의 없는 사막이 안개를 마시는 영리한 방법을 낳았어요.' },
        { id: 'energy', note: '펌프 없이 자세와 바람만으로 물을 모아요.' }
      ],
      ethos: '이 사례는 첫 연구를 그대로 믿기보다 계속 확인해야 한다는 것을 보여 줘요. 돌기 무늬 이야기는 많은 물 모으기 연구에 영감을 줬지만, 실제 딱정벌레에게는 몸의 자세라는 행동이 더 중요했을 수 있어요. 생김새뿐 아니라 행동도 자연의 해법이에요.'
    },
    papers: ['beetle-paper', 'beetle-fogbasking', 'beetle-geometry'],
    sourcesNote: '2001년 논문 속 딱정벌레가 다른 종으로 보이고 안개를 모으지도 않는다는 지적은 Hamilton 외 2명(2003)의 글에 나와요. 이 글은 구하지 못해, 위의 2010년 논문이 옮긴 대로 적었어요. 2001년 논문도 요약만 봤어요. 안개를 쬐는 종이 둘뿐이라는 말은 2010년과 2024년 논문에, 몸길이는 Nørgaard 외 2명(2012)의 논문에, 긴 다리 이야기는 Ward와 Seely(1996)의 논문 요약에 나와요. 안개가 생기는 곳은 Andersen 외 4명(2019), Adesmia라는 이름은 Swichtenberg 외 5명(2023)의 논문에서 봤어요. 칠레의 그물은 유엔식량농업기구(FAO)의 2026년 6월 글, 모로코의 그물은 2026년 8월 기사에서 확인했어요.',
    people: ['parker', 'pawlyn'],
    outside: {
      title: '차가운 컵에 맺히는 물방울 관찰하기',
      steps: [
        '유리컵에 얼음물을 담아 습한 날 밖에 둬요. 안개를 모으는 것과는 조금 다르지만, 작은 물방울이 모여 커지는 모습은 같아요.',
        '작은 물방울이 맺혔다가 서로 합쳐져 커지는 모습을 지켜봐요. 언제 흘러내리기 시작하나요?',
        '다른 컵 겉면 반쪽에 양초를 문질러 두고 다시 해 봐요. 양초를 칠한 쪽과 칠하지 않은 쪽의 물방울 모양이 어떻게 다른가요?'
      ],
      tip: '안개 낀 아침에 어른과 함께 찻길에서 먼 곳의 거미줄이나 풀잎 끝을 보면, 안개 방울이 모여 맺힌 모습을 볼 수 있어요. 안개가 끼면 차에서 사람이 잘 보이지 않으니 조심해요.'
    },
    think: '빗물이나 안개처럼 그냥 흘려보내는 물을 모아 쓸 수 있는 곳은 어디일까요?'
  },

  /* ------------------------------------------------------------ 선인장 가시 */
  {
    id: 'cactus',
    status: 'ready',
    organism: '선인장 가시',
    sciName: 'Opuntia microdasys',
    group: '식물',
    functions: ['collect-water'],
    way: { 'collect-water': '원뿔 모양 가시가 끝에 맺힌 물방울을 굵은 쪽으로 저절로 옮겨요' },
    kin: [{ id: 'lotus', why: '물방울이 잎에 붙지 않고 저절로 굴러떨어져요' }],
    level: 'form',
    question: '선인장 가시는 어떻게 공기 속 물을 모을까?',
    teaser: '원뿔 모양 가시가 작은 물방울을 끝에서 굵은 쪽으로 저절로 옮겨 줘요.',
    summary: {
      problem: '비가 드문 멕시코의 사막에 살아요. 새벽 안개 같은 적은 물도 놓치지 않아야 해요.',
      strategy: '가시가 끝은 뾰족하고 뿌리 쪽은 굵은 원뿔 모양이에요. 가시 끝에 맺힌 물방울은 굵은 쪽으로 저절로 밀려가고, 가시 뿌리의 솜털이 물을 빨아들여요.',
      human: '안개에서 물을 모으는 원뿔 바늘 표면과 물을 한쪽으로 옮기는 섬유 연구'
    },
    note: '이 선인장이 안개를 마시며 산다고 밝혀진 것은 아니에요. 물방울이 가시의 굵은 쪽으로 움직이는 것은 떼어 낸 가시로 실험실에서 확인했어요. 하지만 야생에서 안개로 물을 얼마나 얻는지 잰 연구는 찾지 못했어요. 또 2026년에 다른 선인장 두 종을 시험하자, 가시에 맺힌 안개 물은 줄기 속으로 들어가지 않았어요.',
    observe: {
      text: '흔히 토끼귀선인장이라고 부르는 이 선인장은 납작한 줄기에 노란 점이 고르게 박혀 있어요. 점마다 아주 가는 가시가 한 다발씩 모여 있어요. 안개 낀 날에는 가시에 작은 물방울이 맺혀요.',
      photo: {
          src: 'assets/img/cactus-bunny-ears.jpg',
          size: [2592, 1944],
          alt: '납작한 줄기가 토끼 귀처럼 붙은 토끼귀선인장',
          caption: '스위스 베른 식물원의 토끼귀선인장이에요.',
          credit: 'Feloidea',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Berne_botanic_garden_Opuntia_microdasys.jpg',
          want: '토끼귀선인장(Opuntia microdasys)'
        }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '줄기 길이 약 10 cm',
        text: '납작한 줄기 위에 가시 다발이 고르게 흩어져 있어요. 가시 다발이 안개를 맞는 작은 손처럼 줄기 전체에 퍼져 있는 셈이에요.',
        photo: {
          src: 'assets/img/cactus-pad.jpg',
          size: [511, 700],
          alt: '노란 가시 다발이 고르게 박힌 납작한 줄기',
          caption: '납작한 줄기 위에 노란 가시 다발이 고르게 박혀 있어요.',
          credit: 'Opuntia_microdasys_01_ies.jpg: Frank Vincentz derivative work: Peter coxhead (talk)',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opuntia_microdasys_01_ies_cropped.jpg',
          want: '토끼귀선인장의 납작한 줄기와 가시 다발'
        }
      },
      {
        label: '가시 다발',
        scale: '가시 다발 하나',
        text: '가시 다발 하나에는 가는 가시 여러 개가 별처럼 퍼져 있고, 뿌리 쪽에는 솜털이 있어요.',
        photo: {
          src: 'assets/img/cactus-areoles.jpg',
          size: [595, 443],
          alt: '흰 가시 다발이 빽빽한 토끼귀선인장',
          caption: '흰 가시를 가진 토끼귀선인장 품종의 가시 다발이에요.',
          credit: 'Paul Kaluschke',
          license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opuntia_microdasys_Albispina1PAKAL.jpg',
          want: '선인장 가시 다발 근접 사진'
        }
      },
      {
        label: '가시 한 개',
        scale: '연구진이 전자현미경으로 본 세 부분',
        text: '가시 하나는 세 부분으로 나뉘어요. 끝에는 거꾸로 난 잔가시(미늘)가 있고, 가운데에는 굵은 쪽으로 갈수록 넓어지는 홈이 나 있고, 뿌리 쪽에는 솜털이 띠처럼 붙어 있어요.',
        photo: {
          src: 'assets/img/cactus-glochids-x20.jpg',
          size: [1902, 2546],
          alt: '20배로 확대한 부채선인장의 가는 가시 다발',
          caption: '부채선인장의 가시 다발을 20배로 확대했어요. 가는 가시가 별처럼 퍼져 있어요.',
          credit: 'Rosser1954',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opuntia_cactus_glochids.jpg',
          want: '물방울이 맺힌 선인장 가시'
        }
      }
    ],
    how: {
      diagram: 'cactus',
      steps: [
        '안개 방울이 바람을 타고 와 가시 끝에 거꾸로 난 잔가시(미늘)에 걸려 맺혀요.',
        '원뿔 모양 가시 위에서는 물방울의 가는 쪽이 더 많이 휘어 안쪽 압력이 높아져요. 그래서 물방울이 압력이 낮은 굵은 쪽으로 저절로 밀려가요. 이 압력을 [[라플라스 압력]]이라고 해요.',
        '가운데의 홈은 뿌리 쪽으로 갈수록 넓어지고 매끈해져서 물이 더 잘 퍼져요. 이것도 물방울을 뿌리 쪽으로 끌어당겨요.',
        '가시 뿌리에 도착한 물은 솜털에 빨려 들어가요. 실험실에서 솜털에 떨어뜨린 물방울은 줄기 속으로 스며들었어요. 펌프 없이 모양만으로 물이 한 방향으로 흘러요.'
      ]
    },
    principle: '원뿔처럼 한쪽으로 굵어지는 바늘 위에서는 물방울이 굵은 쪽으로 저절로 움직이므로, 모양만으로 물을 한 방향으로 모을 수 있다.',
    human: [
      {
        name: '원뿔 바늘로 안개 모으기',
        text: '선인장 가시처럼 원뿔 모양 바늘을 빽빽하게 세운 표면으로 안개에서 물을 모으는 연구가 이어지고 있어요.'
      },
      {
        name: '물을 한쪽으로 보내는 섬유',
        text: '굵기가 조금씩 달라지는 섬유나 홈을 이용해 물을 펌프 없이 한쪽으로 옮기는 기술도 연구되고 있어요. 이슬을 모으는 거미줄도 비슷한 원리를 써요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '원뿔 모양과 홈의 변화만으로 물이 저절로 움직여요.' },
        { id: 'local', note: '비가 드문 땅에서 공기에 떠 있는 작은 물방울도 붙잡아요.' },
        { id: 'energy', note: '물을 옮기는 데 따로 힘을 쓰지 않아요.' }
      ],
      ethos: '선인장은 물을 모으기만 하지 않고 아끼기도 해요. 한낮에는 숨구멍을 닫고, 서늘한 밤에 열어 공기를 들여요. 물이 부족한 곳의 기술도 물을 모으는 장치만큼 물을 아끼는 방법이 중요해요.'
    },
    papers: ['cactus-fog', 'cactus-spine-water-path'],
    sourcesNote: '이 페이지에서 솜털에 떨어뜨린 물방울이 줄기 속으로 스며든 이야기는 Kim 외 3명(2017)의 논문에 나와요. 물방울은 솜털 위에 30분쯤 머문 뒤에야 스며들었어요. 새벽 안개 이야기도 이 논문에 나와요. 이 선인장이 사는 멕시코 살티요에서는 2010~2023년에 안개 낀 날이 한 해에 33~99일이었어요(미국 해양대기청 NOAA의 날씨 기록). Malik 외 7명(2016)은 칠레의 다른 선인장에서 가시를 물에 담그자 그 물이 줄기로 들어갔다고 해서, 연구마다 결과가 달라요. 이 논문과, 거미줄 이야기가 나오는 Zheng 외 7명(2010)의 논문은 요약에서 봤어요. 원뿔 바늘로 안개를 모으는 표면은 2025년에 나온 정리 글(Dong 외 4명)에서도 실험실 단계였어요.',
    people: [],
    outside: {
      title: '선인장 가시에 맺히는 물방울 관찰하기',
      steps: [
        '집이나 꽃집의 선인장을 준비해요. 가시는 만지지 말고 화분만 잡아요. 토끼귀선인장의 가시는 아주 가늘고 잘 빠져서 피부에 박혀요. 분무기를 멀리서 뿌려 가시에 고운 물방울이 맺히게 해요.',
        '돋보기로 가시 끝과 뿌리 쪽을 번갈아 보며, 물방울이 어디에 크게 모이는지 관찰해요. 얼굴은 가시에 가까이 대지 않아요.',
        '땅에 떨어진 잎 가운데 솔잎처럼 끝이 가는 것을 주워, 똑같이 해서 비교해 봐요.'
      ]
    },
    think: '물이 펌프 없이 저절로 한쪽으로 흐르게 하면 좋을 곳은 어디일까요?'
  },
  /* ------------------------------------------------------------ 카멜레온 */
  {
    id: 'chameleon',
    status: 'ready',
    organism: '카멜레온',
    sciName: 'Furcifer pardalis',
    group: '동물',
    functions: ['color'],
    way: { color: '피부 속 결정 사이의 간격을 넓혔다 좁혔다 해요' },
    kin: [{ id: 'silver-ant', why: '색을 내려는 것이 아니라 더위를 견디려고 햇빛을 되비춰요' }],
    level: 'process',
    question: '카멜레온은 어떻게 몸 색깔을 바꿀까?',
    teaser: '팬서카멜레온 수컷은 피부 속 아주 작은 결정들 사이의 간격을 넓혔다 좁혔다 해서 색을 바꿔요.',
    summary: {
      problem: '카멜레온 수컷은 경쟁자에게 힘을 보여 주고, 암컷의 눈에도 띄어야 해요. 하지만 늘 화려하면 새나 뱀 같은 천적의 눈에도 잘 띄어요.',
      strategy: '피부 속 결정 알갱이 사이의 간격을 넓혔다 좁혔다 해서, 필요할 때만 몇 분 만에 노랑과 주황으로 화려해져요. 다툼이 끝나면 다시 원래 바탕색으로 돌아가요.',
      human: '늘리거나 누르면 색이 바뀌는 필름과 바닥 색을 따라 하는 카멜레온 로봇(모두 아직 연구 단계)'
    },
    note: '카멜레온이 어떤 배경이든 똑같이 따라 해서 숨는다는 말은 사실과 달라요. 몸빛을 크게 바꾸는 주된 까닭은 경쟁자와 짝에게 보내는 신호로 여겨져요. 숨는 데에도 쓰지만, 아무 색이나 따라 하지는 못해요.',
    noteMore: '2025년에 발표된 실험에서 아프리카의 플랩넥카멜레온은 검은 바탕에서는 몸을 어둡게, 노란 바탕에서는 노란 쪽으로 바꿨지만, 바탕의 무늬는 따라 하지 않았어요. 주로 갈색이 짙어졌다 옅어졌다 하는 정도로만 바뀌는 카멜레온도 있어요. 또 예전에는 세포 속 색소 알갱이를 퍼뜨리거나 한데 모아서 색을 바꾼다고 설명했어요. 이 설명은 몸이 밝아지거나 어두워질 때에는 맞아요. 하지만 2015년 연구는 팬서카멜레온의 초록이 노랑으로 바뀌는 까닭이 결정 사이 간격의 변화라는 것을 보여 줬어요.',
    observe: {
      text: '마다가스카르에 사는 팬서카멜레온은 나뭇가지 위를 아주 천천히 걷는 도마뱀이에요. 초록빛을 띤 수컷은 다른 수컷이나 암컷과 마주치면 몇 분 만에 노랑이나 주황으로 화려해졌다가, 시간이 지나면 다시 돌아와요. 겁을 먹거나 싸움에 지면 거꾸로 어둡고 칙칙한 색이 돼요.',
      photo: {
        src: 'assets/img/chameleon-male-branch.jpg',
        size: [1280, 614],
        alt: '나뭇가지 위를 걷는 초록빛 팬서카멜레온 수컷을 옆에서 본 모습',
        caption: '마다가스카르 북부에서 찍은 팬서카멜레온 수컷이에요. 초록 몸에 밝은 줄이 옆구리를 따라 나 있어요.',
        credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Montagne_d%E2%80%99Ambre.jpg',
        focus: '33% 50%',
        want: '나뭇가지 위의 팬서카멜레온 수컷'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸 전체',
        text: '몸빛은 부위마다 다르게 바뀌어요. 수컷이 흥분하면 초록 바탕은 노랑이나 주황이 되고, 파란 띠는 하얘지고, 빨간 부분은 더 밝아져요. 같은 팬서카멜레온이라도 사는 지역에 따라 수컷의 몸빛이 무척 달라요. 암컷은 수수한 편이에요. 알을 밴 암컷은 짙은 갈색이나 검은빛으로 어두워지고 주황 줄무늬가 드러나요. 수컷에게 ‘짝짓기를 받아들이지 않겠다’고 알리는 신호로 여겨져요.',
        photo: {
          src: 'assets/img/chameleon-male-nosybe.jpg',
          size: [1280, 853],
          alt: '나뭇가지 위의 팬서카멜레온 수컷. 초록 바탕에 짙은 세로띠와 밝은 가로줄이 있어요',
          caption: '마다가스카르 노시베섬의 팬서카멜레온 수컷이에요. 초록 바탕, 짙은 세로띠, 밝은 가로줄처럼 부위마다 색이 달라요.',
          credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg',
          want: '팬서카멜레온 수컷 옆구리의 색 띠 근접 사진'
        }
      },
      {
        label: '현미경으로',
        scale: '피부 속 세포층',
        text: '피부를 얇게 잘라 보면, 맨 바깥층 아래에 빛을 반사하는 [[홍색소포]]가 두 겹으로 두껍게 쌓여 있어요. 위층은 다 자란 수컷에게서만 제대로 발달하고, 암컷과 새끼에게서는 덜 발달해 있어요. 연구진이 살펴본 다른 카멜레온 3종도 두 겹이었지만, 카멜레온이 아닌 도마뱀 3종은 한 겹뿐이었어요.',
        photo: {
          src: 'assets/img/chameleon-skin-section.jpg',
          size: [999, 987],
          alt: '현미경으로 본 팬서카멜레온 피부 단면. 위는 다 자란 수컷, 아래는 암컷과 새끼예요. 표피 바로 아래 층이 수컷은 두껍고 암컷과 새끼는 얇아요',
          caption: '팬서카멜레온의 피부를 아주 얇게 잘라 현미경으로 봤어요. 위(a)는 다 자란 수컷으로 왼쪽이 초록 피부, 오른쪽이 빨간 피부이고, 아래(b)는 왼쪽이 암컷, 오른쪽이 새끼예요. 맨 바깥 표피는 ep(Ep), 위층 홍색소포는 S-irid, 아래층 홍색소포는 D-irid예요. 노란 색소 세포는 X, 빨간 색소 세포는 Er, 짙은 파란색과 갈색 색소 세포는 화살표(blue, brown)로 표시돼 있어요. 두 칸의 배율을 같게 맞춰서, 위층 홍색소포가 수컷에서 훨씬 두꺼운 게 바로 보여요. 막대는 위 칸 20 µm(0.02 mm), 아래 칸 30 µm(0.03 mm)예요.',
          credit: 'Teyssier 외 3명 (2015), Nature Communications 보충 그림 1a, 1b 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/ncomms7368',
          want: '현미경으로 본 카멜레온 피부 단면'
        }
      },
      {
        label: '전자현미경으로',
        scale: '결정 하나 약 130 nm',
        text: '위층 세포 속에는 지름 약 130 [[nm]]의 [[구아닌]] 결정이 세모꼴로 가지런히 늘어서 있어요. 쉴 때와 흥분했을 때를 비교하니 결정 크기는 같고, 결정 사이 거리만 달랐어요. 쉴 때의 거리가 흥분했을 때보다 평균 30% 짧았어요.',
        photo: {
          src: 'assets/img/chameleon-crystals-tem.jpg',
          size: [455, 232],
          alt: '투과전자현미경으로 본 카멜레온 피부 속 결정. 왼쪽은 결정 사이가 좁고 오른쪽은 넓어요',
          caption: '같은 팬서카멜레온 수컷의 피부 속 구아닌 결정을 투과전자현미경으로 봤어요. 왼쪽은 쉴 때, 오른쪽은 흥분했을 때예요. 결정 크기는 비슷하고 사이 간격만 달라요. 흰 막대는 200 nm예요.',
          credit: 'Teyssier 외 3명 (2015), Nature Communications 그림 2a 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/ncomms7368',
          want: '전자현미경으로 본 피부 속 결정 배열'
        }
      }
    ],
    how: {
      diagram: 'chameleon',
      steps: [
        '작은 알갱이가 일정한 간격으로 늘어서면, 알갱이들에서 되돌아온 빛 가운데 그 간격에 맞는 색만 서로 겹쳐 강해져요. 이런 구조를 [[광결정]], 이렇게 생기는 색을 [[구조색]]이라고 해요. 간격이 좁으면 파란빛이, 넓으면 노란빛, 주황빛, 빨간빛이 강해져요.',
        '초록빛 수컷이 쉴 때는 위층 결정 사이가 좁아서 파란빛을 강하게 반사해요. 이 파란빛이 그 위에 있는 노란 색소와 겹쳐, 우리 눈에는 초록으로 보여요.',
        '경쟁자나 암컷을 보면 수컷은 결정 사이를 넓혀요. 반사되는 빛이 노랑과 주황 쪽으로 옮겨 가고, 몸빛도 노랑과 주황으로 바뀌어요. 몸이 어떤 신호로 간격을 넓히는지는 아직 다 밝혀지지 않았어요.',
        '아래층 세포에는 더 크고 덜 가지런한 결정이 들어 있어요. 이 층은 실험에서 색이 바뀌지 않았어요. 대신 빛을 고루 되돌려 보냈는데, 특히 눈에 보이지 않는 [[적외선]]을 많이 반사했어요. 연구진은 이 층이 뜨거운 햇볕에 몸이 지나치게 데워지는 것을 막는 데 도움이 될 수 있다고 봤어요.'
      ]
    },
    principle: '작은 알갱이들 사이의 간격만 바꾸면, 새 물감 없이도 반사하는 빛의 색을 바꿀 수 있다.',
    human: [
      {
        name: '늘리거나 누르면 색이 바뀌는 필름',
        text: '늘리면 색이 바뀌는 실리콘 고무판은 이미 2006년에 일본 연구진이 발표했어요. 2015년에는 팬서카멜레온이 어떻게 색을 바꾸는지 보여 준 연구가 나왔어요. KAIST(한국과학기술원) 김신현 교수 팀은 여기서 실마리를 얻어 2017년에 새 필름을 만들었어요. 잘 늘어나는 고무 속에 유리와 같은 성분의 아주 작은 알갱이를, 카멜레온의 결정처럼 서로 닿지 않게 띄워 가지런히 넣었어요. 필름을 늘리거나 누르면 알갱이 사이 간격이 바뀌어 빨강에서 파랑까지 색이 바뀌어요. 같은 팀은 2025년, 알갱이 사이를 더 벌려서 누르는 세기에 따라 무지개의 모든 색을 내는 필름을 발표했어요. 힘을 색으로 보여 주는 센서나 화면에 쓸 수 있다고 하지만, 아직 연구 단계예요.'
      },
      {
        name: '바닥 색을 따라 하는 카멜레온 로봇',
        text: '서울대학교 고승환 교수 팀과 한양대학교 연구진은 2021년, 바닥 색에 맞춰 피부색을 바꾸며 기어가는 카멜레온 로봇을 발표했어요. 카멜레온의 피부 구조를 본뜬 것이 아니라, ‘바탕색 따라 하기’라는 행동을 흉내 낸 로봇이에요. 피부 겉면은 온도에 따라 색이 바뀌는 [[액정]] 잉크로 덮여 있어요. 색 센서가 바닥 색을 읽으면, 잉크 밑의 아주 가는 은 실 열선이 온도를 맞춰 빨강, 초록, 파랑 바닥에 맞는 색을 내요. 다만 잉크는 25.5~36 °C에서만 색이 바뀌어요. 열선은 데우기만 할 수 있어서, 바깥이 25.5 °C보다 더우면 낼 수 있는 색이 줄어요. 아직 연구 단계예요.',
        photo: {
          src: 'assets/img/chameleon-robot-floors.jpg',
          size: [1598, 790],
          alt: '빨강, 초록, 파랑 바닥 위에서 몸 색이 바뀌는 카멜레온 모양 로봇의 사진 네 장',
          caption: '카멜레온 로봇이 빨강, 초록, 파랑 바닥을 지나가요. 왼쪽부터 꺼져 있을 때, 빨강에서 초록으로 넘어갈 때, 초록 위, 초록에서 파랑으로 넘어갈 때예요. 로봇의 피부가 아래 바닥 색을 따라 바뀌어요. 왼쪽 아래 흰 막대는 3 cm예요.',
          credit: 'Kim 외 5명 (2021), Nature Communications 그림 4e 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41467-021-24916-w',
          want: '바닥 색을 따라 하는 카멜레온 로봇'
        }
      },
      {
        name: '누르면 색이 바뀌는 전자 피부',
        text: '미국 스탠퍼드 대학 저난 바오(Zhenan Bao) 교수 팀은 2015년, 카멜레온에서 영감을 얻었다며 누르는 세기에 따라 색이 바뀌는 늘어나는 전자 피부를 발표했어요. 곰 인형의 손등에는 누르는 힘을 재는 센서를, 배에는 색이 바뀌는 부분을 붙였어요. 곰 인형과 악수를 해 보니, 진한 빨강이던 배의 색이 살짝 잡으면 푸른 회색으로, 세게 잡으면 옅은 파랑으로 바뀌었어요. 다만 색을 내는 방식은 카멜레온과 달라요. 전기를 받으면 화학적으로 색이 바뀌는 플라스틱을 썼어요. 아직 연구 단계예요.',
        photo: {
          src: 'assets/img/chameleon-eskin-handshake.jpg',
          size: [946, 270],
          alt: '파란 장갑을 낀 손이 흰 곰 인형과 악수하자, 곰 인형 배에 붙인 작은 장치의 색이 바뀌는 모습을 이어 찍은 사진 네 장',
          caption: '곰 인형의 손에는 누르는 힘을 재는 센서를, 배에는 색이 바뀌는 장치를 붙였어요. 왼쪽부터 차례로, 짙은 빨강이던 장치가 약하게 악수하면 푸른 회색으로 바뀌고, 손을 놓으면 다시 짙은 빨강으로 돌아오고, 세게 악수하면 옅은 파랑으로 바뀌어요. 오른쪽 아래 숫자는 처음부터 흐른 시간이에요.',
          credit: 'Chou 외 9명 (2015), Nature Communications 그림 7', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/ncomms9011',
          want: '누르면 색이 바뀌는 전자 피부'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '같은 구아닌 결정이라도 늘어선 간격에 따라 다른 색을 내요. 재료를 바꾸지 않고 배열만 바꿔 색을 정해요.' },
        { id: 'sunlight', note: '카멜레온은 햇볕을 쬐어 몸을 데워요. 쌀쌀한 아침에는 몸빛을 어둡게 해서 햇볕의 열을 더 많이 받아들이는 것으로 보여요. 아래층 결정은 [[적외선]]을 되돌려, 몸이 지나치게 데워지는 것을 막는 데 도움이 될 수 있어요.' },
        { id: 'energy', note: '가장 화려한 색은 다툼이나 짝을 찾을 때만 잠깐 보여요. 수컷끼리는 몸싸움에 앞서 색으로 먼저 겨루고, 약한 쪽은 어둡게 변해 물러나곤 해요. 카멜레온이 색을 바꾸는 데 힘이 얼마나 드는지는 아직 잘 몰라요. 사람이 만든 카멜레온 로봇은 파란색을 지키는 동안 쉬지 않고 열선을 데워야 해요. 연구진의 계산으로는 바깥이 20 °C일 때, AA 충전지(1.2 V) 하나로 10 × 10 cm 넓이를 약 92분 동안 파랗게 유지할 수 있어요.' }
      ],
      ethos: '카멜레온에게서 배울 점은 새 물감 없이, 이미 있는 결정의 간격만 바꿔 색을 바꾸는 방법이에요. 그런데 바닥 색을 그대로 따라 하는 로봇은 실제 카멜레온보다, 사람들이 품은 카멜레온의 이미지에 더 가까워요. 생물을 본뜰 때는 소문보다 연구로 밝혀진 모습에서 출발해야 해요. 또 카멜레온 로봇 논문과 2025년 KAIST 필름 논문은 모두 군사용 위장을 쓰임새로 꼽았어요. 무엇에 쓰일지도 함께 따져 봐야 해요.'
    },
    papers: ['chameleon-photonic-crystals', 'chameleon-social-signal', 'chameleon-background-match'],
    sourcesNote: '피부 속 결정의 간격으로 색이 바뀐다는 설명은 팬서카멜레온을 자세히 살핀 2015년 연구 하나에 주로 기대고 있어요. 다른 카멜레온도 똑같은 방법으로 색을 바꾸는지는 더 연구가 필요해요.',
    people: [],
    outside: {
      title: '비누막에서 ‘두께가 만드는 색’ 보기',
      steps: [
        '넓은 접시에 물과 주방 세제를 섞어 비눗물을 만들어요. 모루(털철사)를 구부려 손바닥만 한 고리를 만들어요. 모루 대신 철사를 쓸 때는 끝이 날카로우니 어른에게 구부려 달라고 해요. 고리를 비눗물에 담갔다 꺼내 얇은 비누막을 만들고, 비눗물이 눈에 들어가지 않게 조심해요.',
        '막을 세로로 세우고 뒤에 검은 종이를 대요. 햇빛이나 스탠드 불빛이 막에 비치는 쪽에서 봐요. 해를 똑바로 쳐다보지는 마세요. 스탠드는 비눗물에서 떨어뜨려 놓고, 젖은 손으로는 만지지 마세요. 물감을 넣지 않았는데도 가로로 늘어선 무지갯빛 띠가 보여요.',
        '움직이지 말고 1~2분 동안 띠의 색이 어떻게 바뀌는지 살펴요. 비눗물이 아래로 흘러내려 위쪽 막이 얇아질수록 색이 바뀌고, 맨 위가 검게 보이면 곧 터져요.'
      ],
      tip: [
        '카멜레온은 결정 사이 간격으로, 비누막은 막 두께로 색을 정해요. 우리나라 야생에는 카멜레온이 살지 않지만, 모내기 철 논가의 청개구리도 앉은 곳의 밝기에 따라 몸빛을 바꿔요. 청개구리는 주로 피부 속 색소 알갱이를 퍼뜨리거나 모아서 색을 바꾸는데, 실험에서는 1시간 안에 대부분 바뀌었어요.',
        '청개구리는 긴소매 옷과 긴바지를 입고, 어른과 함께 논 옆 길에서만 살펴봐요. 풀이 우거진 논둑이나 물이 흐르는 수로에는 들어가지 않고, 비가 많이 온 날에는 가지 않아요. 똑 닮은 수원청개구리는 멸종위기 야생생물 Ⅰ급이니 잡지 말고 눈으로만 보세요.'
      ],
      guides: [
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' },
        { title: '호우 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=heavyRain&menuSn=4' }
      ]
    },
    think: '카멜레온 수컷은 꼭 필요할 때만 잠깐 가장 화려한 색을 보여요. 우리 생활에서 ‘필요할 때만 눈에 띄면 좋은 것’에는 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 코끼리 코 */
  {
    id: 'elephant',
    status: 'ready',
    organism: '코끼리 코',
    sciName: 'Loxodonta africana, Elephas maximus',
    group: '동물',
    functions: ['grasp'],
    way: { grasp: '뼈 없는 코로 집고, 감고, 빨아 붙여요' },
    kin: [{ id: 'vine-tip', why: '줄기 끝 쪽만 길어지며 멀리 뻗어, 기댈 곳을 찾아요' }],
    level: 'process',
    question: '코끼리 코는 어떻게 통나무도 과자 한 조각도 잡을까?',
    teaser: '물건의 크기와 모양, 무게에 따라 집기, 감기, 빨아 붙이기를 골라 써요.',
    summary: {
      problem: '코끼리는 하루 16시간쯤 먹이를 먹고, 하루에 먹는 양이 75~150 kg이나 돼요. 풀잎, 작은 열매, 굵은 가지처럼 크기와 무게가 제각각인 먹이를 코 하나로 잡아야 해요.',
      strategy: '뼈 없는 코는 여러 방향으로 뻗은 근육이 줄었다 풀렸다 하면서 모양이 바뀌어요. 작은 것은 코끝으로 집고, 납작한 것이나 작은 조각 무더기는 숨을 들이마셔 코끝에 빨아 붙여요. 크고 무거운 것은 감아쥐어요. 주름진 피부는 코가 늘어나고 물건을 감싸 쥐도록 도와요.',
      human: '코끼리 코를 본뜬 부드러운 로봇 팔과, 집기와 빨아 붙이기를 함께 하는 로봇 손'
    },
    note: '코끼리 코에 근육이 4만 개라거나 15만 개라는 말을 흔히 들어요. 하지만 큰 근육으로 세면 코 한쪽에 8개쯤이에요.',
    noteMore: '옛 학자들이 센 15만 개는 근육 속의 작은 묶음인 [[근육 다발]]이었던 것으로 보여요. 2023년 독일 연구진은 새끼 아시아코끼리의 코를 세로로 반 가른 한쪽을 정밀하게 찍고, 여러 부분의 다발을 하나하나 세어 코 전체에는 약 9만 개가 있을 것으로 추정했어요.',
    observe: {
      text: '코끼리 코는 길이가 1.5~2 m나 되고, 끝으로 갈수록 가늘어져요. 땅에 떨어진 열매를 집어 입에 넣고, 잎이 달린 가지는 감아서 끌어당겨요. 물을 마실 때는 빨대처럼 코로 빨아 마시지 않아요. 코에 물을 빨아올린 뒤 입에 부어 넣거나 몸에 뿌려요.',
      photo: {
        src: 'assets/img/elephant-reaching-branch.jpg',
        size: [1280, 853],
        alt: '아프리카코끼리가 코를 높이 뻗어 나뭇가지를 감아 끌어당기는 모습',
        caption: '보츠와나 오카방고 삼각주의 아프리카코끼리 수컷이 코를 높이 뻗어 나뭇가지를 꺾고 있어요.',
        credit: 'Charles J. Sharp', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:African_elephant_(Loxodonta_africana)_reaching_up_2.jpg',
        want: '코로 나뭇가지를 감아 잡는 아프리카코끼리'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '길이 1.5~2 m',
        text: '코끼리 코는 코와 윗입술이 합쳐져 길게 늘어난 기관이에요. 콧속에는 콧구멍 두 개가 관처럼 코끝까지 이어져 있어요. 뼈가 없어서 어디서든 휘어요. 어른 아프리카코끼리의 코는 무게가 100 kg이 넘어요.',
        photo: {
          src: 'assets/img/elephant-trunk-head.jpg',
          size: [1280, 710],
          alt: '아프리카코끼리의 머리와 아래로 늘어뜨린 코의 윗부분을 앞에서 가까이 본 모습',
          caption: '아프리카코끼리의 머리와 코의 윗부분이에요. 코를 따라 가로 주름이 촘촘하게 나 있어요. 베네수엘라의 동물원에서 찍었어요.',
          credit: 'Wilfredo Rodríguez', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Loxodonta_africana_head_in_Bararida_Zoo,_Barquisimeto_2.jpg',
          want: '늘어뜨리거나 말아 올린 코끼리 코 전체'
        }
      },
      {
        label: '코끝을 가까이',
        scale: '코끝 몇 cm',
        text: '아프리카코끼리의 코끝에는 손가락처럼 생긴 돌기가 위아래로 하나씩 있어서, 두 손가락처럼 물건을 집어요. 아시아코끼리는 위쪽 손가락 하나와 아래쪽의 도톰한 입술로 물건을 감싸 쥐는 쪽을 좋아해요. 코끝에는 신경과 짧은 털이 촘촘해서 닿는 느낌에 아주 예민해요.',
        photo: {
          src: 'assets/img/elephant-trunk-tip.jpg',
          size: [1280, 853],
          alt: '카메라 바로 앞까지 내민 아프리카코끼리의 코끝',
          caption: '카메라 바로 앞까지 코끝을 내밀어 냄새를 맡는 아프리카코끼리예요. 남아프리카공화국에서 찍었어요.',
          credit: 'Michael Day', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sniff_(6649536837).jpg',
          want: '앞에서 본 코끼리 코끝의 콧구멍과 손가락 같은 돌기'
        }
      },
      {
        label: '근육 속으로',
        scale: '근육 다발 약 9만 개(추정)',
        text: '새끼 아시아코끼리의 코를 세로로 반 가른 한쪽을 [[마이크로 CT]]로 찍어 보니, 코를 따라 길게 뻗은 [[근육 다발]]과 콧구멍에서 겉으로 뻗어 코를 가로지르는 다발이 빽빽하게 엇갈려 있었어요. 연구진은 코끝과 손가락에 아주 가는 다발이 약 8,000개 있다고 보고했어요. 이렇게 작은 다발이 많은 것이 섬세한 움직임의 비결일 것으로 봐요.',
        photo: {
          src: 'assets/img/elephant-trunk-section.jpg',
          size: [736, 441],
          alt: '코끼리 코를 가로로 자른 단면 사진. 가운데 검은 구멍 둘레로 붉은 근육 다발이 겹겹이 뻗어 있어요',
          caption: '얼린 코끼리 코를 가로로 자른 단면이에요. 왼쪽 절반은 아시아코끼리, 오른쪽 절반은 아프리카코끼리예요. 검은 구멍이 콧구멍이고, 그 둘레로 근육 다발이 여러 방향으로 뻗어 있어요. 막대는 22 cm예요.',
          credit: 'Dagenais 외 3명 (2021), Current Biology 그림 6 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1016/j.cub.2021.08.029',
          want: '가로로 자른 코끼리 코의 근육 다발'
        }
      }
    ],
    how: {
      diagram: 'elephant',
      steps: [
        '코에는 뼈가 없고 근육이 빽빽하게 차 있어요. 근육 덩어리는 모양이 바뀌어도 부피가 거의 그대로예요. 물이 가득 찬 긴 풍선을 떠올려 보세요. 두 손으로 풍선 전체를 고르게 쥐어 가늘게 하면 길어지고, 양 끝을 눌러 짧게 하면 굵어져요.',
        '[[근육 다발]]은 뻗은 방향이 여러 가지예요. 코를 가로지르는 다발이 줄어들면 코가 가늘어지면서 길어지고, 코를 따라 길게 뻗은 다발이 줄어들면 짧고 굵어져요. 굽힐 때는 굽는 안쪽에서 코를 따라 뻗은 다발이 줄어들고, 바깥쪽은 가로지르는 다발이 줄어들어 길게 늘어나요. 그래서 코가 안쪽으로 휘어요. 비스듬히 뻗은 다발은 코를 비트는 데 쓰여요.',
        '코끼리는 물건에 따라 잡는 방법을 바꿔요. 작은 것은 코끝으로 집고, 납작한 것이나 작은 조각이 많을 때는 숨을 세게 들이마셔 코끝에 빨아 붙여요. 크고 무거운 것은 코로 감아쥐어요. 코끼리 한 마리에게 역기를 들게 한 실험에서는 무거울수록 코를 더 많이 감았는데, 연구진은 미끄러지지 않게 하려는 것으로 봐요. 또 코를 더 똑바로 세우고 살살 들어 올렸어요. 연구진이 계산해 보니, 그 덕분에 코가 당기는 힘은 크게 늘지 않았어요.',
        '주름진 피부도 거들어요. 코 위쪽의 굵게 접힌 주름은 잘 펴져서, 코가 늘어나고 아래로 감기게 도와요. 물건을 쥐는 아래쪽의 잔주름은 닿는 넓이를 늘려 잘 쥐게 도와요.'
      ]
    },
    principle: '뼈 없이 여러 방향의 근육으로 모양을 바꾸는 팔이 물건의 크기와 생김새, 무게에 맞춰 잡는 방법을 바꾸면, 무거운 것과 여린 것을 모두 잡을 수 있다.',
    human: [
      {
        name: '바이오닉 핸들링 어시스턴트',
        text: '독일 회사 페스토(Festo)가 프라운호퍼 생산기술 및 자동화 연구소(IPA)와 함께 2010년에 선보인 로봇 팔이에요. 코끼리 코를 본떠 만들었어요. 팔은 끝으로 갈수록 가늘어지는 세 마디로 되어 있고, 마디마다 [[주름관]]이 3개씩 들어 있어요. 세 관에 모두 압축 공기를 넣으면 팔이 늘어나고, 한두 개에만 넣으면 휘어요. 사람과 닿으면 공기 압력을 잠깐 낮춰 힘을 뺐다가 곧바로 다시 높여요. 플라스틱 가루를 레이저로 한 층씩 녹여 붙여 만들었고, 2010년 한 기술 잡지 기사에 따르면 무게는 1.8 kg, 옮길 수 있는 무게는 0.5 kg이었어요. 그해 독일 미래상(Deutscher Zukunftspreis)을 받은 연구용 시제품이에요.',
        photo: {
          src: 'assets/img/festo-bionic-handling-assistant.jpg',
          size: [1280, 960],
          alt: '흰 마디가 이어진 로봇 팔이 세 손가락 집게를 벌려 사람 손 위의 초록 사과를 집으려는 모습',
          caption: '페스토의 바이오닉 핸들링 어시스턴트가 사람 손에 놓인 사과를 집으려 해요. 페스토가 2010년에 찍은 사진이에요.',
          credit: 'Festo AG & Co. KG', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:BionicHandlingAssistant.tif',
          want: '바이오닉 핸들링 어시스턴트'
        }
      },
      {
        name: '코끼리 코 그리퍼',
        text: '한국기계연구원 송성혁 선임연구원 연구 팀이 2022년에 발표한 로봇 손([[그리퍼]])이에요. 코끼리가 작은 것은 코끝으로 집고, 어떤 것은 숨을 들이마셔 빨아 붙이는 데서 아이디어를 얻어, 두 가지 잡기를 하나에 담았어요. 가운데 줄을 당기면 반으로 접혀 집게처럼 집고, 안쪽의 가는 통로에 [[진공]]을 만들면 물건에 달라붙어요. 한국기계연구원은 이 그리퍼가 지름 0.25 mm 침을 바닥에서 집어 올리고, 그리퍼보다 10배쯤 큰 상자도 들었다고 발표했어요. 아직 연구 단계예요.'
      },
      {
        name: '엘리너(ELEANOR) 로봇 팔',
        text: '유럽연합이 약 347만 유로를 지원한 연구 사업 ‘프로보시스(PROBOSCIS)’에서 나온 로봇 팔이에요. 2019년 11월부터 2025년 4월까지 이탈리아 기술연구소(IIT)와 스위스 제네바 대학교 등이 코끼리가 코를 쓰는 방법을 쟀어요. 이를 바탕으로 3D 프린터로 세 부분을 찍어 이어 붙여, 길이 85 cm의 부드러운 팔을 만들었어요. 코를 따라 뻗은 근육과 비스듬히 뻗은 근육을 본뜬 줄 6가닥을 모터로 당겨 팔을 휘고 비틀고, 팔 전체로 물건을 감아쥐어요. 무거운 물건을 드는 것이 목표가 아니어서, 시험에는 0.1~0.2 kg짜리 물건을 썼어요. 사업이 끝난 뒤 2026년 8월에 논문으로 발표됐지만, 아직 실험실 시제품이에요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '코는 밑동이 굵고 끝으로 갈수록 가늘어져요. 굵은 밑동에는 코를 가로지르는 근육이 많아서, 들어 올리는 힘을 보탤 것으로 보여요. 가는 끝은 아주 작은 근육 다발로 섬세하게 움직여요.' },
        { id: 'energy', note: '무거운 역기일수록 코를 더 똑바로 세우고 살살 들어 올렸어요. 연구진이 계산해 보니, 그 덕분에 무게가 세 배가 되어도 코가 당기는 힘은 20%쯤만 늘었어요. 부서지기 쉬운 과자는 깨지는 데 드는 힘의 절반쯤으로만 눌렀어요.' },
        { id: 'diversity', note: '집기, 감기, 빨아 붙이기, 작은 먹이를 눌러 뭉치기처럼 잡는 방법이 여러 가지예요. 사고로 코끝 손가락을 잃은 코끼리는 아주 작은 물건도 감아쥐어 들었어요. 손가락이 성한 코끼리는 낯선 모양의 큰 원뿔도 세 번 시도한 끝에 드는 법을 찾았어요.' }
      ],
      ethos: '코끼리 코는 뼈 없이도 세게 쥐고 여리게 집을 수 있다는 것을 보여 줘요. 코끼리 코나 문어 다리를 닮은 로봇 팔은 1990년대부터 만들어졌지만, 여기 소개한 로봇은 모두 아직 시제품이나 연구 단계예요. 생김새만 본뜨기보다, 코끼리가 언제 어떤 잡기 방법을 고르는지까지 배우는 것이 중요해요.'
    },
    papers: ['elephant-trunk-strategies', 'elephant-trunk-grip'],
    sourcesNote: '이 페이지는 아프리카코끼리와 아시아코끼리를 함께 다뤄요. 위의 두 논문은 행동 실험을 아프리카코끼리로 했고, 그 가운데 스위스 제네바 대학교 연구진의 2021년 논문은 아시아코끼리 코의 근육도 함께 살폈어요. 나머지는 위에 싣지 않은 연구와 자료에서 가져왔어요. 근육 다발 수는 새끼 아시아코끼리 한 마리를 살핀 2023년 독일 연구에서, 아시아코끼리가 코끝으로 감싸 쥐고 끼워 잡는 모습은 같은 연구진의 2025년 연구에서 나왔어요. 과자를 누른 힘과 작은 조각을 빨아 붙이는 모습은 또 다른 2021년 미국 연구에서, 먹는 시간과 양, 큰 근육 수는 미국 샌디에이고 동물원 자료에서 가져왔어요.',
    people: [],
    outside: {
      title: '코끼리처럼 골라 잡기',
      steps: [
        '크기와 무게가 다른 물건을 책상에 늘어놓아요. 손바닥만 한 얇은 종이, 지우개, 탁구공, 물이 든 작은 페트병이면 돼요.',
        '물건마다 엄지와 검지로 집기, 손 전체로 감싸 쥐기를 해 봐요. 빨대 끝을 대고 숨을 들이마셔 붙이기는 종이와 탁구공처럼 빨대 구멍보다 훨씬 큰 물건에만 해 봐요.',
        '어떤 물건에 어떤 방법이 가장 쉬웠는지 표로 적어요. 작은 것은 집고, 납작한 것은 빨아 붙이고, 큰 것은 감아쥔 코끼리와 비교해 봐요.'
      ],
      tip: [
        '서울대공원(경기 과천)과 에버랜드(경기 용인)에서 아시아코끼리를 볼 수 있어요. 코끝 손가락이 하나뿐인 아시아코끼리는 집기보다 감싸 쥐기를 더 자주 해요. 코끝 아래쪽 입술을 뒤로 젖혀 물건을 끼워 잡는 모습도 찾아보세요. 몸을 계속 좌우로 흔들거나 같은 자리를 오가는 행동은 갇혀 지내는 코끼리의 스트레스 신호로 알려져 있어요.',
        '빨대는 한 사람이 하나씩 쓰고, 작은 물건은 빨아들이지 마세요.'
      ]
    },
    think: '로봇 손을 하나만 만든다면, 사람 손처럼 단단한 손가락을 여러 개 달까요, 코끼리 코처럼 긴 팔 하나가 모양을 바꾸게 할까요? 어떤 일에는 어느 쪽이 더 알맞을까요?'
  },
  /* ------------------------------------------------------------ 기러기 */
  {
    id: 'geese',
    status: 'ready',
    organism: '기러기',
    sciName: 'Anser',
    group: '동물',
    functions: ['save-energy', 'fly'],
    way: {
      'save-energy': '앞 새의 날개 끝 바깥에서 올라가는 공기를 타요',
      fly: '앞 새 옆에서 올라가는 공기에 날개 끝을 얹어, 뜨는 힘을 조금 거저 얻어요'
    },
    kin: [
      { id: 'ant-trail', why: '앞선 개미가 길에 남긴 냄새를, 뒤따르는 개미가 따라가요' },
      { id: 'lateral-line', why: '곁에서 헤엄치는 이웃이 일으킨 물살을, 몸 옆의 줄로 느껴요' }
    ],
    level: 'process',
    question: '기러기는 어떻게 V자로 날며 힘을 아낄까?',
    teaser: '뒤따르는 새는 앞 새의 날개 끝 바깥에서 올라가는 공기를 타요.',
    summary: {
      problem: '기러기는 북쪽의 추운 땅에서 새끼를 기르고, 가을이면 먼 길을 날아 우리나라에서 겨울을 나요. 오랫동안 날갯짓하며 이동하려면 힘이 아주 많이 들어요.',
      strategy: '여러 마리가 V자나 비스듬한 한 줄을 지어 날아요. 뒤따르는 새는 앞 새의 날개 끝 바깥에서 올라가는 공기를 타요. 비슷하게 V자로 나는 붉은볼따오기를 재 보니, 뒤 새는 앞 새의 날개 끝이 지나간 길을 따라 날갯짓했고 힘든 맨 앞자리도 번갈아 맡았어요.',
      human: '앞 비행기가 남긴 날개 끝 공기를 뒤 비행기가 타서 연료를 아끼려는 에어버스와 미국 공군의 시험 비행'
    },
    note: '기러기가 V자로 날면 혼자 날 때보다 70% 넘게 더 멀리 간다는 말이 널리 퍼져 있어요. 이 숫자는 1970년에 새 25마리를 날갯짓하지 않는 비행기 날개처럼 보고 계산한 이론값이에요. 실제 새에게서 잰 이득은 대부분 훨씬 작았어요.',
    noteMore: '이동하는 붉은볼따오기 5마리의 심장 박동을 재 보니, 뚜렷이 줄어든 새는 2마리뿐이었고 그것도 많아야 4.2%였어요. 또 V자 비행으로 아끼는 힘을 새의 몸에서 잰 실험은 큰사다새(펠리컨), 붉은볼따오기, 흰점찌르레기에게서 나왔어요. 기러기의 몸에서 잰 실험은 아직 찾지 못했어요. 기러기는 주로 사진과 영상, 컴퓨터 계산으로 연구됐어요.',
    observe: {
      text: '가을부터 이른 봄까지 우리나라 하늘에서 기러기 떼를 볼 수 있어요. 요즘은 해마다 쇠기러기 약 15만 마리, 큰기러기 약 10만 마리가 찾아와요. 떼는 V자나 비스듬한 한 줄을 지어 날아요. 자세히 보면 새들은 앞 새의 바로 뒤가 아니라 비스듬히 뒤쪽에 자리를 잡고, 줄 모양은 쉴 새 없이 흐트러졌다가 다시 맞춰져요.',
      photo: {
        src: 'assets/img/geese-v-skein.jpg',
        size: [1280, 1046],
        alt: '흐린 하늘에 커다란 V자를 그리며 나는 기러기 떼',
        caption: '이른 봄 이동철에 V자로 나는 기러기 떼예요. 2011년 3월 폴란드에서 찍었어요.',
        credit: 'Julo', license: 'Public domain',
        licenseUrl: '',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Klucz_ptak%C3%B3w_marzec_2011.JPG',
        want: 'V자로 줄지어 나는 기러기 떼'
      }
    },
    zoom: [
      {
        label: '아래에서 올려다보면',
        scale: '무리 전체',
        text: '기러기 떼를 바로 밑에서 찍으면 새 사이의 간격을 잴 수 있어요. 스코틀랜드 연구진이 분홍발기러기 54무리를 재 보니 간격이 들쭉날쭉했어요. 평균 간격으로 계산하면 몸을 띄우는 데 드는 힘을 14% 아끼는 데 그쳐, 이론상 가장 큰 값의 3분의 1에도 못 미쳤어요. 회색기러기 25무리를 잰 연구에서는 날개 끝이 보통 17 cm쯤 겹쳐, 계산으로 찾은 가장 좋은 자리와 거의 같았어요. 그래도 가장 좋은 범위 안에서 난 새는 17%뿐이었어요. 몸을 띄우는 데 드는 힘을 평균 26.5% 아꼈지만, 날아가는 데 드는 힘 전체로 치면 4.5~9%쯤이었어요.',
        photo: {
          src: 'assets/img/geese-pinkfeet-v.jpg',
          size: [1280, 960],
          alt: '하늘을 배경으로 V자를 이룬 분홍발기러기 떼',
          caption: 'V자를 이룬 분홍발기러기 떼예요. 새와 새 사이의 간격이 조금씩 달라요.',
          credit: 'Apricaria', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Skein_of_pink-footed_geese_in_%27V%27.jpg',
          want: '아래에서 올려다본 기러기 떼'
        }
      },
      {
        label: '두 마리 사이를 재면',
        scale: '약 1 m',
        text: '하늘을 나는 야생 기러기 떼에서 새마다의 자리를 정밀하게 재기는 어려워요. 그래서 과학자들은 사람이 키워 초경량 비행기를 따라 이동하게 한 붉은볼따오기 무리에 [[GPS]] 기록계를 달았어요. 2014년에 나온 연구에서 뒤 새는 앞 새보다 약 1.2 m 뒤, 약 0.9 m 옆에서 자주 날았어요. 이 자리는 이론으로 계산한 가장 좋은 자리와 잘 맞았어요. 그런데 2024년에 나온 연구에서 붉은볼따오기 약 30마리를 재 보니, 새들이 가장 자주 머문 자리는 이론으로 예상한 자리와 맞지 않았어요. 날개가 이론보다 더 많이 겹친 자리에서도 힘을 아낀 흔적이 보였어요. 한양대 연구진이 2013년 캐나다기러기를 컴퓨터로 계산했을 때는, 날개 끝이 맞닿거나 살짝 겹치는 자리가 가장 좋았어요.',
        photo: {
          src: 'assets/img/geese-four-echelon.jpg',
          size: [1280, 853],
          alt: '파란 하늘에서 비스듬한 한 줄로 나는 기러기 네 마리',
          caption: '기러기 네 마리가 비스듬한 한 줄로 날아요. 뒤 새는 앞 새의 바로 뒤가 아니라 비스듬히 뒤쪽에 있어요.',
          credit: 'Alastair Rae', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bean_Geese.jpg',
          want: '비스듬히 줄지어 나는 붉은볼따오기나 기러기 두세 마리'
        }
      },
      {
        label: '날갯짓을 보면',
        scale: '날갯짓 한 번, 약 0.3초',
        text: '붉은볼따오기는 1초에 3~4번 날갯짓해요. 비스듬히 뒤에 있는 새는 앞 새의 날개 끝이 그리고 간 물결 모양 길을 자기 날개 끝으로 따라갔어요. 앞 새의 바로 뒤에서 나는 새는 반대로, 날개 끝이 앞 새가 지나간 길과 엇갈리게 오르내렸어요. 연구진은 이렇게 하면 내려가는 공기를 덜 맞을 수 있다고 보았어요.',
        photo: {
          src: 'assets/img/geese-canada-v.jpg',
          size: [1280, 854],
          alt: 'V자로 날아가는 캐나다기러기 떼. 새마다 날개 높이가 달라요',
          caption: 'V자로 나는 캐나다기러기 떼예요. 같은 순간에도 새마다 날개가 올라가 있거나 내려가 있어요.',
          credit: 'John Benson', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:CanadianGeeseFlyingInVFormation.jpg',
          want: '경비행기를 따라 V자로 나는 붉은볼따오기'
        }
      }
    ],
    how: {
      diagram: 'geese',
      steps: [
        '새가 날개로 몸을 띄우면 두 날개 끝에서 공기가 빙글빙글 도는 [[날개 끝 소용돌이]]가 생겨 뒤로 길게 남아요. 이 소용돌이 때문에 앞 새의 바로 뒤에서는 공기가 내려가고, 날개 끝 바깥에서는 올라가요.',
        '비스듬히 뒤에 자리 잡은 새는 앞 새 쪽 날개 끝을 올라가는 공기에 얹어 [[양력]]을 조금 거저 얻어요. 그래서 날갯짓을 덜 해도 몸이 떠 있어요. 보트를 따라 날도록 길들인 큰사다새(펠리컨)는 V자로 날 때 혼자 날 때보다 심장이 10% 넘게 느리게 뛰었어요.',
        '날갯짓을 하면 소용돌이도 물결치듯 오르내려요. 붉은볼따오기 연구에서 뒤 새는 자기 날개 끝이 앞 새의 날개 끝이 지나간 길을 따라가도록, 앞 새보다 조금 늦게 날개를 쳤어요. 연구진은 이렇게 하면 날갯짓 내내 올라가는 공기를 잘 받을 수 있다고 보았어요. 앞 새와 멀리 떨어질수록 더 늦게 쳐야 같은 길을 따라갈 수 있어요. 2026년에 나온 컴퓨터 계산에서는 앞 새보다 약 1.8 m 뒤에서 반 박자 늦게 날개를 칠 때가 가장 좋았어요. 이렇게 날면 날갯짓 폭을 약 28% 줄여도 되고, 드는 힘이 11% 줄었어요.',
        '맨 앞 새는 이 덕을 거의 보지 못해요. 붉은볼따오기들은 짝끼리 앞자리를 자주 번갈아 맡아서, 앞에서 이끈 시간과 비슷한 만큼 뒤에서 덕을 보았어요.'
      ]
    },
    principle: '앞서가는 것이 남긴 공기의 흐름을, 뒤따르는 것이 알맞은 자리와 때에 맞춰 받아 쓰면, 같은 거리를 더 적은 힘으로 갈 수 있다.',
    human: [
      {
        name: '에어버스의 펠로플라이와 GEESE',
        text: '유럽의 비행기 회사 에어버스(Airbus)는 기러기의 V자 비행에서 착안해 2019년 펠로플라이(fello\'fly) 연구를 시작했어요. 2021년 11월, 시험용 A350 두 대가 약 3 km 간격으로 프랑스 툴루즈에서 캐나다 몬트리올까지 날았어요. 회사는 이 비행에서 이산화탄소를 6톤 넘게 줄였다고 발표했어요. 2023년부터는 유럽연합이 돈을 댄 GEESE 연구가 이어졌어요. GEESE는 영어로 ‘기러기들’이라는 낱말과 같아요. 2025년에는 이 연구에서 항공사 여객기들이 대서양 위에서 만나 짝을 짓는 시험을 11번 해서 8번 성공했어요. 하지만 규정에 따라 위아래로 넉넉히 떨어져 날아서, 실제로 공기를 타지는 않았어요. 회사는 앞 비행기의 공기를 타는 뒤 비행기가 장거리 비행에서 연료를 최대 5%까지 아낄 수 있다고 봐요. 2026년 9월에는 에어버스가 이끌고 유럽연합이 돈을 대는 후속 연구 GEESE 2가 시작됐어요. 여러 항공사와, 하늘길에서 비행기를 안내하는 관제 기관들이 함께하고, 2029년 8월까지 이어져요. 회사는 2030년대 전반에는 실제로 쓰일 것으로 보지만, 여객기가 이렇게 나는 것은 아직 연구 단계예요.',
        photo: {
          src: 'assets/img/airbus-a350-1000-test.jpg',
          size: [1280, 852],
          alt: '하늘을 나는 에어버스 A350-1000 시험기를 아래에서 본 모습',
          caption: '펠로플라이 시험 비행에 쓰인 에어버스 시험기(F-WMIL)예요. 2021년 11월 툴루즈에서 몬트리올까지 날 때는 앞서가는 다른 A350을 뒤따라 날았어요. 이 사진은 2025년 파리 에어쇼의 시범 비행 때 찍었어요.',
          credit: 'Zima Savolainen', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Airbus_F-WMIL_A350-1000.jpg',
          want: '펠로플라이 시험기'
        }
      },
      {
        name: '미국 공군 C-17 수송기의 줄지어 날기 시험',
        text: '미국 국방부의 연구 기관인 국방고등연구계획국(DARPA)은 V자로 나는 철새 무리에서 착안해, 큰 수송기 C-17이 앞 비행기의 [[날개 끝 소용돌이]]를 타도록 돕는 [[자동 조종]] 프로그램을 만들었어요. 2012년 9~10월 에드워즈 공군 기지에서 한 시험에서는, 1.2 km 넘게 떨어져 뒤따른 비행기가 연료를 10% 가까이 덜 썼다는 첫 결과가 나왔어요. 2013년 7월에는 캘리포니아와 하와이를 오가는 실제 임무 비행에서도 시험했어요. DARPA는 2014년 미국 의회에서, 시험해 보니 연료를 10% 덜 썼다고 밝혔어요. 그 뒤 실제 임무에 널리 쓰였다는 공개 자료는 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'recycle', note: '앞 새의 날개 끝 소용돌이는 원래 흩어져 버려지는 힘이에요. 뒤 새는 그 흐름을 다시 받아 써서 날갯짓을 줄여요.' },
        { id: 'cooperation', note: '붉은볼따오기들은 힘든 앞자리를 짝끼리 번갈아 맡아, 뒤따르는 이득을 서로 나눠 가져요.' },
        { id: 'energy', note: '올라가는 공기의 도움을 받는 동안 뒤 새는 가끔 날갯짓을 건너뛰고 미끄러지듯 날며, 꼭 필요한 만큼만 힘을 써요.' }
      ],
      ethos: '기러기에게 배울 점은 더 세게 날갯짓하는 대신, 앞선 이가 남긴 흐름을 알맞은 자리와 때에 받아 쓰는 지혜예요. 하지만 자리를 잘 지키지 못하면 이득은 줄어들어요. [[풍동]]에서 잰 흰점찌르레기도 뒤따른 새는 대체로 힘을 덜 썼지만, 자리가 자꾸 흔들린 새는 덜 아끼거나 오히려 더 쓰기도 했어요. 촘촘히 뭉쳐 나는 비둘기는 다른 새 가까이, 특히 뒤에서 날 때 날갯짓이 더 빨라져서 오히려 힘이 더 드는 것으로 보였어요. 승객을 태운 여객기가 실제로 앞 비행기의 공기를 타려면 안전 규칙과 기술의 문턱을 넘어야 해서, 아직 연구 단계예요.'
    },
    papers: ['ibis-inwake-energy', 'flapping-wake-model'],
    sourcesNote: '주남저수지에 오는 기러기는 경상남도 누리집에서, 탐방로가 조류인플루엔자 때문에 2026년 1월 24일에 닫혔다가 2월 12일에 다시 열린 일은 「아시아경제」의 2월 13일 기사에서 확인했어요.',
    people: ['fish'],
    outside: {
      title: '기러기 떼 관찰 일기 쓰기',
      steps: [
        '10월부터 3월 사이, 해 뜰 무렵이나 해 질 무렵에 따뜻하게 입고, 어른과 함께 하늘이 넓게 보이는 동네 산책길에서 지나가는 기러기 떼를 기다려요. 기러기는 낮에는 논밭에서 먹이를 먹고 밤에는 저수지 같은 물가에서 쉬어서, 아침저녁으로 무리 지어 오가요. 기러기가 지나지 않는 동네라면 다른 사람이 찍은 영상으로 봐도 좋아요.',
        '무리를 찾으면 모양(V자, 비스듬한 한 줄)을 그림으로 그리고 몇 마리인지 세어요. 맨 앞 새가 바뀌는지도 지켜봐요.',
        '휴대폰으로 동영상을 찍어 느리게 돌려 봐요. 비스듬히 뒤따르는 새가 앞 새와 똑같은 순간에 날개를 치는지, 조금 늦게 치는지 살펴봐요.'
      ],
      tip: [
        '조류인플루엔자가 도는 동안에는 철새가 많이 모이는 강가나 저수지, 갯벌에 가지 말아요. 닭과 오리를 기르는 농장으로 병이 퍼지지 않게, 농림축산식품부가 2026년 10월에도 이렇게 당부했어요. 기러기가 많이 오는 창원 주남저수지도 이럴 때는 탐방로가 닫히기도 해요.',
        '얼어붙은 강이나 저수지 위에는 절대 올라가지 말아요. 쌍안경으로는 절대 해를 보지 말아요. 눈을 크게 다칠 수 있어요.',
        '새 떼에 다가가거나 소리를 질러 날아오르게 하지 말아요. 놀라서 날아오르면 겨울을 나는 새가 힘을 헛되이 써요. 죽은 새나 새똥은 만지지 말고, 죽은 새를 보면 시청이나 군청, 구청에 알려요. 다녀온 뒤에는 신발 바닥을 닦고 손을 씻어요.'
      ],
      guides: [
        { title: '조류인플루엔자가 돌 때 지킬 일(농림축산식품부, 2026)', url: 'https://www.mafra.go.kr/bbs/home/792/579504/artclView.do' },
        { title: '해를 볼 때의 안전(미국 항공우주국 NASA, 영어)', url: 'https://science.nasa.gov/eclipses/safety/' },
        { title: '해빙기 얼음 안전(소방청, 정책브리핑)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148940222' }
      ]
    },
    think: '맨 앞자리는 힘들고 뒷자리는 편하다면, 무리 안에서 앞자리를 어떻게 나누는 것이 공평할까요? 서로 다른 항공사의 비행기가 짝을 지어 난다면, 덕을 보는 뒤 비행기와 앞 비행기는 무엇을 어떻게 나누면 좋을까요?'
  },
  /* ------------------------------------------------------------ 캥거루 */
  {
    id: 'kangaroo',
    status: 'ready',
    organism: '캥거루',
    sciName: 'Osphranter rufus',
    group: '동물',
    functions: ['save-energy'],
    way: { 'save-energy': '힘줄에 에너지를 담았다가 뛰어오를 때 돌려받아요' },
    kin: [
      { id: 'beetle-hindwing', why: '접힌 날개의 뼈대에 담긴 에너지가 날개 펴기를 돕는 것으로 보여요' },
      { id: 'mantis-shrimp', why: '앞다리 껍데기를 용수철처럼 휘었다가 한꺼번에 풀어, 아주 빠르게 때려요' }
    ],
    level: 'process',
    question: '캥거루는 어떻게 빨리 뛰어도 힘이 거의 더 들지 않을까?',
    teaser: '발목 뒤쪽의 길고 질긴 힘줄이 용수철처럼, 내려앉는 몸의 에너지를 담았다가 뛰어오를 때 돌려줘요.',
    summary: {
      problem: '붉은캥거루는 풀과 물이 넉넉하지 않은 호주의 메마른 땅에 살아요. 먹이를 찾아 멀리 다녀야 하니, 빨리 움직이면서도 힘을 아껴야 해요.',
      strategy: '뒷다리의 길고 질긴 힘줄이 용수철 노릇을 해요. 내려앉을 때 늘어나며 에너지를 담았다가, 뛰어오를 때 돌려줘요. 빨리 뛸 때 자세를 바꿔 더 많이 담는다는 연구도 있지만, 아직 더 확인해야 해요. 천천히 움직일 때는 아예 뛰지 않고 꼬리를 다섯 번째 다리처럼 써요.',
      human: '내려앉을 때 고무 힘줄에 에너지를 담았다가 다음 점프에 보태는 독일 페스토의 연구용 로봇 ‘바이오닉캥거루’(2014년)'
    },
    note: '“캥거루는 빨리 뛸수록 힘이 덜 든다”는 말은 반만 맞아요. 1973년 실험에서 시속 약 7 km부터 22 km까지 빨라지는 동안, 1분에 쓰는 에너지(산소의 양)는 거의 그대로였어요. 같은 시간에 더 멀리 가니, 같은 거리를 가는 데 드는 에너지가 줄어든 거예요.',
    noteMore: '그래도 시속 18 km보다 느리게 뛸 때는, 같은 몸무게의 네발 동물이 달릴 때 쓸 것으로 계산한 에너지보다 오히려 더 들었어요. 오르막에서는 에너지가 훨씬 많이 들고, 붉은캥거루는 평소에 힘줄에 무리가 덜 가는 비교적 느린 속도를 즐겨 써요.',
    observe: {
      text: '캥거루는 두 뒷다리를 나란히 모아 깡충깡충 뛰고, 이때 굵은 꼬리를 뒤로 쭉 뻗어요. 뒷다리와 뒷발은 앞다리보다 훨씬 길어요. 하지만 오래 지켜보면 뛰는 시간보다 풀을 뜯으며 천천히 움직이는 시간이 훨씬 길어요. 그때는 앞발과 꼬리로 땅을 짚으며 걸어요.',
      photo: {
        src: 'assets/img/kangaroo-red-hop.jpg',
        size: [1280, 1502],
        focus: 'center 12%',
        alt: '두 뒷발을 모으고 꼬리를 뒤로 뻗은 채 뛰어오르는 붉은캥거루',
        caption: '깡충 뛰어오르는 붉은캥거루예요. 독일 뮌헨의 헬라브룬 동물원에서 찍었어요.',
        credit: 'J. Patrick Fischer', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rotes_Riesenk%C3%A4nguru_im_Sprung.JPG',
        want: '두 뒷발을 모아 뛰어오른 붉은캥거루'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 최대 약 1.4 m, 꼬리 최대 약 1 m',
        text: '붉은캥거루는 오늘날 깡충 뛰는 동물 가운데 가장 커요. 캥거루과의 학명 Macropodidae는 ‘큰 발’이라는 뜻인데, 이름처럼 뒷발이 아주 길어요. 1 m 가까운 꼬리는 굵고 근육이 많아요. 뛸 때는 몸의 균형을 잡는 것으로 보이고, 천천히 걸을 때는 땅을 밀어 앞다리와 뒷다리를 합친 것만큼 큰 힘으로 몸을 앞으로 보내요.',
        photo: {
          src: 'assets/img/kangaroo-five-legs.jpg',
          size: [693, 592],
          alt: '앞발과 꼬리를 땅에 짚고 천천히 걷는 붉은캥거루',
          caption: '앞발과 꼬리를 땅에 짚고 걷는 붉은캥거루예요. 꼬리가 다섯 번째 다리처럼 몸을 받쳐요.',
          credit: 'Tannin', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Red-Kangaroo-5legs.jpg',
          want: '앞발과 꼬리를 땅에 짚고 걷는 붉은캥거루'
        }
      },
      {
        label: '다리 속을 들여다보면',
        scale: '힘줄 길이 약 35 cm',
        text: '뒷다리 뒤쪽에는 종아리 근육과 발뒤꿈치를 잇는 굵고 긴 힘줄, [[아킬레스건]]이 있어요. 1973년 연구진이 몸무게 40 kg인 캥거루 한 마리를 해부해 보니, 이 힘줄은 길이 약 35 cm, 굵기 약 1.5 cm였어요. 뒤로 길게 튀어나온 발뒤꿈치뼈는 이 힘줄이 당기는 지렛대 노릇을 하는 것으로 보여요.',
        photo: {
          src: 'assets/img/wallaby-hindfoot-bones.jpg',
          size: [975, 530],
          alt: '나무 받침대에 세운 왈라비 골격의 두 뒷발을 옆에서 본 모습. 위에서 비스듬히 내려온 정강이뼈가 발목에 닿고, 발목 뒤로 끝이 둥근 발뒤꿈치뼈가 튀어나와 있으며, 발허리뼈와 발가락뼈는 반대쪽으로 길게 뻗어 있어요',
          caption: '프랑스 파리의 피에르 마리 퀴리 대학교(지금의 소르본 대학교)가 가진 붉은목왈라비 골격의 두 뒷발을 2016년에 찍었어요. 왈라비는 캥거루와 같은 캥거루과 동물이지만 몸집이 더 작아요. 위에서 비스듬히 내려온 정강이뼈가 발과 만나는 곳이 발목이고, 발목 뒤(사진에서 오른쪽)로 튀어나와 끝이 둥근 뼈가 발뒤꿈치뼈예요. 반대쪽으로는 발허리뼈와 발가락뼈가 길게 뻗어 있어요. 이 표본에는 아킬레스건이 남아 있지 않아요.',
          credit: 'Pierre-Yves Beaudouin, Wikimedia Commons (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Paris_-_Universit%C3%A9_Pierre-et-Marie-Curie_-_Macropus_rufogriseus_09.jpg',
          want: '뒤꿈치뼈가 길게 튀어나온 캥거루 뒷다리 뼈 표본'
        }
      },
      {
        label: '현미경으로',
        scale: '1 µm보다 가는 콜라겐 실',
        text: '힘줄은 [[콜라겐]]이라는 단백질 실이 모여 섬유가 되고, 섬유가 다시 다발로 겹겹이 묶여 만들어져요. 현미경으로 보면 다발이 물결처럼 살짝 구불구불해요. 잡아당기면 먼저 이 물결이 펴지는 것으로 보여요.',
        photo: {
          src: 'assets/img/collagen-wavy-polarized.jpg',
          size: [1280, 848],
          alt: '편광 현미경으로 본 콜라겐 섬유. 물결처럼 주름진 줄무늬가 이어져요',
          caption: '편광 현미경으로 본 콜라겐 섬유예요. 이 현미경에서는 섬유가 놓인 방향에 따라 밝게도 어둡게도 보이는데, 섬유가 물결처럼 주름져 있어 밝고 어두운 줄무늬가 번갈아 나타나요. 힘줄인지 몸의 다른 부분인지는 사진을 찍은 사람이 밝히지 않았어요.',
          credit: 'PW31 (일부)', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wavy_collagen.jpg',
          want: '현미경으로 본 힘줄 속 콜라겐 다발'
        }
      }
    ],
    how: {
      diagram: 'kangaroo',
      steps: [
        '캥거루가 땅에 내려앉으면, 떨어지던 몸이 발을 세게 눌러 발목이 굽혀져요. 그러면 발목 뒤쪽의 힘줄이 팽팽하게 당겨지며 늘어나요. 하지만 힘줄은 고무줄과 달리 길이의 몇 %쯤만 늘어나요. 떨어지던 몸의 에너지 가운데 많은 부분이 이 힘줄 속에 [[탄성 에너지]]로 담겨요.',
        '이때 종아리 근육은 힘을 주어 버티지만, 길이는 조금밖에 바뀌지 않아요. 연구진이 캥거루의 작은 친척인 왈라비의 다리 근육과 힘줄에 작은 측정 장치를 달고 러닝머신에서 뛰게 해 보니, 늘어나고 줄어드는 일은 대부분 힘줄이 맡았어요. 힘줄에 담긴 에너지는 근육이 스스로 줄어들며 보탠 에너지보다 평균 20배쯤 많았어요.',
        '발이 땅을 떠날 때, 늘어났던 힘줄이 원래 길이로 돌아가며 담았던 에너지를 내놓아 몸을 띄워요. 실험실에서 힘줄을 늘였다 놓아 보면, 담았던 에너지의 약 80~95%가 다시 나와요. 그만큼 근육이 새로 해야 할 일이 줄어요. 왈라비를 잰 한 연구에서, 힘줄이 돌려준 에너지는 빨리 뛸수록 커져서 몸이 쓴 에너지의 4분의 1쯤까지 됐어요. 힘줄이 큰 몫을 하지만, 뛰기를 공짜로 만들지는 않아요.',
        '더 빨리 뛸 때 캥거루는 1분에 뛰는 횟수보다 한 번에 뛰는 거리를 주로 늘려요. 2025년 한 연구는 시속 약 7~16 km로 뛰는 캥거루를 살폈어요. 빨리 뛸수록 발목을 더 깊이 굽혀 힘줄을 더 세게 당기고, 그만큼 에너지를 더 담는다고 계산했어요. 그런데 1998년에 붉은캥거루를 시속 약 15~35 km에서 잰 연구는, 빨리 뛰어도 근육이 내는 힘은 같다고 보았어요. 근육과 힘줄은 한 줄로 이어져 있어서, 근육의 힘이 같으면 힘줄이 당겨지는 세기도 같아요. 두 연구가 살핀 속도가 서로 달라 바로 비교하기 어렵고, 빨라져도 쓰는 에너지가 크게 늘지 않는 까닭은 아직 다 풀리지 않았어요.'
      ]
    },
    principle: '내려앉는 몸의 에너지를 탄력 있는 줄에 잠시 담았다가 다음 걸음에 돌려주면, 근육이 새로 할 일이 줄어 적은 에너지로 계속 뛸 수 있다.',
    human: [
      {
        name: '바이오닉캥거루',
        text: '독일 회사 페스토(Festo)가 2014년에 공개한 점프 로봇이에요. 키 약 1 m, 무게 약 7 kg이고, 높이 40 cm, 거리 80 cm까지 뛰어요. 뛰는 힘은 압축 공기로 움직이는 장치가 내고, 발 뒤쪽에 단 고무줄이 [[아킬레스건]]처럼 내려앉을 때 에너지를 담았다가 다음 점프에 보태요. 다만 이 고무줄이 에너지를 얼마나 아껴 주는지는 회사 자료에 나와 있지 않아요. 회사가 에너지를 되살려 쓰는 기술을 시험하려고 만든 연구용 로봇이고, 파는 제품은 아니에요.',
        photo: {
          src: 'assets/img/festo-bionic-kangaroo.jpg',
          size: [1280, 853],
          alt: '흰 몸통에 검은 다리를 단 캥거루 모양 로봇이 전시된 모습',
          caption: '독일 뮌헨 도이치 박물관의 로봇 전시에 놓인 페스토의 캥거루 로봇이에요. 2024년에 찍었어요.',
          credit: 'Renardo la vulpo', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen,_Deutsches_Museum,_Robot-K%C3%A4nguru,_1.jpeg',
          want: '바이오닉캥거루'
        }
      },
      {
        name: '전기 없이 걷기를 돕는 발목 장치',
        text: '미국 카네기멜런대학교와 노스캐롤라이나주립대학교 연구진이 2015년에 발표한 장치예요. 종아리 뒤에 단 용수철은 발이 땅에 닿아 있는 동안에만 작은 잠금장치로 연결돼요. 그동안 [[아킬레스건]]처럼 늘어났다 줄어들며 종아리 근육의 짐을 덜어 줘요. 배터리도 모터도 없어요. 건강한 어른 9명이 차고 러닝머신에서 걸었더니, 가장 알맞은 세기의 용수철을 달았을 때 쓰는 에너지가 평균 약 7% 줄었어요. 용수철이 너무 약하거나 너무 세면 효과가 줄었어요. 캥거루를 본뜬 것은 아니지만 같은 원리를 쓴 장치이고, 아직 연구 단계예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '내려앉을 때 흩어져 버릴 에너지를 힘줄에 담았다가 다음 뜀에 다시 써요. 근육은 모자란 만큼만 일하면 돼요. 캥거루의 작은 친척인 왈라비 어미는 주머니에 큰 새끼를 넣고 뛰어도 쓰는 에너지가 거의 늘지 않았어요.' },
        { id: 'form', note: '긴 뒷발, 지렛대 같은 발뒤꿈치뼈, 길고 질긴 힘줄이 모두 튀어 오르기에 알맞게 생겼어요.' },
        { id: 'local', note: '풀과 물이 넉넉하지 않은 호주의 메마른 땅에서는 먹이를 찾아 멀리 다녀야 해요. 연구자들은 힘을 아끼는 뜀이 이런 땅에서 먹이를 찾아다니는 데 중요한 도움이 됐을 수 있다고 봐요.' }
      ],
      ethos: '캥거루는 연료를 더 쓰는 대신, 이미 가진 에너지를 되받아 쓰는 길을 보여 줘요. 하지만 대가도 있어요. 보통 포유류의 힘줄은 끊어지는 힘의 4분의 1에서 8분의 1쯤만 받는데, 캥거루 힘줄은 뛸 때 끊어지는 힘의 절반 안팎까지 받아요. 몸집이 클수록 힘줄에 담는 에너지는 많아지지만, 끊어질 여유는 줄어들어요. 용수철을 쓰는 로봇이나 장치를 만들 때도 ‘얼마나 돌려받나’와 ‘얼마나 안전한가’를 함께 따져야 해요.'
    },
    papers: ['kangaroo-hopping-cost', 'kangaroo-energetics', 'kangaroo-posture'],
    sourcesNote: '붉은캥거루의 학명은 그동안 여러 번 바뀌었어요. 1973년 논문은 Megaleia rufa, 1998년과 2025년 논문은 Macropus rufus라고 썼지만, 모두 지금의 Osphranter rufus와 같은 동물이에요. 2025년 논문의 동부회색캥거루는 지금도 Macropus giganteus예요.',
    people: [],
    outside: {
      title: '내 다리 속 용수철 느껴 보기',
      steps: [
        '운동화를 신고 바깥의 평평하고 미끄럽지 않은 땅에 서요. 발목이나 무릎이 아프면 바로 멈춰요. 무릎을 거의 굽히지 않고 발끝으로 제자리에서 통통 20번 뛰어요. 줄넘기할 때처럼요.',
        '숨이 편해질 때까지 1~2분 쉬어요. 그다음 뛸 때마다 무릎을 깊이 굽혔다 펴며 20번 뛰어요. 두 방법 가운데 어느 쪽이 덜 힘들었나요? 숨이 찬 정도와 다리 느낌을 적어 봐요. 다른 날 순서를 바꿔 한 번 더 해 보면 더 공정하게 비교할 수 있어요.',
        '의자에 앉아 발뒤꿈치 바로 위의 굵은 줄, [[아킬레스건]]을 손가락으로 살짝 짚어요. 발끝을 정강이 쪽으로 당겨 발목을 굽혀 보세요. 캥거루가 내려앉을 때 발목이 굽혀지는 것과 같은 방향이에요. 힘줄이 어떻게 달라지나요?'
      ],
      tip: '서울어린이대공원 초식동물마을에서 붉은캥거루를 볼 수 있어요. 겨울에는 바깥 기온이 0 °C 이상일 때만 볼 수 있으니, 가기 전에 누리집을 확인하고 따뜻한 낮에 가요. 풀을 뜯으며 꼬리를 짚고 걷는 모습을 찾아보세요.'
    },
    think: '2026년 한 연구는 몸무게가 200 kg이 넘던 옛날 거대 캥거루의 발뒤꿈치뼈 화석이 넓은 것을 보고, 지금 캥거루보다 훨씬 굵은 힘줄을 달 수 있었을 거라고 봤어요. 이들이 정말 뛰었는지는 아직 의견이 갈려요. 굵은 힘줄은 잘 끊어지지 않지만 덜 늘어나서, 담았다가 돌려줄 수 있는 에너지가 적어요. 내가 점프 로봇의 다리를 만든다면, 가늘고 잘 늘어나는 줄과 굵고 튼튼한 줄 가운데 무엇을 고를까요?'
  },
  /* ------------------------------------------------------------ 올빼미 날개 */
  {
    id: 'owl',
    status: 'ready',
    organism: '올빼미 날개',
    sciName: 'Strigiformes',
    group: '동물',
    functions: ['quiet'],
    way: { quiet: '큰 날개로 천천히 날고, 깃털의 톱니와 벨벳 털도 소리를 줄이는 것으로 보여요' },
    kin: [
      { id: 'humpback', why: '지느러미 앞쪽 가장자리의 혹으로 물 흐름을 바꿔요' },
      { id: 'cat-vision', why: '눈에 들어온 빛의 점들에서 먹잇감의 모양을 알아봐요' }
    ],
    level: 'form',
    question: '올빼미는 어떻게 조용히 날까?',
    teaser: '큰 날개로 천천히 날고, 깃털의 톱니와 벨벳 털도 날갯소리를 줄이는 것으로 보여요.',
    summary: {
      problem: '올빼미는 주로 어두울 때 사냥해요. 눈으로 보는 것과 함께, 먹잇감이 내는 작은 소리를 귀로 들어요. 원숭이올빼미는 완전히 깜깜한 곳에서도 소리만 듣고 먹잇감을 잡을 수 있어요. 날갯소리가 크면 먹잇감이 눈치채거나, 올빼미 자신이 먹잇감 소리를 놓칠 수 있어요.',
      strategy: '몸에 비해 큰 날개로 천천히 날아요. 깃털에도 특별한 모양이 있어요. 날개 맨 바깥쪽 앞 가장자리의 빗 모양 톱니, 깃털 가장자리의 부드러운 술, 윗면의 벨벳 같은 털이에요. 이것들이 공기 소리와 깃털끼리 스치는 소리를 줄이는 것으로 보여요.',
      human: '500계 신칸센의 팬터그래프, 풍력 발전기 날개의 톱니 판, 올빼미 날개를 본뜬 산업용 팬'
    },
    note: '올빼미가 ‘소리 없이’ 난다는 말은 과장이에요. 날개를 젓지 않고 미끄러지듯 나는 새들을 비슷한 빠르기에서 잰 연구에서는, 낮은 소리는 다른 새와 비슷했고 높은 소리만 몇 [[dB]] 작았어요.',
    noteMore: '날개를 저으며 나는 수리부엉이와 말똥가리를 비교한 연구에서는, 가장 낮은 소리만 빼고 수리부엉이 쪽이 5~10 dB 작았어요. 원숭이올빼미를 잰 다른 연구에서는 날아오를 때 소리가 먹이를 덮치러 내려올 때보다 컸어요. 또 톱니와 술과 벨벳 털이 모두 공기 흐름 소리를 줄인다고 흔히 소개되지만, 2020년 미국의 한 연구 팀은 벨벳 털이 깃털끼리 스치는 소리를 줄인다는 실험 결과를 냈어요. 공기 흐름 소리를 더 중요하게 보는 연구자들도 있어서, 무엇이 어떤 소리를 얼마나 줄이는지는 아직 결론이 나지 않았어요.',
    observe: {
      text: '올빼미가 나는 영상을 보면, 몸에 비해 커다란 날개를 천천히 저으며 미끄러지듯 날아요. 비둘기는 날아오를 때 ‘푸드덕’ 소리가 크게 나요. 그런데 올빼미가 옆을 날아 지나갈 때는 가까이에서도 소리가 잘 들리지 않을 때가 많아요. 올빼미 깃털을 가까이 찍은 사진을 보면 가장자리가 술처럼 풀려 있고, 윗면은 벨벳처럼 보송보송해 보여요.',
      photo: {
        src: 'assets/img/owl-barn-flight.jpg',
        size: [1280, 912],
        alt: '어두운 숲을 배경으로 날개를 들어 올리며 나는 원숭이올빼미',
        caption: '영국 노퍽에서 어두운 숲 앞을 날아가는 원숭이올빼미예요. 2011년 7월 이른 아침에 찍었어요.',
        credit: 'Edd deane', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Barn_Owl_in_Norfolk.jpg',
        want: '날개를 활짝 펴고 낮게 나는 원숭이올빼미'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '깃털 길이 약 25 cm',
        text: '날개 맨 바깥쪽 긴 날개깃의 앞 가장자리가 빗살처럼 갈라져 있어요. 깃털 가장자리는 술처럼 풀려 있고, 윗면은 벨벳처럼 보송보송해요. 1934년 영국 해군 장교 R. R. 그레이엄이 이 세 가지를 묶어 조용한 비행의 열쇠로 정리했어요.',
        photo: {
          src: 'assets/img/owl-feather-whole.jpg',
          size: [1280, 400],
          alt: '칡부엉이 날개깃 한 장. 아래쪽 가장자리가 술처럼 풀려 있어요',
          caption: '칡부엉이의 날개깃이에요. 위쪽 좁은 가장자리(앞 가장자리)에는 빗살 같은 톱니가 있고, 아래쪽 가장자리는 술처럼 풀려 있어요.',
          credit: 'Kersti', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:EulenfederGanz3.jpg',
          want: '올빼미의 맨 바깥 날개깃 한 장'
        }
      },
      {
        label: '돋보기로',
        scale: '톱니 하나 약 1.8 mm',
        text: '앞 가장자리의 톱니는 [[깃가지]] 끝이 하나씩 떨어져 나와 위로 휘어진 거예요. 원숭이올빼미에서는 길이 약 1.8 mm의 톱니가 1 cm에 18개쯤 늘어서 있어요. 깃털 가장자리의 술에는 깃가지끼리 걸어 주는 아주 작은 갈고리가 없어요. 그래서 깃가지 끝이 서로 붙지 않고 자유롭게 흔들려요.',
        photo: {
          src: 'assets/img/owl-feather-comb.jpg',
          size: [1280, 960],
          alt: '날개깃 가장자리를 가까이 찍은 모습. 가는 톱니가 빗살처럼 촘촘해요',
          caption: '같은 칡부엉이 날개깃의 앞 가장자리를 가까이 찍었어요. 깃가지 끝이 하나씩 떨어져 빗살 같은 톱니가 됐어요.',
          credit: 'Kersti', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:EulenfederTeil3.jpg',
          want: '날개깃 앞쪽 가장자리의 톱니 접사 사진'
        }
      },
      {
        label: '현미경으로',
        scale: '털 길이 약 0.6~1.3 mm',
        text: '[[주사전자현미경]]으로 보면, 깃털 윗면의 벨벳은 [[작은깃가지]] 끝이 가는 실처럼 길게 자란 거예요. 원숭이올빼미의 가장 바깥쪽 날개깃에서 가운데 줄기 뒤쪽의 넓은 부분을 보면, 이 털이 평균 약 1.3 mm로 같은 곳의 비둘기 털보다 9배쯤 길어요. 그래서 옆의 깃가지를 최대 네 개까지 덮어요. 이 털은 다른 깃털에 덮여 서로 겹치는 곳에서 더 길어요.',
        photo: {
          src: 'assets/img/owl-velvet-sem.jpg',
          size: [420, 422],
          alt: '주사전자현미경으로 본 깃가지 사진 네 장. 윗줄 원숭이올빼미는 작은깃가지 끝이 실처럼 길고, 아랫줄 비둘기는 짧아요',
          caption: '주사전자현미경으로 본 깃가지예요. 윗줄은 원숭이올빼미, 아랫줄은 비둘기이고, 둘 다 가장 바깥쪽 날개깃이에요. 왼쪽은 윗면, 오른쪽은 아랫면이에요. 올빼미는 p가 가리키는 작은깃가지 끝이 가는 실처럼 길지만, 비둘기는 짧아요. 막대는 모두 200 µm(0.2 mm)인데, 올빼미 사진의 막대가 절반쯤 짧아요. 올빼미 사진이 그만큼 덜 확대돼 있다는 뜻이라, 실제 길이 차이는 보이는 것보다 더 커요.',
          credit: 'Bachmann 외 5명 (2007), Frontiers in Zoology 그림 1C 일부', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://doi.org/10.1186/1742-9994-4-23',
          want: '현미경으로 본 깃털 윗면의 벨벳 털'
        }
      }
    ],
    how: {
      diagram: 'owl',
      steps: [
        '원숭이올빼미는 몸무게에 비해 날개가 커서 초속 2.5~7 m(시속 약 9~25 km)로 천천히 날 수 있어요. 공기가 만드는 소리는 빠르기에 아주 민감해요. 빠르기가 두 배가 되면 소리의 세기가 수십 배까지 커질 수 있어서, 천천히 나는 것만으로도 꽤 조용해져요.',
        '날개 맨 바깥쪽 깃털 앞 가장자리의 톱니는 날개 윗면을 흐르는 공기의 흐름을 바꿔요. 이 효과는 내려앉거나 먹이를 덮칠 때처럼 날개를 크게 세워 [[실속]]에 가까워질 때 두드러지는 것으로 보여요. 유럽에 사는 황갈색올빼미의 톱니를 떼어 낸 실험에서, 보통 날갯짓 소리는 거의 그대로였지만 내려앉기 직전의 소리는 커졌어요.',
        '깃털 윗면의 벨벳 털은 깃털끼리 스칠 때 나는 ‘사각사각’ 소리를 줄이는 것으로 보여요. 원숭이올빼미 13마리의 날개 가운데 부분 깃털에 헤어스프레이를 뿌려 벨벳 털을 굳혔더니, 날갯짓 소리가 낮은 소리부터 높은 소리까지 모두 커졌어요. 깃털이 많이 비벼지는 날개 올리기 때 특히 더 커졌어요. 깃털 가장자리의 부드러운 술도 스치는 소리를 줄인다는 의견이 있지만, 아직 실험으로 확인되지는 않았어요.',
        '실제 새끼리 소리를 비교한 실험도 있어요. 원숭이올빼미, 황조롱이, 해리스매가 날개를 젓지 않고 비슷한 빠르기로, 땅에 깐 마이크 92개 위를 미끄러지듯 지나가게 했어요. 낮은 소리는 세 새가 비슷했지만, 1.6 [[kHz]]보다 높은 소리는 올빼미가 몇 [[dB]] 더 작았어요. 6.3 kHz가 넘는 소리는 올빼미 쪽이 너무 작아서 잴 수조차 없었어요. 날개를 젓지 않을 때 잰 것이라, 깃털이 스치는 소리보다 공기가 흐르며 내는 소리를 주로 비교한 셈이에요.'
      ]
    },
    principle: '천천히 움직이고, 공기를 가르는 가장자리에 톱니나 빗살을 내고, 서로 스치는 면을 보드랍게 만들면, 움직일 때 나는 소리를 줄일 수 있다.',
    human: [
      {
        name: '500계 신칸센의 팬터그래프',
        text: 'JR 서일본의 기술자 나카쓰 에이지는 1990년 일본야조회(들새 모임) 강연에서, 비행기를 설계하던 기술자 야지마 세이이치에게 ‘새 가운데 올빼미 무리가 가장 조용히 난다’는 이야기를 들었어요. 그래서 오사카 덴노지 동물원의 올빼미 박제로 [[풍동]] 실험을 했어요. 젊은 기술자들이 4년(2018년 글에서는 2년 남짓) 동안 매달린 끝에, 전깃줄에서 전기를 받는 [[팬터그래프]]의 기둥 옆면에 올빼미 깃털을 참고한 작은 톱니 모양 돌기를 달았어요. 이 팬터그래프를 단 500계 신칸센은 1997년부터 최고 시속 300 km로 달렸고, 나카쓰는 선로 중심에서 25 m 떨어진 곳의 소음을 75 [[dB]] 이하로 하라는 엄격한 기준을 맞출 수 있었다고 말했어요. 그는 기둥의 작은 돌기만으로 소음이 1 dB 줄었고, 이 차이는 시속 10 km를 더 낼 수 있느냐를 가를 만큼 컸다고 적었어요. 이 팬터그래프는 2008~2010년 열차를 8칸으로 줄여 고칠 때 다른 것으로 바뀌어, 지금은 쓰이지 않아요. 500계도 2027년 1월 13일 정기 운행을 마칠 예정이에요.',
        photo: {
          src: 'assets/img/shinkansen-500-t-pantograph.jpg',
          size: [1275, 850],
          alt: '500계 신칸센 지붕 위의 T자 모양 팬터그래프. 기둥 옆면에 작은 돌기가 줄지어 있어요',
          caption: '500계 신칸센의 T자 모양 팬터그래프예요. 기둥 옆면에 올빼미 깃털을 참고한 작은 톱니 모양 돌기가 줄지어 있어요. 2009년 3월에 찍었어요.',
          credit: 'Tennen-Gas', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:JR_West_500_051.JPG',
          want: '500계 신칸센의 T자 팬터그래프'
        }
      },
      {
        name: '풍력 발전기 날개의 톱니 판',
        text: '독일 회사 지멘스는 2016년, 올빼미 날개 뒤쪽의 술에서 실마리를 얻었다며 풍력 발전기 날개 뒤 가장자리에 붙이는 새 톱니 판을 발표했어요. 회사 자료에 따르면, 2000년에 처음 선보인 톱니 판 ‘다이노테일스(DinoTails)’에 가는 빗살을 더한 거예요. 그러니 풍력 발전기의 톱니 판이 모두 올빼미에게서 온 것은 아니에요. 이 장치는 지멘스의 풍력 사업을 이어받은 지멘스 가메사의 2026년 8월 자료에도 육상 풍력 발전기용 제품으로 나와 있어요. 지멘스 에너지와 지멘스 가메사는 2026년 12월 1일부터 ‘옴테라(Omterra)’라는 하나의 브랜드를 쓰고, 제품 이름도 차례로 바꾸고 있어요. 회사는 다른 회사가 만든 발전기에 붙이는 한 제품이 현장에 따라 소리를 2~4 dB 줄인다고 발표했어요. 이 숫자는 톱니 판 전체를 붙였을 때의 효과로 보여요. 그래서 올빼미에게서 얻은 부분만의 효과라고 할 수는 없고, 다른 기관이 따로 잰 결과도 찾기 어려워요.'
      },
      {
        name: '올빼미 날개를 본뜬 산업용 팬',
        text: '독일 회사 칠아베크(Ziehl-Abegg)는 올빼미 날개에서 실마리를 얻어, 공기를 불어 보내는 팬의 날개 모양을 만들었다고 소개해요. 회사 연혁에는 2006년에 ‘FE2owlet’을 내놓았다고 적혀 있어요. 이 팬과 그 뒤에 나온 제품들은 지금도 냉장과 냉동 설비, 건물 냉방, 기계 식히기 등에 쓰이는 제품으로 팔리고 있어요. 회사는 2022년, 팬 장치 ‘ZAplus’를 새로 고쳐 소리를 최대 4 dB 줄였다고 발표했어요. 그런데 올빼미에게 배운 톱니 모양 뒤 가장자리는 예전 날개에도 있던 것이에요. 이번에 새로 바뀐 것은 바다 동물을 본뜬 물결 모양 앞 가장자리와 팬 둘레의 부품 등이에요. 그러니 이 4 dB을 올빼미에게 배운 톱니 덕분이라고 보기는 어려워요. 또 무엇과 비교한 숫자인지 분명히 밝히지 않았고, 다른 기관이 따로 잰 결과도 찾기 어려워요.',
        photo: {
          src: 'assets/img/ziehl-abegg-fe2owlet.jpg',
          size: [1280, 853],
          alt: '흰 바탕 앞의 은색 산업용 팬. 일곱 장 날개의 뒤 가장자리에 톱니가 있어요',
          caption: '칠아베크의 FE2owlet 팬이에요. 날개 뒤 가장자리에 톱니가 나 있어요. 회사가 찍어 올린 사진이에요.',
          credit: 'Ziehl-Abegg (ZAsg)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:FE2owlet-ECblue-front-cmyk.jpg',
          want: 'FE2owlet 팬'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '큰 날개와 톱니, 벨벳 털처럼 날개와 깃털의 모양만으로 소리를 줄여요. 소리를 막는 장치를 따로 달지 않아요.' },
        { id: 'diversity', note: '큰 날개는 언제나, 톱니는 날개를 크게 세울 때, 벨벳 털은 날개를 올릴 때 특히 소리를 줄이는 것으로 보여요. 한 가지 특징에만 기대지 않아요.' },
        { id: 'local', note: '올빼미 일곱 종을 비교했더니, 밤에 주로 활동하는 종의 톱니가 몸집이 비슷한 낮 활동 종보다 더 길고 잘 발달해 있었어요. 물 밖의 소리는 수면에서 대부분 튕겨 나가 물고기에게 잘 닿지 않는데, 물고기를 잡는 일부 올빼미에게는 이런 특징이 없어요. 사는 곳과 사냥 방식에 맞춰 날개가 달라진 것으로 보여요.' }
      ],
      ethos: '올빼미는 소리를 막는 장치를 덧붙이지 않고, 처음부터 소리가 덜 나는 모양과 재질로 날개를 지어요. 하지만 같은 모양도 빠르기에 따라 하는 일이 달라질 수 있어요. 아직 연구 단계인 한 실험에서, 벨벳 털을 본뜬 그물 같은 천 덮개를 거친 표면 위에 씌웠어요. 초속 약 21 m의 바람에서 중간 높이의 소리는 최대 5 dB쯤 줄었지만, 더 높은 소리는 덮개가 스스로 내는 소리 때문에 오히려 커졌어요. 그런데 표면을 두드리는 공기의 떨림은 바람이 느릴수록 더 많이 줄었어요. 그러니 기계에 옮길 때는 그 기계가 움직이는 빠르기에서 다시 시험해야 해요. 또 올빼미만 정답으로 여기지 말고, 조용히 나는 것으로 보이는 쏙독새 무리나 박쥐에게도 함께 물어야 해요.'
    },
    papers: ['owl-feather-morphometry', 'owl-silent-flight-evolution', 'nakatsu-500-2002', 'nakatsu-500-2018'],
    sourcesNote: '이 페이지의 ‘올빼미’는 올빼미 무리 전체를 가리켜요. 숫자는 대부분 원숭이올빼미(Tyto alba)를 잰 연구에서 나왔고, 톱니를 떼어 낸 실험은 유럽의 황갈색올빼미(Strix aluco)로 했어요. 우리나라에서 그냥 ‘올빼미’라고 부르는 새는 요즘 분류로는 Strix nivicolum이라는 다른 종이에요. 예전에는 황갈색올빼미와 같은 종으로 묶었기 때문에, 우리나라 자료에는 아직 Strix aluco로 적힌 경우가 많아요.',
    people: ['nakatsu'],
    outside: {
      title: '휘두르는 소리, 스치는 소리 비교하기',
      steps: [
        '주변에 사람과 물건이 없는 곳에서 플라스틱 30 cm 자의 한쪽 끝을 꼭 잡고, 천천히 휘두른 다음 빠르게 휘둘러 봐요. 얼굴 가까이에서는 휘두르지 않아요. 빠르기를 조금 올렸을 뿐인데 ‘휙’ 소리가 갑자기 커지나요?',
        '바람막이처럼 매끈한 천 두 겹을 귀 가까이에서 비벼 보고, 이번에는 플리스나 벨벳처럼 털이 있는 천을 비벼 봐요. 어느 쪽 소리가 더 작고, 높은 소리는 어느 쪽에서 더 많이 들리나요?',
        '같은 종이 두 장 가운데 한 장의 한쪽 가장자리를 가위로 1 cm 깊이까지 가늘게 잘라 술처럼 만들어요. 두 장을 같은 빠르기로 부채질하듯 흔들며 소리가 어떻게 다른지 적어 봐요. 종이 술은 올빼미 깃털보다 훨씬 뻣뻣해서 오히려 펄럭이는 소리가 날 수도 있어요. 결과가 예상과 달라도 그대로 적고, 그 까닭을 생각해 봐요.'
      ],
      tip: '우리나라에서는 4월부터 9월까지 밤에 숲 가까이에서 ‘소쩍 소쩍’ 우는 소쩍새 소리를 들을 수 있어요. 소쩍새도 올빼미 무리이고 천연기념물이니, 어른과 함께 멀리서 소리만 들어요. 밤에는 모기가 많으니 밝은 색 긴 옷을 입고, 모기 기피제는 나이에 맞는 것을 어른이 발라 줘요. 풀숲에 들어가지 말고, 차가 다니지 않는 길에서 잠깐만 들어요. 수리부엉이처럼 드문 새는 사는 곳을 찾아가지 말고 녹음된 소리로 만나요.',
      guides: [
        { title: '모기 물림 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/312572/artclView.do' },
        { title: '모기 기피제 바르게 쓰는 법(식품의약품안전처)', url: 'https://mfds.go.kr/webzine/202407/sub02.html' }
      ]
    },
    think: '올빼미가 조용히 나는 건 먹잇감이 못 듣게 하려는 걸까요, 아니면 자기 귀로 먹잇감 소리를 더 잘 듣기 위해서일까요? 어느 쪽이 맞는지 알아보려면 어떤 실험을 하면 좋을까요?'
  },
  /* ------------------------------------------------------------ 박쥐 */
  {
    id: 'bat',
    status: 'ready',
    organism: '박쥐',
    sciName: 'Pipistrellus abramus',
    group: '동물',
    functions: ['sense'],
    way: { sense: '소리를 내보내고, 돌아오는 메아리를 들어요' },
    kin: [
      { id: 'owl', why: '어두울 때 사냥하는 올빼미는 날갯소리를 줄이는 쪽을 택했어요' },
      { id: 'lobster-eye', why: '소리 대신 빛을, 눈 속의 작은 거울들로 튕겨 한 점에 모아요' }
    ],
    level: 'process',
    question: '박쥐는 어떻게 깜깜한 밤에 작은 벌레를 찾아낼까?',
    teaser: '스스로 낸 소리가 부딪혀 돌아오는 메아리를 듣고, 어둠 속을 소리로 살펴요.',
    summary: {
      problem: '우리나라 박쥐는 모두 밤에 날면서 작은 날벌레를 잡아먹어요. 어두운 밤에는 눈만으로 작은 벌레를 찾기 어렵고, 나뭇가지나 벽에 부딪히지도 않아야 해요.',
      strategy: '사람 귀에 들리지 않는 높은 소리를 내보내고, 되돌아오는 메아리를 들어요. 메아리가 돌아오는 데 걸린 시간과 두 귀에 닿는 작은 차이로, 벌레가 얼마나 멀리, 어느 쪽에 있는지 알아내요. 이런 방법을 [[반향정위]]라고 해요.',
      human: '초음파 메아리로 장애물을 알려 주던 시각장애인용 지팡이와 안경, 아직 연구 중인 박쥐 머리 모양 로봇 소나'
    },
    note: '‘박쥐는 앞을 못 본다’는 말은 사실이 아니에요. 건강한 박쥐는 모두 눈으로 볼 수 있어요. 배의 [[소나]]와 병원의 [[초음파]] 검사기가 박쥐를 본떠 만든 것이라는 말도 사실이 아니에요.',
    noteMore: '과일과 꽃꿀을 먹는 과일박쥐 무리 약 200종은 대부분 메아리를 쓰지 않고, 눈과 코로 길과 먹이를 찾아요. 소나를 처음 만들 때는 박쥐가 초음파를 낸다는 것이 아직 밝혀지지 않았어요. 1912년 발명가 하이럼 맥심은 박쥐에게서 힌트를 얻어 배가 부딪히지 않게 하는 방법을 내놓았지만, 박쥐가 날갯짓으로 아주 낮은 소리를 낸다고 잘못 짐작했어요. 1914년에는 라디오를 연구하던 페선든이 자기가 만든 장치로 물속에 소리를 보내, 되돌아온 메아리로 빙산을 찾아냈어요. 박쥐의 초음파가 밝혀지기 24년 전의 일이에요. 초음파 검사기는 1940~50년대에 쇠붙이 속 흠을 찾던 기계를 고쳐 만들었어요.',
    observe: {
      text: '여름날 해 질 무렵, 논밭이나 냇가, 저수지 위를 보면 작은 박쥐가 이리저리 날아다녀요. 날벌레를 쫓는 중이에요. 그런데 아무리 귀를 기울여도 박쥐가 내는 소리는 거의 들리지 않아요.',
      photo: {
        src: 'assets/img/bat-sunset-water.jpg',
        size: [1280, 853],
        alt: '해 질 녘 노을이 비친 물 위를 나는 박쥐의 검은 모습',
        caption: '독일 미텔란트 운하 위를 해 질 녘에 나는 박쥐예요. 노을이 물에 비쳐 있어요. 어떤 종인지는 밝혀지지 않았어요.',
        credit: 'Stefan25', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fledermaus_im_Sonnenuntergang.jpg',
        want: '해 질 녘 물 위를 나는 작은 박쥐'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '몸길이 약 5 cm',
        text: '우리나라 도시와 마을 둘레에 흔한 집박쥐는 몸길이가 약 5 cm이고, 무게는 4~6 g쯤이에요. 100원짜리 동전 하나(5.42 g)와 비슷한 무게예요. 이 작은 몸으로 어둠 속에서 날벌레를 잡아요.',
        photo: {
          src: 'assets/img/pipistrelle-on-thumb.jpg',
          size: [1280, 848],
          alt: '사람 엄지손가락 위에 앉은 작은 박쥐',
          caption: '사람 엄지손가락에 앉은 유럽의 커먼피피스트렐이에요. 우리나라 집박쥐와 같은 무리의 박쥐로, 크기가 비슷해요.',
          credit: 'Gilles San Martin', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bats_are_smaller_than_one_generally_thinks..._(5933690662).jpg',
          want: '크기를 알 수 있게 찍은 작은 박쥐'
        }
      },
      {
        label: '얼굴을 가까이',
        scale: '입, 코, 귀',
        text: '집박쥐 같은 많은 박쥐는 날면서 입을 벌리고 소리를 내요. 우리나라에도 사는 관박쥐는 코로 소리를 내요. 콧구멍 둘레에 말발굽 모양의 살(코잎)이 있어서, 나가는 소리가 어느 쪽으로 퍼질지 다듬어 줘요. 관박쥐는 실험에서 지름 0.08 mm인 가는 철사도 알아챘어요.',
        photo: {
          src: 'assets/img/horseshoe-bat-face.jpg',
          size: [1280, 960],
          alt: '장갑 낀 손에 든 관박쥐의 얼굴. 콧구멍 둘레에 말발굽 모양 살이 있고 귀가 커요',
          caption: '세르비아 페트로바라딘 요새에서 그물에 걸린 관박쥐를 손에 든 모습이에요. 콧구멍 둘레의 말발굽 모양 살(코잎)이 잘 보여요. 관박쥐는 이 코로 소리를 내보내요.',
          credit: 'Jokot021 (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rhinolophus_ferrumequinum_(%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%B8_%D0%BF%D0%BE%D1%82%D0%BA%D0%BE%D0%B2%D0%B8%D1%87%D0%B0%D1%80).jpg',
          want: '말발굽 모양 코잎이 보이는 관박쥐 얼굴'
        }
      },
      {
        label: '들리지 않는 소리',
        scale: '1초에 수만 번 떨리는 소리',
        text: '박쥐 소리는 너무 높아서 사람 귀에는 거의 들리지 않아요. 1790년대에 이탈리아의 스팔란차니와 스위스의 쥐린은, 눈이 보이지 않게 한 박쥐는 잘 날지만 귀를 막은 박쥐는 부딪힌다는 것을 알아냈어요. 하지만 박쥐가 내는 소리를 아무도 듣지 못해서 오랫동안 수수께끼로 남았어요. 1938년에야 미국의 대학생 그리핀이 물리학자 조지 피어스(George W. Pierce)의 장치로 박쥐의 [[초음파]]를 처음 확인했고, 그 뒤 갈람보스와 함께 입을 막은 박쥐도 부딪힌다는 것을 보였어요. 우리나라 연구진이 재 보니 집박쥐는 약 47 [[kHz]], 관박쥐는 약 69 kHz의 소리를 가장 세게 냈어요.',
        photo: {
          src: 'assets/img/bat-detector.jpg',
          size: [1280, 857],
          alt: '밤에 손에 든 초음파 박쥐 탐지기. 화면에 44.6이라는 숫자가 떠 있어요',
          caption: '박쥐가 내는 높은 소리를 사람이 들을 수 있는 소리로 바꿔 주는 박쥐 탐지기예요. 화면의 44.6은 탐지기를 맞춘 소리 높이(44.6 kHz)로, 1초에 약 4만 4600번 떨리는 소리라는 뜻이에요.',
          credit: 'Gilles San Martin', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bat_detector_(2861898848).jpg',
          want: '박쥐 소리를 듣는 초음파 탐지기'
        }
      }
    ],
    how: {
      diagram: 'bat',
      steps: [
        '박쥐는 목에서 아주 높은 소리를 만들어 입이나 코로 내보내요. 사람 귀에는 들리지 않지만, 날면서 벌레를 찾는 박쥐의 소리는 입 앞 10 cm에서 재면 120 [[dB]]이 넘기도 해요. 소리를 낼 때마다 귓속의 작은 근육이 잠깐 조여서, 자기 목소리가 귀에 덜 크게 들리게 해요. 덕분에 곧이어 돌아오는 작은 메아리를 더 잘 들을 수 있어요.',
        '소리는 벌레나 나뭇가지에 부딪혀 메아리로 돌아와요. 소리는 1초에 약 340 m를 가니까, 1 m 앞의 벌레에서 돌아오는 메아리는 약 0.006초 뒤에 들려요. 박쥐의 뇌에는 이 시간 차이에 맞춰 반응하는 신경 세포가 있어요. 북아메리카에 사는 큰갈색박쥐는 거리를 약 1.5 cm 차이까지 가늠해요.',
        '벌레가 왼쪽에 있으면 메아리가 왼쪽 귀에 조금 먼저, 조금 더 세게 닿아요. 이 작은 차이로 벌레가 어느 쪽에 있는지 알아요. 큰 벌레일수록 메아리가 세게 돌아와서 더 멀리서도 알아채요. 파나마의 박쥐들을 두고 계산해 보니, 작은 벌레는 약 3~5 m, 큰 나방은 약 9~17 m 앞에서 알아챌 수 있다는 결과가 나왔어요. 관박쥐처럼 긴 소리를 내는 박쥐는 벌레의 날갯짓이 메아리를 떨리게 하는 것을 듣고 먹잇감을 골라내요.',
        '벌레에 다가갈수록 소리를 더 짧게, 더 자주, 더 작게 내요. 찾을 때는 1초에 10번 안팎이던 소리가 잡기 직전에는 1초에 160번이 넘게 빨라져요. 메아리를 그만큼 자주 받아서, 이리저리 피하는 벌레의 위치를 끊임없이 고쳐 잡아요.'
      ]
    },
    principle: '보이지 않을 때에도 스스로 소리를 보내고, 메아리가 돌아오는 시간과 두 귀에 닿는 차이를 읽으면, 물체의 거리와 방향을 알아낼 수 있다.',
    human: [
      {
        name: '울트라케인 (초음파 흰지팡이)',
        text: '영국 리즈 대학의 공학자 브라이언 호일이, 박쥐의 메아리 길 찾기를 연구하던 생물학자 딘 워터스 등과 함께 1990년대 후반에 생각해 낸 전자 흰지팡이예요. 손잡이의 센서 두 개가 박쥐처럼 [[초음파]]를 쏘고 메아리를 받아, 앞쪽 2 m 또는 4 m 안의 장애물과 머리 높이의 나뭇가지를 손잡이 단추의 떨림으로 알려 줘요. 2012년에 시각장애인 8명이 실내 코스를 걸어 본 연구가 있어요. 평소 쓰던 흰지팡이보다 울트라케인 같은 전자 보조기를 쓸 때 걷다가 생기는 실수는 줄었지만, 걷는 속도는 느려졌어요. 울트라케인은 2005년에 팔리기 시작해 적어도 28개 나라에 팔렸어요. 하지만 만들어 팔던 영국 회사가 2026년 7월에 문을 닫았고, 뒤를 이어 만드는 곳은 알려지지 않았어요.',
        photo: {
          src: 'assets/img/ultracane-folded.jpg',
          size: [1280, 958],
          alt: '접어 놓은 흰지팡이와 회색 손잡이. 손잡이에 동그란 센서와 작은 단추가 있어요',
          caption: '접어 둔 울트라케인이에요. 회색 손잡이에 초음파 센서 두 개와, 떨려서 장애물을 알려 주는 단추가 들어 있어요. 2007년에 찍은 사진이에요.',
          credit: 'Sarah Chester', license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ultra_Cane.jpg',
          want: '울트라케인 손잡이'
        }
      },
      {
        name: '소닉가이드 (초음파 안경)',
        text: '레슬리 케이는 영국 해군에서 잠수함을 찾는 [[소나]]를 만들던 공학자였어요. 그 뒤 버밍엄 대학으로 옮겨, 코에 말발굽 모양 살이 있는 관박쥐 무리를 잡아 그 소리를 녹음해 연구했어요. 그리고 이 연구를 바탕으로 시각장애인을 돕는 장치를 만들었어요. 1970년대에 나온 안경 모양의 ‘소닉가이드’는 메아리를 소리의 높낮이로 바꿔 두 귀에 들려줬는데, 멀리 있는 물체일수록 높은 소리가 났어요. 여러 나라에서 시험하고 쓰였지만 오래 연습해야 했고, 지금은 만들지 않아요.'
      },
      {
        name: '박쥐 머리 로봇 소나 (버지니아 공대)',
        text: '관박쥐 같은 박쥐는 코로 소리를 낼 때 코잎을, 메아리를 들을 때 귀를 재빨리 움직여요. 미국 버지니아 공대의 롤프 뮐러 연구진은 이를 본떠, 말랑한 고무 귀와 코잎을 모터 4개로 움직이는 ‘박쥐 머리’ [[소나]]를 2015년에 처음 선보였어요. 2022년에는 박쥐를 본뜬 소나로 수풀 10곳에서 메아리 약 13만 개를 모아 인공지능에 가르쳤더니, 나뭇잎 사이로 지나갈 틈을 약 97%의 정확도로 가려냈어요. 연구진은 이런 소나를 드론에 달아 빽빽한 숲이나 블루베리 덤불을 살피는 데 쓰고 싶어 해요. 하지만 소나로 주변을 알아차리며 날갯짓으로 나는 로봇은 아직 만들지 못했어요. 아직 연구 단계예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '날갯짓에 맞춰 소리를 내서, 작은 소리는 힘이 거의 더 들지 않아요. 하지만 2020년 [[풍동]] 실험에서는 크게 외칠수록 힘이 더 들었고, 연구진은 입 앞 10 cm에서 130 [[dB]]이 넘는 소리는 작은 박쥐에게 힘이 너무 많이 든다고 보았어요. 박쥐는 멀리 찾을 때는 크게 외치고, 먹이에 다가가면 소리를 줄여요.' },
        { id: 'form', note: '관박쥐의 말발굽 모양 코잎과 재빨리 모양을 바꾸는 귀는 소리를 원하는 쪽으로 보내고 받도록 생겼어요. 소리의 모양도 할 일에 맞춰 바꿔서, 멀리 찾을 때는 길고 높낮이가 고른 소리를, 다가갈 때는 짧고 높낮이가 크게 바뀌는 소리를 내요.' },
        { id: 'diversity', note: '소리 하나에만 기대지 않아요. 가까운 작은 벌레는 메아리로, 먼 풍경은 눈으로 살피며 두 감각을 함께 쓰는 것으로 보여요.' }
      ],
      ethos: '박쥐에게 배울 점은 보이지 않을 때 스스로 신호를 보내 묻고, 돌아온 메아리를 꼼꼼히 읽는 방법이에요. 박쥐는 이 일을 몇 그램짜리 몸으로, 날면서 해내요. 다만 도로 소음과 밤의 불빛은 박쥐의 사냥과 이동을 방해할 수 있어요. 배우는 만큼 박쥐가 기대는 어둠과 고요함도 지켜 줘야 해요.'
    },
    papers: ['bat-loud-calls', 'bat-loud-cost', 'bat-vision-echolocation', 'bat-sonar-foliage'],
    sourcesNote: '이 페이지에서 박쥐에 관한 숫자는 여러 나라에서 여러 종의 박쥐를 잰 연구에서 왔어요. 종마다 소리와 몸집이 달라서, 어느 박쥐의 값인지 함께 적었어요. 울트라케인 이야기는 리즈 대학이 2014년 연구 평가에 낸 보고서, 영국 기업 등록소(Companies House)의 기록, 인터넷 보관소(Internet Archive)에 남은 회사의 옛 누리집에서 확인했어요. 소나의 역사는 맥심이 1912년에 낸 책 『A New System for Preventing Collisions at Sea』와 미국 과학사 연구소(Science History Institute)의 글에서, 초음파 검사기의 역사는 2022년 논문(「European Heart Journal Cardiovascular Imaging」 23권, 1130~1143쪽)에서 확인했어요.',
    people: [],
    outside: {
      title: '손뼉 메아리로 거리 느끼기',
      steps: [
        '넓은 운동장에서 큰 건물 벽을 마주 보고, 벽에서 약 50 m 떨어진 곳에 서요. 손뼉을 한 번 세게 치고 메아리가 들리는지 귀를 기울여요.',
        '소리는 벽까지 갔다가 돌아오니 약 100 m를 가는 셈이에요. 소리는 1초에 약 340 m를 가니까 메아리는 약 0.3초 뒤에 들려요. 벽 쪽으로 걸어가며 메아리가 점점 빨리 돌아오는지 들어 봐요. 벽에 아주 가까워지면 메아리가 손뼉 소리에 바로 붙어서 따로 듣기 어려워요.',
        '의자에 앉아 눈을 감고, 친구에게 얼굴 앞 약 30 cm에서 큰 책을 천천히 들었다 치웠다 해 달라고 해요. 책이 얼굴에 닿지 않게 조심해요. 혀를 ‘딱’ 차면서 책이 있는지 맞혀 봐요. 사람도 연습하면 메아리로 물체를 알아챌 수 있어요.'
      ],
      tip: [
        '우리나라에는 박쥐가 23종쯤 기록되어 있고, 모두 곤충을 먹어요. 늦봄부터 가을까지 해 질 무렵 어른과 함께 논밭이나 냇가의 길을 걸으면 집박쥐를 볼 수 있어요. 비가 많이 온 날에도, 그 뒤 물이 불어 있는 동안에도 냇가에는 가지 않아요. 해가 지면 모기가 많아지니 밝은 색 긴 옷을 입고, 모기 기피제는 나이에 맞는 것을 어른이 발라 줘요.',
        '박쥐는 절대 만지지 말아요. 땅에 떨어져 있거나 집에 들어온 박쥐를 보면 어른에게 알려요.',
        '관광 동굴이 아닌 동굴이나 버려진 광산에는 계절에 상관없이 들어가지 말아요. 무너지거나 길을 잃을 수 있어 위험하고, 박쥐가 사는 곳이기도 해요. 특히 늦가을부터 이듬해 늦봄까지 겨울잠을 자는 박쥐는 깰 때마다 모아 둔 지방을 많이 써서, 겨울잠이 끝날 때까지 버티기 어려워져요. 붉은박쥐처럼 법으로 보호하는 멸종위기 박쥐도 있어요.'
      ],
      guides: [
        { title: '모기 물림 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/312572/artclView.do' },
        { title: '모기 기피제 바르게 쓰는 법(식품의약품안전처)', url: 'https://mfds.go.kr/webzine/202407/sub02.html' }
      ]
    },
    think: '어떤 나방은 박쥐가 쫓아오면 스스로 딸깍거리는 초음파를 내서, 박쥐가 메아리를 듣는 것을 방해해요. 여러 마리 박쥐가 한꺼번에 소리를 내며 날 때, 박쥐는 자기 메아리와 다른 소리를 어떻게 구별할까요?'
  },
  /* ------------------------------------------------------------ 개 코 */
  {
    id: 'dog-nose',
    status: 'ready',
    organism: '개 코',
    sciName: 'Canis lupus familiaris',
    group: '동물',
    functions: ['sense'],
    way: { sense: '내쉬는 숨으로 앞쪽 공기를 끌어와 냄새를 모아요' },
    kin: [{ id: 'elephant', why: '코를 손처럼 써서 물건을 집고 감아요' }],
    level: 'process',
    question: '개 코는 어떻게 희미한 냄새까지 붙잡을까?',
    teaser: '내쉬는 숨으로 앞쪽 공기를 끌어오고, 들이쉰 공기 일부는 코 깊숙한 냄새 방으로 따로 보내요.',
    summary: {
      problem: '냄새 분자는 공기 속에 아주 조금씩 흩어져 있어요. 냄새를 알아채려면 먼저 그 분자를 코 깊숙한 냄새 세포까지 실어 와야 해요.',
      strategy: '개는 냄새를 살필 때 1초에 약 5번 짧게 킁킁거려요. 내쉰 숨은 콧구멍 옆 틈으로 빠지며 앞쪽 공기를 끌어오고, 들이쉰 공기의 일부는 숨길에서 비켜난 코 뒤쪽 냄새 방으로 따로 가요.',
      human: '개처럼 킁킁대도록 입구를 바꾼 폭발물 탐지기 (미국 NIST, 실험실 시제품)'
    },
    note: '‘개는 사람보다 냄새를 1만~10만 배 잘 맡는다’는 말이 널리 퍼져 있지만, ‘몇 배’라는 숫자 하나로는 말할 수 없어요. 개가 많은 냄새를 사람보다 훨씬 옅게도 맡는 건 사실이에요.',
    noteMore: '1만~10만 배라는 숫자는 2006년 한 논문에서 나왔어요. 개 두 마리에게 바나나 비슷한 냄새가 나는 물질 하나만 시험하고, 사람을 시험한 다른 실험의 결과와 견준 숫자였어요. 게다가 이 두 마리가 알아챈 가장 옅은 냄새의 진하기도, 앞서 다른 개들로 한 실험의 결과와 수십~수만 배나 차이가 났어요. 이 냄새는 사람도 개만큼 잘 맡는다는 연구도 있어요. 똑같이 훈련한 개 10마리 사이에서도, 알아챈 가장 옅은 냄새의 진하기가 30배 넘게 달랐어요.',
    observe: {
      text: '산책하는 개는 땅에 코를 바짝 대고 ‘킁킁킁’ 짧은 숨을 빠르게 이어 쉬어요. 코끝은 털 없이 촉촉할 때가 많고, 동그란 콧구멍 바깥쪽으로 비스듬한 틈이 이어져 있어요. 개는 이렇게 냄새를 맡으며 사람이 지나간 길을 따라가요. 한 실험에서 개들은 발자국 5개의 냄새만 맡고도 사람이 어느 쪽으로 걸어갔는지 알아냈어요.',
      photo: {
        src: 'assets/img/beagle-sniffing.jpg',
        size: [1280, 960],
        alt: '풀밭에 코를 바짝 대고 냄새를 맡는 비글',
        caption: '풀밭에 코를 바짝 대고 냄새를 맡는 비글이에요. 비글은 냄새로 토끼를 쫓는 사냥개로 길러진 품종이에요.',
        credit: 'Slyronit', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beagle_sniffing_in_the_grass.jpg',
        want: '땅에 코를 대고 냄새를 맡는 개'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '코끝, 몇 cm',
        text: '콧구멍은 앞을 향한 둥근 구멍과, 그 바깥쪽으로 비스듬히 갈라진 틈으로 되어 있어요. 킁킁거릴 때 개는 둥근 구멍으로 코앞의 공기를 들이쉬고, 내쉴 때는 주로 옆 틈으로 숨을 내보내요. 이때 콧구멍 가장자리도 함께 움직여요.',
        photo: {
          src: 'assets/img/dog-nose-macro.jpg',
          size: [1280, 1280],
          alt: '개 코끝을 가까이 찍은 사진. 둥근 콧구멍 두 개와 그 바깥쪽으로 비스듬히 갈라진 틈이 보여요',
          caption: '촉촉한 개 코끝을 가까이 찍었어요. 둥근 콧구멍 바깥쪽으로 비스듬한 틈이 이어져 있어요. 내쉰 숨은 주로 이 틈으로 빠져나가요.',
          credit: 'Metography', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Canine_Nose_Macro_Photo.png',
          want: '정면에서 본 개 코의 콧구멍과 옆 틈'
        }
      },
      {
        label: '콧속을 들여다보면',
        scale: '주둥이 속 공기 길',
        text: '주둥이 속에는 종이처럼 얇은 뼈가 돌돌 말린 미로가 가득해요. 앞쪽 미로는 들이쉰 공기를 데우고 적셔요. 코 뒤쪽 깊숙이에는 숨 쉬는 길에서 비켜난 냄새 방([[후각 오목]])이 따로 있어요.',
        photo: {
          src: 'assets/img/dog-skull-turbinates.jpg',
          size: [1280, 854],
          alt: '개 머리뼈를 앞에서 본 모습. 콧구멍 안쪽에 얇은 뼈가 미로처럼 말려 있어요',
          caption: '벨기에 브뤼셀자유대학교에 있는 개 머리뼈를 앞에서 찍었어요. 콧구멍 안쪽을 종이처럼 얇은 뼈가 돌돌 말린 미로처럼 채우고 있어요.',
          credit: 'Anja', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Turbinate_bones_in_dog_-_01.jpg',
          want: '세로로 자른 개 머리뼈 속의 말린 콧속 뼈'
        }
      },
      {
        label: '현미경으로',
        scale: '냄새 세포, 수 µm',
        text: '냄새 방 벽을 덮은 얇은 점액 아래에 냄새 세포가 빽빽해요. 개 코에는 이런 세포가 수억 개 있다고 어림해요. 사람은 수백만 개쯤으로 훨씬 적어요. 냄새 분자를 알아보는 [[후각 수용체]]의 종류는 개가 약 800가지로 사람(약 400가지)의 2배쯤이에요. 그래도 집쥐(약 1,200가지)나 아프리카코끼리(약 2,000가지)보다는 적어요. 냄새 잘 맡기로 이름난 블러드하운드도 이 종류 수는 다른 품종과 비슷했어요.',
        photo: {
          src: 'assets/img/dog-olfactory-epithelium.jpg',
          size: [560, 395],
          alt: '현미경으로 본 개 콧속 점막의 단면. 분홍빛 위층에 보라색 점(세포핵)이 빽빽하고, 왼쪽에 1, 2, 3이 붙은 화살표, 오른쪽에 노란 막대와 파란 막대가 있어요',
          caption: '개 콧속 냄새 방의 말린 뼈를 덮은 점막을 얇게 잘라 물들여 현미경으로 봤어요. 노란 막대가 냄새를 맡는 층이고, 파란 막대는 그 아래를 받치는 층으로, 샘이 있고 신경 다발이 지나가요. 1은 받침 세포, 2는 냄새 신경 세포, 3은 바닥 세포가 있는 자리예요. 보라색 점 하나하나가 세포의 핵이에요. 아래쪽 흰 화살표는 점막 밑의 뼈를 가리키고, B는 논문에서 이 그림 칸에 붙인 이름이에요.',
          credit: 'Barrios 외 2명 (2014), Frontiers in Neuroanatomy 그림 4B 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fnana.2014.00106',
          want: '현미경으로 본 냄새 세포층'
        }
      }
    ],
    how: {
      diagram: 'dognose',
      steps: [
        '개는 냄새를 살필 때 1초에 약 5번씩 짧게 들이쉬고 내쉬기를 되풀이해요. 들이쉬기만으로는 콧구멍 앞 1~2 cm 안의 공기만 사방에서 빨려 들어와요.',
        '내쉴 때는 숨이 콧구멍 옆 틈으로 빠져 옆과 아래로 뿜어져요. 그래서 코 바로 앞의 냄새를 날려 보내지 않아요. 빠른 바람은 곁의 공기를 함께 끌고 가고, 그 빈자리를 채우려고 코 앞쪽 공기가 콧구멍 쪽으로 밀려와요. 킁킁거림을 되풀이하면 이 공기가 다음 들숨에 들어와요. 3D 프린터로 만든 개 코 실험에서는 20 cm 떨어진 냄새까지 끌어왔어요.',
        '콧속으로 들어온 공기는 두 갈래로 나뉘어요. 개 한 마리의 콧속을 본뜬 컴퓨터 계산에서는, 킁킁거릴 때 들이쉰 공기의 약 12~13%가 위쪽 지름길을 따라 코 뒤쪽 냄새 방을 지나갔어요. 나머지는 냄새 방을 거치지 않고, 앞쪽 미로를 지나며 데워지고 축축해진 뒤 목을 지나 폐로 가요.',
        '얇은 뼈판이 냄새 방을 숨 쉬는 큰 길과 갈라 놓고 있어요. 컴퓨터 계산에서는 숨을 내쉴 때 냄새 방 공기가 거의 움직이지 않아, 냄새 분자가 벽에 스며들 시간을 더 벌었어요. 돌돌 말린 뼈 벽을 덮은 수억 개의 냄새 세포가 아주 적은 냄새도 알아채요.'
      ]
    },
    principle: '공기를 짧게 여러 번 빨아들이고 내뿜되 내뿜는 바람을 앞이 아닌 옆으로 돌리면, 앞쪽 공기를 끌어와 조금 떨어진 곳의 냄새까지 모을 수 있다.',
    human: [
      {
        name: '개처럼 킁킁대는 폭발물 탐지기',
        text: '미국 국립표준기술연구소(NIST)의 매슈 스테이메이츠가 이끈 연구 팀은 래브라도 리트리버 계열 개의 코 겉모양을 3D 프린터로 본떴어요. 콧속의 뼈 미로는 만들지 않았어요. 이 코를 1초에 5번 킁킁대게 하자, 같은 양의 공기를 들이쉬었을 때 잡힌 냄새가 계속 빨아들이기만 할 때보다 20 cm 거리에서 약 18배 많았어요. 이어서 이미 팔리고 있는 휴대용 폭발물 탐지기에 옆 구멍으로 바람을 내뿜는 입구를 달았어요. 원래 10초 동안 공기를 빨아들이기만 하던 탐지기가 킁킁대자, 4 cm 떨어진 곳에서는 폭발물 냄새 신호가 16배 커졌어요. 다만 탐지기 바로 아래 냄새는 조금 약하게 잡혔어요. 2016년에 발표한 실험실 시제품이고, 제품으로 나왔다는 소식은 2026년 12월까지 찾지 못했어요.',
        photo: {
          src: 'assets/img/nist-sniffing-detector.jpg',
          size: [806, 428],
          alt: '휴대용 폭발물 탐지기의 공기 입구 사진 두 장. 왼쪽은 원래 입구, 오른쪽은 새로 바꿔 단 투명한 입구이고, 그 양옆에서 아래로 향하는 빨간 화살표 두 개가 그려져 있어요',
          caption: '왼쪽(a)은 시판 휴대용 폭발물 탐지기의 원래 입구, 오른쪽(b)은 연구 팀이 3D 프린터로 만들어 바꿔 단 ‘킁킁대는’ 입구예요. 빨간 화살표는 논문 저자가 그려 넣은 것으로, 입구 옆 구멍에서 내쉬는 숨처럼 바람이 뿜어지는 방향이에요.',
          credit: 'Staymates 외 8명 (2016), Scientific Reports 그림 4 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/srep36876',
          want: '개처럼 킁킁대는 탐지기 입구'
        }
      },
      {
        name: '개 콧속 뼈를 닮은 수소 센서',
        text: 'KAIST(한국과학기술원) 박인규 교수 연구 팀은 중국 칭화대학교 연구진과 함께 2019년에 수소 가스 센서를 발표했어요. 플라스틱 필름에 레이저를 쬐어, 얇은 탄소 막([[그래핀]])이 스펀지처럼 얽힌 구멍 많은 층을 만들었어요. 연구 팀은 이 구조가 개 콧속의 돌돌 말린 뼈를 닮았다고 보고, 그 뼈에서 아이디어를 얻었다고 밝혔어요. 여기에 수소와 반응하는 금속 알갱이를 붙여, 보통 방 온도에서도 수소를 알아채게 했어요. 연구 팀은 기존 방식으로 만든 그래핀 센서보다 반응이 좋고, 만들기는 훨씬 간단하고 값싸다고 보고했어요. 아직 실험실 연구 단계예요.'
      },
      {
        name: '개의 냄새 단백질을 빌린 바이오 전자코',
        text: '2012년 서울대학교 박태현, 홍승훈 교수 연구 팀은, 실험실에서 키우는 사람 세포가 개의 [[후각 수용체]]를 만들게 했어요. 음식이 상할 때 나는 냄새 물질에 반응하는 단백질이에요. 이 단백질이 박힌 아주 작은 세포막 주머니를 [[탄소 나노튜브]] 회로에 붙이자, 냄새 분자가 붙을 때마다 회로에 흐르는 전기가 달라졌어요. 연구 팀은 이 ‘바이오 전자코’가 모양이 비슷한 물질들 사이에서 그 냄새만 골라내고, 상한 우유를 그대로 시험해도 냄새를 알아챘다고 발표했어요. 개 코를 흉내 낸 것이 아니라 개의 단백질을 그대로 빌려 쓴 것이라, 생체모방보다는 ‘생물 재료 빌려 쓰기’에 가까워요. 아직 연구 단계예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '콧구멍 옆 틈이 날숨을 옆과 아래로 돌려, 코앞의 냄새를 날려 보내지 않고 오히려 끌어와요. 콧속에도 냄새 방으로 가는 지름길이 따로 나 있어요.' },
        { id: 'recycle', note: '내쉬는 숨도 그냥 버리지 않아요. 날숨 바람은 앞쪽 공기를 끌어오고, 따뜻한 날숨은 땅에 붙은 냄새 물질을 공기 중으로 띄워 다음 들숨에 실려 오게 해요.' },
        { id: 'energy', note: '평소에는 천천히 숨 쉬다가, 냄새를 살필 때만 빠르게 킁킁거려요. 개와 가까운 코요테의 콧속을 본뜬 컴퓨터 계산에서는, 킁킁거릴 때 같은 시간 동안 냄새 방에 닿는 공기가 보통 숨의 약 2.5배였어요.' }
      ],
      ethos: '개 코는 센서를 예민하게 만드는 것만큼, 냄새를 센서까지 실어 오는 일도 중요하다는 걸 알려 줘요. NIST 실험은 코를 통째로 베끼지 않고 날숨의 방향과 리듬만 빌려도 효과가 있음을 보여 줬어요. 하지만 개 코를 본뜬 장치는 아직 실험실에 머물러 있고, 우리나라 공항과 항구에서는 지금도 탐지견이 일해요. 탐지견도 완벽하지는 않아요. 한 실험에서는 찾을 냄새가 전혀 없었는데도, 개를 다루는 사람이 ‘여기 있다’고 믿은 자리에서 잘못된 경보가 더 많이 나왔어요.'
    },
    papers: ['dog-sniffing-detector', 'canine-nasal-airflow', 'dog-odor-threshold'],
    sourcesNote: '콧속 공기 흐름에 관한 숫자(약 12~13%, 약 2.5배)는 살아 있는 개를 직접 잰 값이 아니라, 개 한 마리와 코요테 한 마리의 콧속을 본뜬 컴퓨터 계산에서 나온 값이에요.',
    people: [],
    outside: {
      title: '킁킁 실험: 길게 한 번, 짧게 여러 번',
      steps: [
        '귤껍질이나 커피 가루처럼 먹을 수 있는 것을 작은 접시에 담아 탁자에 두고, 냄새가 겨우 느껴질 만큼 뒤로 물러나요.',
        '먼저 천천히 길게 한 번 들이쉬어 봐요. 몇 분 쉰 뒤, 이번에는 ‘킁킁킁’ 짧게 여러 번 들이쉬어요. 코는 같은 냄새에 금방 익숙해지니, 다음에는 순서를 바꿔 한 번 더 해 봐요. 어느 쪽이 냄새를 더 빨리, 또렷하게 느끼게 했는지 적어요. 어지러우면 바로 멈추고 쉬어요.',
        '차가운 손거울을 콧구멍 바로 아래에 대고 코로 숨을 내쉬어, 김이 서리는 자리를 봐요. 내 콧김이 나가는 방향을, 옆과 아래로 숨을 내보내는 개 코와 견주어 봐요.'
      ],
      tip: '모르는 개는 보호자에게 먼저 물어본 뒤 다가가요. 보호자가 괜찮다고 해도 얼굴을 개 얼굴 가까이 대지 말고, 개가 먼저 냄새를 맡게 해요. 공항과 항구에서 일하는 관세청과 농림축산검역본부의 탐지견은 부르거나 만지지 말고 멀리서 지켜봐요. 냄새 실험에는 먹을 것만 쓰고, 세제나 약품 냄새는 맡지 않아요.'
    },
    think: '개는 두 콧구멍으로 조금씩 다른 곳의 공기를 들이마셔요. 양쪽 냄새가 조금 다르다면, 개는 그 차이로 무엇을 알 수 있을까요?'
  },
  /* ------------------------------------------------------------ 모르포나비 */
  {
    id: 'morpho',
    status: 'ready',
    organism: '모르포나비',
    sciName: 'Morpho helenor',
    group: '곤충',
    functions: ['color'],
    way: { color: '아주 얇은 선반을 겹겹이 쌓아 파란빛만 세게 되돌려요' },
    kin: [
      { id: 'silver-ant', why: '색을 내려는 것이 아니라 더위를 견디려고 햇빛을 되비춰요' },
      { id: 'moth-eye', why: '눈에 난 작은 돌기로 빛이 거의 튕기지 않게 해요' }
    ],
    level: 'form',
    question: '모르포나비는 어떻게 파란 물감 없이 파랗게 빛날까?',
    teaser: '날개 비늘의 가는 줄마다 아주 얇은 선반이 겹겹이 쌓여, 파란빛을 골라 세게 되돌려 보내요.',
    summary: {
      problem: '모르포나비는 중남미 열대 숲을 날아다녀요. 날갯짓할 때마다 번쩍이는 파랑은 멀리 있는 같은 종에게 보내는 신호로 여겨져요. 번쩍임이 새를 헷갈리게 해 잡기 어렵게 만든다는 설명도 있어요. 그런데 날개에는 파란 색소가 없어요.',
      strategy: '비늘 위 가는 줄마다 아주 얇은 선반이 층층이 쌓여 있어요. 선반에서 되튕긴 빛 가운데 파란빛만 서로 더해져 세게 돌아와요. 줄이 아주 가늘어서 이 빛이 넓게 퍼지고, 줄마다 높이가 조금씩 달라서 무지개색으로 갈라지지 않아요.',
      human: '물감 없이 색을 낸 섬유 모르포텍스, 퀄컴의 미라솔 화면, 기체를 알아채는 센서와 파란 필름 연구'
    },
    note: '모르포나비의 파랑을 파란 색소 때문이라고 아는 사람이 많아요. 실제로 비늘에 든 색소는 파란색이 아니라 갈색이나 검은색 [[멜라닌]]이고, 파랑은 아주 작은 구조가 만드는 [[구조색]]이에요.',
    noteMore: '이 파랑은 100년 넘게 ‘얇은 층의 겹침’만으로 설명되곤 했어요. 2002년 일본 연구 팀은 비늘을 현미경으로 살피고, 빛을 재고, 계산도 해 봤어요. 그 결과 줄마다 높이가 제각각인 것도 넓은 각도에서 고른 파랑을 내는 데 아주 중요하다는 것을 보였어요. 어떤 불규칙함이 가장 중요한지는 연구자마다 설명이 조금씩 달라요.',
    observe: {
      text: '중남미의 열대 숲에는 날개 윗면이 금속처럼 번쩍이는 파란 나비가 살아요. 날개를 접으면 갈색 바탕에 눈알 무늬가 보여서, 날갯짓할 때마다 파랑과 갈색이 번갈아 번쩍여요. 종마다 정도는 다르지만, 날개를 기울이면 파랑의 밝기와 빛깔이 달라져요.',
      photo: {
        src: 'assets/img/morpho-helenor-wild.jpg',
        size: [1280, 853],
        alt: '초록 잎 위에 앉아 날개를 반쯤 편 파란 모르포나비',
        caption: '파나마 안톤 계곡에서 찍은 블루 모르포(Morpho helenor peleides)예요. 날개 윗면이 금속처럼 파랗게 빛나요.',
        credit: 'Charles J. Sharp', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Common_morpho_(Morpho_helenor_peleides).jpg',
        want: '날개를 편 모르포나비'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '날개 편 길이 약 13~17 cm',
        text: '블루 모르포(Morpho helenor)는 날개를 펴면 약 13~17 cm나 되는 큰 나비예요. 암컷과 수컷 모두 날개 윗면이 파랗고, 가장자리를 검은 띠가 둘러싸고 있어요.',
        photo: {
          src: 'assets/img/morpho-peleides-specimen.jpg',
          size: [1280, 1160],
          alt: '날개를 활짝 펴서 말린 블루 모르포 표본. 파란 날개를 검은 띠가 둘러싸요',
          caption: '콜롬비아에서 찍은 블루 모르포(Morpho helenor peleides) 표본이에요. 파란 날개를 검은 띠가 둘러싸고, 띠 안에 흰 점이 줄지어 있어요.',
          credit: 'Bernard DUPONT', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blue_Morpho_(Morpho_peleides)_(8419468465).jpg',
          want: '날개를 펼친 모르포나비 표본'
        }
      },
      {
        label: '현미경으로',
        scale: '비늘 하나 약 0.1~0.2 mm',
        text: '날개는 지붕 기와처럼 겹쳐 붙은 작은 비늘로 덮여 있어요. 대개 덮개 비늘이 바닥 비늘 위를 한 겹 더 덮어요. 다른 종인 모르포 레테노르(M. rhetenor)의 비늘을 알코올에 적시면 초록빛이 되었다가, 알코올이 마르면 다시 파래져요. 비늘 속 작은 틈의 공기 자리에 알코올이 들어가 색이 바뀌는 거예요.',
        photo: {
          src: 'assets/img/morpho-scales-macro.jpg',
          size: [1200, 900],
          alt: '파란 모르포나비 날개를 크게 찍은 사진. 작은 비늘이 기와처럼 줄지어 겹쳐 있어요',
          caption: '멕시코에서 채집한 모르포나비 표본의 날개를 크게 찍었어요(종은 밝혀지지 않았어요). 작은 비늘이 지붕 기와처럼 줄지어 겹쳐 있고, 군데군데 비늘이 빠진 자리도 보여요. 나비 비늘 하나의 길이는 보통 0.1~0.2 mm쯤이에요. 보는 각도와 조명에 따라 색이 달라 보이는데, 이 사진에서는 옅은 하늘색이에요.',
          credit: 'Insects Unlocked (일부)', license: 'CC0',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wing_detail_of_Blue_Morpho_(Nymphalidae,_Morpho_sp.)_(33764306465).jpg',
          want: '확대해서 본 모르포나비 날개의 파란 비늘'
        }
      },
      {
        label: '전자현미경으로',
        scale: '줄 간격 약 0.6~0.7 µm(모르포 키프리스)',
        text: '비늘 위에는 가는 줄이 나란히 솟아 있어요. 다른 종인 모르포 키프리스(M. cypris)는 줄 간격이 약 0.6~0.7 [[µm]]예요. 줄 하나를 잘라 단면을 보면 크리스마스트리처럼 얇은 [[키틴]] 선반이 층층이 쌓여 있고, 선반 사이는 공기예요. 선반 수는 종에 따라 달라서 많으면 10층쯤 돼요.',
        photo: {
          src: 'assets/img/morpho-ridges-sem.jpg',
          size: [780, 284],
          alt: '전자현미경으로 본 모르포나비 비늘. 왼쪽은 나란한 줄, 오른쪽은 줄을 자른 단면이 크리스마스트리 모양이에요',
          caption: '모르포 레테노르(Morpho rhetenor)의 비늘을 주사전자현미경으로 봤어요. 왼쪽은 비늘 위에 나란히 솟은 줄, 오른쪽은 줄을 잘라 비스듬히 본 모습이에요. 줄마다 얇은 선반이 층층이 쌓여 크리스마스트리처럼 보여요. 흰 선과 화살표는 논문 저자가 그려 넣은 표시예요. 왼쪽 막대는 2 µm, 오른쪽 막대는 1 µm예요.',
          credit: 'Song 외 3명 (2017), Scientific Reports 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/srep46023',
          want: '전자현미경으로 본 비늘 위의 가는 줄'
        }
      }
    ],
    how: {
      diagram: 'morpho',
      steps: [
        '빛이 비늘 위의 줄에 닿으면, 층층이 쌓인 얇은 선반 하나하나에서 빛이 조금씩 되튕겨 나와요. 나머지 빛은 선반을 지나 아래로 내려가요.',
        '선반과 그 사이 공기층의 두께가 파란빛의 물결 간격에 맞춰져 있어요. 그래서 여러 선반에서 되튕긴 파란빛은 박자가 맞아 서로 더해져 세지고, 다른 색은 박자가 어긋나 약해져요. 이것을 빛의 [[간섭]]이라고 해요.',
        '종에 따라서는 비늘 아래쪽의 얇은 막도 파란빛을 되튕겨 색을 보태요. 블루 모르포처럼 바닥 비늘에 [[멜라닌]]이 많은 종은, 선반을 지나 내려간 나머지 빛을 멜라닌이 빨아들여요. 그래서 다른 색이 덜 섞여 파랑이 진해요.',
        '줄이 아주 가늘어서 되튕긴 파란빛이 넓게 퍼져요. 줄마다 선반 높이가 조금씩 달라서, 홈이 규칙적인 CD 뒷면처럼 무지개색으로 갈라지지도 않아요. 블루 모르포는 색소가 없는 덮개 비늘이 위를 한 겹 더 덮고 있어, 빛이 더 넓게 퍼지는 것으로 보여요. 1999년 영국 연구 팀은 다른 종인 모르포 레테노르(M. rhetenor)와 모르포 디디우스(M. didius)의 비늘을 하나씩 쟀어요. 어떤 비늘은 비춘 파란빛을 75%까지 되돌려 보냈어요. 이 빛은 한쪽 방향으로는 100도 넘게, 그와 직각인 방향으로는 15도쯤 퍼졌어요.'
      ]
    },
    principle: '빛 물결의 간격에 맞춘 얇은 층을 겹겹이 쌓으면 물감 없이도 한 가지 색만 골라 강하게 되돌려 보낼 수 있고, 이런 층 묶음을 가늘게 나눠 높이를 조금씩 다르게 놓으면 그 색을 넓은 각도에서 고르게 보이게 할 수 있다.',
    human: [
      {
        name: '모르포텍스 섬유',
        text: '일본 섬유 회사 데이진(Teijin)이 닛산자동차, 다나카귀금속공업과 함께 1995년부터 개발한 섬유예요. 모르포나비 수컷의 파란 날개를 본떠, 폴리에스터와 나일론을 61층 번갈아 쌓았어요. 층의 두께를 바꿔 물감 없이 파랑, 초록, 빨강 같은 색의 실을 만들었고, 잘게 잘라 화장품 같은 곳에 넣는 제품도 내놓았어요. 생체모방 정보 누리집 애스크네이처(AskNature)는 2012년에, 데이진이 2011년에 생산을 멈췄다고 알렸어요. 데이진이 직접 밝힌 자료는 찾지 못했지만, 지금은 생산되지 않는 것으로 보여요.'
      },
      {
        name: '미라솔 화면과 교보 e리더',
        text: '퀄컴은 2004년 이리다임(Iridigm)이라는 회사를 사들여, 빛의 [[간섭]]으로 색을 내는 전자 화면 ‘미라솔’을 키웠어요. 회사는 나비 날개에서 실마리를 얻었다고 소개했지만, 어떤 나비인지는 밝히지 않았어요. 흔히 모르포나비와 비교돼요. 다만 나비의 구조를 그대로 본뜬 것이 아니라, 빛이 겹쳐 색을 내는 같은 원리를 쓴 기술이에요. 2011년 11월 교보문고가 이 화면을 단 ‘교보 e리더’를 공개했고, 12월부터 팔기 시작했어요. 퀄컴은 미라솔을 단 세계 첫 전자책 단말기라고 발표했어요. 하지만 퀄컴은 2012년 7월 미라솔을 직접 만드는 일을 대부분 접고 기술을 빌려주는 쪽에 힘쓰겠다고 밝혔고, 교보 e리더 판매도 그달에 끝났어요.',
        photo: {
          src: 'assets/img/mirasol-display-ces2011.jpg',
          size: [1024, 683],
          alt: '전시장 받침대 위의 미라솔 화면. 두 사람이 찍힌 컬러 사진이 떠 있어요',
          caption: '2011년 1월 미국 라스베이거스 가전 전시회(CES)에 나온 퀄컴의 미라솔 화면이에요. 빛의 간섭으로 색을 내요. 교보 e리더가 아니라, 이 화면을 보여 주는 전시용 장치예요.',
          credit: 'ETC@USC', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://www.flickr.com/photos/etcusc/5334384761/',
          want: '미라솔 화면'
        }
      },
      {
        name: '기체를 알아채는 센서와 파란 필름 연구',
        text: '미국 회사 제너럴일렉트릭(GE)의 연구 팀은 2007년, 모르포나비 비늘에 수증기나 알코올 증기가 닿으면 비늘이 되돌려 보내는 빛이 증기마다 다르게 바뀐다고 발표했어요. 2015년에는 비늘의 나무 모양을 단순하게 바꾼 구조를 직접 만들어, 습기가 섞인 공기 속에서도 뒤섞인 알코올 증기를 구별하고 양까지 쟀어요. 2017년 KAIST(한국과학기술원) 연구진은 영국과 덴마크의 연구자들과 함께, 두께 약 2 µm의 얇은 막으로 120도가 넘는 범위에서 파란색이 거의 바뀌지 않게 했어요. GE 연구 팀은 2007년에 5년 안에 상품이 나올 수 있다고 했지만, 지금까지 상품이 나왔다는 소식은 찾지 못했어요. 모두 아직 연구 단계예요.',
        photo: {
          src: 'assets/img/morpho-vapour-sensor.jpg',
          size: [805, 545],
          alt: '모르포나비 비늘과 사람이 만든 구조의 전자현미경 사진, 그리고 파란 나비와 색이 나는 시료 사진',
          caption: '위 왼쪽(c)은 모르포나비(Morpho sulkowskyi) 비늘의 단면, 위 오른쪽(d)은 GE가 이끈 연구진이 비늘을 본떠 만든 구조예요. 그림 속 영어 Ridge는 줄, Lamella는 선반이라는 뜻이에요. 막대는 500 nm예요. 아래 왼쪽(e)은 같은 종의 나비, 아래 오른쪽(f)은 연구진이 만든 시료예요. 가로세로 2 mm인 칸 가운데 선반까지 만든 칸은 파랗게, 줄만 만든 칸은 빨갛게 보여요.',
          credit: 'Potyrailo 외 14명 (2015), Nature Communications 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/ncomms8959',
          want: '모르포나비 비늘을 본뜬 기체 센서 구조'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '색을 정하는 것은 재료의 색이 아니라 모양이에요. 선반의 두께와 간격을 빛에 맞추는 것만으로 파란빛을 골라내요.' },
        { id: 'diversity', note: '선반 사이 간격은 고르게 맞춰 파란빛만 고르고, 줄마다 높이는 조금씩 달라서 그 빛이 무지개처럼 갈라지지 않아요. 똑같은 모양만 되풀이하지 않고 여러 높이를 섞은 덕분에, 넓은 각도에서 비슷한 파랑이 보여요. 그래도 아주 비스듬히 보면 파랑이 보랏빛 쪽으로 바뀌고 어두워져요.' },
        { id: 'energy', note: '파란 색소라는 재료를 따로 만들지 않고, 비늘을 이루는 [[키틴]]과 공기의 짜임으로 파랑을 내요. 다만 이 방법이 색소를 만드는 것보다 정말 힘이 덜 드는지 잰 연구는 찾지 못했어요. 이를 본뜬 섬유도 염색을 하지 않아 물과 에너지를 아낄 수 있다고 소개됐지만, 얼마나 아꼈는지 보여 주는 자료는 찾지 못했어요.' }
      ],
      ethos: '모르포나비는 파란 색소 없이도 아주 작은 구조로 눈부신 파랑을 낼 수 있다는 것을 보여 줘요. 다만 이 원리를 본뜬 섬유와 화면은 생산이 멈춘 것으로 알려졌고, 센서와 필름은 아직 연구 단계예요. 2026년에 발표된 실험에서는 번데기를 낮 35 °C, 밤 28 °C의 더위에 두었더니 더 많이 죽었고, 살아남은 나비도 날개가 덜 밝았어요. 실험실의 번데기는 더위를 피할 수 없었고, 숲에서는 애벌레가 서늘한 곳을 찾아 번데기가 될 수도 있어요. 그래도 아주 작은 구조로 내는 색은 자라는 동안의 더위에 흐트러질 수 있다는 것을 함께 기억해요.'
    },
    papers: ['morpho-thin-film', 'morpho-vapour-sensor', 'morpho-heat-iridescence'],
    sourcesNote: '모르포나비는 종마다 비늘 구조가 조금씩 달라요. 이 페이지의 숫자 가운데 일부는 블루 모르포가 아닌 다른 모르포를 잰 값이라, 그럴 때는 그렇다고 적었어요.',
    people: ['parker'],
    outside: {
      title: '비눗방울과 새 깃털에서 구조색 찾기',
      steps: [
        '비눗방울을 불어, 햇빛이나 밝은 전등 아래 어두운 배경 앞에서 막 위의 색 띠를 살펴봐요. 막의 두께에 따라 색이 달라지는 것도 모르포 비늘처럼 빛의 [[간섭]] 때문이에요.',
        '공원의 비둘기 목털이나 까치의 날개와 꼬리를 몇 걸음 떨어진 곳에서 여러 방향으로 바라보며, 색이 어떻게 바뀌는지 적어요. 새를 쫓거나 만지지 말고, 먹이로 불러 모으지도 말아요. 서울의 여러 공원처럼 비둘기에게 먹이를 주면 과태료를 낼 수 있는 곳도 있어요. 떨어진 깃털이나 새똥, 죽은 새도 만지지 말고, 관찰 뒤에는 손을 씻어요.',
        '파란 색종이도 햇빛 아래에서 이리저리 기울이며 비교해요. 어느 쪽 색이 각도에 따라 더 많이 바뀌나요?'
      ],
      tip: [
        '모르포나비는 중남미에만 살아요. 우리나라 숲에서는 6~8월에 왕오색나비가 날아요. 수컷 날개는 어떤 각도에서만 보랏빛 파랑으로 번쩍이는데, 모르포와 비슷하게 비늘 줄에 비스듬히 쌓인 얇은 층이 만드는 색이에요.',
        '숲에 갈 때는 밝은 색 긴 옷을 입고, 어른과 함께 길로만 다녀요. 왕오색나비는 주로 높은 나무 위를 날지만 참나무 수액을 먹으러 내려오기도 해요. 그 수액에는 장수말벌도 모이니, 가까이 가지 말고 멀리서 눈으로만 봐요.'
      ],
      guides: [
        { title: '벌 쏘임과 뱀 물림 안전수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/312053/artclView.do' },
        { title: '참나무 수액에 모이는 곤충(한국조경수협회, 2006)', url: 'https://koreascience.or.kr/article/JAKO200662680181353.pdf' }
      ]
    },
    think: '모르포 비늘은 공기 자리에 알코올이 들어가면 색이 바뀌어요. 공기 대신 두 가지 플라스틱을 번갈아 쌓은 모르포텍스 실은 비에 젖으면 어떨까요? 물감 없이 구조로 낸 색이 꼭 필요한 곳은 어디일까요?'
  },
  /* ------------------------------------------------------------ 문어 */
  {
    id: 'octopus',
    status: 'ready',
    organism: '문어',
    sciName: 'Octopus vulgaris',
    group: '바다 생물',
    functions: ['grasp', 'attach'],
    way: {
      grasp: '어디서든 휘는 팔로 감싸고, 빨판으로 붙잡아요',
      attach: '접착제 없이, 빨판 속 압력을 낮춰 빨아 붙어요'
    },
    kin: [{ id: 'earthworm', why: '뼈 없는 몸의 마디를 굵게, 또 가늘게 바꾸며 흙 속을 나아가요' }],
    level: 'form',
    question: '문어는 어떻게 젖은 곳에서도 착 붙잡을까?',
    teaser: '빨판 속 볼록한 돌기가 마개처럼 좁은 목을 막아 낮은 압력을 가두는 것으로 보여요.',
    summary: {
      problem: '문어는 바닷속 바위에 몸을 붙이고, 게나 조개처럼 단단하고 미끄러운 먹이를 잡아야 해요. 물에 젖은 곳에서는 마른 곳에서 잘 통하는 [[반데르발스 힘]] 같은 힘이 크게 약해져요.',
      strategy: '홍합은 접착제를 내어 붙지만, 문어는 접착제 없이 팔에 늘어선 빨판으로 물을 가둔 채 안쪽 압력을 낮춰 빨아 붙어요. 뼈 없는 팔은 어디서든 휘어 물건을 감싸고, 빨판이 놓치지 않게 붙잡아요.',
      human: '문어 빨판 속 돌기를 본뜬 성균관대학교의 젖어도 붙는 패치, 문어 팔을 닮은 로봇 집게와 물속 장갑'
    },
    note: '“문어는 뇌가 9개”라는 말이 있지만, 뇌는 머리에 있는 하나예요. 1960년대에 센 값으로는 신경 세포 5억 개 남짓 가운데 3분의 2쯤이 팔에 있어서, 팔이 스스로 처리하는 일이 많을 뿐이에요.',
    noteMore: '2020년에 발표된 실험에서 문어는 한 팔로 배운 미로 풀기를 한 번도 안 쓴 팔로도 해냈고, 연구진은 배움이 머리의 뇌에서 일어난다고 보았어요. 빨판 속 돌기도 2013년에 처음 찾은 것이 아니에요. 1884년 논문에 이미 그려져 있었고, 2013년 연구는 그 크기를 재어 보고, 돌기가 무슨 일을 하는지 짐작했어요. 2015년에는 다른 문어 5종에서도 같은 돌기를 찾았어요.',
    observe: {
      text: '문어는 팔이 8개이고, 팔 안쪽에 둥근 빨판이 줄지어 있어요. 수족관 유리에 붙은 문어를 보면 빨판이 납작한 접시처럼 펴져 유리에 꼭 붙어 있어요. 뼈가 없는 팔은 아무 데서나 휘어져 돌이나 조개를 휘감아요.',
      photo: {
        src: 'assets/img/octopus-suckers-glass.jpg',
        size: [1280, 960],
        alt: '수족관 유리에 붙은 참문어 팔. 하얀 빨판이 납작하게 펴져 있어요',
        caption: '스페인 아쿠아리움 피니스테라에의 참문어예요. 유리에 붙은 빨판이 납작한 접시처럼 펴져 있어요.',
        credit: 'Fernando Losada Rodríguez', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Octopus_vulgaris.003_-_Aquarium_Finisterrae.JPG',
        want: '유리에 빨판을 붙인 참문어'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '팔까지 잰 길이 최대 약 1.3 m',
        text: '참문어는 팔 하나마다 안쪽에 빨판이 두 줄로 200개 넘게 늘어서 있어요. 팔에는 뼈 대신 여러 방향으로 엇갈린 근육이 빽빽해서, 어느 곳에서든 어느 방향으로든 휘어요. 코끼리 코와 사람의 혀도 이렇게 근육만으로 모양을 바꿔요.',
        photo: {
          src: 'assets/img/octopus-arms-malta.jpg',
          size: [1280, 960],
          alt: '바위틈의 참문어. 휘어진 팔 안쪽에 하얀 빨판이 두 줄로 늘어서 있어요',
          caption: '몰타 바닷속에서 찍은 참문어예요. 휘어진 팔 안쪽에 빨판이 두 줄로 늘어서 있어요.',
          credit: 'Victor Micallef', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Octopus_showing_off_its_tentacles.jpg',
          want: '바위를 감은 참문어 팔과 두 줄로 난 빨판'
        }
      },
      {
        label: '빨판을 반으로 자르면',
        scale: '빨판 지름 수 mm~수 cm',
        text: '빨판은 바위에 닿는 넓은 접시와 그 위의 둥근 방으로 되어 있고, 둘은 좁은 목으로 이어져요. 참문어 빨판은 방 천장에 볼록한 돌기가 있는데, 이 돌기가 방 안 빈 곳의 5분의 4 가까이를 채워요. 빨판 살은 해파리만큼 말랑해요.',
        photo: {
          src: 'assets/img/octopus-sucker-section.jpg',
          size: [997, 575],
          alt: '붉게 물들인 참문어 빨판 단면. 위쪽 둥근 방과 아래쪽 접시가 좁은 목으로 이어지고, 방 천장의 돌기에 검은 네모가 그려져 있어요',
          caption: '참문어 빨판의 한가운데를 지나도록 얇게 잘라 붉게 물들인 현미경 사진이에요. 위의 둥근 방(ACETABULUM)과 아래의 접시(INFUNDIBULUM)가 좁은 목으로 이어져요. 검은 네모 칸이 방 천장 가운데의 볼록한 돌기이고, 오른쪽(B)은 그 칸을 크게 키워 돌기 표면이 거칠거칠한 모습을 보여 줘요. 왼쪽 그림의 막대는 2.5 mm예요.',
          credit: 'Tramacere 외 5명 (2013), PLOS ONE 그림 2', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0065074',
          want: '현미경으로 본 빨판 단면'
        }
      },
      {
        label: '전자현미경으로',
        scale: '털 굵기 약 2 µm',
        text: '[[주사전자현미경]]으로 보면 돌기 표면을 길이 약 50 [[µm]], 굵기 약 2 µm인 털이 솔처럼 빽빽하게 덮고 있어요. 털끝은 더 가는 실처럼 갈라지고, 이런 털은 아래쪽 접시에는 없어요. 연구진은 이 털이 좁은 목을 물샐틈없이 막고 붙는 힘을 보탤 수 있다고 짐작해요.',
        photo: {
          src: 'assets/img/octopus-dome-hairs-sem.jpg',
          size: [722, 265],
          alt: '전자현미경으로 본 문어 빨판 돌기 표면의 가는 털. 오른쪽은 털을 더 크게 본 모습이에요',
          caption: '참문어 빨판 돌기의 표면을 주사전자현미경으로 봤어요. 왼쪽(e)은 실처럼 가는 털이 빽빽하게 엉킨 모습(막대 50 µm)이고, 오른쪽(f)은 왼쪽 흰 네모 칸을 크게 본 모습(막대 5 µm)이에요.',
          credit: 'Tramacere 외 3명 (2014), Beilstein Journal of Nanotechnology 그림 1 일부', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://doi.org/10.3762/bjnano.5.66',
          want: '전자현미경으로 본 빨판 돌기 위의 가는 털'
        }
      }
    ],
    how: {
      diagram: 'octopus',
      steps: [
        '빨판이 바위에 닿으면 아래쪽 접시가 표면을 따라 납작하게 펴지고, 말랑한 가장자리가 틈을 꼭 막아요. 이제 빨판 속에는 공기가 아니라 바닷물이 갇혀 있어요.',
        '위쪽 방 벽을 가로지르는 근육이 오므라들면 벽이 얇아지면서 방이 넓어지려고 해요. 갇힌 물은 잘 늘어나지 않으니, 대신 안쪽 압력이 바깥 바닷물보다 낮아지고 바깥 물이 빨판을 바위 쪽으로 꾹 눌러요.',
        '물은 서로 꼭 붙잡고 있어서 세게 당겨도 쉽게 끊어지지 않아요. 그래서 1991년에 발표된 실험에서는 물에 어느 정도 젖는 표면에 붙은 빨판 속 압력이 바깥보다 2기압 넘게 낮아지기도 했어요. 공기를 모두 뺀 진공보다도 낮은 값이에요. 물에 잘 젖지 않는 표면에서는 한 번도 진공보다 낮아지지 않았어요.',
        '살아 있는 참문어가 붙어 있을 때 초음파로 찍어 보니, 방 천장의 돌기가 좁은 목의 위쪽 벽에 닿아 있었어요. 연구진은 이렇게 목이 막히면 빨판 속 물이 위아래 두 칸으로 나뉘고, 바위에 닿은 아래 칸에 낮은 압력이 갇힌다고 보았어요.',
        '연구진은 목이 막힌 뒤에는 근육이 쉬어도 낮은 압력이 남아, 적은 힘으로 오래 붙어 있을 수 있다고 보았어요. 뗄 때는 둥글게 감싼 근육이 조여 위 칸의 압력을 높이고, 돌기를 떼어 내며 가장자리도 연다고 봐요. 빨판 벽 속 질긴 섬유가 용수철처럼 힘을 모아 두어 오래 붙어 있게 돕는다는 다른 가설도 있어요. 둘 다 아직 가설이고, 붙는 원리는 다 밝혀지지 않았어요.'
      ]
    },
    principle: '말랑한 가장자리로 틈을 막고 안쪽 압력을 낮춘 뒤 그 낮은 압력을 마개로 가두면, 힘을 계속 들이지 않고도 젖은 곳에 붙어 있을 수 있다.',
    human: [
      {
        name: '젖어도 붙는 문어 빨판 패치',
        text: '2017년 성균관대학교 방창현 교수 연구 팀이 문어 빨판 속 돌기를 본뜬 패치를 국제 학술지 「네이처」에 발표했어요. 지름 1 mm도 안 되는 작은 컵 수천 개마다 둥근 돌기를 넣었더니, 젖은 곳과 물속, 기름 속에서도 붙었다 떨어졌어요. 연구 팀은 1만 번 넘게 붙였다 떼어도 힘이 줄지 않았다고 발표했어요. 다른 연구자는 붙는 힘이 큰 흡착판과 비슷하거나 조금 약하지만, 아주 작거나 거친 곳에도 붙는 점이 다르다고 평가했어요. 이 패치는 아직 연구 단계이고, 문어 팔 모양 집게(2022년)와 심장 신호를 재는 피부 패치(2024년) 연구로 이어졌어요. 성균관대학교에서 시작한 창업 회사 미메틱스는 학교에서 이 기술을 넘겨받아 화장품에 쓰고 있다고 발표했어요. 화장품 회사 LG생활건강은 미메틱스와 손잡고, 문어 빨판을 본뜬 피부 패치를 2025년 4월에 처음 팔기 시작했다고 밝혔어요. 하지만 이것은 회사들의 설명이고, 효과를 따로 확인한 자료는 찾지 못했어요.',
        photo: {
          src: 'assets/img/octopus-arm-gripper.jpg',
          size: [1275, 344],
          alt: '파란 문어 팔 모양 로봇 집게가 노란 돼지 저금통에 다가가 감싸 들고 옮긴 뒤 놓는 사진 네 장',
          caption: '같은 연구 팀이 2022년에 만든 문어 팔 모양 집게예요. 인공 빨판 세 개를 단 말랑한 팔이, 겉에 물기를 묻힌 돼지 저금통에 다가가(Approach) 휘어 감싸 붙고(Actuation), 옮긴 뒤(Transferring) 놓아요(Release). 2017년 패치와는 다른 후속 연구예요.',
          credit: 'Hwang 외 4명 (2022), Advanced Science 그림 7c', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202202978',
          want: '문어 빨판을 본뜬 로봇 집게'
        }
      },
      {
        name: '옥토퍼스그리퍼',
        text: '독일 회사 페스토(Festo)가 2017년에 공개한 로봇 집게예요. 길이 약 22 cm의 말랑한 실리콘 팔에 압축 공기를 넣으면 안쪽으로 휘며 물건을 감싸요. 팔 안쪽에는 빨판이 두 줄로 붙어 있는데, 끝의 작은 빨판은 그냥 눌려 붙고 큰 빨판은 공기를 빨아들여 물건을 꽉 잡아요. 중국 베이징항공항천대학교 대학원생도 함께 발명했고, 지금은 ‘텐터클그리퍼’라는 이름으로 회사의 생체모방 연구 프로젝트에 소개돼 있어요. 사람 곁에서 안전하게 일하는 [[소프트 로봇]]을 시험하려고 만든 시제품이고, 판매하는 제품은 아니에요.'
      },
      {
        name: '물속 장갑 옥타글러브',
        text: '2022년 미국 버지니아 공대 마이클 바틀릿 교수 연구 팀이 물속에서 쓰는 장갑을 만들었어요. 손가락마다 말랑한 실리콘 기둥 끝에 얇은 막을 씌운 인공 빨판과, 빛으로 거리를 재는 작은 센서가 하나씩 달려 있어요. 센서가 물건을 알아채면 막이 안쪽으로 당겨지며 빨아들이는 힘이 켜져요. 연구 팀은 켰을 때 붙는 힘이 껐을 때보다 450배 넘게 세고, 0.05초 안에 물건을 놓을 수 있었다고 발표했어요. 잠수부의 구조 작업 등을 돕는 것이 목표지만, 아직 연구실에서 만든 시제품이에요. 연구 팀은 2024년에 켰을 때 붙는 힘이 껐을 때보다 약 1,000배 센 새 인공 빨판을 발표했고, 이것으로 장갑을 더 좋게 만들고 싶다고 했어요. 하지만 제품이 나왔다는 소식은 아직 찾지 못했어요.',
        photo: {
          src: 'assets/img/octa-glove-plate.jpg',
          size: [799, 882],
          alt: '물이 담긴 수조 속에서 검은 장갑을 낀 손이 빨간 플라스틱 접시를 붙여 들고 있어요',
          caption: '물속에서 옥타글러브를 낀 손이 빨간 플라스틱 접시를 붙여 든 모습이에요. 손가락의 센서가 물건을 알아채면 인공 빨판이 켜져요. 왼쪽 아래 막대는 5 cm예요.',
          credit: 'Frey 외 7명 (2022), Science Advances 그림 5G', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1126/sciadv.abq1905',
          want: '물속에서 물건을 잡는 옥타글러브'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '빨판의 접시, 방, 돌기가 저마다 맡은 일이 있어요. 연구진은 돌기가 목을 막으면 근육 대신 생김새가 낮은 압력을 지켜 준다고 보고 있어요. 뼈 없는 팔은 물건 모양에 맞춰 휘어 감싸요.' },
        { id: 'energy', note: '돌기가 좁은 목을 막으면 근육이 쉬어도 붙어 있을 수 있다는 가설이 있어요. 연구진은 목의 크기를 어림잡아 계산해, 빨아들이는 데 드는 힘이 12분의 1까지 줄 수 있다고 보았어요. 실제로 재어 본 값은 아니에요.' },
        { id: 'curbs', note: '빨판은 닿는 것에는 거의 다 붙으려 해요. 그런데 잘린 팔로 한 실험에서 빨판은 문어 피부에만은 붙지 않았어요. 피부에 있는 물질이 붙는 반응을 막았기 때문이에요. 연구진은 이 덕분에 팔끼리 엉겨 붙지 않는다고 보았어요. 스스로 브레이크를 거는 셈이에요.' }
      ],
      ethos: '같은 ‘붙기’라도 게코도마뱀은 마른 곳에서 발바닥의 [[강모]]를, 홍합은 물속에서 굳는 단백질 접착제를, 문어는 물을 가둔 낮은 압력을 써요. 문어에게서는 접착제 없이 말랑한 몸과 생김새로 젖은 곳에 붙었다 떨어지는 방법을 배울 수 있어요. 다만 빨판이 오래 붙어 있는 원리는 아직 가설이 많아요. 사람이 만든 패치와 집게도 대부분 연구실 단계예요. 문어 빨판을 본떴다는 화장품 패치는 나왔지만, 그 효과는 아직 회사들의 설명뿐이에요.'
    },
    papers: ['octopus-sucker-adhesion', 'octopus-wet-patch'],
    sourcesNote: '빨판 속 돌기를 자세히 들여다본 2013년 연구는 이탈리아 바다(지중해)의 참문어로 했어요. 우리 바다의 참문어는 요즘 아주 가까운 다른 종(Octopus sinensis)으로 따로 보기도 하는데, 그 빨판을 같은 방법으로 살펴본 연구는 찾지 못했어요. 미메틱스와 LG생활건강 이야기는 두 회사의 발표와 그것을 옮긴 기사에서 왔어요. 그중 몇몇 기사는 미메틱스와 함께한 2025년 연구가 「네이처」에 실렸다고 적었지만, 실제로는 다른 학술지에 실렸어요.',
    people: [],
    outside: {
      title: '흡착판으로 빨판 흉내 내기',
      steps: [
        '욕실용 고무 흡착판을 매끈한 타일, 거친 벽, 나무판에 차례로 눌러 붙이고 살살 당겨 봐요. 어디에서 가장 잘 버티나요?',
        '흡착판 가장자리에 물을 조금 묻혀 다시 붙여 봐요. 마른 때와 젖은 때, 어느 쪽이 더 오래 붙어 있나요?',
        '붙인 흡착판의 가장자리를 손톱으로 살짝 들어 틈을 만들어 봐요. 틈이 생기면 왜 바로 떨어지는지, 문어 빨판의 말랑한 가장자리가 하는 일과 비교해 봐요.'
      ],
      tip: [
        '수족관이나 수산시장 수조에서 유리에 붙은 문어를 찾아보면 납작하게 펴진 빨판을 볼 수 있어요.',
        '바닷가 바위틈에서 만난 작은 문어는 무늬가 없어 보여도 절대 만지지 마세요. 복어와 같은 독을 가진 파란선문어(흔히 ‘파란고리문어’라고도 불러요)가 제주와 울산~여수 바닷가에서 발견되고 있어요. 이 문어는 평소에는 갈색으로 숨어 있다가, 놀라면 파란 무늬를 번쩍 드러내요. 보면 바로 어른에게 알려요. 물렸다면 아프지 않아도 곧바로 119에 전화해요.'
      ],
      guides: [
        { title: '파란고리문어류 물림 사고(국립수산과학원)', url: 'https://www.nifs.go.kr/news/actionNewsView.do?MENU_ID=M0000307&NEWS_SEQ=2058&NEWS_D_DATE_BEGIN=2010-01-01&NEWS_D_DATE_END=2024-01-12&PARENT_NEWS_HG_CODE=&NEWS_D_SUBJECT=&selectPage=149' },
        { title: '바다 생물에게 물리거나 쏘였을 때(호주 정부 건강 누리집, 영어)', url: 'https://www.healthdirect.gov.au/sea-creature-stings' }
      ]
    },
    think: '문어 빨판은 붙잡는 동시에 닿은 것의 맛과 촉감까지 느껴요. 로봇 손의 빨판도 느끼면서 잡을 수 있다면, 어디에 쓰면 좋을까요?'
  },
  /* ------------------------------------------------------------ 거미줄 */
  {
    id: 'spider-silk',
    status: 'ready',
    organism: '거미줄',
    sciName: 'Araneae',
    group: '동물',
    functions: ['light-strong', 'tough'],
    way: {
      'light-strong': '단단한 조각과 늘어나는 사슬을 한 실에 섞어요',
      tough: '너무 센 힘이 걸려도 몇 가닥만 끊어지고, 그물 전체는 버텨요'
    },
    kin: [{ id: 'wasp-nest', why: '실을 뽑는 대신, 나무를 씹어 만든 종이로 집을 지어요' }],
    level: 'process',
    question: '거미줄은 어떻게 가늘고 가벼운데도 그렇게 질길까?',
    teaser: '물에 녹인 단백질을 당겨 뽑아서, 단단한 조각과 잘 늘어나는 사슬이 섞인 질긴 실을 만들어요.',
    summary: {
      problem: '거미는 날아드는 곤충을 붙잡고, 높은 곳에서 떨어질 때 몸을 매달 실이 필요해요. 그런데 거미는 실을 몸속에서 조금씩밖에 만들 수 없어요. 가늘고 가벼워도 쉽게 끊어지지 않는 실이어야 해요.',
      strategy: '뱃속에서 물에 진하게 녹인 단백질을 가는 관으로 보내며 산성으로 바꾸고, 당겨서 실로 굳혀요. 실 속에는 단단한 조각과 잘 늘어나는 사슬이 섞여 있어, 가늘고 가벼운 실인데도 질겨요. 쓰임에 맞게 여러 가지 실을 만들고, 낡은 그물을 먹어서 다시 쓰는 거미도 많아요.',
      human: '미생물이 만든 거미줄 단백질(또는 거기서 출발해 새로 설계한 단백질)로 뽑은 실, 그 실을 쓴 옷과 시곗줄, 운동화 시제품'
    },
    note: '“거미줄은 강철보다 5배 강하다”는 말은 같은 무게끼리 견준 이야기예요. 같은 굵기로 견주면 거미의 [[드래그라인]]은 아주 센 강철(고강도 강철)보다 조금 약하고, [[케블라]]보다도 약해요. 대신 끊어지기 전까지 충격을 받아 내는 [[질김]]은 이런 재료들보다 몇 배나 커요.',
    noteMore: '어떤 보도자료에는 ‘강철보다 30배 강하다’는 말까지 나오지만, 실제로 잰 값으로는 같은 무게끼리 견줘도 아주 센 강철의 4~5배쯤이에요. ‘거미줄이 자연에서 가장 센 재료’라는 말도 조심해야 해요. 2015년에는 삿갓조개 이빨의 아주 작은 조각을 잰 연구진이, 그 세기가 거미줄보다 크다고 발표했어요. 거미줄끼리도 차이가 커요. 2010년에는 마다가스카르의 다윈나무껍질거미 실이 ‘가장 질긴 생물 재료’로 발표됐어요. 2019년에는 그만큼 질긴 주머니나방 애벌레(도롱이벌레)의 실도 보고됐어요.',
    observe: {
      text: '늦여름과 가을 아침이면 풀숲이나 나무 사이에 이슬 맺힌 둥근 거미줄이 반짝여요. 거미는 배 끝에서 실을 뽑으며 매달려 내려오기도 해요. 바람이 불거나 곤충이 날아와 부딪혀도, 그 가는 실은 출렁이며 버텨요. 실 몇 가닥이 끊어져 구멍이 나도, 그물은 그대로 걸려 있을 때가 많아요.',
      photo: {
        src: 'assets/img/spider-web-fog.jpg',
        size: [1280, 854],
        alt: '안개 방울이 구슬처럼 맺힌 둥근 거미줄 한가운데에 주황빛 거미가 앉아 있어요',
        caption: '미국 샌프란시스코에서 가을에 찍은 왕거미 무리의 거미(Araneus trifolium)와 그 그물이에요. 안개가 실에 맺혀 방울방울 반짝여요. 우리나라의 산왕거미와 같은 속이에요.',
        credit: 'Brocken Inaglory', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Spider_web_with_fog_droplets.jpg',
        want: '이슬 맺힌 둥근 거미줄과 가운데의 거미'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '그물 전체',
        text: '둥근 그물에는 바깥 틀, 가운데서 사방으로 뻗은 바큇살 실, 빙글빙글 도는 나선 실이 있어요. 틀과 바큇살은 거미가 걸어 다닐 때 대개 뒤에 풀어 놓는 [[드래그라인]]과 같은 실이라 끈적이지 않고 단단해요. 곤충을 붙잡는 나선 실만 끈적이고, 고무줄처럼 잘 늘어나요.',
        photo: {
          src: 'assets/img/orb-web-whole.jpg',
          size: [1280, 958],
          alt: '어두운 배경에 하얗게 드러난 둥근 거미줄. 바깥 틀, 가운데에서 뻗은 바큇살 실, 빙글빙글 도는 나선 실이 보여요',
          caption: '왕거미 무리(Araneus)의 거미가 친 둥근 그물이에요. 바깥 틀과, 가운데에서 사방으로 뻗은 바큇살 실, 그 위를 빙글빙글 도는 나선 실이 잘 보여요. 배경이 어두워서 실이 하얗게 도드라져 보여요.',
          credit: 'Chen-Pan Liao', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Typical-orb-web-photo.jpg',
          want: '바큇살 실과 나선 실이 보이는 둥근 그물 전체'
        }
      },
      {
        label: '현미경으로',
        scale: '실 한 가닥, 굵기 약 3.5 µm',
        text: '현미경으로 보면 바큇살 실은 매끈하고, 나선 실에는 작은 접착제 방울이 구슬처럼 줄지어 붙어 있어요. 호랑거미 무리의 한 종(Argiope argentata)에서 잰 드래그라인 실 한 가닥의 굵기는 약 3.5 µm로, 머리카락보다 훨씬 가늘어요. 둥근 그물을 치는 거미의 암컷은 몸속 서로 다른 [[실샘]]에서 7가지까지 실을 만들어 쓰임에 따라 나눠 써요.',
        photo: {
          src: 'assets/img/spider-silk-threads-micro.jpg',
          size: [996, 506],
          alt: '현미경으로 본 거미줄 두 가닥. 위는 굵고 매끈한 실, 아래는 가는 실에 둥근 접착제 방울이 줄지어 달려 있어요',
          caption: '마다가스카르의 다윈나무껍질거미(Caerostris darwini) 실을 현미경으로 찍었어요. 위(A)는 매끈한 바큇살 실, 아래(B)는 나선 실에 접착제 방울이 구슬처럼 줄지어 붙은 모습이에요. 막대는 둘 다 10 µm예요. 글에 나온 호랑거미 무리와 다른 종이라 실 굵기도 달라요.',
          credit: 'Agnarsson 외 2명 (2010), PLOS ONE 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0011234',
          want: '현미경으로 본 매끈한 바큇살 실과 접착제 방울이 달린 나선 실'
        }
      },
      {
        label: '분자 수준으로',
        scale: '단백질 사슬, 수 nm',
        text: '거미의 실은 아주 긴 단백질 사슬로 이루어져 있어요. 사슬 곳곳에 몇 [[nm]] 크기의 단단한 [[결정]] 조각이 생겨 사슬끼리 묶어 줘요. 그 사이 느슨한 부분은 용수철처럼 늘어나서, 실이 세면서도 잘 늘어나요.',
        photo: {
          src: 'assets/img/spider-silk-xray.jpg',
          size: [416, 402],
          alt: '검푸른 바탕 위아래에 밝은 점 무리가 맺힌 엑스선 무늬. 흰 점선, 210과 020이라는 숫자, 흰 양쪽 화살표가 그려져 있어요',
          caption: '무당거미와 같은 속(Trichonephila)인 거미의 드래그라인 실 한 가닥에 아주 가는 엑스선을 쬐어 찍은 무늬예요. 실 속에 단백질 사슬이 차곡차곡 줄지어 굳은 작은 결정이 있으면, 엑스선이 정해진 방향으로 꺾여 밝은 점이 생겨요. 흰 점선과 숫자(210, 020)는 저자가 그 밝은 점 자리를 표시한 것이고, 흰 화살표는 실의 길이 방향이에요. 가로세로로 지나는 검은 줄은 엑스선을 받는 판 사이의 틈이라 무늬와 상관없어요. 색은 엑스선이 많이 닿은 곳일수록 밝게 보이도록 컴퓨터로 입힌 거예요.',
          credit: 'Peter 외 12명 (2026), Communications Materials 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s43246-026-01271-1',
          want: '거미줄 한 가닥 속 결정을 보여 주는 엑스선 무늬'
        }
      }
    ],
    how: {
      diagram: 'spidersilk',
      steps: [
        '거미 뱃속의 [[실샘]]에는 실의 재료인 단백질이 물에 아주 진하게 녹아 있어요. 거미는 이 걸쭉한 액체를 실을 뽑기 전까지 엉기지 않게 담아 둬요.',
        '액체는 점점 가늘어지는 관을 지나면서 산성으로 바뀌어요. 무당거미와 같은 무리인 아메리카의 거미(Trichonephila clavipes)에서는 [[pH]]가 실샘 안쪽의 7.6에서 관 중간의 5.7까지 떨어졌어요. 그러면 단백질의 한쪽 끝은 서로 맞잡고, 다른 쪽 끝은 풀리면서 굳기 시작해요.',
        '거미가 다리로 실을 당기거나 실에 매달려 떨어지면, 관 속 단백질이 당겨지며 한 방향으로 늘어서고 단단한 결정 조각을 이뤄요. 관의 벽은 액체에서 물을 빨아들이는 것으로 보여요. 액체는 1초도 안 되는 사이에 실로 굳어요. 이 모든 일이 상온에서, 높은 열이나 독한 약품 없이 일어나요.',
        '이렇게 만든 실은 처음엔 뻣뻣하게 버티다가, 더 세게 당기면 길게 늘어나요. 곤충이 날아와 부딪히면 단단한 바큇살 실이 그 충격을 대부분 받아 내요. 너무 센 힘이 걸려도 그 자리의 실 몇 가닥만 끊어지고, 그물 전체는 버텨요.'
      ]
    },
    principle: '물에 녹인 단백질을 점점 좁아지는 관에서 산성으로 바꾸며 당겨 뽑으면, 높은 열이나 독한 약품 없이도 단단한 조각과 늘어나는 사슬이 섞인 가볍고 질긴 실을 만들 수 있다.',
    human: [
      {
        name: '대장균이 만든 거미줄 단백질 실',
        text: '거미는 서로 공격해서 누에처럼 한데 모아 기르기 어려워요. 실을 모으기도 아주 힘들어요. 2012년 영국 빅토리아 앤드 앨버트 박물관에 전시된 금빛 거미줄 숄과 망토는, 마다가스카르에서 100만 마리가 넘는 암컷 무당거미 무리에게서 모은 실로 짰어요. 그래서 과학자들은 거미 대신 미생물 같은 다른 생물에게 거미줄 단백질을 만들게 하는 길을 찾아 왔어요. KAIST(한국과학기술원) 이상엽 교수 연구 팀은 2010년, 대장균의 유전자를 고쳐 거미가 몸을 매다는 실인 [[드래그라인]]의 단백질을 거미가 만드는 것만큼 길게 만들게 했어요. 이 단백질로 뽑은 실은 같은 굵기로 치면 진짜 거미줄이 버티는 힘의 약 40~70%를 버텼어요. 연구 팀은 그때까지 사람이 만든 거미줄 실 가운데 가장 센 기록이라고 밝혔어요. 다만 대장균을 키운 물 1 L에서 얻은 단백질은 약 1.2 g이었어요. 또 거미와 달리, 단백질을 독한 화학 약품에 녹여서 실로 뽑았어요. 연구실에서 한 실험이에요.',
        photo: {
          src: 'assets/img/spider-silk-protein-fiber.jpg',
          size: [1280, 515],
          alt: '사진 세 장: 붉은 배양액이 든 큰 유리통, 하얀 솜 같은 단백질 덩어리, 약품 속에서 당겨 뽑은 가는 실',
          caption: '일본 이화학연구소(RIKEN) 연구 팀이 2020년에 한 비슷한 실험이에요. 대장균 대신 바다에 사는 광합성 세균을 9 L 통에서 길러 거미줄 단백질을 만들고(a), 걸러 내 얼려 말린 단백질을 모은 뒤(b), 약품에 녹여 핀셋으로 당겨 실을 뽑았어요(c). c 위쪽은 논문 저자가 그린 설명 그림이에요. b의 막대는 5 mm, c의 막대는 10 mm예요.',
          credit: 'Foong 외 5명 (2020), Communications Biology 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Large-scale_production_and_fiber_extrusion_of_MaSp1-(6-mer)_artificial_spidroin_A.jpg',
          want: '미생물로 만든 거미줄 단백질 실'
        }
      },
      {
        name: '스파이버와 노스페이스 ‘문 파카’',
        text: '일본 회사 스파이버(Spiber)는 2007년부터 미생물에게 거미줄 단백질을 만들게 해서 실을 뽑으려 했어요. 2015년에는 일본 의류 회사 골드윈과 함께 금빛 노스페이스 ‘문 파카’ 시제품을 선보였어요. 그런데 이 첫 소재는 진짜 거미줄처럼 물에 젖으면 크게 줄어들어서, 단백질 설계를 다시 했어요. 그렇게 만든 ‘브루드 프로틴(Brewed Protein)’은 이제 거미줄 단백질 그대로가 아니에요. 거미줄과 양털, 캐시미어 같은 자연의 단백질 재료를 연구해 새로 설계한 단백질이에요. 이 소재를 겉감에 쓴 문 파카는 2019년 12월에 50벌만 추첨으로 팔렸고, 브루드 프로틴은 2026년에도 여러 브랜드의 옷에 쓰여 팔리고 있어요. 하지만 일본의 신용조사 회사 도쿄상공리서치에 따르면, 미국 공장 등에 큰돈을 쓴 스파이버는 2025년 말 갚을 돈이 가진 재산보다 약 280억 엔 많았어요. 그래서 2026년 3월 말, 미국 사업을 뺀 사업을 새 회사에 넘겼어요. 새 회사가 스파이버라는 이름을 이어받아, 4월부터 새 경영진과 함께 다시 출발했어요.'
      },
      {
        name: '암실크(AMSilk)의 단백질 실',
        text: '독일 회사 암실크(AMSilk)는 2008년 뮌헨 공과대학의 연구에서 출발했어요. 유럽에 사는 거미의 유전자를 넣은 대장균으로, 거미줄 단백질을 본뜬 단백질을 만들어요. 2016년 아디다스가 이 실로 윗부분을 짠 운동화를 선보였지만, 시제품이었어요. 2019년에는 이 실을 다른 합성 섬유와 섞은 오메가 시곗줄이 팔렸어요. 2026년 1월에는 발렌시아가가 봄 컬렉션의 흰 셔츠와 검은 셔츠 원피스, 이렇게 2가지 옷에 이 회사의 단백질 실을 써서 몇몇 매장과 온라인에서 팔기 시작했어요. 두 옷이 이 실로만 짠 것인지는 밝히지 않았어요. 그런데 암실크는 계획한 투자를 받지 못해, 빚을 갚기 어려운 회사가 밟는 도산 절차를 법원에 신청했어요. 2026년 11월 27일 법원이 임시 관리인을 정했고, 12월 초에는 일을 이어 가면서 새 투자자를 찾고 있었어요. 한편 미국 회사 볼트 스레즈(Bolt Threads)는 2017년 효모(이스트)로 만든 비슷한 단백질 실로 넥타이 50개를 팔았지만, 지금 회사 누리집에는 더는 운영하지 않는다고 적혀 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '거미는 상온에서 물에 녹인 재료로, 아주 작은 힘만 들여 실을 뽑아요. 재닌 베니어스는 이 모습을, 케블라처럼 석유 원료를 가열하고 압력을 걸어 섬유를 뽑는 사람의 방식과 견주었어요.' },
        { id: 'form', note: '그물의 틀과 바큇살에는 세고 단단한 실을, 곤충을 붙잡는 나선에는 잘 늘어나고 끈적한 실을 써요. 비슷한 단백질로 쓰임에 딱 맞는 여러 가지 실을 만들어요.' },
        { id: 'recycle', note: '많은 둥근 그물 거미는 낡은 그물을 먹고 그 재료를 새 실에 다시 써요. 다만 얼마나 다시 쓰는지는 연구마다 크게 달라요. 많아야 30% 남짓이었다는 연구도 있고, 90%가 넘었다는 연구도 있어요.' }
      ],
      ethos: '거미는 상온에서, 물에 녹인 단백질로 가볍고 질긴 실을 뽑아요. 튼튼한 재료를 만들려면 높은 열과 독한 약품이 꼭 필요하다는 생각을 다시 보게 해 줘요. 그런데 사람이 지금까지 주로 본뜬 것은 거미줄 단백질의 설계도예요. KAIST 연구 팀도 실을 뽑을 때는 독한 약품을 썼어요. 2017년에는 스웨덴 연구 팀이 거미처럼 독한 약품 없이 실을 뽑는 장치를 실험실에서 선보였어요. 물에 녹인 단백질을 가는 관으로 밀어내 산성인 물에 닿게 하는 방식이에요. 다만 이렇게 뽑은 실은 [[질김]]이 진짜 거미줄만큼 된 것도 있지만, 세기는 대개 진짜의 4분의 1을 넘기 어려워요. 2026년에는 3분의 1을 넘는 실도 발표됐어요. 지금 팔리는 제품의 실이 이런 방법으로 만들어지는지는 공개된 자료로는 알 수 없어요. 재료뿐 아니라 만드는 방법까지 자연에게 배우는 일이 아직 남아 있어요.'
    },
    papers: ['darwin-bark-spider-silk', 'spider-silk-ph-switch', 'spider-silk-ecoli', 'spider-silk-review'],
    sourcesNote: '‘30배’라는 말은 유럽특허청(EPO)의 2018년 보도자료에 나와요. 강철, 케블라와 견준 값은 위의 2008년 글의 표로 셈했어요. 삿갓조개는 Barber 외 2명(2015), 도롱이벌레는 Yoshioka 외 4명(2019), 실 굵기는 Schaber 외 2명(2023), 그물을 다시 쓰는 양은 Townley와 Tillinghast(1988), 일곱 가지 실과 ‘4분의 1’은 Schmuck 외 3명(2024), 2026년의 실은 Li 외 10명의 논문에 나와요. 몇 가닥만 끊어진다는 말은 MIT의 2012년 소식, 스웨덴의 장치는 Andersson 외 12명(2017)의 논문 요약에서 봤어요. 회사 이야기는 회사 발표와 2026년 기사, 베니어스의 말은 와튼스쿨의 2000년 글을 봤어요.',
    people: ['freiotto', 'benyus', 'reaumur'],
    outside: {
      title: '이슬 맺힌 아침, 둥근 거미줄 살펴보기',
      steps: [
        '맑은 가을 아침, 긴소매 옷과 긴바지를 입고 어른과 함께 공원이나 숲 가장자리의 길가에서 둥근 거미줄을 찾아요. 해가 거미줄 뒤쪽에서 비스듬히 비치는 자리에 서서, 뒤 배경이 어두운 그물을 보면 실이 잘 보여요. 해를 똑바로 보지는 마세요. 이슬이 없으면 분무기로 물을 살짝 뿌려 봐요.',
        '가운데서 뻗은 바큇살 실과 빙글빙글 도는 나선 실을 찾아 그림으로 그려요.',
        '물기가 마른 뒤에는 해를 옆이나 등 뒤에 두고, 돋보기(10배 확대경이면 더 좋아요)로 두 실을 견줘 봐요. 돋보기로 해를 보거나 햇빛을 한 점에 모으지 마세요. 눈을 다치거나 불이 날 수 있어요. 휴대폰 카메라로 가까이 찍어서 크게 키워 봐도 돼요. 돋보기나 휴대폰이 그물에 닿지 않게 해요. 작은 접착제 방울이 구슬처럼 줄지어 달린 실은 나선 실뿐이에요.',
        '며칠 동안 같은 그물을 찾아가, 그물이 그대로인지, 구멍을 고쳤는지, 새로 쳤는지 기록해요.'
      ],
      tip: [
        '우리나라에서는 9~10월에 노란빛 실로 큰 그물을 치는 무당거미를 공원과 숲 가장자리에서 쉽게 볼 수 있어요. 무당거미는 사람을 거의 물지 않고 물려도 증상이 가볍지만, 손으로 잡지 말고 그물도 망가뜨리지 않게 눈으로만 관찰해요.',
        '가을에는 풀숲의 진드기가 옮기는 쯔쯔가무시증 같은 병에 걸리는 사람이 많아요. 발목보다 높은 풀숲에는 들어가지 말고, 집에 오면 옷을 털어 빨고 몸을 씻어요. 두 주 안에 열이 나거나 발진이 생기면 바로 병원에 가서, 풀숲 근처에 다녀왔다고 말해요.'
      ],
      guides: [
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' },
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' }
      ]
    },
    think: '많은 거미가 낡은 그물을 먹어서 그 재료를 새 실에 다시 써요. 우리가 입는 옷의 실도 다 쓴 뒤 다시 새 실이 되게 하려면 무엇이 바뀌어야 할까요?'
  },
  /* ------------------------------------------------------------ 빅토리아수련 */
  {
    id: 'victoria',
    status: 'ready',
    organism: '빅토리아수련',
    sciName: 'Victoria',
    group: '식물',
    functions: ['light-strong'],
    way: { 'light-strong': '얇은 잎 아래를 잎맥 뼈대로 받쳐요' },
    kin: [{ id: 'leaf', why: '햇빛의 에너지를 붙잡아 양분으로 바꿔요' }],
    level: 'form',
    question: '빅토리아수련은 어떻게 얇은 잎을 쟁반처럼 크게 펼칠까?',
    teaser: '얇은 잎 아래에 가운데는 깊고 가장자리는 얕은 잎맥을 받쳐, 적은 재료로 큰 잎을 펴요.',
    summary: {
      problem: '물에 사는 수련은 잎을 물 위에 넓게 펼쳐야 햇빛을 많이 받아요. 아마존 둘레의 빅토리아수련은 철 따라 물이 찼다 빠지는 곳에서 6개월도 못 살 때가 있어서, 빨리 커야 해요. 그런데 잎을 크게 만들수록 재료가 많이 들고, 얇게 만들면 쉽게 휘고 접혀요.',
      strategy: '잎의 판은 두께 약 1 mm로 얇게 두고, 재료를 잎 뒷면의 [[잎맥]]으로 모아요. 잎자루가 붙은 가운데에서 굵은 잎맥 여러 개가 뻗으며 갈라지고, 그 높이는 가장자리로 갈수록 낮아져요. 가는 잎맥이 그 사이를 가로질러 그물을 만들고, 물의 [[부력]]이 아래에서 함께 받쳐 줘요.',
      human: '수정궁(직접 본보기는 수련 온실), 잎맥을 본뜬 3D 프린팅 판 실험, 떠 있는 풍력 발전기 받침 계산'
    },
    note: '“수정궁은 빅토리아수련 잎을 본떠 지었다”는 이야기는 아주 유명해요. 하지만 수정궁의 직접 본보기는 잎이 아니라, 설계자 조지프 팩스턴(Joseph Paxton)이 수련을 위해 지은 온실이었어요.',
    noteMore: '잎을 본떠 지었다는 이야기는 이 페이지가 바탕으로 삼은 2022년 논문의 머리말에도 나와요. 하지만 팩스턴이 1850년 8월에 쓴 수련 온실 설명에는 잎 이야기가 없어요. 그가 잎의 구조를 빌려 건물에 썼다고 말한 것은 설계가 받아들여진 뒤였다고 전해져요. 잎 위에 어린아이를 올린 그림이나 사진도 유명한데, 잎 혼자 버티는 것이 아니라 물의 [[부력]]이 함께 받쳐 주는 거예요.',
    observe: {
      text: '남아메리카 아마존강 둘레의 물가에는 지름이 1 m를 훌쩍 넘는 둥근 잎이 물 위를 빽빽하게 덮어요. 잎마다 가장자리가 위로 꺾여 올라가 커다란 쟁반처럼 보여요. 이렇게 넓은 잎인데도 접히거나 우그러지지 않고 평평하게 펴져 있어요. 잎 위를 물새가 걸어 다니기도 해요.',
      photo: {
        src: 'assets/img/victoria-pads-manaus.jpg',
        size: [1280, 960],
        alt: '물 위를 빽빽하게 덮은 커다란 둥근 잎들. 잎 가장자리가 붉은빛 테두리처럼 위로 꺾여 있고, 사이사이 둥근 꽃봉오리가 보이며, 뒤로 풀숲과 숲이 있어요',
        caption: '브라질 마나우스 근처 아마존 물가의 아마존빅토리아수련(Victoria amazonica)이에요. 둥근 잎마다 가장자리가 붉은 테두리처럼 위로 꺾여 있고, 잎 사이로 꽃봉오리가 올라와 있어요.',
        credit: 'Richard N Horne', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Victoria_Amazonia_-_Giant_water_lilies_in_the_Amazon_basin_near_Manaus,_Brazil.jpg',
        want: '야생의 물 위에 떠 있는 빅토리아수련 잎 여러 장'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '잎 한 장, 지름 최대 3 m 남짓',
        text: '빅토리아수련의 잎은 [[잎자루]]가 잎 한가운데 뒷면에 붙은 둥근 쟁반 모양이에요. 가장자리는 위로 꺾여 테두리를 이루는데, 크루지아나빅토리아수련은 테두리가 특히 높아서 잎 길이의 8~10%쯤 돼요. 테두리에는 서로 마주 보는 두 곳에 갈라진 틈이 있고, 판에는 아주 작은 구멍이 많이 뚫려 있어요. 2022년 연구진은 이 틈과 구멍이 빗물을 빼내는 길이라고 설명했어요. 이렇게 큰 잎인데도 판 자체의 두께는 약 1 mm밖에 안 돼요. ‘가장 큰 잎’은 종마다 달라요. 2022년에 새 종으로 발표된 빅토리아 볼리비아나(Victoria boliviana)는 잎이 3.2 m까지 자라요. 아마존빅토리아수련은 2.3 m, 크루지아나빅토리아수련은 2.4 m까지예요.',
        photo: {
          src: 'assets/img/victoria-cruziana-rims.jpg',
          size: [1280, 877],
          alt: '연못에 뜬 커다란 둥근 잎 세 장. 잎 가장자리가 높은 벽처럼 위로 꺾여 올라가 있어요',
          caption: '식물원 온실 연못에 뜬 크루지아나빅토리아수련(Victoria cruziana) 잎이에요. 이 종은 잎 가장자리가 특히 높게 꺾여 올라가요. 테두리가 갈라진 곳도 보여요.',
          credit: 'W. Bulach', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:00_3204_Santa-Cruz-Riesenseerose_(Victoria_cruziana).jpg',
          want: '가장자리가 위로 꺾인 잎 한 장과 테두리의 틈'
        }
      },
      {
        label: '잎을 뒤집으면',
        scale: '잎맥 그물, 잎맥 사이 약 4 cm',
        text: '잎을 뒤집으면 잎자루가 붙은 한가운데에서 굵은 [[잎맥]]이 바큇살처럼 뻗어 나가요. 2022년 연구진이 잰 크루지아나빅토리아수련은 굵은 잎맥이 8개였어요. 잎맥은 가장자리로 가면서 둘이나 셋으로 갈라지기를 되풀이해요. 그 사이를 가는 잎맥이 가로질러 이어서 그물을 만드는데, 나란히 뻗은 잎맥 사이의 간격은 잎 가운데든 가장자리든 약 4 cm로 거의 같아요. 잎맥과 잎자루에는 날카로운 가시가 빽빽해서, 잎을 뜯어 먹는 동물을 막아 주는 것으로 보여요.',
        photo: {
          src: 'assets/img/victoria-leaf-underside.jpg',
          size: [1280, 848],
          alt: '뒤집어 놓은 잎의 뒷면. 한가운데에서 연두색 굵은 잎맥이 사방으로 뻗어 갈라지고, 그 사이를 가는 잎맥이 가로질러 그물을 이뤄요',
          caption: '뒤집어 놓은 크루지아나빅토리아수련 잎의 뒷면이에요. 오른쪽 위로 길게 뻗은 것이 잎자루예요. 이탈리아 베르바니아의 빌라 타란토 식물원에서 찍었어요.',
          credit: 'Jojona', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Victoria_cruziana_Blattunterseite.JPG',
          want: '잎 뒷면에서 갈라져 뻗은 잎맥 그물 전체'
        }
      },
      {
        label: '가까이에서',
        scale: '잎맥 높이 약 5 cm까지, 판 두께 약 1 mm',
        text: '잎맥은 납작한 줄이 아니라 판 아래로 깊게 내려온 얇은 벽이에요. 2022년 연구에서 가장 높은 잎맥은 판 두께의 약 50배였어요. 흔한 수련(Nymphaea)은 약 2.7배였어요. 굵은 잎맥의 높이는 한가운데에서 가장 높고, 가장자리로 갈수록 거의 고르게 낮아져요. 대신 가장자리에서는 더 가늘게 갈라진 잎맥이 더 많이 판을 받쳐요.',
        photo: {
          src: 'assets/img/victoria-rib-walls.jpg',
          size: [1280, 848],
          alt: '잎 뒷면 한가운데를 비스듬히 가까이 찍은 모습. 가시가 돋은 잎맥이 판 아래로 높고 얇은 벽처럼 내려와 여러 갈래로 갈라져 있어요',
          caption: '같은 날 같은 곳에서 찍은 크루지아나빅토리아수련 잎 뒷면의 가운데예요. 잎맥이 판 아래로 깊게 내려온 얇은 벽이라는 것과, 잎맥과 잎자루를 덮은 가시가 잘 보여요.',
          credit: 'Jojona', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Victoria_cruziana_Blattunterseite_Detail.JPG',
          want: '판 아래로 깊게 내려온 잎맥 벽을 비스듬히 본 모습'
        }
      }
    ],
    how: {
      diagram: 'victoria',
      steps: [
        '빅토리아수련 잎은 위에서 보면 가장자리가 위로 꺾인 둥근 쟁반 같아요. 잎의 판은 두께가 약 1 mm로, 이렇게 큰 잎치고는 아주 얇아요. 재료의 많은 부분은 판 아래로 깊게 내려온 [[잎맥]]에 들어 있어요.',
        '[[잎자루]]가 붙은 한가운데에서 굵은 잎맥이 바큇살처럼 뻗어요. 2022년 연구진이 잰 크루지아나빅토리아수련은 8개였어요. 잎맥은 가장자리로 가며 둘이나 셋으로 갈라지기를 되풀이하고, 높이는 가운데에서 멀어질수록 거의 고르게 낮아져요. 그래서 가운데는 깊은 잎맥이, 가장자리는 수가 많아진 가는 잎맥이 받쳐요. 더 가는 잎맥은 그 사이를 가로질러 이어 그물을 만들어요.',
        '2022년 영국 맨체스터 대학과 옥스퍼드 대학교 등의 연구진은 옥스퍼드 대학교 식물원 연못에 뜬 크루지아나빅토리아수련 잎 6장을 쟀어요. 잎 한가운데를 눌러 얼마나 가라앉는지 본 거예요. 잰 잎은 반지름이 약 41 cm, 잎을 이루는 재료의 부피가 약 2.5 L였어요. 크기와 재료의 양이 같지만 두께가 고른 판을 계산해 보니, 실제 잎이 그 판보다 약 5~10배 단단했어요. 거꾸로 말하면, 고른 판으로 이만큼 단단하게 만들려면 약 3~5배의 재료가 들어요.',
        '연구진이 잎맥과 물을 함께 넣어 컴퓨터로 계산해 보니, 잎맥만으로는 잰 값에 못 미쳤어요. 깊이가 달라지는 잎맥이 판을 덜 휘게 하고, 눌린 잎이 밀어낸 물의 [[부력]]이 다시 밀어 올려서, 둘이 함께 잎을 받쳐요. 잎맥은 딱딱한 막대가 아니라 조금씩 휘는 편이라, 물이 넘치거나 물새가 올라서도 휘면서 받아 내요.',
        '연구진은 나뭇가지처럼 갈라지는 잎맥이 힘을 잎 전체에 고르게 나눠, 한 곳이 갑자기 망가지는 일을 막아 줄 수도 있다고 봤어요. 빅토리아수련이 왜 이렇게 진화했는지도 짐작했어요. 금세 마르는 물웅덩이에서 다른 식물보다 먼저 수면을 덮어 햇빛을 차지하려면, 적은 재료로 넓은 잎을 만드는 편이 유리했으리라는 거예요. 아직 확인되지 않은 생각(가설)이에요.'
      ]
    },
    principle: '얇은 판 아래에 가운데는 깊고 가장자리로 갈수록 얕아지며 여러 갈래로 나뉘는 뼈대를 받치면, 같은 양의 재료로 훨씬 덜 휘는 넓은 판을 만들 수 있다.',
    human: [
      {
        name: '수련 온실과 수정궁 (1849~1851)',
        text: '영국 채스워스의 정원사 조지프 팩스턴은 1849년 11월, 남아메리카에서 온 빅토리아수련을 영국에서 처음 꽃피웠어요. 커 가는 수련을 위해 새 온실을 지었는데, 안쪽의 쇠기둥 8개와 쇠 들보가 밭이랑처럼 ㅅ자로 줄지은 유리 지붕을 받쳤어요. 1850년에는 이런 온실을 가로, 세로, 위로 되풀이해 이어 붙이는 방법으로 1851년 만국박람회의 전시관 수정궁을 설계했어요. 그해 8월에 쓴 수련 온실 설명에는 ‘이 온실이 전시관 설계의 본보기’라는 말은 있지만 잎 이야기는 없어요. 나중에 나온 글에 따르면, 그는 설계가 받아들여진 뒤인 11월 강연에서 ‘자연이 기술자였다’고 말했어요. 잎 뒷면의 굵은 잎맥과 가로지르는 잎맥을 건물의 세로와 가로 들보에 빗대고, 그 구조를 빌려 이 건물에 썼다고도 했어요. 하지만 같은 강연에서 ㅅ자 유리 지붕은 1833년부터 온실에 써 왔다고 설명했어요. 영국의 생체모방 연구자 줄리언 빈센트(Julian Vincent)는 2023년 글에서 잎에서 왔다는 이야기를 ‘동화’라고 불렀어요. 물에 떠서 휘는 잎과 스스로 버티는 주름진 유리 지붕은 버티는 방식이 다르다는 거예요.',
        photo: {
          src: 'assets/img/crystal-palace-1851.jpg',
          size: [1280, 753],
          alt: '1851년에 찍은 옛 사진. 아치 모양 칸이 길게 줄지은 유리 건물 위로 깃발들이 꽂혀 있고, 왼쪽 뒤로 둥근 유리 지붕을 인 건물의 높은 가운데 부분이 보여요',
          caption: '1851년에 찍은 런던 하이드 파크의 수정궁 북서쪽 모서리예요. 똑같은 모양의 쇠기둥과 유리 칸이 길게 되풀이돼요. 1852년에 나온 만국박람회 심사 보고서에 붙인 사진이에요.',
          credit: 'Claude-Marie Ferrier (Reports by the Juries, 1852)', license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Exhibition,_NW_corner_of_building,_HF_Talbot,_1851_(cropped).jpg',
          want: '1851년에 찍은 수정궁 사진'
        }
      },
      {
        name: '잎맥을 본뜬 3D 프린팅 판 (연구실 실험)',
        text: '2022년 영국 맨체스터 대학과 옥스퍼드 대학교 등의 연구진은 잎을 잰 뒤, 같은 양의 플라스틱으로 두 가지 판을 3D 프린터로 뽑았어요. 하나는 두께가 고른 판이고, 하나는 빅토리아수련처럼 깊이가 달라지는 갈래 잎맥을 단 판이에요. 두 판의 한쪽 끝을 고정하고 다른 쪽 끝에 추를 매달아 보니, 잎맥을 단 판은 500 g 추를 매달고도 50 g 추를 매단 고른 판보다 덜 휘었어요. 연구진은 이런 설계가 물에 뜨는 큰 구조물을 싸게 만드는 데 도움이 될 수 있다고 내다봤어요. 바다 위 풍력 발전기를 띄우는 받침이나, 바닷물에서 뽑은 이산화탄소로 연료를 만드는 시설 같은 것이에요. 같은 해 다른 연구진도 잎맥 배치를 컴퓨터로 다듬고, 3D 프린터로 뽑은 잎 모형으로 확인했어요. 두 연구 모두 아직 연구실의 작은 모형과 아이디어 단계예요.'
      },
      {
        name: '떠 있는 풍력 발전기 받침 (컴퓨터 계산)',
        text: '바다 위 풍력 발전기 가운데에는 바닥에 박지 않고, 물에 띄운 큰 받침에 세워 줄로 붙잡아 두는 것이 있어요. 이런 받침은 파도에 출렁이고 기울어지기 쉬워요. 2025년 중국 상하이 이공대학(University of Shanghai for Science and Technology)과 영국 리버풀 대학 등의 연구진이 새 설계를 컴퓨터 계산으로 시험했어요. 물에 잠기는 받침 몸통의 바닥에, 빅토리아수련 잎맥처럼 여러 번 갈라지는 얇은 칸막이벽을 붙인 설계예요. 칸막이가 8단계로 갈라진 설계는 원래 받침보다 가장 크게 기운 각도가 2.58도에서 1.98도로 약 23% 줄었어요. 칸막이를 1 m에서 3 m로 높이자 1.10도까지 줄었어요. 연구진은 칸막이 사이 칸에서 물이 벽에 쓸리고 작은 소용돌이가 생기면서 흔들림의 에너지를 흩어 없앤다고 설명했어요. 잎의 단단함이 아니라 물속 칸막이의 효과를 본 것이고, 수조에서 모형으로 시험하는 일은 앞으로 할 일로 남겨 두었어요.',
        photo: {
          src: 'assets/img/windfloat-agucadoura.jpg',
          size: [1280, 960],
          alt: '바다 위에 떠 있는 하얀 풍력 발전기. 노란 기둥 세 개를 이은 받침이 물에 반쯤 잠겨 있고, 멀리 바닷가가 보여요',
          caption: '2012년 포르투갈 아구사도라 앞바다 약 5 km에서 찍은, 물에 반쯤 잠기는 풍력 발전기 받침 ‘윈드플로트(WindFloat)’ 시험기예요. 이 페이지의 연구가 계산한 칸막이 설계가 아니라, 실제로 바다에 띄운 다른 받침이에요.',
          credit: 'Untrakdrover', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Agucadoura_WindFloat_Prototype.jpg',
          want: '바다에 띄운 떠 있는 풍력 발전기 받침'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '재료를 판 전체에 고르게 펴지 않고, 가운데는 깊은 잎맥으로, 가장자리는 수가 많아진 가는 잎맥으로 받쳐요. 테두리의 틈과 판의 작은 구멍은 빗물을 빼 줘요.' },
        { id: 'energy', note: '같은 단단함을 두께가 고른 판으로 얻으려면 약 3~5배의 재료가 든다는 계산이 나왔어요. 물 위의 잎은 새잎에 덮이면 물에 잠겨 쓸모를 잃기 때문에 자주 새로 만들어야 해요. 그래서 잎 하나에 드는 재료를 아끼는 일이 중요해요.' },
        { id: 'sunlight', note: '물 위에서는 잎이 서로 겹치지 않아야 햇빛을 고루 받아요. 둥글고 넓은 잎은 적은 재료로 수면을 넓게 덮어 햇빛을 많이 받아요.' }
      ],
      ethos: '빅토리아수련은 재료를 더 쓰는 대신, 재료를 놓는 자리를 바꿔 큰 잎을 펼쳐요. 사람의 구조물도 무엇을 더할지보다 어디에 둘지를 먼저 따져 보면 재료를 아낄 수 있어요. 다만 잎은 물에 떠서 [[부력]]의 도움을 받고, 조금 휘어도 괜찮은 구조예요. 땅 위에 혼자 서서 비와 바람을 견뎌야 하는 지붕에 그대로 옮기기는 어려워요. 줄리언 빈센트가 수정궁 이야기를 ‘동화’라고 한 까닭 가운데 하나도 여기에 있어요. 자연에서 배울 때는 모양뿐 아니라 그 생물이 놓인 조건까지 함께 살펴야 해요.'
    },
    papers: ['victoria-leaf-mechanics', 'victoria-boliviana', 'victoria-wind-platform'],
    sourcesNote: '잎 실험 숫자는 야생의 가장 큰 잎보다 훨씬 작은, 식물원 연못의 잎을 잰 값이에요. 잎을 잰 연못과 팩스턴이 잎을 건물에 빗댄 말은 2022년 「내셔널 지오그래픽(National Geographic)」 기사에서 옮겼어요. 같은 해 다른 연구진의 3D 프린팅 잎 모형은 영국 왕립학회 학술지 「Journal of the Royal Society Interface」의 논문에서 왔어요. 수정궁 이야기는 팩스턴이 1850년 8월에 쓴 수련 온실 설명에서 가져왔어요. 이 설명은 그해 10월 영국의 토목 건축 잡지 「The Civil Engineer and Architect’s Journal」에 실렸어요. 11월 강연은 그해 신문 「일러스트레이티드 런던 뉴스(The Illustrated London News)」와 1851년 책 『수정궁(The Crystal Palace)』으로 읽었어요. 잎을 건물에 빗댄 말은 이 신문과 책에는 없어요. 다만 책은 강연의 일부만 옮겼고, 이 말을 실은 1850년의 기록은 직접 확인하지 못했어요. 줄리언 빈센트는 2023년 영국 기계공학회 잡지에 쓴 글에서, 팩스턴이 잎을 들고 간 것은 수정궁이 성공한 뒤의 왕립 연구소(Royal Institution) 발표였다고 적었어요. 잎과 지붕을 이어 붙인 것은 기자들이었을 수도 있다고 봤어요. 가시연꽃 이야기와 탐방 약속은 김해시 누리집의 화포천습지 안내에서 가져왔어요.',
    people: ['paxton'],
    outside: {
      title: '종이로 잎맥 판 만들어 견주기',
      steps: [
        '같은 크기의 종이(A4 복사지) 6장을 준비해요. 판 ①은 종이 2장을 풀로 겹쳐 붙여 두께가 고른 판으로 만들어요. 판 ②는 종이 1장을 판으로 쓰고, 남은 1장을 길게 잘라 ㄱ자로 접은 막대(잎맥)를 여러 개 만들어 판 아래에 붙여요. 막대는 책상에 고정할 쪽 끝에서 가장 높고, 반대쪽 끝으로 갈수록 낮아지게 잘라요. 가위를 쓸 때는 어른과 함께 해요.',
        '두 판을 책상 끝에서 같은 길이만큼 내밀고, 책상 위에 남은 쪽을 무거운 책으로 눌러 고정해요. 내민 끝에 클립을 하나씩 걸어 가며, 판 끝이 얼마나 처지는지 자로 재어 표에 적어요. 2022년 연구진이 3D 프린터로 뽑은 판을 시험한 방법과 같아요.',
        '남은 종이 2장으로 판 ③도 만들어요. 판 ②와 같은 양의 종이를 쓰되, 막대를 모두 같은 높이로 붙여요. 재료의 양이 같아도 막대를 어디에 얼마나 높게 두느냐에 따라 처지는 정도가 어떻게 달라지는지, 세 판의 결과를 그래프로 그려 봐요.'
      ],
      tip: [
        '우리나라 늪에는 빅토리아수련과 가장 가까운 친척인 가시연꽃이 자라요. 경상남도 김해의 화포천습지 같은 곳에서 자라는데, 지름 20~120 cm의 잎이 물 위에 뜨고 7~8월에 꽃이 피어요.',
        '가시연꽃은 멸종위기 야생생물 Ⅱ급이니 잎이나 꽃을 따지 말고, 정해진 탐방로에서 눈으로만 봐요. 꼭 어른과 함께 가고, 비가 많이 와서 물이 불어 있을 때는 가지 않아요. 야생동물이 놀라지 않게 조용히 다녀요. 뱀이나 벌집을 보면 가까이 가지 말고, 물러난 뒤 119에 알려요.'
      ],
      guides: [
        { title: '호우 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=heavyRain&menuSn=4' },
        { title: '벌 쏘임과 뱀 물림 안전수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/312053/artclView.do' }
      ]
    },
    think: '빅토리아수련 잎은 물에 떠 있어서 부력의 도움을 받아요. 물이 받쳐 주지 않는 다리나 지붕에 이 생김새를 쓰려면 무엇을 더 생각해야 할까요?'
  },
  /* ------------------------------------------------------------ 솔방울 */
  {
    id: 'pinecone',
    status: 'ready',
    organism: '솔방울',
    sciName: 'Pinus',
    group: '식물',
    functions: ['save-energy', 'fold'],
    way: {
      'save-energy': '물을 먹으면 휘는 비늘이 근육 없이 저절로 여닫혀요',
      fold: '한쪽 층만 물을 먹고 늘어나, 비늘이 닫혔다 열렸다 해요'
    },
    kin: [
      { id: 'tardigrade', why: '바싹 말랐다가도 물이 돌아오면 다시 걸어요' },
      { id: 'dandelion', why: '비나 안개에 젖으면 씨앗의 털이 오므라들고, 마르면 다시 활짝 펴져요' }
    ],
    level: 'process',
    question: '솔방울은 어떻게 근육도 없이 비가 오면 닫히고 마르면 열릴까?',
    teaser: '물을 먹으면 한쪽 층만 크게 늘어나는 비늘 덕분에, 근육도 없이 젖으면 닫히고 마르면 열려요.',
    summary: {
      problem: '소나무는 날개 달린 씨앗을 바람에 실어 멀리 보내요. 그런데 축축한 날은 씨앗이 바람을 타기에 좋지 않아요. 솔방울에는 근육도 신경도 없지만, 마른 날에는 씨앗을 내보내고 비 오는 날에는 씨앗을 지켜야 해요.',
      strategy: '솔방울 비늘 밑동 가까이에는 물을 먹으면 늘어나는 층과 거의 늘지 않는 층이 붙어 있어요. 젖으면 비늘이 휘어 솔방울이 닫히고, 마르면 열려요. 다 익은 비늘은 죽은 세포라서, 물이 드나드는 것만으로 몇 번이고 움직여요. 천만 년 넘은 화석도 물에 담그자 움직였어요.',
      human: '습도에 따라 여닫히는 나무 조형물, 마르며 저절로 휜 나무판으로 지은 탑, 전기 없이 여닫히는 3D 프린팅 햇빛 가리개'
    },
    note: '미국의 농사 달력 「파머스 알머낙(Farmers’ Almanac)」 누리집은 비 오기 전에 솔방울이 닫힌다는 말이 정말 맞다고 해요. 하지만 솔방울은 비를 미리 아는 게 아니라 물기를 먹으며 천천히 움직여요.',
    noteMore: '부탄잣나무(Pinus wallichiana) 솔방울은 습도 80%인 공기에 7시간 두어도 조금만 오므라들었고, 물에 푹 담가야 다 닫혔어요. ‘두 겹이 붙어서 휜다’는 설명도 꽤 줄인 거예요. 2022년 연구진은 버티기만 한다고 여겨 온 섬유 다발도, 아예 다루지 않던 갈색 조직도 물을 잘 빨아들여 휘는 데 꼭 필요하다고 설명해요. 2025년 연구에서는 두 겹 컴퓨터 모형이 실제보다 덜 휘었고, 섬유 다발을 갈색 조직 속 여러 가닥으로 그린 모형이 실제에 더 가까웠어요. 정확히 어떻게 휘는지는 아직 연구 중이에요.',
    observe: {
      text: '소나무가 많은 공원이나 숲길에서 떨어진 솔방울을 살펴보면, 맑은 날에는 비늘이 활짝 벌어져 있어요. 비가 내린 뒤에 다시 가 보면 솔방울이 비늘을 꼭 오므리고 있을 때가 많아요. 젖은 솔방울이 마르면 비늘이 천천히 다시 벌어져요. 나무에서 떨어진 뒤에도 솔방울은 이렇게 몇 번이고 닫혔다 열려요.',
      photo: {
        src: 'assets/img/pinecone-open-dry.jpg',
        size: [1280, 960],
        alt: '비늘이 활짝 벌어진 마른 솔방울 한 개',
        caption: '오래되어 바싹 마른 솔방울이에요. 비늘이 활짝 벌어져 있어요. 위키미디어 공용에는 구주소나무(Pinus sylvestris)의 솔방울로 분류되어 있어요. 2013년 1월에 찍었고, 찍은 곳은 적혀 있지 않아요.',
        credit: 'Ullilotte', license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Offener_Kiefernzapfen.jpg',
        want: '비늘이 활짝 벌어진 마른 솔방울'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '구주소나무 솔방울 길이 약 4.3 cm',
        text: '솔방울은 소나무의 씨앗이 자라는 곳이에요. 가운데 축에 비늘이 나선 모양으로 붙어 있고, 비늘 안쪽에 날개 달린 씨앗이 있어요. 구주소나무 솔방울 5개를 잰 연구에서는 길이가 평균 4.3 cm쯤이었어요. 다 익은 솔방울이 처음 벌어질 때는 ‘딱’ 소리가 나기도 해요. 같은 연구진이 솔방울 6개를 고속 카메라로 찍어 보니, 비늘이 튀는 움직임 36번이 평균 1,000분의 1.5초 만에 끝났어요. 연구진은 비늘 사이를 붙이고 있던 송진(소나무의 끈끈한 진)이 끊어지면서 비늘이 튄다고 짐작해요. 물에 젖었다가 다시 마를 때는 튀지 않고 천천히 벌어졌어요.',
        photo: {
          src: 'assets/img/pinecone-scots-cones-seeds.jpg',
          size: [1280, 967],
          alt: '흰 바탕에 놓인 구주소나무 솔방울과 씨앗',
          caption: '프랑스 툴루즈 자연사박물관의 구주소나무 솔방울과 씨앗 표본이에요. 사진 설명에는 튀르키예의 산에서 온 표본이라고 적혀 있어요. 초점을 바꿔 가며 여러 장 찍은 뒤 하나로 합친 사진이에요.',
          credit: 'Didier Descouens', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_MHNT.BOT.2005.0.971.jpg',
          want: '솔방울과 날개 달린 씨앗'
        }
      },
      {
        label: '비늘 한 장',
        scale: '부탄잣나무 비늘 길이 약 4.5 cm',
        text: '비늘이 크게 휘는 곳은 축에 붙은 밑동 가까이예요. 물을 먹으면 늘어나는 아래층은 밑동 쪽에서 가장 두껍고, 비늘 끝으로 갈수록 얇아져요. 연구진은 그래서 밑동이 크게 휘고, 그 움직임이 긴 비늘 끝으로 갈수록 커진다고 봐요. 구주소나무 비늘 한 장을 [[마이크로 CT]]로 찍어 보니, 젖었을 때와 말랐을 때 각도가 24° 달랐어요. 히말라야에 사는 부탄잣나무는 솔방울 길이가 15~30 cm쯤인 큰 종이에요. 연구진이 힘을 잰 비늘도 길이가 4.5 cm쯤이었어요. 솔방울 4개에서 떼어 낸 비늘 12장은 [[상대 습도]]가 30%에서 80%로 오르자 평균 12°쯤 휘었어요. 비늘 크기에 따라 휘는 정도가 꽤 달랐어요. 이렇게 솔방울에서 떼어 낸 비늘도 혼자 휘어요.',
        photo: {
          src: 'assets/img/pinecone-scale-humidity.jpg',
          size: [250, 317],
          alt: '습도에 따라 비늘이 활짝 벌어지거나 오므라든 솔방울 사진 세 장과, 그때마다 옆에서 본 비늘 한 장',
          caption: '프라이부르크 대학교 식물원이 가진 부탄잣나무 솔방울을 습도를 바꿔 가며 찍었어요. A는 습도 30%(23 °C)에서 활짝 열린 모습, B는 습도 80%에 7시간 둔 뒤 조금 오므라든 모습, C는 물에 푹 담가 완전히 닫힌 모습이에요. 저마다 그때 비늘 한 장을 옆에서 본 모습이 함께 있고, C의 비늘은 곧게 서 있어요. 막대는 2 cm예요. 원래 그림에 있던 설명 그림(D, E)은 잘라 냈어요.',
          credit: 'Eger 외 9명 (2022), Advanced Science 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202200458',
          want: '습도에 따라 닫히고 열리는 솔방울과 비늘 한 장'
        }
      },
      {
        label: '전자현미경으로',
        scale: '아래층 약 1 mm, 섬유 다발 약 0.5 mm',
        text: '부탄잣나무 비늘 한 장을 [[주사전자현미경]]으로 보면, 물을 먹으면 늘어나는 아래층은 길쭉한 세포로, 위쪽 섬유 다발은 아주 가는 섬유를 촘촘히 묶은 다발로 되어 있어요. 세포와 섬유는 모두 비늘 끝에서 밑동 쪽으로 나란히 놓여 있어요. 섬유 다발을 감싼 갈색 조직은 잘 부스러지는 짜임이에요. 2022년 논문의 두께 그림에는 아래층이 가장 두꺼운 곳이 약 1,000 µm(1 mm), 섬유 다발이 약 500 µm로 적혀 있어요. 이 값은 2020년 연구에서 가져왔다고 해요.',
        photo: {
          src: 'assets/img/pinecone-scale-sem.jpg',
          size: [600, 308],
          alt: '전자현미경으로 본 솔방울 비늘 조직 사진 여섯 장. 길쭉한 세포, 가는 섬유 묶음, 사방 길이가 비슷한 세포, 매끈하거나 울퉁불퉁한 겉면이 보여요',
          caption: '부탄잣나무 비늘 한 장의 조직을 주사전자현미경으로 찍었어요. A는 물을 먹으면 늘어나는 아래층의 길쭉한 세포, B는 가는 섬유가 촘촘히 묶인 섬유 다발이에요. C와 D는 섬유 다발을 감싼 갈색 조직(D는 세포 하나를 크게 본 것), E는 비늘 위쪽 표피(겉껍질), F는 아래쪽 표피예요. E가 F보다 매끈해 보여요. A, B, E, F는 위가 비늘 끝, 아래가 밑동 쪽이에요. 막대는 D만 80 µm이고 나머지는 200 µm예요.',
          credit: 'Eger 외 9명 (2022), Advanced Science 그림 2', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202200458',
          want: '전자현미경으로 본 솔방울 비늘의 세포와 섬유'
        }
      }
    ],
    how: {
      diagram: 'pinecone',
      steps: [
        '다 익은 솔방울의 비늘은 죽은 세포예요. 근육도 신경도 없고, 양분을 태우지도 않아요. 물이 들어오고 나가는 것만으로 움직여요. 그래서 1,150만~1,650만 년 전의 화석 솔방울도 바싹 말렸다가 물에 담그자, 10분이 안 되어 비늘이 위로 휘었어요. 다만 다른 두 화석에서 따로 떼어 낸 비늘은, 크기가 비슷한 요즘 구주소나무 비늘보다 덜 휘었어요.',
        '비늘 밑동 가까이에는 두 조직이 포개져 있어요. 아래쪽(솔방울이 닫혔을 때 바깥쪽)에는 물을 먹으면 크게 늘어나는 세포층이, 위쪽(안쪽)에는 길이가 거의 늘지 않는 섬유 다발이 있어요. 우리나라 소나무(Pinus densiflora)를 살핀 2002년 연구에서도 비슷한 차이가 나왔어요. 다 자란 크기의 초록 솔방울이 마를 때, 비늘을 받치는 단단한 조직(보강조직)은 14~16% 줄었지만 관다발(물과 양분이 지나던 길)은 1.0~1.5%만 줄었어요. 이 연구는 비늘 밑동의 아래쪽에 보강조직이 두꺼워서, 마르면 밑동이 밖으로 펴진다고 봐요.',
        '아래층 세포의 벽에는 [[셀룰로스]] 실이 코르셋처럼 감겨 있다고 알려져 있어요. 연구자들은 이 코르셋 때문에 물을 먹은 세포가 주로 길이 방향으로 늘어난다고 설명해 왔어요. 구주소나무 비늘 한 장을 [[마이크로 CT]]로 찍어 보니, 젖었을 때 휘는 부분의 아래층은 22% 길어졌지만 섬유 다발은 1%쯤만 길어졌어요. 다만 같은 측정에서 아래층은 두께도 27% 늘어, 길이로만 늘어난 것은 아니었어요.',
        '붙어 있는 두 층 가운데 한쪽이 훨씬 더 길어지니, 비늘은 덜 늘어나는 위층 쪽으로 휘어요. 온도로 휘는 [[바이메탈]]과 같은 원리인데, 열 대신 물기에 반응해요. 젖으면 비늘이 축 쪽으로 휘어 솔방울이 닫히고, 씨앗은 안에 갇혀 보호받아요. 마르면 비늘이 바깥으로 젖혀지고, 날개 달린 씨앗이 빠져나와 바람을 타요.',
        '실제로는 더 복잡해요. 부탄잣나무 비늘에서 물은 주로 아래쪽 표피로 들어왔어요. 표피는 처음엔 물을 튕겨서, 연구진은 잠깐 스친 물방울은 굴러떨어진다고 봐요. 물이 30초쯤 닿아 있으면 스며들기 시작해 3분 안에 다 스며들었어요. 연구진의 모형에서는 이 물을 갈색 조직과 섬유 다발이 빨아들여 비늘 곳곳으로 날라요. 이때 섬유 다발이 크게 물러져 비늘이 휠 수 있게 되고, 아래층이 길어지며 비늘이 휜다는 설명이에요.'
      ]
    },
    principle: '물을 먹으면 한 방향으로 크게 늘어나는 층과 거의 늘어나지 않는 층을 붙여 두면, 모터나 전기 없이도 습도에 따라 저절로 휘었다 펴지는 구조를 만들 수 있다.',
    human: [
      {
        name: '하이그로스코프(HygroScope)',
        text: '독일 슈투트가르트 대학교의 아힘 멩게스는 바늘잎나무 열매의 비늘처럼, 재료가 스스로 습도에 반응해 움직이는 건축을 연구했어요. 2012년 5월 프랑스 파리 퐁피두 센터에서 선보인 ‘하이그로스코프’는 그가 슈테펜 라이헤르트(Steffen Reichert)와 함께 만든 조형물이에요. 얇게 켠 단풍나무 판과 합성 재료를 붙인, 모양이 모두 다른 조각이 4,000개 넘게 모여 있어요. 나뭇결 방향, 두 재료의 배치, 조각의 비율과 모양, 만들 때의 습도로 휘는 정도를 정했어요. 유리 상자 속 습도가 바뀌면 조각들이 저절로 열리고 닫히며 겉면의 틈새가 달라져요. 조각에는 모터가 없지만, 상자 안 습도는 받침대 속 가습기와 제습기가 만들었어요. 파리의 습도 기록을 따라가되, 하루 동안의 변화를 1시간으로 줄여 빠르게 되풀이했어요. 퐁피두 센터가 의뢰해 2012년에 사들인 소장품이에요. 멩게스 연구 팀은 이듬해 전시관 ‘하이그로스킨(HygroSkin)’을 소개하며, 자기들이 가문비나무 종류의 열매에서 배운 원리를 6년 넘게 연구해 왔다고 밝혔어요.'
      },
      {
        name: '우르바흐 탑(Urbach Tower)',
        text: '2019년 독일 렘스탈 정원 박람회(Remstal Gartenschau)를 맞아 우르바흐에 세운 높이 약 14 m의 나무 탑이에요. 멩게스 연구 팀과 구조공학자 얀 크니퍼스(Jan Knippers)의 연구 팀이 설계했어요. 나무는 마를 때 나뭇결 방향에 따라 줄어드는 정도가 달라요. 연구진은 물기가 많은 가문비나무 종류의 판 두 장을 결이 서로 직각이 되게 붙여, 건조실에서 말렸어요. 그러자 한 장이 더 줄어들며 길이 5 m의 판이 계산해 둔 곡면으로 저절로 휘었어요. 휜 판을 겹쳐 붙여 두께 90 mm의 굽은 판 12개를 만들고 탑을 세웠어요. 겹쳐 붙이면 모양이 고정되어, 탑은 날씨에 따라 움직이지 않아요. 습도로 휘는 성질은 판을 만들 때만 쓴 거예요. 연구진은 이 방법이면 두꺼운 판을 억지로 구부리거나 깎아 내며 나무를 버리지 않아도 된다고 설명해요. 이 방법을 분석한 2019년 논문은 이를 생체모방이라 부르고, 습도로 모양을 바꾸는 생물의 예로 1997년의 솔방울 연구를 맨 먼저 들었어요. 연구소는 우르바흐 탑을 스스로 휜 커다란 나무판으로 지은 세계 첫 구조물이라고 소개해요.',
        photo: {
          src: 'assets/img/urbach-tower-south.jpg',
          size: [1280, 1707],
          alt: '남쪽에서 본 우르바흐 탑. 휘어진 나무판으로 된 높은 탑이에요',
          caption: '2019년 5월 30일, 남쪽에서 본 우르바흐 탑이에요. 휘어진 나무판 12개로 지은 높이 약 14 m의 탑이에요.',
          credit: 'Dmwoo', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Urbach_Tower,_May_30,_2019.jpg',
          want: '휘어진 나무판으로 지은 우르바흐 탑'
        }
      },
      {
        name: '솔라 게이트(Solar Gate)',
        text: '2023년 독일 프라이부르크 대학교의 나무 연구동 ‘생체모방 셸(livMatS Biomimetic Shell)’ 남쪽 지붕 창에 단 햇빛 가리개예요. 늘어나는 층은 [[셀룰로스]] 가루를 무게로 35% 섞은 플라스틱으로, 늘지 않는 층은 햇빛에 강한 플라스틱(ASA)으로 [[4D 프린팅]]했어요. 솔방울 비늘 속 셀룰로스 실의 방향을 본떠, 늘어나는 층은 휘는 방향과 직각으로 재료를 짜 올렸어요. 모양이 모두 다른 조각 424개를 프린터 4대로 17일 만에 찍어 창 8개에 달았어요. 조각은 비를 맞지 않게 두 겹 벽 사이에 매달려 있고, 환기구로 바깥 습도를 받아요. 솔방울과 거꾸로, 덥고 건조하면 평평해져 해를 가리고 춥고 습하면 말려 올라가 햇빛을 들여요. 슈투트가르트에 만든 작은 시험용 창 두 개에서 13개월 동안 지켜보니, 여름의 덥고 맑은 날엔 창의 90% 가까이를 가렸어요. 움직임이 눈에 띄게 줄거나 망가진 조각도 없었어요. 연구소는 자기들이 아는 한, 4D 프린팅으로 스스로 모양을 바꾸는 장치를 건물에 단 첫 사례라고 소개해요. 다만 논문은 실내 기후를 얼마나 낫게 하는지는 앞으로 재야 할 일로 남겼어요.',
        photo: {
          src: 'assets/img/solar-gate-facade.jpg',
          size: [1280, 446],
          alt: '건물 창에 단 햇빛 가리개 조각들이 평평하게 닫힌 모습과 말려 올라가 열린 모습',
          caption: '독일 프라이부르크 대학교의 연구 건물 ‘생체모방 셸’에 단 솔라 게이트예요. g는 17.5 °C일 때 조각이 평평해져 닫힌 모습, h는 11.7 °C일 때 조각이 말려 올라가 열린 모습이에요. 두 온도는 논문의 그림 설명에 적힌, 찍을 때의 기온이에요. 조각은 주로 습도에 따라 움직이지만, 공기가 건조할 때는 기온도 휘는 정도를 바꿔요.',
          credit: 'Cheng 외 9명 (2024), Nature Communications 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41467-024-54808-8',
          want: '건물 창에서 닫히고 열리는 솔라 게이트'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '다 익은 솔방울의 비늘은 죽은 세포라서 양분을 태워 에너지를 만들지 않아요. 날씨가 바꿔 주는 물기만으로 움직이고, 천만 년이 넘은 화석도 물을 먹자 움직였어요. 솔라 게이트도 모터와 전기 없이 움직여요.' },
        { id: 'form', note: '움직임을 정하는 것은 재료의 짜임이에요. 셀룰로스 실이 감긴 방향, 두 층이 놓인 자리, 밑동으로 갈수록 두꺼워지는 모양이 언제 어느 쪽으로 얼마나 휠지를 정해요. 멩게스 연구 팀은 하이그로스코프를 소개하며 ‘재료의 짜임 자체가 기계’라고 했어요.' },
        { id: 'local', note: '솔방울은 씨앗이 바람을 타기 좋은 마른 날에 열려요. 솔라 게이트는 프라이부르크 날씨에 맞춰 설계했어요. 연구진은 그곳이 여름에는 덥고 공기가 건조하며 겨울에는 춥고 습해서, 햇빛을 가려야 할 때와 공기가 마를 때가 잘 겹친다고 설명했어요. 그래서 덥고 습한 열대나 춥고 건조한 툰드라처럼 날씨가 다른 곳에서도 쓰려면 더 연구해야 한다고 적었어요.' }
      ],
      ethos: '솔방울은 전기도 근육도 없이, 재료의 짜임만으로 날씨에 맞춰 움직일 수 있다는 것을 보여 줘요. 화석이 되어서도 움직일 만큼 오래가요. 하지만 습도로 움직이는 장치는 느리고, 그곳 날씨가 바라는 움직임과 맞아떨어질 때만 쓸모가 있어요. 하이그로스코프는 전시장 유리 상자 속 습도를 기계로 바꿔 줘야 했고, 우르바흐 탑은 습도로 휘는 성질을 판을 만들 때만 썼어요. 솔라 게이트를 본떠 만든 작은 시험용 창은 13개월 동안 잘 버텼지만, 실내를 얼마나 쾌적하게 하고 냉난방 에너지를 얼마나 아끼는지는 2024년 논문에서 재지 않았어요. 연구진도 되풀이 시험 횟수가 건물의 수명에 비하면 아직 적다고 적었어요. 사람이 만든 재료가 솔방울처럼 오래 버틸지는 아직 모르는 일이에요.'
    },
    papers: ['pinecone-scale-actuation', 'pinecone-fossil-motion', 'pinecone-solar-gate'],
    sourcesNote: '이 페이지는 여러 소나무 종의 연구를 모았어요. 비늘의 짜임과 힘, 물이 스며드는 길은 위의 2022년 논문에서 왔어요. 그 논문의 두께 값은 2020년 4D 프린팅 연구를, 셀룰로스 코르셋 설명은 1997년 「네이처」의 몬터레이소나무(Pinus radiata) 연구를 인용한 거예요. 죽은 세포와 떼어 낸 비늘 이야기도 그 연구의 요약에서 왔어요. 우리나라 소나무 값은 2002년 「환경생물」에 실린 임동옥, 김철환 논문의 요약에서 왔어요. 솔방울 길이와 ‘딱’ 소리, 다시 벌어지는 순서는 2022년 독일의 구주소나무 연구에서, 컴퓨터 모형은 2025년 독일 연구에서 왔어요. 사람의 적용은 슈투트가르트 대학교의 두 연구소(ICD, ITKE) 누리집과 퐁피두 센터 소장품 기록, 2019년 우르바흐 탑 판 연구에서 확인했어요. 날씨 속설은 「파머스 알머낙」 누리집에서 봤어요. 채취 규칙은 「자연공원법」 제23조, 「도시공원 및 녹지 등에 관한 법률」 제49조와 제56조, 같은 법 시행령 제50조를 찾아보았어요. 어린 동생 안전 수칙은 공정거래위원회와 한국소비자원의 2026년 5월 소비자안전주의보를 따랐어요. 우리나라 기후는 「한국민족문화대백과사전」의 ‘기후’ 항목을 따랐어요. 부탄잣나무가 사는 곳과 솔방울 크기는 짐노스펌 데이터베이스(Gymnosperm Database)에서, 종의 우리말 이름은 국가표준식물목록에서 찾았어요.',
    people: ['menges'],
    outside: {
      title: '솔방울로 습도 실험하기',
      steps: [
        '맑은 날, 소나무가 있는 학교 화단이나 공원에서 떨어진 솔방울을 살펴보고 사진을 찍어요. 비가 그친 뒤 같은 곳에서 다시 찍어 견줘요. 실험에 쓸 솔방울 2개는 학교나 공원을 관리하는 곳에 먼저 물어보고, 어른과 함께 가져와요.',
        '솔방울 하나는 물을 담은 그릇에 푹 담그고, 다른 하나는 옆에 그대로 둬요. 10분, 30분, 1시간, 3시간 뒤에 사진을 찍어 두 솔방울을 견줘요. 3시간이 지나도 다 닫히지 않으면 하룻밤 그대로 둬요.',
        '닫힌 솔방울을 꺼내 수건 위에 올리고 그늘에서 말려요. 다시 벌어지기 시작하는 곳이 가지에 붙어 있던 밑동 쪽인지 반대쪽 끝인지, 다 벌어질 때까지 하루에 몇 번씩 사진을 찍어 기록해요.'
      ],
      tip: [
        '구주소나무 솔방울 연구에서는 물에 하룻밤 담가 닫았고, 다시 마를 때는 솔방울 밑동(가지에 붙어 있던 쪽)의 비늘부터 벌어지기 시작했어요.',
        '국립공원 같은 자연공원에서는 공원관리청의 허가 없이 야생식물을 채취할 수 없어요. 도시공원에서도 식물의 꽃과 열매를 허락 없이 채취하면 10만 원 이하의 과태료를 물 수 있어요. 꼭 먼저 물어보고, 실험이 끝나면 제자리에 돌려놓아요. 씨앗처럼 작은 것은 어린 동생 손이 닿지 않는 곳에 둬요.'
      ]
    },
    think: '솔방울은 마르면 열리지만, 솔라 게이트는 마르면 닫히도록 거꾸로 설계했어요. 연구진에 따르면 프라이부르크는 여름 낮에 덥고 공기가 건조하며(평균 21 °C, 습도 47%), 겨울 낮에는 춥고 습해요(평균 5 °C, 습도 82%). 여름이 무덥고 습하고 겨울이 춥고 건조한 우리나라 학교 창문에 단다면, 무엇을 바꿔야 할까요?'
  },
  /* ------------------------------------------------------------ 나뭇가지 밑동 */
  {
    id: 'tree-branch',
    status: 'ready',
    organism: '나뭇가지 밑동',
    group: '식물',
    functions: ['light-strong', 'tough'],
    way: {
      'light-strong': '힘이 몰리는 곳에 나무를 덧입혀 둥글게 이어요',
      tough: '줄기가 갈라지는 곳에 결이 얽힌 나무를 키워, 잘 쪼개지지 않아요'
    },
    kin: [{ id: 'slime-mould', why: '몸속 액체가 많이 흐르는 관은 굵어지고, 적게 흐르는 관은 사라져요' }],
    level: 'process',
    question: '나뭇가지가 줄기에 붙는 곳은 왜 불룩할까?',
    teaser: '가지 밑동은 해마다 새 나무를 덧입혀 둥글게 감싸고, 갈래 꼭대기에는 결이 얽힌 나무를 키워요.',
    summary: {
      problem: '나뭇가지는 바람에 흔들리고, 제 무게도 버텨야 해요. 그 힘은 가지가 줄기에 붙는 밑동으로 모여요. 꺾인 모서리처럼 힘이 한곳에 몰리는 자리가 있으면, 그 자리부터 금이 가기 쉬워요.',
      strategy: '나무는 껍질 바로 안쪽에서 해마다 새 나무를 한 겹씩 덧입혀요. 가지 밑동에서는 이렇게 덧입힌 나무가 겹겹이 쌓여 불룩한 [[가지 깃]]을 만들고, 꺾인 곳 없이 가지와 줄기를 둥글게 이어요. 두 줄기가 갈라지는 곳 한가운데에는 나뭇결이 서로 얽힌 단단한 나무를 키워요.',
      human: '나무처럼 ‘자라게’ 해서 다듬은 자동차 부품과 척추 고정용 뼈 나사, 그림만으로 모서리를 다듬는 ‘당김 삼각형’'
    },
    note: '클라우스 마테크(Claus Mattheck)는 ‘나무는 겉면 어디에나 힘이 고르게 걸리도록 자란다’는 규칙을 내세웠어요. 하지만 이 규칙에 반대하는 연구도 있어서, 모두가 받아들이는 규칙은 아니에요.',
    noteMore: '마테크도 1990년 논문에, 이 규칙이 늘 맞는다고 증명하기는 불가능해 보인다고 적었어요. 2000년에는 세로티나벚나무(Prunus serotina) 다섯 그루가 받는 바람의 힘을 계산한 연구가 이 규칙에 반대했어요. 2016년에는 나무 연구자 덩컨 슬레이터(Duncan Slater)도 이 규칙이 틀렸거나 모자란 생각이라고 했어요. 독일가문비(Picea abies) 가지 밑동 하나를 잰 2006년 실험은 규칙과 맞아 보였어요. 하지만 그 실험을 한 울리히 뮐러(Ulrich Müller)도 함께한 2026년 연구는, 이 이음매가 가장 잘 버티는 모양이 아니라 살아남는 데 맞춰진 모양이라고 보았어요.',
    observe: {
      text: '잎이 진 공원이나 학교의 나무를 올려다봐요. 가지가 줄기에 붙는 곳은 대개 불룩하게 부풀어 있고, 주름진 껍질이 고리처럼 가지 밑동을 감싸요. 줄기가 두 갈래로 나뉜 곳도 보여요. 바람에 가지가 흔들릴 때 생기는 힘은 이런 이음매로 모여요. 가끔은 갈래가 쪼개져 부러진 나무도 볼 수 있어요.',
      photo: {
        src: 'assets/img/tree-branch-collar-oak.jpg',
        size: [1280, 960],
        alt: '이끼 낀 줄기에서 비스듬히 뻗은 굵은 가지. 가지가 줄기에 붙는 밑동이 불룩하고, 그 아래 껍질이 휘어진 주름을 그리며 가지를 감싸요',
        caption: '유럽참나무(Quercus robur)의 가지 밑동이에요. 가지가 줄기에 붙는 자리를 둘러싸 불룩하게 부푼 부분을 가지 깃이라고 해요.',
        credit: 'Duncan R Slater', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Branch_collar_on_Qrob_02.JPG',
        want: '줄기에 붙는 자리가 불룩한 가지 밑동'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '갈래 하나',
        text: '가지나 줄기가 갈라지는 곳을 보면, 갈래 사이에서 두툼해진 껍질이 양옆으로 밀려 솟은 줄이 있어요. 두 쪽이 굵어지면서 밀어낸 껍질이에요. 그런데 어떤 갈래는 두 줄기 사이에 껍질이 안으로 말려 들어가 갇혀 있어요. 이것을 [[끼인 껍질]]이라고 해요. 이런 갈래는 겉에서 보면 가운데에 세로로 긴 이음매가 보이고, 보통 갈래보다 쪼개지기 쉬워요.',
        photo: {
          src: 'assets/img/tree-fork-included-bark.jpg',
          size: [1280, 1707],
          alt: '두 갈래로 나뉜 굵은 줄기 가운데를 따라 세로로 긴 이음매가 나 있고, 그 아래 껍질이 거칠게 부풀어 이끼가 낀 모습',
          caption: '양벚나무(Prunus avium)의 갈래예요. 두 줄기 사이에 껍질이 끼어, 가운데에 세로로 긴 이음매가 생겼어요. 껍질이 끼지 않은 보통 갈래에서는 이런 이음매 대신 갈래 사이에 껍질이 솟은 줄이 보여요.',
          credit: 'Duncan R Slater', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Included_bark_junction.JPG',
          want: '두 줄기 사이에 껍질이 끼어 이음매가 생긴 갈래'
        }
      },
      {
        label: '껍질을 벗기면',
        scale: '갈래 꼭대기의 나뭇결',
        text: '굵기가 비슷한 두 줄기가 갈라지는 갈래에서 껍질을 벗기면, 갈래 꼭대기의 나뭇결이 곧게 뻗지 않고 물결치며 서로 얽혀 있어요. 영국 연구진은 유럽개암나무(Corylus avellana) 갈래를 [[마이크로 CT]]로 들여다봤어요. 갈래 꼭대기 나무에는 물이 지나는 관(물관)이 갈래 아래 줄기 나무의 37%밖에 없었어요. 대신 물관끼리 얽힌 정도는 줄기 나무의 22배가 넘었어요. 같은 연구진의 2015년 연구에서는, 결을 가로질러 잡아당길 때 이 자리 나무가 버틴 힘이 갈래 아래 줄기 나무의 2배쯤이었어요.',
        photo: {
          src: 'assets/img/tree-fork-grain.jpg',
          size: [1280, 960],
          alt: '껍질을 벗긴 나무 겉면을 가까이 찍은 흑백 사진. 나뭇결이 물결과 소용돌이 모양으로 이리저리 휘며 얽힌 모습',
          caption: '구주물푸레나무(Fraxinus excelsior) 갈래의 겉껍질과 속껍질을 벗겨 드러난 나뭇결이에요. 나뭇결이 곧게 뻗지 않고 물결치거나 소용돌이치며 얽혀 있어요. 흑백 사진이에요.',
          credit: 'Duncan R Slater', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Interlocking_grain_at_a_tree_fork.jpg',
          want: '껍질을 벗긴 갈래 꼭대기의 얽힌 나뭇결'
        }
      },
      {
        label: '전자현미경으로',
        scale: '쪼갠 면, b와 d의 막대 100 µm',
        text: '갈래 꼭대기 한가운데 나무를 쪼갠 면을 [[주사전자현미경]]으로 보면, 섬유가 결을 따라 매끈하게 갈라져 있지 않아요. 이리저리 찢기거나 나선 모양으로 비틀리며 끊겨 있어요. 2017년 유럽개암나무 갈래 30개를 시험한 연구에서, 이 나무를 쪼개는 데 든 에너지는 갈래 아래 줄기 나무의 약 7배였어요. 논문에 나온 두 평균값(537.1 J/m²와 77.9 J/m²)을 이 페이지에서 나눠 본 값이에요. 이 자리 나무는 더 촘촘하기도 해요. 얼마나 더 촘촘한지는 연구마다 달라서, 2015년 연구에서는 갈래 아래 줄기보다 13.4%, 2017년 연구에서는 다른 자리보다 약 22% 더 촘촘했어요.',
        photo: {
          src: 'assets/img/tree-fork-fracture-sem.jpg',
          size: [600, 556],
          alt: '주사전자현미경으로 찍은 회색 사진 네 장. 쪼갠 나무 면에서 가는 섬유들이 이리저리 찢기고 비틀리며 일어난 모습',
          caption: '유럽개암나무 갈래 꼭대기 한가운데 나무를 당겨 쪼갠 면을 주사전자현미경으로 찍었어요. a는 쪼갠 면이 나뭇조각처럼 거칠게 일어난 모습, b는 섬유가 고르지 않게 끊긴 모습, c는 섬유가 가로로 끊긴 모습, d는 섬유가 나선 모양으로 비틀리며 끊긴 모습이에요. b와 d의 막대는 100 µm예요.',
          credit: 'Özden 외 2명 (2017), Trees 그림 10', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1007/s00468-016-1516-0',
          want: '갈래 꼭대기 한가운데 나무를 쪼갠 면의 현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'treebranch',
      steps: [
        '나무는 껍질 바로 안쪽의 [[형성층]]에서 해마다 새 나무를 한 겹씩 만들어 굵어져요. 미국 산림청의 알렉스 샤이고(Alex Shigo)는 12,000그루가 넘는 나무를 잘라 보고, 가지 밑동이 자라는 방식을 이렇게 설명했어요. 자라는 철마다 가지 쪽 나무가 먼저 밑동을 감싸고, 조금 늦게 자란 줄기 쪽 나무가 그 위를 다시 감싸서 불룩한 [[가지 깃]]이 된다는 거예요. 2010년 슬레이터와 동료는 이 설명이 틀렸다고 했어요. 2012년 미국 산림청의 케빈 스미스(Kevin T. Smith)는 이 반론이 가지와 갈래를 제대로 나누지 않았다고 반박했어요. 슬레이터도 같은 호에 다시 답했어요.',
        '꺾인 모서리에는 힘이 몰려 [[응력]]이 커져요. 불룩한 가지 깃은 가지와 줄기 사이를 꺾인 곳 없이 둥글게 이어요. 2006년 울리히 뮐러 등은 독일가문비 가지 밑동에 힘을 주고, 똑같은 모양의 플라스틱 모형과 늘어나는 정도를 견줬어요. 진짜 가지 밑동이 훨씬 고르게 늘어났어요. 연구진은 버틸 수 있는 힘에 견주어 힘이 고르게 나뉜 것으로 보고, 모양과 함께 나무의 성질도 알맞게 바뀐 덕분이라고 설명했어요. 그런데 2015년 뮐러 등은 이 나무의 가지 밑동 위쪽에서 먼저 갈라지는 조직을 찾았어요. 가지가 너무 센 힘을 받으면 이 조직이 지그재그로 갈라져, 줄기는 지키고 금은 작은 곳에 가둬요.',
        '굵기가 비슷한 두 줄기가 갈라지는 갈래에서는, 갈래 꼭대기 한가운데에 나뭇결이 이리저리 얽힌 단단한 나무가 생겨요. 이 나무가 차지하는 폭은 쪼개진 면 폭의 5분의 1쯤밖에 안 돼요. 그런데 유럽개암나무 갈래에서 이 부분만 파내자 갈래가 버티는 힘이 약 32% 줄었어요. 바깥쪽 5분의 4를 파냈을 때는 49% 줄었으니, 가운데 좁은 부분이 큰 몫을 하는 셈이에요. 얽힌 나무를 쪼개려면 섬유를 길이 방향으로 늘여 가로로 끊어야 해요. 그래서 결을 따라 쪼개지는 보통 나무보다 큰 힘이 들어요.',
        '두 줄기 사이에 껍질이 끼면 이 얽힌 나무가 생기지 못해서, [[끼인 껍질]]이 있는 갈래는 쪼개지기 쉬워요. 2021년 유럽개암나무 갈래 117개를 당겨 부러뜨린 실험에서, 껍질이 넓게 낀 갈래는 껍질이 끼지 않은 갈래가 버틴 힘의 평균 54%밖에 버티지 못했어요. 이런 갈래 둘레는 혹처럼 부풀기도 해요. 마테크는 혹이 클수록 쪼개지기 쉽다고 보았어요. 하지만 이 실험에서는 혹의 크기로 버티는 힘을 가늠할 수 없었어요. 여러 나라의 다 자란 나무에서 쪼개진 껍질 낀 갈래 110개의 사진에서도, 혹이 거의 없던 갈래가 가장 많았어요. 슬레이터는 혹을 약한 곳을 메우려고 덧자란 나무로 보았어요.',
        '독일 카를스루에 원자력연구센터의 물리학자 클라우스 마테크는 가지 밑동처럼 나무가 꺾인 곳을 덧자란 나무로 메우는 모습을 눈여겨봤어요. 그리고 ‘나무는 힘이 몰리는 곳에 나무를 더 붙여, 겉면 어디에나 힘이 고르게 걸리도록 자란다’는 규칙을 끌어냈어요. 1990년에는 이 규칙대로 컴퓨터 속 부품을 나무처럼 ‘자라게’ 하는 설계법 CAO를 발표했어요. 다만 이 규칙이 나무의 어느 자리에서나 맞는지는 아직 연구자들 사이에 의견이 갈려요.'
      ]
    },
    principle: '힘이 몰리는 곳에는 재료를 더 붙이고 힘을 덜 받는 곳에는 덜 붙여 꺾인 모서리를 둥글게 메우면, 재료를 아끼면서도 쉽게 금이 가지 않는 이음매를 만들 수 있다.',
    human: [
      {
        name: 'CAO로 다듬은 자동차 부품',
        text: '마테크 연구 팀이 1990년에 발표한 CAO는 컴퓨터로 부품 속 힘을 계산해, 힘이 몰리는 곳은 나무가 자라듯 조금씩 부풀리고 힘을 덜 받는 곳은 줄이기를 되풀이해요. 2000년 독일 과학 잡지 보도에 따르면 BMW, 오펠(Opel), 사브(Saab) 같은 자동차 회사들이 CAO로 부품을 덜 부러지게 만들고 있었어요. 이어 나온 SKO로 필요 없는 재료를 덜어 내 부품을 가볍게 만들기도 했어요. 마테크 연구실 출신인 오펠 담당자는 한 부품 속 지나치게 큰 [[응력]]을 처음 설계보다 63% 낮췄다고 했어요. 또 이런 방법을 쓰면 부품마다 무게를 약 10~20% 줄일 수 있다고 어림했어요. 회사 담당자가 밝힌 값이고, 따로 확인할 자료는 찾지 못했어요. 같은 기사에 따르면 그때까지 카를스루에 연구센터가 기업에 판 CAO와 SKO 사용권은 40개였어요. 마테크는 이를 “우스울 만큼 적다”고 했어요. 2004년 같은 잡지 기사는 그 수를 약 100개라고 적었어요.'
      },
      {
        name: '척추를 고정하는 뼈 나사',
        text: '나사는 머리 아래부터 나사산의 홈을 지나 끝까지, 꺾인 곳이 줄줄이 이어져 있어요. 마테크는 나사를 ‘꺾인 곳이 빽빽하게 늘어선 것’이라며 가장 부러지기 쉬운 물건 가운데 하나로 꼽았어요. 마테크 연구 팀은 1992년, 의료기기 회사 에스큘랍(Aesculap)의 연구자와 함께 척추뼈에 박는 나사의 모양을 다듬은 연구를 발표했어요. 2004년 독일 과학 잡지 보도에 따르면, 에스큘랍은 척추를 고정하는 새 뼈 나사를 카를스루에의 CAO 프로그램으로 다듬게 했어요. 마테크는 이 기사에서 “그게 1999년이었고, 그 뒤로 이 나사가 부러졌다고 알려진 경우는 하나도 없다”고 말했어요. 마테크 자신의 말이고, 이를 확인할 수 있는 회사나 병원의 자료는 찾지 못했어요.'
      },
      {
        name: '당김 삼각형과 국제 표준',
        text: '마테크는 나무 밑동에서 줄기와 땅이 꺾여 만나는 모서리를 [[판근]]이 비스듬히 이어 주는 모습에 주목했어요. 그리고 2005년, 꺾인 모서리를 삼각형 몇 개로 이어 메우는 ‘당김 삼각형’ 방법을 만들었어요. 컴퓨터로 힘을 계산하거나 복잡한 수학을 쓰지 않고, 그림만 그려 모양을 정할 수 있어요. 2015년에 나온 생체모방 구조 설계 국제 표준(ISO 18459)에는 CAO, SKO, 그리고 섬유 방향을 힘이 흐르는 쪽에 맞추는 CAIO와 함께 이 방법이 실렸어요. 카를스루에 공과대학교(KIT)는 2010년 보도자료에서, 산업 현장이 이미 마테크가 찾은 모양으로 부품을 몇 초 만에 다듬는다고 밝혔어요. KIT가 스스로 밝힌 내용이고, 어디에 얼마나 쓰였는지 공개된 자료는 적어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '재료는 모두 나무예요. 가지 밑동은 둥근 모양으로, 갈래 꼭대기는 얽힌 나뭇결로 이음매를 튼튼하게 해요. 다만 갈래 꼭대기의 나무는 더 촘촘하고, 가지 밑동의 나무도 성질이 조금 달라요.' },
        { id: 'energy', note: '나무는 어디에나 똑같이 두껍게 자라지 않아요. 가지 밑동은 불룩하게, 갈래 꼭대기는 더 촘촘하게 만들어요. 마테크는 나무가 힘을 받는 곳에만 나무를 덧붙여 재료를 하나도 헛되이 쓰지 않는다고 말했어요. 다만 이 말이 언제나 맞는지는 아직 의견이 갈려요.' }
      ],
      ethos: '나무는 설계도 없이, 자라면서 받는 힘에 맞춰 모양을 다듬어 가요. 마테크는 이 모습을 흉내 내 부품을 덜 부러지고 가볍게 만드는 방법을 만들었고, 그 방법은 국제 표준에도 실렸어요. 그런데 나무가 정말 언제나 힘을 고르게 맞추며 자라는지는 아직 의견이 갈려요. 갈래의 혹을 두고는 마테크의 규칙과 실험 결과가 엇갈리기도 했어요. 자연에서 얻은 생각이 공학에서 잘 통했다고 해서, 그 생각이 자연을 모두 설명한다고 할 수는 없어요. 흉내 낸 방법이 잘 통하는지와 자연을 바르게 이해했는지는 따로따로 확인해야 해요.'
    },
    papers: ['tree-shape-optimization', 'hazel-fork-grain', 'cherry-wind-stress'],
    sourcesNote: '가지 깃과 가지치기 이야기는 샤이고의 1985년 논문(「Canadian Journal of Botany」)에서 가져왔어요. 이를 둘러싼 논쟁은 「Arboricultural Journal」에 실린 슬레이터 등의 2010년 글, 스미스의 2012년 편지와 슬레이터의 답글에서 왔어요. 뮐러가 참여한 연구는 2006년, 2018년, 2026년 「Trees」 논문과 2015년 「Scientific Reports」 논문이에요. 갈래의 숫자는 위의 2014년 논문, 슬레이터와 에노스(Ennos)의 2013년, 2015년 논문, 외즈덴(Özden) 등의 2017년 논문, 슬레이터의 2021년 논문에서 나왔어요. 갈래 실험은 모두 영국 연구진이 유럽개암나무로 해서, 다른 나무도 같은지는 더 연구가 필요해요. 마테크의 규칙과 단서는 그의 1990년 논문 두 편, 슬레이터의 반론은 2016년 글에서 가져왔어요. 자동차 부품과 뼈 나사는 「빌트 데어 비센샤프트(bild der wissenschaft)」의 2000년, 2004년 기사와 1992년 나사 논문에서 왔어요. 당김 삼각형은 마테크의 2007년 논문, 2010년 학술대회 논문(Design and Nature V), KIT의 소개 글과 보도자료로 확인했어요. ISO 18459는 표준 기관들의 소개 글로 확인했어요. 안전 안내는 기상청의 강풍, 대설 안내와 소방청의 벌 쏘임 대처법을 따랐어요.',
    people: ['mattheck'],
    outside: {
      title: '잎이 진 나무에서 가지 밑동과 갈래 찾기',
      steps: [
        '바람이 세거나 눈이 많이 오는 날에는 나가지 않아요. 늦가을부터 이른 봄 사이, 잎이 진 공원이나 학교의 나무를 골라요. 가지가 줄기에 붙는 곳이 불룩한지, 주름진 껍질이 고리처럼 가지를 감싸는지 살펴 그림으로 그려요. 굵은 가지와 가는 가지, 서로 다른 나무도 견줘 봐요.',
        '줄기가 두 갈래로 나뉜 곳을 찾아요. 갈래 사이에 껍질이 솟은 줄이 있는지, 아니면 껍질이 안으로 말려 들어가 세로로 긴 이음매가 생겼는지 적어요. 이음매가 있다면 그 둘레가 혹처럼 부풀었는지도 적어요. 여러 나무를 살펴, 이음매가 있는 갈래가 몇 개인지 세어 봐요.',
        '가지를 잘라 낸 자리를 찾아요. 잘린 자리 둘레에 새로 자란 나무가 두툼한 테처럼 감싸 들어오는 모습을 볼 수 있어요. 불룩한 가지 깃을 남기고 자른 자리와, 줄기에 바짝 붙여 자른 자리를 견줘 봐요. 샤이고의 실험에서는 가지 깃을 다치게 하거나 잘라 낸 자리에 테가 더 두껍게 생겼어요. 잘 아문 것처럼 보이지만, 실은 줄기까지 다쳐서 생긴 테예요. 그런 자리에서는 줄기 속으로 병균이 빠르고 넓게 퍼졌어요.'
      ],
      tip: [
        '기상청은 강풍이 불 때 쓰러질 위험이 있는 나무 밑을 피하라고 안내해요. 눈길에서는 바닥이 넓은 운동화를 신고, 장갑을 껴 손을 주머니에 넣지 않고 걸어요.',
        '나무에 오르지 말고, 껍질을 벗기거나 가지를 꺾지도 말고 눈으로만 살펴요. 나무에 난 상처로 병균이 들어갈 수 있어요. 나무에서 벌집을 보면 건드리지 말고, 머리를 감싸고 20 m 이상 떨어진 곳으로 피한 뒤 119에 알려요.'
      ],
      guides: [
        { title: '강풍 때 행동요령(기상청)', url: 'https://www.weather.go.kr/w/hazard/safety-guide/strong-wind.do' },
        { title: '대설 때 행동요령(기상청)', url: 'https://www.weather.go.kr/w/hazard/safety-guide/heavy-snow.do' },
        { title: '벌집을 봤을 때(소방청, 정책브리핑)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148970257' }
      ]
    },
    think: '마테크는 껍질이 낀 갈래의 혹이 클수록 위험하다고 보았고, 슬레이터는 혹이 약한 곳을 메우려고 덧자란 나무라고 보았어요. 둘 중 누구의 생각이 맞는지 가리려면, 어떤 갈래들을 어떻게 견줘 보면 좋을까요?'
  },
  /* ------------------------------------------------------------ 살비니아 */
  {
    id: 'salvinia',
    status: 'ready',
    organism: '살비니아',
    sciName: 'Salvinia molesta',
    group: '식물',
    functions: ['repel-water'],
    way: { 'repel-water': '거품기 모양 털 사이에 공기를 가둬 물속에서도 젖지 않아요' },
    kin: [{ id: 'white-beetle', why: '비늘 속 가는 실 사이에 공기를 품어, 흰 물감 없이 하얘요' }],
    level: 'form',
    question: '살비니아 잎은 어떻게 물에 잠겨도 윗면이 젖지 않을까?',
    teaser: '잎 윗면의 거품기 모양 털이 물속에서도 은빛 공기층을 붙잡아, 윗면이 젖지 않아요.',
    summary: {
      problem: '살비니아는 따뜻하고 양분이 많으며 느리게 흐르는 민물 위에 떠서 자라는 작은 고사리예요. 물 위에 뜬 잎도 때때로 물속으로 밀려 들어가요. 연구진은 잎이 이렇게 잠깐 잠겨도 제 일을 하려면 윗면이 마른 채로 있어야 한다고 봐요.',
      strategy: '잎 윗면에는 왁스로 덮인 털이 숲처럼 서 있어 물을 튕겨요. 털마다 가닥 네 개가 꼭대기에서 거품기처럼 모이는데, 맨 끝만 왁스가 없어 물과 친해요. 물에 잠기면 이 끝이 물 표면을 살짝 붙들고, 털 사이에 갇힌 공기는 용수철처럼 버텨 공기층이 오래 남아요.',
      human: '배 바닥에 공기층을 입혀 마찰을 줄이는 필름과 표면(연구와 시제품), 물 위 기름을 걷어 내는 천 장치(시제품)'
    },
    note: '살비니아가 공기층을 지키는 비결로는 흔히 ‘물과 친한 털끝’이 꼽혀요. 2010년 연구가 이 끝이 물 표면을 붙든다는 것을 밝혀 널리 알려졌어요. 그런데 2020년 연구진이 힘을 재어 계산해 보니, 털끝이 붙드는 힘은 공기층을 지키는 힘의 약 1%였어요.',
    noteMore: '연구진은 나머지 약 99%를 털 사이에 갇힌 공기가 용수철처럼 버티는 힘으로 보았어요. 자주 인용되는 ‘마찰 30% 감소’도 2013년의 느린 끌기 실험(초속 0.5 m)에서, 줄어든 힘을 계산한 마찰과 견준 값(약 31%)이에요. 실제 배와 비슷한 조건에서 시험한 유럽 연구 사업에서는 최대 9%였어요. 우리나라에 사는 생이가래(Salvinia natans)도 같은 무리지만, 털 가닥 끝이 서로 붙어 있지 않아 거품기 모양이 아니에요.',
    observe: {
      text: '살비니아는 연못이나 느린 물 위에 떠서 자라는 작은 고사리예요. 마디마다 잎이 세 장씩 나는데, 두 장은 물 위에 뜨고 한 장은 물속에 늘어져 뿌리 일을 해요. 물 위 잎의 윗면은 물을 튕기지만, 뒷면과 물속 잎은 물과 친해 늘 물에 닿아 있어요. 물 위 잎을 물속으로 눌러 넣으면 잎이 거울처럼 은빛으로 반짝여요.',
      photo: {
        src: 'assets/img/salvinia-underwater-silver.jpg',
        size: [1280, 853],
        alt: '어두운 물속에 잠긴 연두색 살비니아 잎 여러 장. 잎 겉이 거울처럼 은빛으로 반짝여요',
        caption: '물속에 잠긴 살비니아 몰레스타(Salvinia molesta) 잎이에요. 잎이 은빛으로 반짝이는 것은, 잎이 붙잡은 공기층과 물이 맞닿은 면에서 빛이 되비치기 때문이에요. 이 페이지에서 ‘살비니아’라고 하면 대부분 이 종을 말해요.',
        credit: 'Issempa', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Luftschicht_S_molesta.JPG',
        want: '물속에 잠겨 은빛으로 빛나는 살비니아 잎'
      }
    },
    zoom: [
      {
        label: '돋보기로',
        scale: '털 높이 2 mm 남짓',
        text: '잎 윗면에는 털이 잔디처럼 빽빽하게 서 있어요. 1 mm²마다 선 털은 2014년 연구에서 약 1.6개, 2020년 연구에서 약 3개로 연구마다 달랐어요. 털 높이도 조금씩 달라요. 2017년에 여러 연구를 정리한 논문에는 최대 약 2.2 mm로 나오지만, 2014년 연구에서 털이 가장 높은 잎 한가운데를 재니 평균 약 2.6 mm였어요. 털은 잎 가장자리로 갈수록 낮아져요. 물방울은 털 꼭대기에만 얹혀 동그란 모양을 지켜요.',
        photo: {
          src: 'assets/img/salvinia-drop-on-hairs.jpg',
          size: [1280, 850],
          alt: '연두색 살비니아 잎에 빽빽하게 선 작은 털들 위로 투명한 물방울 하나가 동그랗게 얹혀 있어요',
          caption: '살비니아 몰레스타 잎 위의 물방울이에요. 물방울이 털 꼭대기에만 얹혀 동그란 모양을 지켜요. 잎을 덮은 작은 고리 같은 것이 하나하나의 털이에요.',
          credit: 'W. Barthlott, Lotus-Salvinia.de', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salvinia_molesta_%C2%A9_W._Barthlott,_Lotus-Salvinia.de.jpg',
          want: '살비니아 잎의 털 위에 얹힌 물방울'
        }
      },
      {
        label: '전자현미경으로',
        scale: '거품기 부분 폭 약 0.6 mm',
        text: '[[주사전자현미경]]으로 보면 털 하나하나가 거꾸로 세운 거품기 같아요. 굵은 기둥 위에서 세포가 한 줄로 이어진 가닥 네 개가 갈라져 올라가, 꼭대기에서 다시 만나요. 2014년 연구에서 잰 거품기 부분은 길이 약 1 mm, 폭 약 0.6 mm였어요. 살비니아 무리 안에서도 종마다 털 모양이 달라요. 꼭대기가 붙은 거품기 털은 살비니아 몰레스타와 살비니아 빌로바(Salvinia biloba) 같은 몇몇 종에만 있어요.',
        photo: {
          src: 'assets/img/salvinia-eggbeater-sem.jpg',
          size: [1024, 768],
          alt: '전자현미경으로 본 흑백 사진. 털 세 개의 꼭대기에서 네 가닥이 거꾸로 세운 거품기처럼 모이고, 가운데 털끝에 빨간 네모가 그려져 있어요',
          caption: '살비니아 몰레스타의 털을 주사전자현미경으로 본 모습이에요. 가닥 네 개가 올라가 꼭대기에서 다시 모여요. 여러 배율의 사진을 이어 붙인 원래 사진에서 c 칸만 잘라 왔어요. 빨간 네모와 선은 다음 단계 사진(d 칸)에서 더 크게 본 곳을 가리키고, 오른쪽 아래 막대는 100 µm예요.',
          credit: 'Issempa (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salvinia_zoom_in_e.jpg',
          want: '전자현미경으로 본 거품기 모양 털'
        }
      },
      {
        label: '털끝을 더 크게',
        scale: '털 꼭대기의 끝 세포',
        text: '네 가닥이 만나는 꼭대기를 더 크게 보면, 맨 끝 세포들은 겉이 매끈해요. 그 아래 가닥 겉은 오돌토돌한데, 바로 물을 튕기는 [[왁스 결정]]이에요. 왁스로 덮인 가닥은 물이 털 사이로 스며들지 못하게 막고, 왁스가 없는 끝 세포는 물과 친해 물 표면을 붙들어요. 2023년 이탈리아 연구진은 앞선 연구를 소개하는 논문 첫머리에서, 이 끝 세포들이 이미 죽은 세포라고 적었어요.',
        photo: {
          src: 'assets/img/salvinia-hair-tip-sem.jpg',
          size: [1024, 768],
          alt: '전자현미경으로 본 털 꼭대기. 네 가닥 끝의 매끈한 세포들이 꽃잎처럼 한데 모여 있고, 그 아래 가닥 겉은 오돌토돌해요',
          caption: '털 하나의 꼭대기를 더 크게 본 모습이에요. 네 가닥의 맨 끝 세포가 한데 모여 있어요. 끝 세포는 겉이 매끈하고, 그 아래 가닥 겉은 왁스 결정으로 오돌토돌해요. 원래 사진에서 d 칸만 잘라 왔고, 빨간 네모는 원래 사진의 다음 칸(e)에서 더 크게 본 곳이에요. 오른쪽 아래 막대는 20 µm예요.',
          credit: 'Issempa (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salvinia_zoom_in_e.jpg',
          want: '전자현미경으로 본 털 꼭대기의 매끈한 끝 세포'
        }
      }
    ],
    how: {
      diagram: 'salvinia',
      steps: [
        '털과 그 사이 잎 겉은 가는 막대 모양의 [[왁스 결정]]으로 덮여 물을 아주 강하게 튕겨요([[초발수]]). 2023년의 한 논문은 물방울이 잎과 이루는 [[접촉각]]이 약 164°라고 적었어요. 그래서 잎이 물에 잠겨도 물이 털 사이로 스며들지 못하고, 털 사이 빈 곳에 공기가 갇혀요.',
        '털 꼭대기의 맨 끝 세포에는 왁스가 없어 물과 친해요. 잎이 잠기면 물 표면이 이 끝에 살짝 붙들려 털과 털 사이에 걸쳐요. 물을 튕기는 털에 물을 붙잡는 끝이 있다는 이 수수께끼를 연구진은 2010년에 ‘살비니아 역설’이라고 불렀어요.',
        '2020년 연구진은 공기층을 지키는 힘이 대부분 갇힌 공기에서 나온다고 보았어요. 털끝의 힘만으로는 압력이 조금(물 깊이 0.6 cm만큼)만 낮아져도 공기가 빠질 계산이었지만, 실제 잎은 그 약 100배의 압력 변화를 견뎠어요. 갇힌 공기는 눌리거나 당겨지면 되돌아가려는 공기 용수철처럼 버티고, 털도 휘어지며 맞춰 줘요. 갇힌 공기를 바깥과 이어 주자 공기층은 곧바로 사라졌어요. 2024년 독일 카를스루에 공과대학교(KIT) 연구진은 기둥을 세운 인공 표면에서도, 공기층이 얇을수록 잘 버티고 둘레가 막혀 있어야 공기 용수철이 제대로 일한다는 것을 보였어요.',
        '공기층은 물이 미끄러지는 길이 돼요. 단단한 바닥에 닿은 물은 바닥에 붙잡혀 멈추지만, 공기는 물보다 [[점성]]이 약 55배 작아서 물을 덜 붙잡아요. 독일 로스토크 대학과 본 대학 연구진은 공기를 붙잡은 인공 섬유 표면 위에서 물의 빠르기를 쟀어요. 2013년 학회 논문에 실린 한 측정에서는 공기층에 맞닿은 물이 멈추지 않고 바깥 물 빠르기의 약 13%로 움직였어요.',
        '하지만 공기층은 영원하지 않아요. 물이 빨리 흐르면 공기가 씻겨 나가고, 깊이 잠길수록 공기가 물에 조금씩 녹아 더 빨리 빠져요. 2022년 연구에서는 공기층을 붙잡는 버섯 모양 돌기 필름도 2 cm보다 깊은 물에서는 공기를 차츰 잃었어요. 살비니아 잎은 대개 물 위에 떠 있다가 잠깐씩 잠기지만, 배 바닥은 늘 깊은 물속에서 빠르게 움직여요.'
      ]
    },
    principle: '물을 튕기는 털 사이에 공기를 가두고 털끝으로 물 표면을 붙들면, 갇힌 공기가 용수철처럼 버텨 물속에서도 공기층을 오래 지키고 물의 마찰을 줄일 수 있다.',
    human: [
      {
        name: '배 바닥에 공기층 입히기',
        text: '빌헬름 바르틀로트 연구 팀은 2002년부터 배 바닥을 공기층으로 감싸 마찰을 줄이려 했고, 로스토크 대학과 KIT도 함께했어요. 2013년 로스토크 대학은 물을 튕기는 짧은 섬유를 입힌 날개 모양 판을 물속에서 초속 0.5 m로 끌었어요. 끄는 힘이 줄어든 양은 계산한 마찰의 약 31%였어요. 하지만 성공한 측정은 세 번뿐이었고, 섬유 끝은 살비니아처럼 물과 친하지 않았으며 더 빨리 끌면 공기가 금방 씻겨 나갔어요. 세계 배 연료의 약 13%를 아낀다는 2019년 값도 마찰이 20% 준다고 친 계산이라, 연구진도 좋게 잡은 값이라고 했어요. 같은 해 KIT는 조건을 밝히지 않고 마찰을 약 20% 줄였다고 했고, 이 기술을 팔 회사도 세웠다고 알렸어요. 2018~2022년에는 KIT 등이 참여한 유럽 연구 사업 에어코트(AIRCOAT)에서 배에 붙이는 필름을 시험했어요. 실제 배와 비슷한 조건의 빠른 속도에서 마찰이 최대 9% 줄었고, 바다를 오가는 배에 붙인 시험 조각은 몇 주 뒤에도 멀쩡했어요. 하지만 바다에 몇 달 둔 필름에는 생물이 자랐고 만드는 값도 비쌌어요. 배에 쓰이는 제품은 2026년 12월까지 찾지 못했어요.'
      },
      {
        name: '털 대신 그물과 버섯 돌기, 더 작은 인공 털',
        text: '털을 그대로 본뜬 인공 표면은 약해서 쉽게 망가져요. 그래서 바르틀로트 연구 팀은 2019년에 에어그리드(AirGrid)를 내놓았어요. 물을 튕기는 촘촘한 그물을 표면에서 조금 떨어뜨려 덮고, 그 아래에 공기를 가두는 표면이에요. 시제품은 수조의 물 표면 가까이에서 2주 넘게 공기층을 지켰고, 아래에서 작은 공기 방울을 불어 넣어 빠진 공기를 다시 채울 수도 있었어요. 2022년에는 버섯 모양 돌기 필름을 시험했어요. 원래 물건을 붙이는 데 쓰려고 공장에서 많이 만드는 필름이에요. 깊이 약 5 mm의 물에서는 2주 동안 공기층을 붙잡았지만, 2 cm보다 깊은 물에서는 공기가 차츰 빠졌어요. 이탈리아 기술연구소(IIT) 연구진은 2023년에 레이저로 높이 0.1 mm인 거품기 털을 만들고, 살비니아처럼 끝만 물과 친하게 해 보았어요. 그런데 이 크기에서는 털 전체가 물을 튕기는 표면이 물 압력을 견디며 공기를 더 많이 지켰어요. 이 인공 털 표면들은 폭 5 mm인 물길이 난 [[미세 유체 칩]]에서 물을 흐르게 하는 데 드는 에너지를 34~41% 아꼈어요. 모두 아직 연구실 단계예요.'
      },
      {
        name: '물 위 기름을 걷어 내는 BOA',
        text: '살비니아 잎은 물은 튕기지만 기름은 반겨요. 물 위에 뜬 원유 방울에 잎을 대면 몇 초 만에 기름이 털 사이로 빨려 들어가 잎 위로 옮겨 가요. 2020년 본 대학과 아헨 공과대학 연구진은 이 성질을 닮은 천을 골라 장치 BOA(Bionic Oil Adsorber)를 내놓았어요. 물에 뜬 통 가장자리에 천을 걸어 두면, 기름만 천을 타고 통 안으로 흘러들어요. 전기나 약품 없이 움직여요. 2023년 논문에 따르면 경유로 한 실험에서 이 천 1 m²는 1시간에 최대 4 L를 옮겼어요. 논문은 시제품의 천 둘레(80 cm)로 계산하면 장치 한 대가 1시간에 경유 약 3 L를 걷어 낼 수 있다고 적었어요. 연구진은 강이나 호수에 흘린 연료를 걷어 내는 데 쓰려 해요. 하지만 작은 항구나 연못 같은 실제 환경에서의 시험은 아직 남아 있다고 적었어요. 2020년과 2023년 논문 모두 저자 한 명이 독일 회사 하임바흐(Heimbach) 소속이었어요. 파는 제품은 2026년 12월까지 찾지 못했어요.',
        photo: {
          src: 'assets/img/salvinia-oil-leaf.jpg',
          size: [1280, 394],
          alt: '핀셋에 잡힌 연두색 살비니아 잎이 물 위의 검은 기름 방울에 닿아 기름을 빨아들이는 모습을 차례로 찍은 사진 세 장',
          caption: '살비니아 몰레스타 잎을 핀셋으로 잡아 물 위에 뜬 검은 기름 방울에 대 보았어요. 왼쪽에서 오른쪽으로 갈수록 기름이 잎의 털 사이로 빨려 들어가 물 위에서 사라져요. BOA 장치가 아니라, 장치의 본보기가 된 잎의 모습이에요.',
          credit: 'Wilhelm Barthlott', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salvinia_Oil_Adsorption_(c)_W.Barthlott.jpg',
          want: '물 위의 기름을 빨아들이는 살비니아 잎'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '물을 튕기는 표면이라도 생김새에 따라 붙잡는 공기의 양과 버티는 시간이 달라요. 연잎도 물에 잠기면 공기층을 붙잡지만 두께가 약 15 µm로 얇고 오래가지 않아요. 살비니아는 높이 2 mm 남짓한 거품기 털 사이에 공기를 가둬요. 2014년 연구에서 살비니아 무리의 잎은 1 m²마다 공기를 최대 1 L까지 붙잡았어요. 휘어지는 털과 왁스 없는 끝까지 써서 그 공기를 오래 지켜요.' },
        { id: 'energy', note: '살비니아는 펌프 없이 털과 갇힌 공기만으로 공기층을 지켜요. 배 바닥에 공기 방울을 불어넣는 기술은 이미 쓰이지만, 방울을 만들 때 에너지가 들어요. 본 대학은 2019년에 그래서 아끼는 양이 아주 적다고 했어요. 다만 국제해사기구(IMO) 자료에는 그 에너지를 빼고도 한 해 2~8%를 아낀 배가 나와요. 공기를 붙잡는 표면도 깊은 물에서는 공기를 다시 채워야 해요. 에어그리드 연구진은 두 기술을 합치는 길을 가장 유망하게 봤어요.' },
        { id: 'curbs', note: '살비니아 몰레스타는 번식할 수 있는 [[포자]]를 만들지 못해 끊어진 조각으로만 늘어나요. 그런데도 1930년 무렵부터 고향인 브라질 남동부를 떠나 여러 따뜻한 나라로 옮겨져, 물 위를 두껍게 덮고 물속 빛과 산소를 줄였어요. 1981년 호주 연구진은 살비니아를 먹는 작은 바구미로 그 나라에서 가장 큰 무리를 줄였다고 「네이처」에 발표했어요. 먹고 먹히는 관계로 넘침을 다스리는 자연의 방법을 사람이 빌린 셈이에요.' }
      ],
      ethos: '살비니아에게서는 물을 튕기는 왁스, 물을 붙드는 끝, 휘어지는 털, 갇힌 공기를 한데 엮어 물속에서도 마른 자리를 지키는 법을 배울 수 있어요. 하지만 사람이 만든 공기층 표면은 아직 연구실 실험, 실제에 가까운 조건의 큰 규모 실험, 몇 주에서 몇 달 동안의 바다 시험에 머물러 있어요. 실제 배에서 몇 달씩 공기층을 지키며 마찰을 줄이는 제품은 2026년 12월까지 찾지 못했어요. 그리고 살비니아 몰레스타는 배울 스승이지만, 들여와 기르거나 퍼뜨려서는 안 돼요. 국제자연보전연맹(IUCN)의 전문가 모임은 이 식물을 세계에서 가장 해로운 침입 외래종 100가지 가운데 하나로 꼽았어요.'
    },
    papers: ['salvinia-paradox', 'salvinia-air-spring', 'salvinia-mushroom-foil'],
    sourcesNote: '우리나라 「유입주의 생물 지정 고시」는 살비니아 몰레스타와 살비니아 빌로바를 모두 큰생이가래라고 불러요. 국가표준식물목록에는 두 종 다 아직 없어요. 위 논문 말고도 여러 자료를 썼어요. 털의 생김새와 크기는 2009년, 2014년, 2017년 논문, 잎이 잠기는 까닭과 점성, 연잎 공기층은 여러 연구를 정리한 2016년 논문을 봤어요. BOA는 2020년과 2023년 논문을 봤고, 접촉각 164°도 이 2023년 논문에 나와요. 인공 표면의 공기 용수철은 2024년 KIT 논문, 이탈리아 연구진의 인공 털은 2023년 논문이에요. 끌기 실험과 물 빠르기는 2013년 독일 학회 논문집, 연료 13%와 에어그리드는 2019년 논문들에서 왔어요. 에어코트는 유럽연합 연구 정보 서비스(CORDIS)의 사업 보고, KIT의 20%와 새 회사는 2019년 KIT 보도자료예요. ‘좋게 잡은 값’과 공기 방울 기술 이야기는 2019년 본 대학 보도자료, 공기 방울 기술로 아낀 에너지는 국제해사기구의 누리집이에요. 사는 곳과 잎이 나는 모양, 번식과 퍼짐, 피해는 국제자연보전연맹의 침입종 자료와 1981년 「네이처」 논문을 봤어요. 우리나라 규제는 이 고시(2025년 12월 30일)와 법제처 찾기 쉬운 생활법령정보에서 확인했어요. 물가 안전은 행정안전부 어린이 누리집, 생이가래가 사는 곳은 김해시 누리집을 봤어요.',
    people: ['barthlott'],
    outside: {
      title: '물에 담근 잎이 은빛으로 빛나는지 보기',
      steps: [
        '투명한 컵에 물을 담고, 시장에서 산 양배추의 바깥쪽 잎과 상추 잎을 한 장씩 준비해요. 먼저 두 잎에 물방울을 떨어뜨려, 어느 잎에서 물방울이 동그랗게 굴러가는지 봐요.',
        '두 잎을 숟가락으로 눌러 물속에 담그고, 옆에서 손전등을 비춰 봐요. 어느 잎이 거울처럼 은빛으로 빛나나요? 은빛이 보이면 잎과 물 사이에 얇은 공기층이 붙잡혀 있다는 뜻이에요.',
        '담근 채로 1분, 10분, 1시간 뒤에 다시 보고, 은빛이 언제까지 남는지 적어 봐요. 꺼낸 잎이 젖었는지도 만져 봐요. 물속에서 며칠에서 몇 달까지 공기층을 지킨다는 살비니아와 무엇이 다를지 생각해 봐요.'
      ],
      tip: [
        '살비니아 몰레스타(큰생이가래)는 우리나라에서 [[유입주의 생물]]이라, 승인 없이 들여오면 안 돼요. 수족관이나 연못에서 기르던 물풀은 어떤 것이든 냇물이나 저수지에 절대 버리지 마세요. 다른 나라에서는 버려지거나 홍수에 쓸려 나간 살비니아가 퍼져 큰 문제가 됐어요.',
        '우리나라 논과 연못에 사는 생이가래를 만나면 눈으로만 보고, 물가에서는 꼭 어른과 함께 있어요. 공원이나 남의 밭의 식물은 꺾지 말고, 실험이 끝나면 손을 씻어요.'
      ]
    },
    think: '물속에서도 마른 채로 있는 표면이 생긴다면, 배 말고 어디에 써 보고 싶나요?'
  },
  /* ------------------------------------------------------------ 새의 발 */
  {
    id: 'bird-perch',
    status: 'ready',
    organism: '새의 발',
    sciName: 'Forpus coelestis, Sturnus vulgaris',
    group: '동물',
    functions: ['grasp'],
    way: { grasp: '가지에 닿은 뒤에야 굵기와 거칠기에 맞춰 발가락과 발톱을 써요' },
    level: 'process',
    question: '새는 어떻게 굵기도 거칠기도 제각각인 가지에 척척 내려앉을까?',
    teaser: '작은 앵무는 굵기도 겉면도 다른 횃대로 거의 같게 다가가고, 닿은 뒤에야 발가락과 발톱을 맞춰 써요.',
    summary: {
      problem: '새는 나뭇가지뿐 아니라 전깃줄과 조각상에도 내려앉아요. 나뭇가지만 해도 굵기와 모양이 제각각이고, 매끈하거나 거칠거나, 젖어 있거나 이끼가 끼어 있기도 해요. 날아오던 힘을 받아 내면서, 미끄러지지 않게 단단히 붙잡아야 해요.',
      strategy: '2019년 연구에서 작은 앵무는 어느 횃대로 가든 닿기 직전까지 날개와 다리, 발을 거의 같게 움직였어요. 발이 닿은 뒤에야 발가락으로 횃대를 감싸고, 발톱을 끌며 걸 만한 작은 돌기를 더듬어 찾았어요. 처음에는 꽉 쥐었다가 자리를 잡으면 힘을 풀었어요.',
      human: '로봇 다리 스내그(SNAG), 날갯짓 로봇 새 피플랩(P-Flap), 잠자는 새 이야기에서 착안한 드론 다리'
    },
    note: '“잠든 새는 다리를 굽히기만 하면 발가락 힘줄이 저절로 당겨지고 잠겨서, 힘을 하나도 들이지 않고 가지를 쥔다.” 이런 설명이 널리 알려져 있어요. 많은 새의 발가락 [[힘줄]]과 [[힘줄집]]에 서로 맞물리는 돌기와 주름이 있는 것은 사실이에요. 하지만 2012년 미국 연구진은 흰점찌르레기(Sturnus vulgaris)를 살펴보고, 가지에 앉을 때 이 잠금은 발가락 근육이 힘을 줄 때만 일한다고 결론지었어요.',
    noteMore: '잠든 새는 무릎과 발목을 조금만 굽혔고, 가끔 균형을 잡을 때 말고는 발가락 끝 쪽 3분의 2로 막대를 감싸 쥐지도 않았어요. 마취한 새는 정신을 잃자 막대 위에 앉아 있지 못했어요. 힘줄을 끊거나 잠금 구조를 없애는 수술을 받은 새도 다른 새와 비슷하게 막대 위에서 잤어요. 다만 한 종만 살펴본 실험이에요.',
    observe: {
      text: '공원이나 학교 숲에서 새가 나뭇가지에 내려앉는 모습을 지켜봐요. 새는 날개를 펄럭여 속도를 줄이고, 발을 펼치며 가지에 닿아요. 가는 가지는 발가락으로 빙 둘러 감싸 쥐고, 굵은 가지에도 금세 자리를 잡아요. 전깃줄에도 곧잘 앉아요. 내려앉은 뒤에 발을 한두 번 고쳐 딛기도 해요.',
      photo: {
        src: 'assets/img/bird-perch-tit-branch.jpg',
        size: [1280, 854],
        alt: '파란 하늘 아래 잎이 다 떨어진 비스듬한 나뭇가지에 박새가 앉아 있어요. 두 발의 발가락이 가지를 감아쥐고, 발가락 끝에 굽은 발톱이 보여요',
        caption: '서울 근처에서 찍은 박새예요. 잎이 다 떨어진 비스듬한 가지를 두 발로 감아쥐고 있어요. 발이 작게 찍혀 발가락 수를 세기는 어렵지만, 가지를 감싼 발가락 끝에 굽은 발톱이 보여요.',
        credit: 'Jongsun Lee', license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Japanese_Tit,_Seoul,_South_Korea_(194090823).jpg',
        want: '나뭇가지를 발로 감아쥐고 앉은 박새'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '날개 편 길이 약 20 cm',
        text: '2019년 미국 스탠퍼드 대학 연구진은 남아메리카 서쪽에 사는 작은 앵무, 퍼시픽 패럿렛 3마리를 훈련했어요. 50 cm 떨어진 두 횃대 사이를 날아 오가게 하고, 가리킨 횃대로 날아가면 기장 씨앗을 상으로 주었어요. 이 새는 발가락이 앞에 2개, 뒤에 2개예요. 발가락 아랫면에는 말랑한 살(패드)이, 끝에는 단단하고 굽은 발톱이 있어요.',
        photo: {
          src: 'assets/img/bird-perch-parrotlet-feet.jpg',
          size: [1280, 853],
          alt: '주황빛 횃대에 앉은 초록빛 작은 앵무. 분홍빛 발가락이 횃대를 감싸고, 끝이 굽은 발톱이 횃대 앞면에 걸려 있어요',
          caption: '집에서 기르는 퍼시픽 패럿렛(Forpus coelestis) 암컷이에요. 2019년 연구에 쓰인 새와 같은 종이지만, 실험에 참여한 새는 아니에요. 발마다 앞쪽 발가락 2개가 횃대를 감싸고, 끝이 굽은 발톱이 횃대 앞면에 걸려 있어요. 뒤쪽 발가락 2개는 횃대 뒤에 가려 보이지 않아요.',
          credit: 'Harrison Farr from United States of America', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Forpus_coelestis_-pet_on_perch_-female-8b.jpg',
          want: '횃대를 감아쥔 퍼시픽 패럿렛의 발'
        }
      },
      {
        label: '발가락을 가까이',
        scale: '발톱 길이 약 5 mm(패럿렛)',
        text: '2019년 연구진은 죽은 패럿렛 한 마리에서 떼어 낸 발가락 살과 발톱을 여러 표면에 대고 끌어 보았어요. 발가락 살은 세게 누를수록 미끄러지지 않게 버티는 힘, 곧 [[마찰]]도 고르게 커져서 얼마나 버틸지 짐작하기 쉬웠어요. 발톱은 달랐어요. 뾰족한 끝이 아주 작은 돌기에 걸리면, 같은 힘으로 눌러도 발가락 살보다 8배 넘게 버티기도 했어요. 하지만 걸릴 곳이 없으면 미끄러져서, 버티는 힘이 들쭉날쭉했어요. 연구진이 이 값으로 계산해 보니, 여러 발톱이 함께 힘을 나눠 받으면 들쭉날쭉함이 줄었어요. 패럿렛 발톱은 바깥쪽 곡선을 따라 잰 길이가 약 5 mm예요.',
        photo: {
          src: 'assets/img/bird-perch-sparrow-foot-macro.jpg',
          size: [1280, 888],
          alt: '검은 바탕 위의 작은 새 발. 비늘로 덮인 마디진 발가락 끝에 길고 휘어진 발톱이 달려 있어요',
          caption: '북아메리카에 사는 작은 참새목 새, 필드스패로(Spizella pusilla)의 발을 아주 가까이 찍었어요. 오른쪽으로 길게 뻗은 부분은 다리 아랫부분이고, 왼쪽으로 마디마디 굽은 것이 발가락이에요. 발가락은 작은 비늘로 덮여 있고, 끝마다 길고 뾰족하게 휜 발톱이 달려 있어요. 발가락 하나는 가려서 3개만 보여요. 밤에 미국 워싱턴 D.C.의 건물 유리창에 부딪혀 죽은 새의 발이라, 살아 있을 때의 자세는 아니에요. 초점을 조금씩 옮겨 찍은 사진 여러 장을 합쳐서 앞뒤가 모두 또렷해 보여요.',
          credit: 'USGS Bee Inventory and Monitoring Lab from Beltsville, Maryland, USA', license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Field_sparrow,_foot_2015-04-27-07.48.43_ZS_PMax_(16668232253).jpg',
          want: '발가락 비늘과 굽은 발톱이 보이는 작은 새 발의 접사 사진'
        }
      },
      {
        label: '발가락 속을 들여다보면',
        scale: '세로로 자른 참매 발',
        text: '새 발가락을 굽히는 긴 근육들은 발이 아니라 다리 위쪽에 있어요. 거기서 이어진 긴 [[힘줄]]이 발목을 지나 발가락 끝까지 뻗어 있어요. 1990년 미국 연구진은 새를 크게 나눈 무리마다 대표 종을 골라 살펴보았어요. 조사한 종의 대부분은 발가락 힘줄 겉면에 작은 돌기가 있고, 힘줄을 감싼 [[힘줄집]] 안쪽에 주름이 있었어요. 그 짜임은 [[주사전자현미경]] 등으로 더 자세히 들여다보았어요. 연구진은 둘이 맞물려 발가락 마디를 굽은 채로 붙잡아 둔다고 보았어요. 이 구조는 가지에 앉을 때뿐 아니라 헤엄치기, 물가 걷기, 먹이 움켜쥐기, 붙어 있기, 매달리기, 나무 타기에도 쓰이는 것 같다고 했어요. 이 잠금이 실제로 언제 어떻게 일하는지는 그 뒤에도 연구가 이어지고 있어요.',
        photo: {
          src: 'assets/img/bird-perch-goshawk-foot-section.jpg',
          size: [1280, 784],
          alt: '초록 천 위에 놓인, 세로로 자른 참매의 발. 붉은빛 뼈와 근육 아래로 하얀 힘줄이 지나가고, 단면 아래로 노란 발바닥 피부와 검은 발톱이 보여요. 뼈 이름을 나타내는 글자와 별표가 적혀 있어요',
          caption: '독일 연구진이 참매의 오른발을 세로로 잘라 찍은 사진이에요. 크게 다쳐 자연으로 돌려보낼 수 없어서 안락사한 야생 참매의 발이에요. 왼쪽 끝 III은 앞쪽 가운데 발가락, 오른쪽 끝 I은 뒤쪽 발가락이고, 가운데 위로 솟은 TMT는 다리 아래쪽의 긴 뼈예요. 별표(*)를 붙인 하얀 줄기가 발가락을 굽히는 힘줄이고, A는 발바닥 가운데의 도톰한 살(패드)이에요. 다른 글자는 저자가 뼈 이름 등을 적은 거예요. 힘줄의 작은 돌기와 힘줄집 주름은 너무 작아서 이 사진으로는 보이지 않아요. 참매는 먹이를 움켜쥐는 맹금류라 작은 새의 발과는 생김새가 조금 달라요.',
          credit: 'Schwehn 외 7명 (2025), Veterinary Sciences 그림 2a 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/vetsci12050498',
          want: '발가락 속 힘줄이 보이는 새 발의 세로 단면'
        }
      }
    ],
    how: {
      diagram: 'birdperch',
      steps: [
        '먼저 날개로 속도를 줄여요. 연구진은 1초에 3,000장을 찍는 [[고속 카메라]] 5대와 힘을 재는 센서로, 패럿렛이 횃대 9가지에 내려앉는 모습을 견줘 보았어요. 지름이 6 mm, 19 mm, 38 mm인 자작나무 막대 3가지와, 대학 안의 나무 3그루에서 잘라 온 진짜 나뭇가지 3가지가 있었어요. 나머지 셋 가운데 둘은 19 mm 막대에 테플론(Teflon, 프라이팬 코팅에 쓰는 미끄러운 재료)이나 사포를 씌웠어요. 마지막 하나는 13 mm 막대에 스펀지를 감아 굵기를 맞췄는데, 여기에는 2마리만 내려앉았어요. 어느 횃대로 가든 날개와 다리의 움직임은 거의 같았어요.',
        '발가락은 날아오는 동안 오므리고 있다가, 닿기 약 0.1초 전부터 펴지기 시작해 약 0.03초 전에 가장 활짝 펴져요. 그 뒤 닿을 때까지 조금 다시 오므려요. 연구진은 이때 발을 벌리던 근육의 힘을 풀기 시작하는 것 같다고 보았어요. 여기까지는 횃대가 가늘든 굵든, 미끄럽든 거칠든 발과 발톱의 움직임이 거의 같았어요. 패럿렛은 횃대에 맞춰 발 모양을 미리 바꾸지 않았어요. 다만 이 횃대들은 모두 흔들리지 않게 고정되어 있었어요. 2025년 미국 하버드 대학 연구에서 다른 작은 앵무(Agapornis roseicollis)는 흔들리는 횃대로 갈 때 다가가는 길과 빠르기를 조절했어요.',
        '발이 닿으면 다리가 굽으며 부딪히는 힘을 받아 내고, 발가락이 약 0.02초 만에 횃대를 감싸요. 여기서부터 횃대마다 달라져요. 지름 6 mm인 가는 막대는 둘레의 110% 넘게, 곧 한 바퀴 넘게 감쌌지만, 19 mm 막대는 절반쯤, 38 mm 막대는 4분의 1도 감싸지 못했어요.',
        '그다음 약 0.2초 동안 발톱을 오므리며 횃대 겉면을 끌어요. 발톱 끝이 작은 돌기에 걸리면 버티고, 걸렸던 곳에서 빠지면 0.001~0.002초 만에 휙 움직여 더 단단히 걸릴 곳을 찾기도 해요. 날갯짓 한 번 하는 시간의 2~4%밖에 안 되는 순간이에요. 굵은 막대, 매끈한 나뭇가지, 미끄러운 테플론처럼 발가락으로 꽉 쥐기 어려운 횃대일수록 발톱을 더 많이 오므리고 더 멀리 끌었어요. 연구진은 이렇게 빠른 움직임에는 힘줄에 담긴 [[탄성 에너지]]와 가벼운 발톱이 도움이 될 것이라고 짐작했어요. 살짝 미끄러지면 오히려 부딪히는 힘이 줄고 걸 곳을 찾기 쉬워질 수도 있다고 보았어요.',
        '힘 센서 값으로 계산해 보니, 대부분의 횃대에서 패럿렛은 내려앉은 직후 꽉 쥐어 미끄러지지 않을 여유를 넉넉히 두었어요. 그러고는 자리를 잡아 가며 쥐는 힘을 천천히 풀었어요. 굵은 38 mm 막대와 테플론에서는 이 흐름이 뚜렷하지 않았어요. 연구진은 다치지 않게 내려앉는 것이 먼저이고, 그다음엔 근육의 힘을 아끼는 것이 이롭기 때문이라고 해석했어요. 내려앉은 뒤에는 평균 2번쯤 발을 고쳐 디뎠어요. 미끄러운 테플론에서 가장 많이(평균 2.78번), 가장 가는 6 mm 막대에서 가장 적게(평균 1.33번) 고쳐 디뎠어요.'
      ]
    },
    principle: '흔들리지 않는 곳에서는, 닿기 전까지 늘 같은 방식으로 다가가고 닿은 뒤에야 표면에 맞춰 감싸며 걸 곳을 더듬어 찾으면, 굵기와 거칠기가 제각각이어도 안전하게 내려앉을 수 있다.',
    human: [
      {
        name: '로봇 다리 스내그(SNAG)',
        text: '2021년 미국 스탠퍼드 대학의 윌리엄 로더릭(William R. T. Roderick), 마크 컷코스키, 데이비드 렌팅크(David Lentink)가 발표한 로봇 다리예요. 이름은 ‘늘 같은 동작으로 다가가는, 자연을 본뜬 공중 집게’라는 뜻의 영어 머리글자예요. 죽은 매(Falco peregrinus) 두 마리의 다리를 재어 크기를 맞췄고, 낚싯줄 같은 질긴 줄을 힘줄로 썼어요. 이 줄은 새의 힘줄처럼 발목을 돌아 지나가요. 마취한 흰점찌르레기는 다리를 굽혀 주어도 발가락이 오므라들지 않았지만, 로봇은 이 줄 길을 빌려 다리가 접히면 부딪히는 힘이 발가락을 오므리는 힘이 되게 했어요. 닿는 순간에는 모터가 미리 용수철에 모아 둔 힘도 풀려 나와 보태지고, 발목의 톱니 잠금장치가 쥔 자세를 지켜요. 프로펠러를 끈 로봇을 레일로 쏘아 보내 나무 횃대에 내려앉히고, 레일에 고정한 로봇에 테니스공 같은 물건을 던져 잡게 했어요. 미국 오리건주 숲에서는 사람이 무선 조종기로 날려 쓰러진 미송 줄기에 내려앉혔어요. 2021년 발표 때는 연구용 시제품이었고, 스스로 주변을 살피며 나는 일은 다음 과제로 남았어요.'
      },
      {
        name: '날갯짓 로봇 새 피플랩(P-Flap)',
        text: '2022년 스페인 세비야 대학 연구 팀이 발표한 로봇이에요. 날개 편 길이 1.5 m, 무게 약 700 g으로, 새처럼 날개를 퍼덕여 날아요. 다리 끝 집게는 가지에 부딪히는 충격으로 닫혀 0.025초 안에 움켜쥐어요. 연구 팀은 앉아 있는 동안 전기를 쓰지 않도록 집게를 설계했고, 다시 열 때는 모터를 써서 20초 안에 열어요. 로봇은 길이 2 m인 레일 발사대에서 쏘아 출발해, 실내에서 높이 2 m에 받쳐 둔 나뭇가지로 9번 날아와 6번 내려앉았어요. 실패한 3번은 가지를 아깝게 비껴갔어요. 연구 팀은 큰 날갯짓 로봇이 스스로 날아 나뭇가지에 내려앉은 첫 실내 시연이라고 밝혔어요. 실험 중에 사람이 조종하지는 않았지만, 로봇의 위치는 방 안의 [[모션 캡처]] 장치가 알려 주었어요. 연구 팀은 실험 조건을 단순하게 맞췄다고 밝혔고, 숲처럼 복잡한 바깥에서 내려앉으려면 더 나은 감지 방법이 필요하다고 보았어요. 가지에서 다시 날아오르는 일도 다음 과제로 남았어요. 2022년 발표 때 연구용 시제품이었어요.',
        photo: {
          src: 'assets/img/bird-perch-flapping-robot.jpg',
          size: [1280, 295],
          alt: '흰 날개를 단 로봇 새가 실내에서 받침대 끝의 검은 가지로 날아와, 몸을 세운 뒤 가지를 움켜쥐고 앉는 모습을 차례로 찍은 사진 세 장',
          caption: '날갯짓 로봇 새 피플랩이 가지에 내려앉는 모습을 차례로 찍은 사진 세 장이에요. 0초에는 오른쪽 받침대 끝의 검은 가지를 향해 날아오고, 0.35초에는 가지 가까이에서 몸을 세우고, 1.12초에는 가지를 움켜쥐고 앉아 있어요. 연구 팀은 이 가지를 길이 80 cm인 진짜 나뭇가지에 검은 칠을 한 것이라고 밝혔어요.',
          credit: 'Zufferey 외 5명 (2022), Nature Communications 그림 1C 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41467-022-35356-5',
          want: '나뭇가지에 내려앉는 날갯짓 로봇'
        }
      },
      {
        name: '잠자는 새 이야기에서 착안한 드론 다리',
        text: '2013년 미국 유타 대학 연구 팀이 학술지에 발표한 드론 다리예요. 연구 팀은 ‘노래하는 새는 근육을 쓰지 않고도 나무에서 잘 수 있다’는 설명에서 착안했어요. 프로펠러 4개짜리 드론이 내려앉으면 제 무게에 다리가 접히고, 그 힘이 힘줄 같은 줄을 당겨 말랑한 발이 오므라들어요. 연구 팀은 이렇게 모터 힘 없이 여러 표면에 앉아 있을 수 있었고, 웬만한 흔들림도 견뎠다고 발표했어요. 그런데 비슷한 때인 2012년에 나온 실험에서, 흰점찌르레기는 이런 방식으로 가지를 쥐고 자지 않았어요. 기계에는 쓸 만한 방법이어도, 적어도 흰점찌르레기가 쓰는 방법은 아니었던 셈이에요. 2021년 스내그 논문은 이런 앞선 장치들이 날아와 내려앉고 다시 떠오르는 것까지는 보여 주지 못했다고 평가했어요. 발표 때 연구용 시제품이었어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '패럿렛은 내려앉은 직후에는 꽉 쥐어 안전을 챙기고, 자리를 잡으면 쥐는 힘을 풀어 근육의 힘을 아꼈어요. 하지만 잠든 새가 힘을 하나도 안 쓰고 가지를 쥔다는 말은 흰점찌르레기 실험에서 뒷받침되지 않았어요. 잠든 흰점찌르레기는 발가락으로 꽉 쥐기보다 발바닥 가운데의 도톰한 살에 몸무게를 싣고 균형을 잡았어요.' },
        { id: 'form', note: '말랑한 발가락 살은 누르는 만큼 고르게 버티고, 단단하고 뾰족한 발톱은 작은 돌기에 걸리면 훨씬 세게 버티지만 미끄러지기도 해요. 성질이 다른 두 부분을 함께 써서, 가는 가지는 발가락으로 감싸고 굵거나 미끄러운 가지에서는 발톱을 더 써요.' }
      ],
      ethos: '패럿렛은 내려앉을 곳에 맞춰 미리 발 모양을 바꾸지 않았어요. 다가가는 동작은 거의 같게 하고, 닿은 뒤에 발이 그 자리의 굵기와 거칠기에 맞췄어요. 로봇을 만드는 사람들은 이 생각을 빌려, 쥐는 동작만큼은 부딪히는 힘과 용수철, 힘줄 같은 줄로 빠르게 해내는 다리를 만들고 있어요. 그래도 내려앉은 뒤 균형을 잡고 날아가는 길을 맞추는 데는 여전히 컴퓨터 계산이 필요했어요. 다만 이 페이지에 소개한 로봇은 모두 논문으로 발표된 연구용 시제품이었어요. 스내그는 숲에서 사람이 조종했고, 피플랩은 방 안 카메라의 도움을 받았어요. ‘잠든 새는 발이 저절로 잠긴다’처럼 그럴듯한 설명도 실험으로 확인하기 전에는 그대로 믿지 말아야 한다는 것을, 이 사례가 함께 보여 줘요.'
    },
    papers: ['parrotlet-landing', 'starling-perching', 'snag-perching'],
    sourcesNote: '이 페이지에서 새가 내려앉는 과정은 주로 퍼시픽 패럿렛 3마리를 실험실 횃대에서 찍은 2019년 연구에서 왔어요. 패럿렛은 발가락이 앞뒤로 2개씩인 앵무라서, 앞에 3개, 뒤에 1개인 참새나 박새도 똑같이 움직이는지는 이 연구만으로는 알 수 없어요. 힘줄이 저절로 잠기지 않는다는 실험은 흰점찌르레기 한 종으로 했어요. 나머지는 위에 싣지 않은 자료에서 가져왔어요. 힘줄 돌기와 힘줄집 주름은 1990년 미국 크레이턴 대학 연구, 발가락을 굽히는 근육의 자리는 2015년 미국 예일 대학 연구에서 왔어요. 흔들리는 횃대 이야기는 2025년 하버드 대학 연구예요. 피플랩은 2022년 「네이처 커뮤니케이션스」 논문에서, 유타 대학 드론 다리는 2013년 IEEE 학술지 논문의 요약에서 가져왔어요. 스내그라는 이름의 뜻과, 가지가 젖거나 이끼가 끼어 있기도 하다는 이야기는 2021년 12월 1일 스탠퍼드 대학 소식지에서 왔어요. 스내그 논문의 그림 4 설명은 두 발가락 배치의 예를 본문과 바꿔 적어서, 이 페이지는 본문을 따랐어요. 바깥 활동의 발가락 배치는 스탠퍼드 대학 새 안내 누리집의 ‘Feet’ 글을 따랐어요. 비둘기 먹이 금지는 서울시 누리집, 어린 새 안내는 경상북도 야생동물구조센터의 ‘조난야생동물 대처방법’을 따랐어요. 필드스패로와 테플론 설명은 영어 위키백과를 참고했어요.',
    people: ['cutkosky'],
    outside: {
      title: '새가 내려앉는 순간을 슬로 모션으로 찍어 보기',
      steps: [
        '공원이나 학교 숲에서 새가 자주 앉는 나뭇가지나 전깃줄을 찾아요. 찻길과 물가에서 떨어진 곳에 멈춰 서서, 휴대폰의 확대 기능과 슬로 모션(느린 동작) 기능으로 새가 내려앉는 순간을 찍어요. 새가 놀라 날아가지 않을 만큼 거리를 둬요. 둥지나 어린 새가 있는 곳에는 다가가지 않고, 나무에도 오르지 않아요.',
        '찍은 영상을 한 장면씩 넘겨 보며, 날개로 속도를 줄이는 때, 발가락을 펼치는 때, 가지에 닿는 때, 발가락으로 감싸는 때를 찾아 공책에 차례대로 그려요. 내려앉은 뒤 발을 몇 번 고쳐 딛는지도 세어 봐요.',
        '굵은 가지, 가는 가지, 전깃줄처럼 굵기가 다른 곳에 내려앉는 모습을 견줘 봐요. 다가오는 동작은 비슷한가요? 발가락이 가지를 감싸는 모습은 어떻게 다른가요? 앞으로 향한 발가락과 뒤로 향한 발가락이 몇 개인지도 세어 봐요.'
      ],
      tip: [
        '참새나 박새 같은 참새목 새는 발가락이 앞에 3개, 뒤에 1개예요. 딱따구리는 대부분 앞뒤로 2개씩이에요. 1초에 240장을 찍는 슬로 모션이라도 장면 사이가 약 0.004초라서, 0.001~0.002초 만에 끝나는 발톱 움직임은 놓칠 수 있어요.',
        '새를 부르려고 먹이를 주지 마세요. 서울시는 2025년 7월 1일부터 서울숲, 여의도공원 같은 금지 구역에서 비둘기에게 먹이를 주면 과태료를 물려요. 어린 새를 만나면 근처에 어미가 있을 수 있으니 멀리서 지켜봐요. 다쳐 보이면 데려가지 말고, 시청이나 군청의 야생동물 담당 부서에 먼저 알려요.'
      ],
      guides: [
        { title: '다친 야생동물을 만났을 때(경상북도 야생동물구조센터)', url: 'https://www.gb.go.kr/gbforest/page/13553/12245.do' }
      ]
    },
    think: '패럿렛은 처음엔 꽉 쥐었다가 곧 힘을 풀어 근육의 힘을 아껴요. 높은 곳에 오래 머물며 숲을 살펴야 하는 드론이나 로봇은 어떻게 하면 힘을 아끼며 붙어 있을 수 있을까요?'
  },
  /* ------------------------------------------------------------ 개미의 냄새 길 */
  {
    id: 'ant-trail',
    status: 'ready',
    organism: '개미의 냄새 길',
    sciName: 'Formicidae',
    group: '곤충',
    functions: ['find-way'],
    way: { 'find-way': '지나가며 냄새를 남기고, 냄새가 진한 쪽을 따라가요' },
    kin: [
      { id: 'geese', why: '앞선 새가 남긴 공기의 흐름을, 뒤따르는 새가 받아 써요' },
      { id: 'seal-whisker', why: '앞서간 것이 물에 남긴 소용돌이를, 수염으로 느끼며 따라가요' }
    ],
    level: 'process',
    question: '개미는 어떻게 대장도 지도도 없이 가까운 길을 찾을까?',
    teaser: '냄새를 남기고 따라가기만 해도, 짧은 길이 먼저 진해져요.',
    summary: {
      problem: '개미는 길 전체를 내려다볼 수 없어요. 어느 길이 짧은지 미리 알 수도 없어요. 그래도 많은 개미가 집과 먹이 사이를 오가야 해요.',
      strategy: '걸으면서 바닥에 냄새를 조금씩 남겨요. 짧은 길로 간 개미는 먼저 돌아오며 냄새를 한 번 더 남겨요. 그래서 짧은 길이 먼저 진해지고, 뒤따르는 개미도 그 길로 모여요.',
      human: '들를 곳의 순서를 짜는 계산법 ‘개미 [[알고리즘]]’(널리 연구됨, 실제 일에 쓴 회사도 있음), 배송 트럭의 길 짜기(2000년대에 쓰임, 지금은 확인하지 못함), 빛 자국을 따라가는 작은 로봇(연구)'
    },
    note: '‘개미는 언제나 가장 짧은 길을 찾아낸다’는 말은 맞지 않아요. 두 길을 처음부터 함께 놓으면 대개 짧은 길로 모여요. 하지만 1989년에 발표한 실험에서, 긴 길에 냄새가 먼저 밴 뒤에 지름길을 놓아 주자 아르헨티나개미는 18번 가운데 2번만 지름길로 옮겨 갔어요. 이미 진해진 냄새를 계속 따라갔기 때문이에요.',
    noteMore: '그렇다고 개미가 새 길을 늘 못 찾는 것은 아니에요. 2011년에 발표한 다른 실험에서는, 미로에서 다니던 길이 막히자 아르헨티나개미가 둘레를 뒤져 새 길을 찾아냈어요. 나무 위에 사는 거북개미의 길도 전체로는 짧았어요. 하지만 짧은 가지를 골라서가 아니라, 갈림길이 적은 쪽으로 다녀서 그랬어요. 그래야 서로 흩어지지 않아요. 짧은 길은 개미의 목표라기보다, 냄새를 남기고 따라가다 보면 자주 나오는 결과예요.',
    observe: {
      text: '따뜻한 날 보도블록 틈이나 나무 밑동을 보면, 줄지어 오가는 개미를 만날 수 있어요. 줄은 돌 사이로 구불구불 이어져요. 가는 개미와 오는 개미가 같은 길을 쓰고, 마주치면 더듬이를 맞대기도 해요. 그런데 아무리 봐도 맨 앞에서 이끄는 대장은 없어요. 바닥에 그어 둔 선도 보이지 않아요. 개미들은 무엇을 따라갈까요?',
      photo: {
        src: 'assets/img/ant-trail-gravel.jpg',
        size: [1280, 853],
        alt: '밝은 흙과 자갈 위를 개미 수십 마리가 구불구불 줄지어 지나가는 모습. 머리 쪽은 붉고 배는 검어요.',
        caption: '자갈길을 줄지어 건너는 개미들이에요. 2017년 5월 그리스에서 찍었어요. 어떤 종인지는 사진 설명에 적혀 있지 않아요.',
        credit: 'David Short (일부)', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ant_two-way_highway_(35878773646).jpg',
        want: '줄지어 가는 개미'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '이끼 사이의 개미길',
        text: '스웨덴 숲의 이끼 사이로 난 이 길은 사람이 낸 길이 아니에요. 그 숲의 개미들(Formica aquilonia)이 다니기 편하게 낸 길이에요. 이렇게 눈에 보이는 길도 있어요. 하지만 개미가 바닥에 남긴 냄새는 우리 눈에 보이지 않아요.',
        photo: {
          src: 'assets/img/ant-path-moss.jpg',
          size: [1254, 940],
          alt: '나무 밑동 옆, 밝은 초록 이끼로 덮인 숲 바닥에 좁은 갈색 길이 위에서 아래로 길게 나 있는 모습',
          caption: '이끼 사이의 좁은 갈색 줄이 개미들이 낸 길이에요. 개미는 보이지 않아요. 2015년 9월 스웨덴 헤뷔(Heby) 근처에서 찍었어요.',
          credit: 'Nathan Light (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ant_path,_through_moss.jpg',
          want: '눈에 보이는 개미길'
        }
      },
      {
        label: '돋보기로',
        scale: '일개미 길이 2~3 mm',
        text: '길 찾기 실험에 자주 나오는 아르헨티나개미예요. 머리에 꺾인 더듬이가 두 개 있어요. 움직임을 재 보니, 이 개미는 바로 앞 1 cm쯤의 냄새에 따라 몸을 돌리는 것으로 보였어요. 양쪽 냄새를 견주어 더 진한 쪽으로 방향을 틀어요. 원래 남아메리카에 살던 개미인데, 사람이 옮기는 물건을 따라 여러 나라로 퍼졌어요. 부산역 둘레에서도 발견됐고, 우리나라는 [[생태계교란 생물]]로 정해 두었어요.',
        photo: {
          src: 'assets/img/ant-argentine-feeding.jpg',
          size: [1280, 853],
          alt: '갈색 개미 두 마리가 입을 맞대고 있고, 옆에서 다른 한 마리가 선인장의 둥근 꿀샘에 입을 대고 있는 모습',
          caption: '아르헨티나개미 두 마리가 입에서 입으로 먹이를 나누고 있어요. 머리에서 뻗은 꺾인 더듬이가 보여요. 다른 한 마리는 선인장의 꿀샘에 와 있어요.',
          credit: 'Davefoc', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:LinepithemaHumile_1413.jpg',
          want: '더듬이가 보이는 아르헨티나개미'
        }
      },
      {
        label: '전자현미경으로',
        scale: '흰 막대 길이 20 µm',
        text: '더듬이 겉을 [[주사전자현미경]]으로 보면 여러 가지 털이 빽빽해요. 흰 화살표가 가리키는 굵은 털은 냄새를 맡는 털이에요. 이런 털 하나에 신경 세포가 140개쯤 들어 있어요. 이 털은 한집 식구인지 몸 냄새로 알아채는 데 쓰여요. 길에 남긴 냄새를 어느 털이 맡는지는 이 연구에서 다루지 않았어요.',
        photo: {
          src: 'assets/img/ant-antenna-hairs-sem.jpg',
          size: [1280, 736],
          alt: '가늘고 뾰족한 털이 빽빽한 표면에 굵고 뭉툭한 털 다섯 개가 솟아 있고, 흰 화살표가 하나씩 가리키는 흑백 현미경 사진',
          caption: '우리나라에도 사는 일본왕개미의 더듬이 겉이에요. 가늘고 뾰족한 털 사이로 굵고 뭉툭한 털이 솟아 있어요.',
          credit: 'Watanabe 외 7명 (2023), Frontiers in Cellular Neuroscience 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fncel.2023.1084803',
          want: '개미 더듬이의 냄새 맡는 털'
        }
      }
    ],
    how: {
      diagram: 'anttrail',
      steps: [
        '아르헨티나개미는 걸으면서 배를 바닥에 톡톡 대어 냄새를 남겨요. 먹이로 갈 때도, 집으로 돌아올 때도 남겨요. 이렇게 같은 종끼리 신호로 주고받는 물질을 [[페로몬]]이라고 해요.',
        '벨기에 연구 팀은 이 개미의 집과 먹이 사이에 두 갈래 다리를 놓았어요. 1989년에 발표한 실험이에요. 한쪽 길은 다른 쪽보다 2배 길었어요. 처음 몇 분 동안 개미들은 두 길을 비슷하게 골랐어요. 길이를 견주어 보고 고른 게 아니니까요.',
        '그런데 짧은 길로 간 개미가 먼저 먹이에 닿고, 먼저 돌아와요. 그래서 짧은 길에는 가는 개미와 오는 개미의 냄새가 함께 쌓여요. 그때 긴 길로 간 개미들은 아직 가는 중이에요.',
        '뒤따르는 개미는 갈림길에서 냄새가 진한 쪽을 더 자주 골라요. 그 개미도 냄새를 보태니 짧은 길은 점점 더 진해져요. 14번 실험해서 14번 모두 짧은 길이 이겼어요. 개미 눈에 보이지 않는 붉은빛만 켜고 해도 결과는 같았어요. 눈으로 보고 고른 게 아니라는 뜻이에요.',
        '다니지 않는 길의 냄새는 서서히 옅어져요. 하지만 이 실험은 냄새가 다 옅어지기 전에 끝날 만큼 짧았어요. 그래서 연구진은 짧은 길이 이긴 까닭을 이렇게 설명해요. 긴 길의 냄새가 사라져서가 아니라, 짧은 길에 냄새가 더 빨리 쌓였기 때문이에요.'
      ]
    },
    principle: '저마다 지나간 자리에 흔적을 조금씩 남기고 진한 흔적을 따라가면, 빨리 오갈 수 있는 길에 흔적이 먼저 쌓여 점점 더 많이 그 길로 모인다.',
    human: [
      {
        name: '들를 곳의 순서를 짜는 개미 알고리즘',
        text: '이탈리아 밀라노 공과대학의 마르코 도리고(Marco Dorigo)와 동료들은 1990년대 초에 개미의 방법을 컴퓨터 계산법으로 바꿨어요. 1996년 논문에는 진짜 개미 연구에서 큰 영감을 받았다고 적었어요. 컴퓨터 속 개미들은 여러 도시를 한 번씩 들르는 길을 저마다 만들고, 길이 짧을수록 흔적을 더 많이 남겨요. 진짜 개미와 다르게 만든 점도 있어요. 지나온 도시를 빠짐없이 기억하게 하고, 도시 사이의 거리를 알려 주고, 흔적이 옅어지는 빠르기도 사람이 정했어요. 지금도 널리 연구되고 있어요. 철강 회사 아르셀로미탈(ArcelorMittal)은 이 방법으로 공장의 일 순서를 짰다고 2015년에 발표했어요. 하지만 문제에 따라서는 다른 계산법이 더 나아요.'
      },
      {
        name: '배송 트럭의 길을 짜는 앤트루트',
        text: '스위스 회사 앤트옵티마(AntOptima)가 개미 알고리즘으로 만든 프로그램이에요. 2006년에 나온 글에는 스위스의 큰 슈퍼마켓 미그로스(Migros)와 이탈리아의 파스타 회사 바릴라(Barilla) 같은 곳의 차 수백 대가 앤트루트(AntRoute)로 길을 정한다고 적혀 있어요. 만든 회사는 사람이 적어도 3시간 걸려 짜던 배송 길을 5분쯤 만에 짰다고 했어요. 그런데 그 일을 하던 사람들은 첫 결과를 받아들이지 않았어요. 그래서 컴퓨터가 모르던 현장의 규칙을 넣어 다시 짜야 했어요. 2026년 9월에는 스위스 법원이 앤트옵티마의 파산(회사를 닫고 남은 재산으로 빚을 갚게 하는 일)을 결정했고, 사흘 뒤 더 높은 법원이 그 효력을 일부 멈췄어요. 이 프로그램이 지금도 쓰이는지는 확인하지 못했어요.',
        photo: {
          src: 'assets/img/migros-delivery-truck.jpg',
          size: [1280, 960],
          alt: '스위스 거리에 서 있는 흰 트럭. 짐칸 옆면에 MIGROS라고 적혀 있어요.',
          caption: '슈퍼마켓 미그로스의 트럭이에요. 2021년 2월 스위스 취리히주에서 찍었어요. 이 트럭이 다니는 길을 개미 알고리즘으로 짰는지는 알 수 없어요.',
          credit: 'JoachimKohler-HB', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:IVECO_Stralis_420_Euro_6_Hi-street.jpg',
          want: '미그로스의 배송 트럭'
        }
      },
      {
        name: '빛 자국을 따라가는 작은 로봇',
        text: '2013년에 프랑스와 미국 연구 팀이 2 cm 남짓한 로봇 10대를 미로에 풀어놓은 실험을 발표했어요. 로봇이 지나간 자리에는 냄새 대신 빛을 비췄고, 그 빛은 서서히 어두워졌어요. 로봇은 빛을 따라가고, 벽을 피하고, 이리저리 돌아다닐 뿐이었어요. 그래도 미로 두 가지에서 15번씩 해 보니, 한 시간 뒤에는 모두 가장 짧은 길을 쓰고 있었어요. 팔려고 만든 로봇이 아니라, 개미가 길의 모양을 재지 않고도 좋은 길을 찾을 수 있는지 알아보려고 쓴 로봇이에요.',
        photo: {
          src: 'assets/img/ant-light-trail-robots.jpg',
          size: [812, 700],
          alt: '어두운 바닥에 비친 밝은 빛 길 위를 네모난 작은 로봇 세 대가 줄지어 가는 흑백 사진',
          caption: '빛 자국을 따라가는 로봇 세 대예요. 바닥의 밝은 띠가 로봇이 지나간 자리에 비춘 빛이에요.',
          credit: 'Garnier 외 3명 (2013), PLOS Computational Biology 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pcbi.1002903',
          want: '빛 자국을 따라가는 로봇 무리'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'cooperation', note: '한 마리가 남긴 냄새는 오래가지 않아요. 여러 마리가 같은 길에 냄새를 보태야 길이 이어져요.' },
        { id: 'limits', note: '개미 한 마리는 길 전체를 내려다볼 수 없어요. 그래도 저마다 남긴 작은 흔적이 모이면 먼 길이 돼요.' },
        { id: 'curbs', note: '개미길은 이 원칙을 반쯤만 지켜요. 다니지 않는 길은 저절로 옅어져요. 하지만 이미 진해진 길로는, 더 좋은 길이 생겨도 개미가 계속 몰려요.' }
      ],
      ethos: '저마다 남긴 작은 흔적만 모아도 좋은 답이 나올 수 있다는 것을 개미가 보여 줘요. 하지만 먼저 굳어진 답이 더 나은 답을 가리기도 해요. 그래서 컴퓨터에서는 흔적이 알맞게 옅어지도록 사람이 정해 줘요. 트럭의 길을 짤 때는 현장을 아는 사람의 말도 들어야 했어요. 또 아르헨티나개미는 여러 나라에서 토종 개미를 밀어내고 있어요. 방법은 배우되, 그 개미를 옮겨서는 안 돼요.'
    },
    papers: ['argentine-ant-shortcuts', 'ant-pheromone-turning', 'ant-system-1996'],
    sourcesNote: '숫자는 대부분 아르헨티나개미(Linepithema humile)를 잰 거예요. 냄새를 남기는 몸짓은 Choe 외 2명(2012), 막힌 미로는 Reid 외 2명(2011), 거북개미는 Chandrasekhar 외 4명(2021)의 논문에서 봤어요. 더듬이 털과 로봇의 논문은 사진 아래에 적었어요. 트럭은 Dorigo 외 2명(2006)과 앤트옵티마 사람들(2007, 「SIGEVOlution」)의 글, 파산은 스위스 상업공보(SHAB, 2026년 9월), 철강 공장은 Fernández 외 4명(2015)의 논문 요약에 나와요. 일개미 길이는 세계 침입종 데이터베이스(GISD), 부산의 개미는 국립생태원 학술지 논문 요약(2023), 보네는 Robert Moor의 글(2016, 「Nautilus」)에서 봤어요.',
    people: ['dorigo'],
    outside: {
      title: '바둑돌로 개미길 만들기',
      steps: [
        '바둑돌은 삼킬 수 있으니, 어린 동생 손이 닿지 않는 곳에서 해요. 속이 안 보이는 천 주머니에 검은 돌과 흰 돌을 하나씩 넣어요. 검은 돌은 짧은 길에 남은 냄새, 흰 돌은 긴 길에 남은 냄새예요. 바둑돌이 없으면 크기가 같은 두 색 종잇조각을 40개쯤씩 잘라 써요.',
        '보지 않고 돌을 하나 꺼내요. 검은 돌이면 개미 한 마리가 짧은 길로, 흰 돌이면 긴 길로 간 거예요. 색을 종이에 적고 돌을 도로 넣어요. 그리고 검은 돌이었으면 검은 돌 2개를, 흰 돌이었으면 흰 돌 1개를 더 넣어요.',
        '주머니를 흔들고 또 꺼내요. 모두 20번 되풀이해요. 검은 돌만 2개씩 넣는 까닭이 있어요. 긴 길로 간 개미가 냄새를 한 번 남길 동안, 짧은 길로 간 개미는 벌써 돌아오며 한 번 더 남기기 때문이에요.',
        '돌을 쏟아 세어 봐요. 어느 색이 더 많나요? 이 규칙으로 계산하면 열 판에 여덟 판쯤은 검은 돌이 더 많아요. 흰 돌이 이기는 판도 있어요. 처음에 흰 돌이 여러 번 이어 나오면, 긴 길의 냄새가 먼저 진해져 그대로 이기기 쉬워요.'
      ],
      tip: [
        '이번에는 흰 돌 10개와 검은 돌 1개로 시작해 봐요. 긴 길에 냄새가 밴 뒤에 지름길을 놓은 셈이에요. 20번을 꺼내도, 계산으로는 스무 판에 한 판쯤만 검은 돌이 앞서요. 먼저 진해진 길은 잘 바뀌지 않아요.',
        '봄부터 가을까지는 어른과 함께 진짜 개미길을 찾아봐요. 쏘는 개미도 있으니, 개미와 개미집은 만지지 말고 한 걸음 떨어져 눈으로만 봐요. 쏘인 뒤 어지럽거나 숨쉬기 힘들면 바로 119에 전화해요. 차와 자전거가 다니지 않는 공원 보도블록에서, 1분 동안 오고 가는 개미를 세어 봐요.',
        '거의 300년 전에 제네바의 젊은이 샤를 보네(Charles Bonnet)는 개미가 지나간 자리에 냄새가 남는다고 짐작했어요. 그래서 벽에 난 개미길의 한 토막을 지워 보니, 개미들이 멈추고 헤맸어요. 하지만 모든 개미가 냄새만 따라가지는 않아요. 둘레의 모습을 기억해 길을 찾는 개미도 있어요.'
      ],
      guides: [
        { title: '집에서 일어나는 영유아 사고 예방(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/45/311220/artclView.do' },
        { title: '붉은불개미를 발견했을 때(농림축산검역본부)', url: 'https://www.apqa.go.kr/plant/pest/plant_FireAnt_2.jsp' },
        { title: '심한 알레르기 반응이 생겼을 때(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/42/215306/artclView.do' }
      ]
    },
    think: '모두가 진한 냄새만 따라가면, 나중에 생긴 지름길은 찾기 어려워요. 가끔 딴 길로 새는 개미는 무리에 짐이 될까요, 도움이 될까요?'
  },
  /* ------------------------------------------------------------ 황색망사점균 */
  {
    id: 'slime-mould',
    status: 'ready',
    organism: '황색망사점균',
    sciName: 'Physarum polycephalum',
    group: '그 밖',
    functions: ['find-way'],
    way: { 'find-way': '그물처럼 펼친 몸에서, 액체가 많이 흐르는 관만 굵게 남겨요' },
    kin: [
      { id: 'tree-branch', why: '힘이 몰리는 곳에 나무를 덧입혀 굵어져요' },
      { id: 'potter-wasp', why: '설계도 없이, 젖은 흙을 한 줄씩 올려 항아리 집을 빚어요' }
    ],
    level: 'process',
    question: '뇌가 없는 황색망사점균은 어떻게 좋은 길을 만들까?',
    teaser: '온몸을 그물처럼 펼친 뒤, 많이 쓰는 관만 굵게 남겨요.',
    summary: {
      problem: '황색망사점균은 맨눈에 보일 만큼 큰 세포 하나예요. 뇌도, 심장도, 다리도 없어요. 그런데 먹이는 축축한 숲 바닥 여기저기에 흩어져 있어요.',
      strategy: '먼저 몸을 가느다란 관 그물로 넓게 펼쳐요. 속에 액체가 많이 흐르는 관은 굵어지고, 적게 흐르는 관은 가늘어지다 사라져요. 그러면 먹이를 잇는 굵은 길 몇 개가 남아요. 누가 설계한 길이 아니에요.',
      human: '점균의 방식을 본뜬 비행기 칸막이벽(시제품), 은하 사이를 잇는 그물 지도(천문학 연구), 길 그물을 짜는 계산 규칙(연구)'
    },
    note: '점균이 도쿄 철도를 설계했다는 말은 사실이 아니에요. 2010년에 발표된 실험에서, 연구진은 도쿄와 그 둘레 도시들의 자리에 먹이를 놓았어요. 그리고 점균이 이은 그물을 이미 있던 철도와 견줬어요. 그물의 길이와 먹이 사이를 오가는 거리는 철도와 비슷했어요. 한 곳이 끊길 때는 철도가 더 잘 버텼어요.',
    noteMore: '연구진은 너비 17 cm쯤 되는 판에 먹이 36개를 놓았어요. 먹이를 모두 잇는 가장 짧은 그물의 길이를 1이라고 하면 철도는 약 1.8, 점균의 그물은 평균 1.75였어요. 한 곳이 끊겼을 때 따로 떨어지는 곳이 생기는 경우는 철도가 4%, 점균의 그물이 14~20%였어요. 점균의 그물은 할 때마다 조금씩 달랐어요. 산과 호수 자리에 점균이 싫어하는 밝은 빛을 비추자 철도와 조금 더 닮았어요.',
    observe: {
      text: '젖은 나무 위에 누가 노란 물감을 흘린 것 같아요. 버섯도 곰팡이도, 동물도 식물도 아닌 ‘점균’이라는 무리예요. 세균과 곰팡이, 썩어 가는 것을 먹고 사는 커다란 세포 하나예요. 굵은 관이 가는 관으로 갈라지다가, 부채처럼 퍼진 얇은 가장자리로 이어져요. 빠를 때는 한 시간에 4 cm쯤 기어가요. 2019년 국가생물종목록에는 ‘다두풀무균충’이라는 이름으로도 올라 있어요.',
      photo: {
        src: 'assets/img/slime-mould-oak-post.jpg',
        size: [1280, 1042],
        alt: '물에 젖은 짙은 나무 위에 노란 몸이 부채 모양으로 퍼져 있고, 굵은 노란 관이 위에서 내려오며 가는 관으로 갈라지는 모습',
        caption: '영국 런던의 자연보호구역에 쌓아 둔 참나무 기둥이에요. 비에 젖은 기둥 위로 황색망사점균이 퍼져 있어요.',
        credit: 'Ian Alexander', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:GT_Slime_mould_Physarum_polycephalum_on_stored_oak_post.jpg',
        want: '젖은 나무 위에 퍼진 노란 황색망사점균'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '그물 전체가 세포 하나',
        text: '투명한 접시 위에서 먹이를 찾아 번져 가는 모습이에요. 찾은 먹이마다 노란 몸이 덮여 있고, 먹이와 먹이 사이는 노란 관이 이어 줘요. 보통 세포에는 유전 정보를 담은 핵이 하나 있어요. 그런데 이 커다란 세포에는 핵이 수천 개에서 수백만 개까지 들어 있어요. 개미는 길에 냄새를 남기지만, 점균은 몸이 곧 길이에요.',
        photo: {
          src: 'assets/img/slime-mould-dish-food.jpg',
          size: [1280, 1280],
          alt: '둥글고 투명한 접시 안에서 노란 덩어리 열 개쯤이 노란 관으로 이어져 있고, 위쪽에는 부채 모양의 얇은 몸이 펼쳐진 모습',
          caption: '접시 안을 뒤지는 황색망사점균이에요. 노란 덩어리는 먹이로 준 곡식 알갱이로 보여요. 오른쪽 위의 옅은 알갱이는 아직 점균이 덮지 않았어요.',
          credit: 'Tim Tim (VD fr)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Physarum_polycephalum_exploration_2.jpg',
          want: '접시 안에서 먹이 여러 개를 이은 황색망사점균'
        }
      },
      {
        label: '돋보기로',
        scale: '굵은 관과 가는 관',
        text: '가까이 보면 굵은 관 사이를 가는 관이 촘촘히 메우고 있어요. 관 벽은 2분쯤마다 오므라들었다 풀려요. 그러면 속의 액체가 앞으로 갔다 뒤로 갔다 하면서 양분을 온몸에 날라요. 심장은 없지만, 온몸의 관이 함께 펌프 노릇을 해요.',
        photo: {
          src: 'assets/img/slime-mould-vein-net.jpg',
          size: [1280, 1280],
          alt: '짙은 바탕 위에 굵은 노란 관이 갈라져 뻗고, 그 사이를 가는 관이 그물눈처럼 촘촘히 메운 모습',
          caption: '황색망사점균의 관 그물을 가까이서 찍었어요. 위쪽의 노란 덩어리에서 굵은 관이 뻗어 나오고, 가는 관이 서로 이어져 그물눈을 이뤄요.',
          credit: 'Tim Tim (VD fr)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:R%C3%A9seau_veineux_physarum_polycephalum.jpg',
          want: '굵은 관과 가는 관이 섞인 황색망사점균의 그물'
        }
      },
      {
        label: '현미경으로',
        scale: '사진 하나의 가로 약 0.7 mm',
        text: '관이 세 갈래로 만나는 자리를 더 크게 봤어요. 굵기가 0.1 mm쯤이던 관들이 한 시간도 안 되어 아주 가늘어졌어요. 그 뒤 하나가 끊어지더니, 나중에는 모두 사라졌어요. 이렇게 어떤 관은 없어지고, 어떤 관은 남아 굵어져요.',
        photo: {
          src: 'assets/img/slime-mould-vein-shrinks.jpg',
          size: [1264, 572],
          alt: '밝은 바탕에 세 갈래로 갈라진 점균 관의 현미경 사진 두 장. 왼쪽 관은 굵고 짙은데, 오른쪽에서는 같은 관이 실처럼 가늘고 옅어요',
          caption: '황색망사점균의 같은 자리를 두 번 찍었어요. 왼쪽은 처음이고, 오른쪽은 한 시간이 안 되어 가늘어진 모습이에요.',
          credit: 'Marbach 외 4명 (2023), eLife 영상 1의 두 장면 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.7554/eLife.78100',
          want: '관이 한 시간 안에 가늘어진 현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'slimemould',
      steps: [
        '점균은 먼저 몸을 넓게 펼쳐요. 점균이 미로를 풀었다고 알려진 실험에서도 그랬어요. 미로를 달려서 빠져나온 것이 아니에요. 2000년에 발표된 이 실험에서, 미로 곳곳에 놓은 점균 조각들은 서로 이어져 한 몸이 되고 미로를 가득 채웠어요. 그런 다음 연구진이 양 끝에 먹이를 놓았어요.',
        '4시간이 지나자 막다른 길에 있던 몸이 줄어들었어요. 다시 4시간이 지나자 두 먹이를 잇는 가장 짧은 길에 굵은 관 하나가 남았어요. 하지만 늘 짧은 길을 고르는 것은 아니에요. 2026년에 발표된 실험에서는, 두 갈래 통로 가운데 더 길더라도 액체가 흐르기 쉬운 쪽을 골랐어요.',
        '비결은 관 속의 흐름이에요. 짧고 굵은 관에는 액체가 쉽게 흘러요. 많이 흐르는 관은 굵어지고, 굵어지면 더 많이 흘러요. 적게 흐르는 관은 가늘어지고, 가늘어지면 더 적게 흐르다 사라져요.',
        '그래도 꼭 필요한 길만 남기지는 않아요. 먹이가 여러 곳에 있으면 돌아가는 관도 몇 개 남겨요. 관 하나가 끊겨도 다른 길로 이어지게 해 주는 예비 길인 셈이에요. 일본 연구진은 이 그물이 짧은 길이와 끊겨도 버티는 힘을 함께 갖췄다고 보았어요.',
        '흐름의 양이 전부는 아니에요. 2023년에 발표된 연구에서 관은 흐름이 바뀌고 1~3분쯤 지나서야 굵기를 바꿨어요. 흐름이 관 벽을 스치는 세기가 비슷해도 어떤 관은 굵어지고 어떤 관은 사라졌어요. 그 관이 그물의 어디에 있는지도 중요했어요.'
      ]
    },
    principle: '먼저 넓게 펼친 다음 많이 쓰는 길은 키우고 덜 쓰는 길은 거두면, 짧고 쓸모 있는 그물이 남는다.',
    human: [
      {
        name: '비행기 칸막이벽 ‘바이오닉 파티션’',
        text: '여객기의 손님 자리와 주방 사이에 서는 벽이에요. 승무원 의자까지 매달려 있어 아주 튼튼해야 해요. 설계 프로그램 회사 오토데스크(Autodesk)의 설계자들은 컴퓨터 속 벽에 점을 찍고 촘촘한 선으로 이은 뒤, 필요한 선만 골라 뼈대로 남겼어요. 큰 뼈대는 점균이, 그 속의 작은 뼈대는 동물의 뼈가 자라는 모습을 본떴다고 해요. 2015년 12월에 에어버스(Airbus)와 함께 시제품을 공개하며, 쓰던 벽보다 45%(30 kg) 가볍다고 밝혔어요. 이 벽을 단 여객기가 손님을 태운다는 자료는 2026년 12월까지 찾지 못했어요. 2021년부터는 부허(Bucher)라는 회사의 ‘바이오닉 파티션’이 여객기에 달렸어요. 이름은 같지만, 탄소 섬유로 만든 다른 벽이에요.'
      },
      {
        name: '은하 사이를 잇는 그물 지도',
        text: '은하들은 거대한 그물을 따라 모여 있어요. 그물은 빛을 내지 않는 암흑 물질과 아주 옅은 가스로 되어 있어서 보기 어려워요. 조지프 버쳇(Joseph Burchett) 연구 팀은 점균의 방식을 본뜬 컴퓨터 계산에 은하 37,000개의 자리를 먹이처럼 넣었어요. 그러자 은하들을 잇는 그물이 그려졌어요. 더 먼 천체(별이나 은하처럼 우주에 떠 있는 것)의 빛에는 지나온 가스의 흔적이 남아요. 연구 팀은 그런 천체 350개쯤의 빛을 이 그물과 견줘 보고, 2020년에 발표했어요. 이 지도는 사진이 아니라 계산으로 짐작한 그림이에요. 2024년에 발표된 다른 연구도, 컴퓨터로 만든 우주에서 은하 그물을 찾을 때 이 방법을 썼어요.',
        photo: {
          src: 'assets/img/sloan-plug-plate.jpg',
          size: [1280, 1373],
          alt: '손이 둥근 금속판을 들어 빛에 비추고, 판에 뚫린 수많은 작은 구멍으로 빛이 별처럼 새어 나오는 모습',
          caption: '은하 자리를 잰 슬론 전천 탐사(SDSS)의 알루미늄판이에요. 살펴볼 천체의 자리마다 구멍을 뚫어, 그 빛이 들어오게 망원경에 달았어요. 이 판에 담긴 천체가 점균 지도에 쓰였는지는 알 수 없어요.',
          credit: 'Drkirstyross', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Plug_plate_from_the_Sloan_Digital_Sky_Survey,_held_up_to_the_light.jpg',
          want: '은하 자리마다 구멍을 뚫은 슬론 전천 탐사의 금속판'
        }
      },
      {
        name: '길 그물을 짜는 계산 규칙',
        text: '도쿄 실험을 한 연구진은 ‘많이 흐르면 굵어지고 적게 흐르면 가늘어진다’는 규칙을 식으로 적었어요. 컴퓨터에 넣자 점균과 비슷한 그물이 나왔어요. 오가는 거리는 비슷하면서 끊겨도 더 잘 버티는 그물도 나왔어요. 연구진은 가운데에서 지휘하는 곳이 없는 무선 통신망에 도움이 될 수 있다고 기대했어요. 아직은 연구예요. 이 규칙으로 실제 철도나 도로를 놓았다는 기록은 찾지 못했어요.',
        photo: {
          src: 'assets/img/slime-mould-oat-network.jpg',
          size: [594, 518],
          alt: '밝은 바탕에 점균의 노란 그물이 퍼져 있고, 굵은 관이 갈색 귀리 조각들 사이를 잇는 모습',
          caption: '황색망사점균이 나흘 동안 자라며 귀리 조각 사이를 관으로 이었어요. 점균의 방식으로 도시의 길 그물을 짜는 계산을 만든 캐나다 토론토 대학 연구진의 사진이에요. 막대는 1 cm예요.',
          credit: 'Kay 외 3명 (2022), Scientific Reports 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41598-022-05439-w',
          want: '귀리 조각 사이를 관으로 이은 황색망사점균'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '쓸모가 적은 관은 거두고 많이 쓰는 관에 몸을 모아요. 그렇다고 가장 짧은 그물만 남기지는 않아요. 조금 더 긴 대신, 한 곳이 끊겨도 버틸 예비 길이 있어요.' },
        { id: 'curbs', note: '흐름은 관을 굵게 하고, 흐름이 적으면 관은 저절로 가늘어져요. 늘리는 일과 줄이는 일이 함께 일어나서 그물이 끝없이 커지지 않아요. 다만 어느 관이 사라질지는 흐름의 양만으로 다 설명되지 않아요.' }
      ],
      ethos: '점균은 먼저 넓게 펼쳐 보고, 잘 쓰이는 것을 남겨요. 하지만 사람의 길은 오가는 양만으로 정할 수 없어요. 적게 다닌다고 길을 없애면 외딴 마을에는 갈 수 없게 돼요. 점균의 그물은 정답이 아니라, 사람이 만든 계획과 견줘 볼 또 하나의 보기예요.'
    },
    papers: ['slime-maze', 'slime-tokyo', 'slime-vein-fate'],
    sourcesNote: '사는 모습은 프랑스 국립과학연구센터(CNRS)의 글 두 편을, 관 속 흐름은 나카가키(Nakagaki)와 가이(Guy)의 2008년 논문, 르베르주세랑두르(Le Verge-Serandour)와 알림(Alim)의 2024년 논문을 따랐어요. 칸막이벽은 설계자들의 2017년 논문, 2015년 와이어드(WIRED) 기사, 두 회사의 발표(점균 이야기는 없어요), 부허를 다룬 2021년 기사로, 은하 지도는 버쳇 등의 2020년 논문과 미국 항공우주국(NASA)의 글로 확인했어요. 나카가키 등의 2004년 논문 두 편, 하산(Hasan) 등의 2024년 은하 논문, 카랄(Kharal) 등의 2026년 통로 논문은 요약만 읽었어요. 2023년 분류 연구부터는 학명을 Badhamia polycephala라고도 해요.',
    people: [],
    outside: {
      title: '주사위로 길 그물 길러 보기',
      steps: [
        '종이에 사인펜으로 점 여섯 개를 찍고 1부터 6까지 번호를 붙여요. 다섯 개는 둘레에, 하나는 한가운데쯤에 찍어요. 여럿이 할 때는 그 위에 새 종이를 대고 비치는 점을 따라 찍어, 모두 같은 자리를 써요. 이제 둘레 점 다섯 개를 옅은 연필 선으로 빙 둘러 이어요. 한가운데 점도 둘레 점과 모두 이어요. 길 열 개로 된 이 그물이, 몸을 넓게 펼친 점균이에요.',
        '주사위를 두 번 굴려요. 나온 두 점 사이를, 그려 둔 길만 따라 가장 짧게 가요. 지나간 길 바로 옆에는 연필로 선을 하나씩 더 그어요. 같은 수가 나오면 다시 굴려요. 스무 번 되풀이하면, 많이 지나간 길이 점점 굵어져요.',
        '더 그은 선이 하나도 없거나 하나뿐인 길은 지워요. 따로 떨어진 점이 생기면, 지운 길 하나를 다시 그려 이어 줘요. 아무도 정하지 않았는데, 굵은 길로 된 그물이 남았어요.',
        '이제 길 하나를 손가락으로 가려 봐요. 그래도 여섯 점이 모두 이어져 있나요? 나뉜다면 길 하나를 더해 고쳐요. 남은 길을 자로 재서 길이를 모두 더하고, 다른 사람의 그물과 견줘 봐요. 누가 더 짧으면서도 잘 끊기지 않는 그물을 만들었나요?'
      ],
      tip: [
        '점 여섯 개는 선 다섯 개로도 모두 이을 수 있어요. 하지만 하나만 끊겨도 둘로 나뉘어요. 선 여섯 개로 여섯 점을 한 바퀴 이으면, 하나가 끊겨도 모두 이어져 있어요.',
        '여름에 어른과 함께 공원 산책길을 걷다 보면, 길옆 썩은 그루터기에서 노란 그물을 만날 수도 있어요. 풀밭에는 진드기가 있을 수 있으니 길을 벗어나지 말고, 눈으로만 봐요.'
      ],
      guides: [
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' }
      ]
    },
    think: '예비 길을 남기면 길이 끊겼을 때 도움이 되지만, 그만큼 재료가 더 들어요. 우리 마을의 길이라면 예비 길을 얼마나 남겨야 할까요?'
  },
  /* ------------------------------------------------------------ 덩굴식물의 줄기 끝 */
  {
    id: 'vine-tip',
    status: 'ready',
    organism: '덩굴식물의 줄기 끝',
    sciName: '',
    group: '식물',
    functions: ['pass'],
    way: { pass: '몸을 끌지 않고, 끝 쪽만 자라 틈을 지나가요' },
    kin: [
      { id: 'elephant', why: '뼈 없는 코를 길게 뻗어 나뭇가지를 감아 잡아요' },
      { id: 'slime-mould', why: '다리 없이 온몸을 그물처럼 뻗어 먹이를 찾아요' }
    ],
    level: 'process',
    question: '덩굴은 어떻게 몸을 끌지 않고 좁은 틈을 지나갈까?',
    teaser: '끝 쪽만 자라서, 이미 놓인 줄기는 움직이지도 쓸리지도 않아요.',
    summary: {
      problem: '덩굴은 기댈 곳과 햇빛을 찾아 멀리 뻗어요. 가는 길에는 돌 틈도 있고 엉킨 가지도 있어요. 긴 줄기를 통째로 끌고 간다면 여기저기 걸리고 쓸릴 거예요.',
      strategy: '끝 쪽의 어린줄기만 길어져요. 다 자란 줄기는 놓인 자리에 그대로 있어요. 그래서 줄기가 아무리 길어져도 이미 놓인 쪽은 쓸리지 않아요.',
      human: '끝에서만 뻗는 ‘바인(vine, 덩굴) 로봇’(유적과 화재 현장에서 써 본 연구용), 제 몸을 한 층씩 쌓으며 자라는 로봇(연구 단계)'
    },
    note: '나무줄기에 이름표를 달아 두면, 나무가 크면서 이름표도 높이 올라갈까요? 그렇지 않아요. 나무도 덩굴도 줄기 전체가 고무줄처럼 늘어나지 않아요. 길어지는 곳은 끝 쪽이에요. 다 자란 줄기는 더 길어지지 않아요.',
    noteMore: '‘식물처럼 자라는 로봇’이라는 말도 오해하기 쉬워요. 이 페이지의 바인 로봇은 새 몸을 만들지 않아요. 속에 접어 둔 얇은 관을 끝에서 뒤집어 펼쳐요. 그 방법만 보면 덩굴보다는, 바다에 사는 줄별벌레(Sipunculus nudus)를 더 닮았어요. 이 벌레는 몸속에 넣어 둔 주둥이를 뒤집어 내밀어요. 로봇을 만든 연구진도 2017년 논문에서 이 벌레를 예로 들었어요. 덩굴을 닮은 점은 끝만 나아가고 뒤는 그대로 있다는 것이에요.',
    observe: {
      text: '덩굴 끝은 허공에 떠 있고, 뒤쪽 줄기는 나뭇가지에 놓여 있어요. 끝 쪽 잎은 아직 작고, 뒤로 갈수록 잎이 커요. 며칠 뒤에 다시 보면 끝은 저만큼 나아가 있어요. 그런데 뒤쪽 줄기와 잎은 처음 그 자리예요. 덩굴은 몸을 끌고 가지 않았어요.',
      photo: {
        src: 'assets/img/vine-tip-rainforest.jpg',
        size: [800, 475],
        alt: '어두운 숲에서 가는 덩굴줄기가 굵은 나뭇가지 위로 뻗고, 작은 잎이 달린 끝이 허공에서 둥글게 휘어 있는 모습',
        caption: '남아메리카에 있는 프랑스령 기아나의 열대 숲에서 자란 협죽도과 덩굴(Condylocarpon guianense)이에요.',
        credit: 'Hattermann 외 4명 (2022), Frontiers in Forests and Global Change 그림 1 일부', license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        sourceUrl: 'https://doi.org/10.3389/ffgc.2022.836247',
        want: '허공으로 뻗은 덩굴의 줄기 끝'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '줄기 하나',
        text: '줄기 하나에 다 자란 쪽과 어린 쪽이 이어져 있어요. 이 덩굴은 먼저 자란 쪽이 붉고 잎이 넓어요. 끝 쪽은 연두색이고 잎이 아직 작아요. 프랑스 연구진은 덩굴 29종의 줄기 190개가 받침 없이 얼마나 뻗는지 쟀어요. 짧은 것은 10.5 cm, 긴 것은 2.7 m쯤이었어요.',
        photo: {
          src: 'assets/img/vine-tip-young-old.jpg',
          size: [800, 568],
          alt: '위쪽은 붉은 줄기에 넓은 잎이 달렸고, 끝 쪽은 연두색 줄기에 작은 잎이 달린 채 둥글게 휜 덩굴',
          caption: '프랑스 남부에서 자란 닭의덩굴(Fallopia dumetorum)이에요. 줄기 끝이 둥글게 휘어 있어요.',
          credit: 'Hattermann 외 4명 (2022), Frontiers in Forests and Global Change 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/ffgc.2022.836247',
          want: '다 자란 쪽과 어린 쪽의 색이 다른 덩굴줄기'
        }
      },
      {
        label: '돋보기로',
        scale: '맨 끝 몇 cm',
        text: '홉이라는 덩굴의 새 줄기예요. 맨 끝에는 어린잎이 빽빽하게 접혀 있어요. 홉의 어린줄기는 감을 것을 찾아 빙빙 돌아요. 찰스 다윈은 아파서 방 안에서만 지낼 때, 화분에 심은 홉을 밤낮으로 지켜봤어요. 잎과 잎 사이의 줄기 하나가 닷새 동안 4.4 cm에서 23 cm로 길어졌어요. 그러고는 도는 것을 멈추고 뻣뻣해졌어요. 그때 그 위의 어린줄기는 아직 자라고 있었어요.',
        photo: {
          src: 'assets/img/hop-shoot-tip.jpg',
          size: [1120, 840],
          alt: '나무판 앞에서 위로 뻗은 연두색 새 줄기. 끝에 작은 잎이 뭉쳐 접혀 있고, 옆에 마른 갈색 줄기가 있어요',
          caption: '봄에 새로 뻗은 홉 줄기예요. 옆의 갈색 줄기는 말라 있어요. 2016년 5월에 찍었어요.',
          credit: 'Matthew Bellemare (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:94_105_Spring_Hops_(155204031).jpeg',
          want: '어린잎이 접혀 있는 홉의 줄기 끝'
        }
      },
      {
        label: '현미경으로',
        scale: '사진의 가로 약 0.56 mm',
        text: '줄기 맨 끝을 얇게 잘라 물들인 모습이에요. 봉긋한 꼭대기가 새 세포를 만드는 [[생장점]]이에요. 여기 세포는 작고 빽빽해요. 아래로 내려오면 세포가 커져요. 세포가 많아지고 커지면서 줄기가 길어져요. 덩굴이 아닌 콜레우스의 사진이지만, 줄기 끝에 생장점이 있는 것은 덩굴도 같아요.',
        photo: {
          src: 'assets/img/coleus-stem-tip-section.jpg',
          size: [1280, 960],
          alt: '줄기 끝을 세로로 자른 현미경 사진. 봉긋한 꼭대기에 붉게 물든 작은 세포가 모여 있고, 아래로 갈수록 세포가 커요',
          caption: '콜레우스의 줄기 끝을 세로로 자른 면이에요. 양옆에 솟은 것은 어린잎이에요. 막대는 50 µm예요.',
          credit: 'Plant Image Library', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:ColeusSAM_20x_(36204384271).jpg',
          want: '세로로 자른 줄기 끝의 생장점'
        }
      }
    ],
    how: {
      diagram: 'vinetip',
      steps: [
        '식물은 걸을 수 없어요. 대신 자라서 나아가요. 줄기 맨 끝의 생장점에서 새 세포가 생기고, 바로 아래의 어린줄기에서 세포가 커져요. 그만큼 줄기가 길어지면서 끝이 앞으로 나아가요.',
        '다 자란 아래쪽은 더 길어지지 않아요. 중국 연구진이 메꽃과의 큰 덩굴(Merremia boisiana)을 살펴보니, 잎과 잎 사이의 줄기 하나는 1주일쯤이면 다 길어졌어요. 그다음은 끝 쪽의 새 줄기가 이어받아요. 이렇게 기댈 곳을 찾는 줄기는 지켜본 첫 한 달에 평균 1.2~1.5 m 자랐어요.',
        '그래서 이미 놓인 줄기는 쓸리지 않아요. 긴 막대를 틈으로 밀어 넣는다고 생각해 보세요. 막대 전체가 함께 움직여서, 닿는 곳마다 쓸려요. 끝에서 자라는 몸은 달라요. 길이가 얼마든, 움직이는 곳은 끝 쪽뿐이에요.',
        '2017년 미국 스탠퍼드 대학 등의 연구진은 끝만 나아가는 로봇을 발표했어요. 덩굴, 곰팡이의 가는 실, 자라는 신경 세포를 본보기로 들었어요. 얇은 비닐 관을 긴 양말처럼 속으로 뒤집어 넣고 공기를 채워요. 그러면 안쪽 관이 끝에서 뒤집혀 나와 새 겉면이 돼요. 28 cm이던 몸이 72 m까지 뻗었어요. 이런 로봇을 바인 로봇이라고 불러요.',
        '이 로봇은 끈적이는 두 면 사이도 지나갔어요. 미끄러운 두 면 사이를 지날 때보다 공기를 더 세게 넣을 필요가 없었어요. 먼저 나온 겉면은 제자리에 있어서 쓸리지 않거든요. 다만 속에서는 안쪽 관이 계속 끌려 나와요. 그래서 굽은 곳이 많은 길에서는 멀리 뻗기 어려워요.'
      ]
    },
    principle: '몸 전체를 밀거나 끄는 대신 끝에서만 몸을 늘려 나아가면, 이미 놓인 몸은 움직이지 않아서 좁고 긴 길에서도 쓸리지 않는다.',
    human: [
      {
        name: '불난 창고를 살핀 바인 로봇',
        text: '2026년 8월 충남의 한 배터리 공장 창고에서 불이 났어요. 불은 껐지만, 높은 열을 받고도 타지 않은 배터리가 많이 남았어요. 언제 터질지 몰라 사람은 2주쯤 들어가지 못했고, 무거운 로봇은 배터리를 누를 위험이 있었어요. 그래서 국립소방연구원은 KAIST(한국과학기술원) 유지환 교수 연구 팀의 바인 로봇을 들여보냈어요. 소방청은 공기로 부푸는 이 가벼운 로봇으로 창고 안을 살피는 데 성공했다고 10월에 발표했어요. 이때 모은 자료는 위험한 현장을 안전하게 살피는 지침을 만드는 데 쓸 예정이에요.'
      },
      {
        name: '옛 유적의 굴에 들어간 바인 로봇',
        text: '미국 스탠퍼드 대학 등의 연구진은 2018년 7월 페루의 차빈(Chavin) 유적에서 바인 로봇을 써 봤어요. 이 유적에는 사람이 기어 들어가기에는 너무 좁고, 막대에 카메라를 달아 넣기에는 너무 굽은 굴이 많아요. 로봇은 굴 세 곳에 3~6 m씩 들어가, 고고학자들이 아직 보지 못한 곳을 찍었어요. 하지만 끝에 씌운 딱딱한 카메라 틀이 방해가 되어, 사람이 뒤에서 밀어 줄 때도 있었어요. 스스로 되돌아 나오지도 못해서, 사람이 밖에서 잡아당겨 꺼냈어요. 2020년에 논문으로 발표한 연구용 로봇이에요.'
      },
      {
        name: '제 몸을 쌓으며 자라는 ‘필로봇(FiloBot)’',
        text: '이탈리아 기술연구소(IIT)의 바르바라 마촐라이(Barbara Mazzolai) 연구 팀이 2024년에 발표한 로봇이에요. 프랑스 몽펠리에 대학교에서 덩굴줄기를 살펴 온 식물학자 닉 로(Nick Rowe)도 함께했어요. 덩굴의 줄기 끝을 본떠, 머리에 작은 3D 프린터를 넣었어요. 아래에서 올라온 플라스틱 실을 녹여 머리 바로 뒤에 한 층씩 쌓아요. 그러면 몸이 1분에 약 2~7 mm씩 길어져요. 기둥을 감아 오르고, 빛이나 그늘을 향해 방향도 바꿔요. 실험실에서 시험한 연구용 로봇이에요.',
        photo: {
          src: 'assets/img/iit-growing-robot.jpg',
          size: [1280, 1024],
          alt: '파란 플라스틱 층이 쌓인 굵은 관 모양 로봇이 하얀 원뿔 머리를 들고 나무 기둥 앞에서 휘어 있는 모습',
          caption: '이탈리아 기술연구소의 자라는 로봇이에요. 하얀 머리 뒤의 파란 몸은 플라스틱 실을 한 층씩 쌓아 만든 것이에요. 2022년 6월에 찍었어요.',
          credit: '© European Union, 2022 (일부)', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:P058324-906084.jpg',
          want: '제 몸을 한 층씩 쌓으며 자라는 로봇'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '뿌리 내린 자리를 떠날 수 없다는 한계를, 자라서 나아가는 방법으로 넘었어요. 다만 왔던 길로 되돌아갈 수는 없어요. 단순한 바인 로봇도 되돌아 나오기를 어려워해서, 관을 되감는 장치를 따로 만들어 실험하고 있어요.' },
        { id: 'energy', note: '이미 놓인 몸을 끄는 데 힘을 쓰지 않아요. 2014년에 나온 이탈리아 연구에서는 뿌리를 본떠 끝에서 자라는 장치를 플라스틱 알갱이 속에 넣어 봤어요. 위에서 통째로 밀어 넣을 때보다 에너지가 깊이에 따라 45~70% 적게 들었어요. 덩굴이나 바인 로봇으로 잰 값은 아니에요.' },
        { id: 'recycle', note: '아직 덜 배운 점이에요. 2017년 로봇의 몸은 얇은 비닐 관이에요. 연구진은 값이 싸서 쓰고 버려도 된다고 했어요. 썩어서 흙으로 돌아가는 덩굴의 몸과는 달라요.' }
      ],
      ethos: '덩굴은 걷지 않고도 나아가는 길이 있다는 것을 보여 줘요. 로봇은 덩굴에게서 ‘끝만 나아간다’는 점을 빌렸어요. 하지만 덩굴처럼 물과 공기와 햇빛으로 제 몸을 만들지는 못해요. 2026년에 나온 한 논문은 바인 로봇이 아직 대부분 실험실이나 잘 꾸민 시험장에서 확인하는 단계라고 정리했어요. 그래도 사람이 들어가기 위험한 곳을 먼저 살피는 일을 실제 현장에서 해 보기 시작했어요.'
    },
    papers: ['vine-robot-growth', 'vine-robot-young-minds', 'vine-searcher-reach'],
    sourcesNote: '이 페이지는 위의 글 말고도 여러 자료를 따랐어요. 나무 이름표 이야기는 미국 원예 상담 누리집 플랜트앤서스(PLANTanswers), 생장점은 오픈스택스(OpenStax)의 교과서 『생물학 2판』, 홉은 찰스 다윈의 책 『덩굴식물의 운동과 습성』(1875년), 메꽃과의 큰 덩굴은 2024년 중국 논문(Kuang 외), 에너지는 2014년 이탈리아 논문(Sadeghi 외)에서 가져왔어요. 바인 로봇을 양말에 빗댄 말은 스탠퍼드 대학의 소식 글(2017년 7월)에 나와요. 페루 유적은 2020년 논문(Coad 외), 필로봇은 2024년 논문(Del Dottore 외), 바인 로봇의 지금 단계는 2026년 논문(Wu 외), 불난 창고는 소방청 보도자료(2026년 10월 12일)로 확인했어요.',
    people: ['mazzolai'],
    outside: {
      title: '양말 덩굴 키우기',
      steps: [
        '무릎까지 오는 긴 양말 한 짝과 두꺼운 책 두 권을 준비해요. 줄무늬 양말이면 더 좋아요. 무늬가 없으면 짧은 종이테이프를 5 cm마다 붙여 줄을 만들어요.',
        '양말 속에 손을 넣어 발끝을 잡고, 입구 가까이까지 당긴 다음 손을 빼요. 양말이 절반쯤으로 짧아지고 두 겹이 돼요. 책상에 눕히고, 접힌 앞쪽 끝 바로 앞에 책 두 권을 놓아요. 책 사이의 틈은 양말보다 조금 좁게 해요.',
        '한 손으로 양말 입구를 책상에 눌러 잡아요. 다른 손의 손가락을 앞쪽 구멍에 넣어, 안쪽 천을 조금씩 꺼내 바깥으로 뒤집어요. 새 줄무늬는 앞 끝에서만 나와요. 먼저 나온 줄무늬는 책 사이에서도 제자리에 있어요.',
        '발끝까지 다 나오면 양말을 다시 틈 앞에 놓아요. 이번에는 발끝을 잡고 틈 사이로 통째로 끌어 봐요. 모든 줄무늬가 함께 움직이며 책에 쓸려요. 바인 로봇은 첫 번째 방법으로 나아가요. 덩굴은 접어 둔 것을 펴지 않고 새로 자라며 나아가요.'
      ],
      tip: [
        '화분에 나팔꽃이나 강낭콩이 있다면, 잎과 잎 사이의 길이를 아래부터 차례로 재어 적어 두세요. 며칠 뒤 다시 재면 끝 쪽만 길어져 있을 거예요.'
      ]
    },
    think: '몸이 끝에서만 길어지면 좁은 길로 들어가기는 쉬워요. 그런데 돌아 나올 때는 어떻게 해야 할까요? 여러분이라면 로봇에 무엇을 더하겠어요?'
  },
  /* ------------------------------------------------------------ 배좀벌레조개 */
  {
    id: 'shipworm',
    status: 'ready',
    organism: '배좀벌레조개',
    sciName: 'Teredo navalis',
    group: '바다 생물',
    functions: ['pass'],
    way: { pass: '나무를 조금씩 갈아 파고, 지나온 굴에는 석회를 발라 벽을 만들어요' },
    kin: [
      { id: 'mussel', why: '같은 조개 무리인데, 발에서 실을 뽑아 젖은 바위에 붙어요' },
      { id: 'stony-coral', why: '바닷물에 녹아 있던 재료로 석회 돌을 지어, 무른 몸을 지켜요' }
    ],
    level: 'process',
    question: '배좀벌레조개는 어떻게 부드러운 몸으로 단단한 나무를 뚫을까?',
    teaser: '몸 앞 끝의 작은 껍데기로 나무를 갈고, 지나온 굴에는 바로 석회를 발라 벽을 만들어요.',
    summary: {
      problem: '배좀벌레조개는 바닷물에 잠긴 나무 속에서 살아요. 그런데 몸은 벌레처럼 길고 부드러워요. 단단한 껍데기는 몸 앞 끝에만 작게 있어요.',
      strategy: '껍데기로 굴 앞쪽을 조금씩 갈아 파요. 지나온 굴에는 몸에서 낸 [[석회]]를 바로 발라 벽을 만들어요. 이 벽이 부드러운 몸을 지켜 준다고 해요.',
      human: '돌면서 파는 터널 기계(이 조개의 이름을 붙였지만 특허로만 남음), 템스강 밑을 판 [[실드]](얼마나 본떴는지는 의견이 갈림), 파는 순서가 같은 오늘날의 터널 기계(본떴는지 확인하지 못함)'
    },
    note: '이름에 ‘벌레’가 들어 있지만 조개예요. 런던 템스강 밑에 터널을 판 기술자 브루넬이 이 조개를 그대로 본떴다는 이야기가 있어요. 그는 1818년 특허에서, 돌면서 파는 기계를 정말로 이 조개의 라틴어 이름인 ‘테레도(Teredo)’라고 불렀어요. 하지만 이 기계는 설계도로만 남았어요. 실제로 쓴 것은 돌지 않는 네모난 틀이고, 이 틀이 조개를 본떴는지는 의견이 갈려요.',
    noteMore: '특허에는 두 가지 기계가 나와요. 하나는 돌면서 파는 둥근 기계예요. 브루넬은 나사송곳과 이 조개를 많이 닮았다며 ‘테레도, 또는 나사송곳’이라고 불렀어요. 다른 하나는 작은 칸을 하나씩 앞으로 미는 기계예요. 실제로 쓴 실드는 이 기계를 네모나게 고친 것이에요. 1906년에 터널 기술자 코퍼스웨이트(William Copperthwaite)는 이 실드가 자연에서 빌린 것은 없다고 적었어요. 하지만 브루넬은 1842년 편지에, 조개가 판 작은 터널을 보고 이렇게 생각했다고 썼어요. “우리도 알맞은 보호 장치를 쓰면 할 수 있겠다.”',
    observe: {
      text: '바닷물에 오래 잠긴 나무 속에는 둥근 굴이 이리저리 나 있을 때가 있어요. 사진 속 길고 부드러운 몸이 이 굴을 판 조개예요. 화살표가 가리키는 작고 흰 것이 껍데기예요. 보통 조개와 달리 몸을 다 덮지 못하고, 몸 앞 끝에만 모자처럼 씌워져 있어요.',
      photo: {
        src: 'assets/img/shipworm-in-burrow.jpg',
        size: [1220, 564],
        alt: '노란 나무에 난 굽은 굴속에 들어 있는 길고 반투명한 조개. 앞 끝에 작고 흰 껍데기가 있고, 그 앞으로 빈 갈색 굴이 이어져요',
        caption: '굴이 드러난 나무 속의 조개예요. 화살표의 SV는 나무를 파는 껍데기예요. 조개가 뒤로 조금 물러나 있어서, 앞쪽에 빈 갈색 굴이 보여요. 흰 막대가 약 1 cm예요. 배좀벌레조개와 같은 무리인데, 논문에 종 이름은 적혀 있지 않아요.',
        credit: 'Stravoravdis 외 2명 (2021), Frontiers in Microbiology 그림 1 일부',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        sourceUrl: 'https://doi.org/10.3389/fmicb.2021.665001',
        focus: '90% 50%',
        want: '나무 속 굴에 들어 있는 배좀벌레조개'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '사진 속 굴 지름 약 2 mm',
        text: '속이 드러난 나뭇조각이에요. 둥근 굴이 빽빽해서 벌집처럼 보여요. 그런데 나무 겉에는 조개가 아주 어릴 때 들어간 작은 구멍만 남아요. 덴마크 바다에 넉 달쯤 담가 둔 나무판에서 재어 보니, 구멍 232개가 모두 1.1 mm보다 작았어요. 그래서 겉만 봐서는 속이 이만큼 빈 줄 알기 어려워요.',
        photo: {
          src: 'assets/img/shipworm-wood.jpg',
          size: [1280, 1010],
          alt: '검은 바탕 위의 주황빛 나뭇조각. 둥근 구멍이 가득 나 있고, 여러 구멍에 흰 석회 벽이 보여요',
          caption: '배좀벌레조개(Teredo navalis)가 굴을 낸 나뭇조각이에요. 미국 예일 대학 피보디 박물관이 알코올에 담가 보관하는 표본이에요. 흰 막대가 5 mm예요.',
          credit: 'Eric A. Lazo-Wasem, Yale Peabody Museum',
          license: 'CC0',
          licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Teredo_navalis_(YPM_IZ_033759)_002.jpeg',
          want: '배좀벌레조개가 굴을 낸 나뭇조각'
        }
      },
      {
        label: '돋보기로',
        scale: '껍데기 한 장 약 1 mm',
        text: '굴 안쪽을 흰 벽이 둘러싸고 있어요. 이 벽은 나무가 아니라 조개가 몸에서 낸 석회예요. 흰 화살표 끝의 오른쪽 위를 보면, 줄무늬가 촘촘한 작은 조각이 두 개 있어요. 조개의 껍데기 두 장이에요. 두 장을 합치면 굴을 거의 꽉 채워요.',
        photo: {
          src: 'assets/img/shipworm-lime-wall.jpg',
          size: [1190, 944],
          alt: '주황빛 나무에 난 굴을 가까이 본 모습. 굴 안쪽을 흰 석회 벽이 둘러싸고, 그 안에 줄무늬가 난 작은 껍데기가 두 장씩 보여요',
          caption: '같은 표본을 더 가까이 찍었어요. 굴 안쪽의 흰 석회 벽과 작은 껍데기가 보여요. 흰 막대가 2 mm예요.',
          credit: 'Eric A. Lazo-Wasem, Yale Peabody Museum (일부)',
          license: 'CC0',
          licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Teredo_navalis_(YPM_IZ_033759)_001.jpeg',
          want: '굴 안쪽의 석회 벽과 껍데기'
        }
      },
      {
        label: '현미경으로',
        scale: '톱니 사이 약 0.015 mm',
        text: '껍데기 겉을 아주 크게 확대하면, 뾰족한 톱니가 줄지어 있어요. 이 톱니가 나무를 긁어 고운 가루로 만들어요. 이 사진이 실린 논문에서는 나무 가루 알갱이 하나가 0.02 mm쯤이에요.',
        photo: {
          src: 'assets/img/shipworm-shell-teeth.jpg',
          size: [862, 506],
          alt: '크게 확대한 껍데기 겉면. 끝이 뾰족한 톱니가 비늘처럼 줄지어 있어요',
          caption: '배좀벌레조개와 같은 무리인 조개의 껍데기에 난 톱니예요. 흰 막대가 20 µm(0.02 mm)예요. 논문에 종 이름은 적혀 있지 않아요.',
          credit: 'Stravoravdis 외 2명 (2021), Frontiers in Microbiology 그림 1 일부',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fmicb.2021.665001',
          want: '껍데기에 난 톱니'
        }
      }
    ],
    how: {
      diagram: 'shipworm',
      steps: [
        '발이 빨판처럼 굴 벽에 붙어 몸을 붙잡아요. 그리고 껍데기 두 장의 앞쪽을 천천히 벌리며 나무를 긁어내요. 1927년에 나온 미국 보고서에는 굴에 작은 유리창을 내고 들여다본 실험이 실려 있어요. 조개 한 마리가 1분에 8~12번 같은 동작을 되풀이했어요.',
        '톱니는 두 가지예요. 맨 앞의 고운 톱니는 굴 끝을 파고들고, 그 뒤의 굵은 톱니는 감자를 가는 강판처럼 굴을 넓혀요. 조개는 발을 옮겨 붙이며 몸을 이쪽저쪽으로 돌려요. 유리창 너머의 조개는 한쪽으로 260도까지 돌았어요. 그래서 굴이 둥글게 파여요.',
        '갈아 낸 나무 가루는 모두 조개가 삼키는 것으로 보여요. 좁은 굴을 치우면서 배도 채우는 셈이에요. 배좀벌레조개 무리의 아가미에는 나무 소화를 돕는 세균이 살아요.',
        '지나온 굴에는 몸을 감싼 얇은 막이 석회를 내어 벽을 만들어요. 파고 있는 맨 앞만 빼고 굴 전체에 벽이 있어요. 이 벽은 굴 안을 매끄럽게 하고, 나무에서 나오는 산성 물질과 바깥의 적에게서 부드러운 몸을 지켜 준다고 해요. 벽이 깨지면 석회를 더 내어 메워요.'
      ]
    },
    principle: '앞을 조금만 파고 지나온 자리에 바로 벽을 두르기를 되풀이하면, 벽 없이 드러난 곳을 늘 작게 두면서 앞으로 나아갈 수 있다.',
    human: [
      {
        name: '템스강 밑을 판 실드',
        text: '마크 이점바드 브루넬(Marc Isambard Brunel)은 1812년쯤 영국 채텀의 조선소에서, 배좀벌레조개가 뚫은 배의 나무를 봤다고 편지에 썼어요. 1818년 특허에서 이 조개의 이름을 붙인, 돌면서 파는 기계는 만들어 시험한 적이 없어요. 1825년부터 런던 템스강 밑을 판 것은 돌지 않는 ‘실드(방패)’예요. 철 틀 열두 개가 3층씩이라 모두 36칸이고, 칸마다 한 사람이 들어갔어요. 앞을 막은 널빤지를 하나 떼고, 흙을 23 cm 깊이까지만 판 다음, 널빤지를 다시 댔어요. 틀을 앞으로 밀고 나면 바로 뒤에 벽돌을 쌓았어요. 앞을 조금 파고 바로 벽을 만드는 순서가 조개와 같아요.',
        photo: {
          src: 'assets/img/thames-tunnel-shield-model.jpg',
          size: [900, 1060],
          alt: '터널을 옆에서 자른 모형. 왼쪽에 휜 주황색 벽돌 벽, 가운데에 3층으로 된 검은 철 틀, 오른쪽에 흙이 있어요',
          caption: '2003년에 런던 브루넬 박물관에서 찍은 실드 모형이에요. 가운데 검은 틀이 실드이고, 오른쪽이 파낼 흙이에요. 왼쪽 주황색은 바로 뒤에 쌓은 벽돌 벽이에요. 틀과 벽 사이의 가로 막대는 실드를 앞으로 미는 나사예요. 그 아래쪽에 작은 사람 모형도 보여요.',
          credit: 'Duncan Kimball, Dunks58 (일부)',
          license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Brunel-shield.JPG',
          want: '브루넬의 실드 모형'
        }
      },
      {
        name: '지금도 전철이 다니는 템스 터널',
        text: '공사는 쉽지 않았어요. 강물이 여러 번 터널로 쏟아져 들어왔고, 1828년 1월에는 여섯 사람이 목숨을 잃었어요. 돈이 모자라 1828년부터 1835년까지는 공사가 멈춰 있었어요. 길이가 400 m도 안 되는 터널을 완성하는 데 모두 18년이 걸렸어요. 터널은 1843년 3월 걸어서 지나는 길로 열렸고, 1869년부터 기차가 다녔어요. 지금은 런던 오버그라운드의 윈드러시선 전철이 지나가요. 런던교통공사는 배가 다니는 강 밑에 지은 터널로는 알려진 것 가운데 처음이라고 소개해요.',
        photo: {
          src: 'assets/img/thames-tunnel-inside.jpg',
          size: [1280, 853],
          alt: '둥근 천장이 멀리까지 이어지는 어두운 터널. 선로 위를 사람 몇 명이 걸어요',
          caption: '사람들이 걸어서 둘러보던 2010년 3월의 템스 터널이에요. 다음 달부터 다시 전철이 다녔어요.',
          credit: 'Lars Plougmann',
          license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Thames_Tunnel_walk.jpg',
          want: '템스 터널 안'
        }
      },
      {
        name: '벽을 조립하며 나아가는 터널 기계',
        text: '오늘날 지하 터널을 파는 실드 기계도 순서가 같아요. 앞에서 둥근 판이 돌며 흙이나 바위를 깎고, 바로 뒤에서 기계 팔이 콘크리트 조각을 둥글게 맞춰 벽을 만들어요. 기계는 방금 만든 벽을 밀며 앞으로 나가요. 독일 회사 헤렌크네히트(Herrenknecht)는 독일 보슬러 터널에서 이런 기계가 하루에 최대 38 m를 나아갔다고 발표했어요. 일본 건설 회사 오바야시구미(Obayashi)는 실드로 파는 방법이 배좀벌레조개에서 힌트를 얻어 시작됐다고 소개해요. 하지만 지금의 기계가 이 조개를 본떴다고 밝힌 회사 자료는 찾지 못했어요.',
        photo: {
          src: 'assets/img/tunnel-segment-ring.jpg',
          size: [1280, 853],
          alt: '터널 기계 안에서 커다란 기계 팔이 휜 콘크리트 조각을 벽에 대는 모습. 옆에 주황색 작업복을 입은 사람이 서 있어요',
          caption: '독일 보슬러 터널에서 기계 팔이 휜 콘크리트 조각을 벽에 맞추고 있어요. 2018년 4월에 찍었어요.',
          credit: 'Peterbuild',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Positionieren-der-T%C3%BCbbinge.jpg',
          want: '콘크리트 벽 조각을 맞추는 터널 기계'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '껍데기가 작아 긴 몸을 덮지 못해요. 그래서 껍데기는 파는 연장으로 쓰고, 굴 벽을 새 껍데기처럼 몸에 둘러요.' },
        { id: 'recycle', note: '갈아 낸 나무를 버리지 않고 먹어요. 굴 파기와 밥 먹기가 한 가지 일이에요. 사람의 터널에서는 파낸 흙을 밖으로 실어 날라야 해요.' },
        { id: 'curbs', note: '한 나무에 너무 많이 들어가면 먹이가 바닥나고 나무도 부서져요. 1927년 보고서에 따르면 나무 기둥에 들어간 조개는 대부분 여섯 달 안에 죽어요. 조개 수는 저절로 줄지만, 우리가 따라 할 방법은 아니에요.' }
      ],
      ethos: '배좀벌레조개는 조금씩 나아가며 지나온 자리에 바로 벽을 만들어요. 브루넬의 삶을 적은 책에 따르면, 느리지만 확실한 방법이 결국 훨씬 빠르다고 그도 말했어요. 조개는 깨진 벽을 스스로 메우기도 해요. 사람의 터널 벽은 대개 사람이 살피고 고쳐야 해요. 한편 이 조개는 부두와 나무배를 망가뜨려 온 동물이에요. 우리나라에서 발굴한 옛 배의 나무에서도 배좀벌레조개가 갉은 흔적이 나왔어요. 한 생물이 스승이면서 골칫거리일 수도 있어요.'
    },
    papers: ['shipworm-burrow-1928', 'shipworm-shell-2025', 'brunel-memoir-1862'],
    sourcesNote: '이 페이지에서 조개가 나무를 파는 모습은 1927년 미국 샌프란시스코만 보고서, 들어간 구멍의 크기는 Eriksen 외 5명이 2025년에 발표한 논문, 아가미 세균은 2022년 「영국 왕립학회보 B」의 논문에서 가져왔어요. 브루넬이 특허에 쓴 말은 1924년 책 『Popular Research Narratives』에서, 1842년 편지는 영국 왕립 그리니치 박물관의 2019년 글에서 읽었어요. 두 기계의 차이는 코퍼스웨이트의 1906년 책과 브루넬 박물관 누리집, 터널의 역사는 런던교통공사의 연구 안내서 25호, 오늘날의 기계는 헤렌크네히트와 오바야시구미 누리집에서 확인했어요. 2025년 톱니 논문과, 2023년 「보존과학회지」에 실린 우리나라 옛 배 논문은 요약만 읽었어요.',
    people: ['brunel'],
    outside: {
      title: '벽을 두른 굴과 벽 없는 굴 비교하기',
      steps: [
        '땅이나 바닷가 모래밭에는 굴을 파지 않아요. 모래가 무너져 몸을 덮으면 숨이 막힐 수 있어요. 큰 대야에 놀이 모래를 담고, 휴지 심이 들어갈 만한 작은 굴만 파요.',
        '모래에 물을 조금씩 섞어 뭉쳐지게 해요. 꾹꾹 눌러 똑같은 언덕을 두 개 만들어요. 높이와 두께는 휴지 심 길이만큼 하고, 위는 평평하게 해요.',
        '첫 언덕에는 작은 숟가락으로 휴지 심 굵기의 굴을 뚫어요. 둘째 언덕에는 같은 높이에 휴지 심을 대고, 심 안쪽 모래를 조금 파낸 만큼 심을 밀어 넣어요. 반대쪽으로 나올 때까지 되풀이해요.',
        '두 언덕 위에 플라스틱 접시를 놓고, 무게가 비슷한 책을 한 권씩 번갈아 얹어 봐요. 어느 굴이 먼저 내려앉나요? 휴지 심은 터널의 벽돌 벽 노릇을 해요. 끝나면 모래는 하수구에 버리지 말고 따로 모으고, 손을 씻어요.'
      ],
      tip: ['바닷가에서 모래놀이를 할 때 구덩이는 무릎보다 깊게 파지 말고, 떠나기 전에 꼭 메워요.'],
      guides: [
        { title: '모래를 파며 놀 때의 안전(영국 해안경비대, 영어)', url: 'https://hmcoastguard.uk/news/sand-safety-when-digging-down-risks-deep-trouble' },
        { title: '바닷가 구덩이 안전(미국 국립공원관리청, 영어)', url: 'https://www.nps.gov/caha/planyourvisit/beach-hole-safety.htm' },
        { title: '휴지 심으로 모래 터널 만들기(미국 공영방송 PBS, 영어)', url: 'https://www.pbs.org/wgbh/buildingbig/educator/act_cha_ho.html' }
      ]
    },
    think: '땅속 말고도, 앞을 조금 뚫을 때마다 바로 벽을 받쳐 줘야 하는 곳은 어디일까요?'
  },
  /* ------------------------------------------------------------ 무당벌레의 뒷날개 */
  {
    id: 'beetle-hindwing',
    status: 'ready',
    organism: '무당벌레의 뒷날개',
    sciName: 'Coccinella septempunctata, Harmonia axyridis',
    group: '곤충',
    functions: ['fold', 'light-strong'],
    way: {
      fold: '접힌 날개의 뼈대가 쇠 줄자처럼 튕겨, 날개 펴기를 돕는 것으로 보여요',
      'light-strong': '길게 가른 빨대처럼 날개 뼈대를 휘어, 가벼운데도 빳빳해요'
    },
    kin: [{ id: 'kangaroo', why: '늘어난 힘줄에 에너지를 담았다가 뛰어오를 때 돌려받아요' }],
    level: 'form',
    question: '무당벌레는 제 몸보다 긴 날개를 어떻게 접었다가 단숨에 펼까?',
    teaser: '날개 뼈대가 쇠 줄자의 띠처럼 오목해서, 작게 접혔다가도 튕기듯 펴지고 빳빳하게 버텨요.',
    summary: {
      problem: '무당벌레는 날 때 넓은 날개가 필요해요. 하지만 풀잎 사이를 기어다닐 때는 날개를 작게 접어, 단단한 딱지날개 밑에 숨겨야 해요.',
      strategy: '날개를 받치는 굵은 날개맥은 쇠 줄자의 띠처럼 오목하게 휘어 있어요. 접으면 꺾인 자리가 납작해지며 에너지를 담는 것으로 보여요. 펴지면 다시 오목해지며 빳빳해져요.',
      human: '저절로 펴지는 글라이더 날개, 부딪혀도 다시 펴지는 날갯짓 로봇, 스스로 날개를 펴고 접는 작은 로봇(모두 아직 연구 단계)'
    },
    note: '쇠 줄자처럼 펴진다고 해서 근육이 아무 일도 안 하는 것은 아니에요. 2017년 칠성무당벌레 논문은 날개를 펴는 움직임이 가슴 근육에서 시작하고, 접힌 날개맥이 제 모양으로 돌아가려는 힘이 빨리 펴지게 돕는다고 보았어요. 날개를 펴는 근육이 따로 필요 없다는 실험 결과는 2024년에 나왔는데, 무당벌레가 아니라 장수풍뎅이로 한 실험이에요.',
    noteMore: '2024년 실험이 나오기 전에는, 딱정벌레가 가슴 근육으로 뒷날개를 편다는 설명이 가장 흔했어요. 연구진이 [[고속 카메라]]로 보니, 장수풍뎅이가 딱지날개를 여는 순간 뒷날개가 용수철처럼 조금 튀어나왔어요. 날갯짓을 시작하자 나머지도 펴졌어요. 떼어 낸 날개를 날갯짓 기계에 붙여도, 첫 날갯짓에 저절로 올라왔어요. 다른 방법을 쓰는 딱정벌레도 있을 수 있어요. 2014년에 발표된 중국 논문은 넓적사슴벌레의 날개맥 속 액체 압력이 날개를 펴는 데 도움을 준다고 보았어요.',
    observe: {
      text: '무당벌레의 둥근 등은 사실 날개예요. 단단하게 굳은 앞날개 두 장이 [[딱지날개]]가 되어 몸을 덮고 있어요. 날 때는 딱지날개를 열고, 그 밑에 접어 둔 얇은 뒷날개를 꺼내 펴요. 사진에서 뒷날개의 앞쪽 가장자리를 보세요. 주황빛 굵은 줄이 날개를 받치고 있어요. 이런 줄을 [[날개맥]]이라고 해요.',
      photo: {
        src: 'assets/img/ladybird-hindwings-open.jpg',
        size: [1280, 803],
        alt: '검은 점이 있는 주황색 딱지날개 두 장을 위로 열고, 얇고 투명한 뒷날개 두 장을 양옆으로 편 칠성무당벌레를 뒤에서 본 모습',
        caption: '딱지날개를 열고 뒷날개를 모두 편 칠성무당벌레예요. 2018년 8월 독일 베를린에서 찍었어요.',
        credit: 'Tobias 67', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Coccinella_septempunctata_TP02.jpg',
        want: '딱지날개를 열고 뒷날개를 편 칠성무당벌레'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '칠성무당벌레 몸길이 5~8 mm',
        text: '뒷날개를 펴는 중인 칠성무당벌레를 위에서 본 모습이에요. 몸 가까운 쪽은 벌써 펴졌고, 날개 끝은 아직 종이접기처럼 꺾여 있어요. 무당벌레의 뒷날개는 길이 방향으로 두 번 꺾여 Z 모양으로 접혀요. 다 펴면 날개 하나가 몸길이보다 길어요.',
        photo: {
          src: 'assets/img/ladybird-wingtips-folded.jpg',
          size: [1280, 1280],
          alt: '주황색 딱지날개를 연 칠성무당벌레. 투명한 뒷날개 두 장의 끝이 아직 안쪽으로 꺾여 있어요',
          caption: '뒷날개 끝이 아직 접혀 있는 칠성무당벌레예요. 2011년 3월 독일 작센의 정원에서 찍었어요.',
          credit: 'Hedwig Storch', license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Startender_Marienk%C3%A4fer_4366.jpg',
          want: '뒷날개 끝이 아직 접혀 있는 무당벌레'
        }
      },
      {
        label: '현미경으로',
        scale: '무당벌레 몸길이 6~7 mm',
        text: '칠성무당벌레의 친척이에요. 이 종은 이름이 그냥 ‘무당벌레’예요. 누런 날개맥이 갈라져 나가며 얇은 막을 받치고 있어요. 짙은 날개 끝은 아직 접혀 있어요.',
        photo: {
          src: 'assets/img/ladybird-wing-unfolding-microscope.jpg',
          size: [700, 520],
          alt: '오른쪽 딱지날개를 뗀 노란 무당벌레. 그 자리에서 나온 뒷날개가 옆으로 반쯤 펴졌고, 짙은 날개 끝은 아직 접혀 있어요',
          caption: '무당벌레(Harmonia axyridis)의 뒷날개를 반쯤 편 모습이에요. 뒷날개가 보이도록 한쪽 딱지날개를 떼고 찍었어요.',
          credit: 'Sun 외 4명 (2018), Beilstein Journal of Nanotechnology 그림 6 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3762/bjnano.9.75',
          want: '딱지날개를 떼고 본 반쯤 편 뒷날개'
        }
      },
      {
        label: '전자현미경으로',
        scale: '앞쪽 가장자리 두께 3~56 µm',
        text: '날개가 크게 접히는 자리를 잘라, 그 면을 본 사진이에요. 앞쪽 가장자리가 쇠 줄자의 띠를 엎어 놓은 것처럼 휘어 있어요. 맨 앞의 날개맥은 속이 빈 납작한 관이에요. 칠성무당벌레를 본 2017년 논문은 접히는 자리에서 이런 빈 곳을 찾지 못했어요.',
        photo: {
          src: 'assets/img/ladybird-wing-edge-sem.jpg',
          size: [622, 344],
          alt: '전자현미경으로 본 날개의 자른 면. 맨 앞의 날개맥에 구멍이 나 있고, 그 옆이 위로 볼록하게 휘었다가 얇은 막으로 이어져요',
          caption: '무당벌레(Harmonia axyridis) 뒷날개를 자른 면이에요. 막대는 100 µm예요. 글자는 연구진이 넣었어요. Costa Vein은 앞쪽 가장자리의 날개맥, Membrane은 얇은 막, Cavity는 빈 곳, VS는 날개 아랫면, DS는 윗면이에요.',
          credit: 'Sun 외 4명 (2018), Beilstein Journal of Nanotechnology 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3762/bjnano.9.75',
          want: '오목하게 휜 날개 앞쪽 가장자리의 단면'
        }
      }
    ],
    how: {
      diagram: 'hindwing',
      steps: [
        '내려앉은 무당벌레는 딱지날개부터 닫아요. 이때 뒷날개는 아직 밖으로 삐져나와 있어요. 그다음 배를 여러 번 들썩여, 날개를 딱지날개 밑으로 끌어 넣어요. 날개는 Z 모양으로 접혀요. 칠성무당벌레는 2초 안에 모두 넣었어요.',
        '뒷날개는 대부분 얇은 막이에요. 날 때는 굵은 날개맥이 이 막을 받쳐 모양을 지켜요. 2017년에 논문을 낸 일본 연구진이 칠성무당벌레를 [[마이크로 CT]]로 보니, 앞쪽의 굵은 날개맥은 쇠 줄자의 띠처럼 오목하게 휘어 있었어요. 접히는 자리에 문짝의 경첩 같은 관절은 보이지 않았어요.',
        '쇠 줄자의 오목한 띠를 꺾으면, 꺾인 자리만 납작해져요. 그 자리에 제 모양으로 돌아가려는 [[탄성 에너지]]가 담겨요. 접힌 날개맥도 쇠 줄자처럼, 뾰족하게 꺾이지 않고 둥글게 구부러져 있었어요.',
        '날아오를 때는 딱지날개를 열고 뒷날개를 펴요. 같은 연구진은 가슴에서 시작한 움직임이 굵은 날개맥을 타고 날개 끝까지 전해지고, 접힌 자리에 담긴 에너지가 함께 풀려 빨리 펴진다고 보았어요. 칠성무당벌레는 다 펴는 데 0.1초도 걸리지 않았어요. 2018년 논문의 무당벌레는 0.24~0.55초 걸렸어요.',
        '펴진 날개맥은 오목하게 휜 모양 덕분에 잘 구부러지지 않아요. 연구진이 컴퓨터로 계산해 보니, 무게가 같은 납작한 날개맥보다 약 11배 빳빳했어요. 실제 날개맥은 속이 더 복잡해서, 어림한 값이에요.'
      ]
    },
    principle: '길게 가른 빨대 모양으로 얇은 띠를 오목하게 휘어 두면, 꺾일 때 에너지를 담고, 놓으면 저절로 펴져서 빳빳하게 버틴다.',
    human: [
      {
        name: '저절로 펴지는 글라이더 날개',
        text: '서울대학교 조규진 교수 연구 팀이 2020년에 발표한 시제품이에요. 연구 팀은 무당벌레 날개맥을 본떠, 종이접기처럼 접히는 플라스틱 판의 조각을 오목하게 휘어 놓았어요. 접으면 접는 선 가까이가 납작해지며 에너지를 담아요. 이 판으로 만든 폭 66 cm 날개는 편 넓이의 8분의 1로 접혔다가 0.5초 안에 펴져요. 이 날개를 단 로봇은 날개를 접은 채 뛰어오른 다음, 공중에서 날개를 펴고 미끄러지듯 날았어요. 날개를 펴는 때는 사람이 무선으로 정했어요.'
      },
      {
        name: '부딪혀도 다시 펴지는 날갯짓 로봇',
        text: '건국대학교 박훈철 교수 연구 팀은 장수풍뎅이가 날다가 부딪혀도 떨어지지 않는 까닭을 찾았어요. 날개 바깥쪽이 접는 선을 따라 꺾이며 충격을 받아 내고, 날개를 한 번 젓는 사이에 도로 펴졌어요. 연구 팀은 잘 휘었다 돌아오는 합금 철사와 경첩으로 이 움직임을 흉내 내, 로봇 ‘KU비틀’의 날개에 넣었어요. 이 로봇은 날개 끝이 부딪혀도 계속 날았어요. 2020년 12월에 발표한 연구예요.',
        photo: {
          src: 'assets/img/rhinoceros-beetle-wings-opening.jpg',
          size: [1280, 853],
          alt: '나뭇가지 끝에서 검붉은 딱지날개를 들고, 끝이 아직 접힌 뒷날개를 조금 꺼낸 장수풍뎅이 수컷을 뒤에서 본 모습',
          caption: '로봇의 본보기가 된 장수풍뎅이예요. 딱지날개를 열자 뒷날개가 조금 나왔고, 끝은 아직 접혀 있어요.',
          credit: 'Hoang-Vu Phan, EPFL (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://actu.epfl.ch/news/flying-like-a-beetle-3/',
          want: '딱지날개를 열고 날 준비를 하는 장수풍뎅이'
        }
      },
      {
        name: '스스로 날개를 펴고 접는 작은 로봇',
        text: '스위스 로잔 연방 공과대학교(EPFL)와 건국대학교 연구진이 2024년에 발표한 18 g짜리 연구용 로봇이에요. 장수풍뎅이처럼 날갯짓을 시작하면, 접힌 날개가 두 번 젓는 사이에 올라와 펴져요. 날갯짓을 멈추면 고무줄처럼 당기는 줄이 날개를 0.1초 안에 접어요. 날개를 펴고 접는 모터는 따로 없어요. 벽에 부딪혀 떨어질 때는 땅에 닿기 전에 날개가 재빨리 접혀요. 그러면 날개가 덜 망가져요. 무당벌레와 달리 날개 가운데는 꺾이지 않고, 날개 뿌리에서만 접혀요.',
        photo: {
          src: 'assets/img/beetle-robot-wings-deploy.jpg',
          size: [1280, 853],
          alt: '어두운 바탕에 놓인 같은 로봇의 두 모습. 아래는 투명한 날개를 몸에 붙이고 서 있고, 위는 날개 두 장을 양옆으로 펴고 떠 있어요',
          caption: '로봇 한 대가 날아오르기 전(아래)과 날아오른 뒤(위)예요. 두 순간을 한 장에 담은 사진으로 보여요.',
          credit: 'Hoang-Vu Phan, EPFL (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://actu.epfl.ch/news/flying-like-a-beetle-3/',
          want: '날개를 접은 모습과 편 모습의 날갯짓 로봇'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '관절 같은 부품을 더하지 않고도, 오목하게 휜 얇은 띠로 펴지는 힘과 빳빳함을 함께 얻어요. 하지만 모양이 전부는 아니에요. 접히는 자리에는 고무처럼 잘 늘어나는 단백질도 있어요. 이 단백질은 여러 번 접어도 상하지 않게 돕는다고 해요.' },
        { id: 'energy', note: '날개를 펼 때 쓸 에너지의 일부를 접을 때 미리 담아 두는 것으로 보여요. 그래도 근육이 할 일은 남아 있어요. 접을 때는 배를 여러 번 들썩여야 하고, 나는 동안에는 근육이 쉬지 않고 날개를 움직여야 해요.' }
      ],
      ethos: '무당벌레는 ‘넓고 빳빳한 날개’와 ‘작게 접히는 날개’라는 서로 어긋나는 두 가지를, 부품을 늘리지 않고 함께 이뤘어요. 오목하게 휜 띠는 쇠 줄자와 인공위성 부품에 이미 쓰이던 모양이에요. 사람이 먼저 쓰던 모양이 무당벌레 날개에도 있다는 것을 2017년 논문이 알려 줬어요. 아직 못 배운 것도 있어요. 로봇 날개는 플라스틱 막과 탄소 막대로 만들어요. 쓰고 난 뒤 흙으로 돌아가는 것까지는 아직 닮지 못했어요.'
    },
    papers: ['ladybird-wing-fold', 'ladybird-origami', 'beetle-passive-wing'],
    sourcesNote: '현미경 사진과 접히는 자리의 단백질은 중국 지린 대학교의 2018년 논문, 넓적사슴벌레는 같은 대학교의 2014년 논문에서 보았어요. 날개 길이는 이 페이지가 2018년 논문의 그림 6에서 재었어요(몸의 약 1.4배). 부딪힌 장수풍뎅이 이야기는 2020년 「사이언스」 논문의 요약과 2021년 과학기술정보통신부 발표 기사에서 왔어요. 칠성무당벌레의 몸길이는 UK Beetle Recording, 무당벌레가 숨는 철은 한국민족문화대백과사전을 따랐어요. 쇠 줄자는 리에주 대학교의 2016년 논문과 공구 회사 벨로타의 설명서, 종이띠는 2016년 「사이언티픽 리포츠」와 2019년 옥스퍼드 대학교 논문을 보았어요. 띠의 크기는 이 페이지가 계산했어요. 이 날개를 본떠 파는 제품은 2026년 12월까지 찾지 못했어요.',
    people: ['cho-kyujin'],
    outside: {
      title: '종이띠로 날개맥 흉내 내기',
      steps: [
        '어른과 함께 A4 종이를 가위로 길게 세 조각으로 잘라요. 폭 7 cm쯤 되는 긴 띠가 나와요. 띠의 한쪽 끝을 평평하게 잡고 앞으로 내밀면, 힘없이 축 늘어져요.',
        '피자 조각을 들 때처럼 띠의 끝을 U자로 오므려 잡아요. 검지로 가운데를 누르고 양쪽 가장자리를 위로 올리면 돼요. 다른 손으로 띠를 곧게 받쳤다가 살며시 놓아요. 같은 종이인데도 앞으로 곧게 뻗어 있어요.',
        '잡은 손은 그대로 두고, 다른 손의 검지와 중지 사이에 띠의 가운데를 끼워 납작하게 눌러요. 눌린 자리에서 띠가 꺾이며 앞쪽이 다시 처져요.',
        '이번에는 두 손으로 양쪽 끝을 U자로 잡아요. 두 끝을 천천히 조금씩 위로 올리면, 가운데가 납작해지며 꺾여요. 손을 되돌리면 그 자리가 다시 오목해지며 펴져요. 종이는 손으로 오목하게 잡아 줘야 하지만, 날개맥은 스스로 오목해요.'
      ],
      tip: [
        '쇠 줄자와도 견주어 보세요. 쇠 줄자는 어른만 만지고, 아이는 한 걸음 떨어져서 봐요. 띠가 튕기면 눈을 다치거나 손을 베일 수 있어요. 어른이 띠를 30 cm쯤 뽑아 잠그면, 손으로 오므리지 않아도 앞으로 곧게 뻗어 있어요. 쇠 줄자의 띠도 날개맥처럼 스스로 오목하기 때문이에요.',
        '무당벌레는 한여름과 겨울에 숨어 지내요. 봄이나 가을에 긴 옷을 입고 어른과 함께, 공원 산책길에서 길옆 잎을 살펴봐요. 풀숲에는 들어가지 않고, 무당벌레는 만지지 말고 눈으로만 봐요. 날아오르는 순간을 휴대폰의 느린 동영상으로 찍으면, 딱지날개가 열린 다음 뒷날개가 나오는 순서가 보여요.'
      ],
      guides: [
        { title: '피자 조각을 오므려 들면 처지지 않는 까닭(페리미터 이론물리 연구소, 영어)', url: 'https://perimeterinstitute.ca/news/physics-eating-pizza' },
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' },
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' }
      ]
    },
    think: '우산, 텐트, 인공위성의 안테나처럼 작게 접어 두었다가 펴는 물건 가운데, 저절로 펴지면 좋을 것은 무엇일까요? 반대로 저절로 펴지면 위험한 것은 무엇일까요?'
  },
  /* ------------------------------------------------------------ 고양이의 눈과 뇌 */
  {
    id: 'cat-vision',
    status: 'ready',
    organism: '고양이의 눈과 뇌',
    sciName: 'Felis catus',
    group: '동물',
    functions: ['sense'],
    way: { sense: '눈앞을 작은 자리로 나눠 짧은 선부터 찾고, 모아서 모양을 알아봐요' },
    kin: [
      { id: 'owl', why: '날갯소리가 작아서, 먹잇감이 내는 작은 소리를 놓치지 않을 수 있어요' },
      { id: 'dung-beetle', why: '곤충의 작은 눈으로 은하수의 희미한 띠를 보고, 밤에도 똑바로 가요' }
    ],
    level: 'process',
    question: '고양이의 뇌는 빛의 점들에서 어떻게 모양을 알아볼까?',
    teaser: '고양이의 뇌는 눈앞을 작은 자리로 나눠 짧은 선부터 찾고, 그 선들을 모아 모양을 알아봐요.',
    summary: {
      problem: '눈에 들어온 빛은 수많은 점일 뿐이에요. 고양이는 그 점들에서 새인지 나뭇잎인지 알아봐야 해요. 새가 조금만 움직여도 점들은 모두 자리를 옮겨요.',
      strategy: '뇌의 [[시각 피질]]에서는 세포마다 눈앞의 작은 자리 하나, 곧 ‘작은 창’을 맡아요. 첫 세포들은 제 창에 한 방향의 짧은 선이 들어올 때 가장 세게 반응해요. 다음 세포들은 같은 방향을 찾는 세포 여럿의 신호를 모으는 것으로 보여요. 그래서 선이 조금 옮겨 가도 알아차려요.',
      human: '숫자를 알아본 네오코그니트론(연구), 사진 속 고양이를 찾아 주는 [[합성곱 신경망]](실제로 쓰임), 고양이 얼굴에서 아픔을 살피는 프로그램(연구, 비슷한 앱도 있음)'
    },
    note: '‘인공지능은 뇌처럼 보고 생각한다’는 말은 지나쳐요. 사진을 알아보는 컴퓨터 프로그램이 뇌에서 빌려 온 것은, 작은 창으로 조금씩 살피고 층층이 모으는 짜임새예요. 어떤 특징을 볼지는 프로그램이 따로 배워요. 대개 사람이 정답을 붙여 준 수많은 사진으로 배워요. 뇌가 모양을 어떻게 완성하는지도 아직 다 알지 못해요.',
    noteMore: '2019년에 발표한 실험에서는 고양이 모양에 코끼리 살갗 무늬를 입힌 그림처럼, 모양과 무늬가 서로 다른 그림을 보여 주었어요. 사람은 거의 모양을 보고 답했어요. 사진으로 배운 프로그램들은 무늬를 보고 답할 때가 더 많았고, 하나는 이 고양이를 ‘코끼리’라고 했어요. 그런데 2025년에 다른 연구 팀은 그런 그림이 프로그램을 무늬 쪽으로 기울게 한다고 했어요. 다르게 재 보니 프로그램들은 작은 모양 조각에 많이 기댔어요. 무엇을 보고 답하는지는 아직 연구하고 있어요.',
    observe: {
      text: '이 사진을 보자마자 ‘고양이다’ 하고 알았을 거예요. 이번에는 주먹을 살짝 쥐어 작은 구멍을 만들고, 그 구멍으로 사진을 조금씩 들여다보세요. 귀에서는 비스듬한 선이, 앞다리에서는 세로선이, 둥근 등의 맨 위에서는 가로선이 보여요. 고양이의 뇌에도 이렇게 작은 자리 하나만 보며 짧은 선을 찾는 세포들이 있어요.',
      photo: {
        src: 'assets/img/cat-on-snow.jpg',
        size: [1280, 853],
        alt: '눈밭에 서서 이쪽을 바라보는 갈색 줄무늬 고양이. 앞발 하나를 들고 있고, 꼬리에 검은 고리 무늬가 있어요',
        caption: '눈밭에 선 열 달 된 암컷 고양이예요. 2010년 2월 폴란드에서 찍었어요.',
        credit: 'Von.grzanka', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Felis_catus-cat_on_snow.jpg',
        want: '온몸이 또렷이 보이는 고양이'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '세로로 가느다란 눈동자',
        text: '밝은 곳에서 고양이의 눈동자는 세로로 가늘어져요. 빛은 이 틈으로 들어가 눈 안쪽의 [[망막]]에 닿아요. 뇌로 신호를 보내는 망막 세포는 저마다 아주 작은 자리 하나를 맡아요. 그 자리 한가운데가 둘레보다 밝은지, 어두운지를 알려요. 뇌로 가는 것은 그림 한 장이 아니라 이런 작은 신호들이에요.',
        photo: {
          src: 'assets/img/cat-eye-slit.jpg',
          size: [1280, 960],
          alt: '회색 줄무늬 고양이의 눈을 가까이 찍은 사진. 연두색 눈 한가운데에 눈동자가 세로로 가는 틈처럼 보여요',
          caption: '고양이 눈을 가까이서 찍었어요. 가운데의 검고 가는 틈이 눈동자예요.',
          credit: 'Drakonfly', license: 'CC0',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cat%27s_Eye.jpg',
          want: '눈동자가 가늘어진 고양이 눈'
        }
      },
      {
        label: '현미경으로',
        scale: '사진 너비 약 2.3 mm',
        text: '눈의 신호는 뇌 뒤쪽의 시각 피질에 닿아요. 이 사진은 고양이의 시각 피질을 얇게 자른 것이에요. 아래쪽 큰 얼룩은 연구자가 표시 물질을 넣은 자리예요. 이 자리로 신호를 보내는 세포들이 까맣게 물들어, 위쪽에 점처럼 보여요. 뇌의 세포들은 이렇게 서로 이어져 신호를 보내요.',
        photo: {
          src: 'assets/img/cat-visual-cortex.jpg',
          size: [793, 554],
          alt: '현미경으로 본 고양이 시각 피질의 단면. 회색 바탕 위쪽에 까만 점이 띠처럼 모여 있고, 아래쪽에 크고 까만 얼룩이 있어요. 오른쪽 위에 흰 네모가 그려져 있어요',
          caption: '고양이 시각 피질을 얇게 잘라 물들였어요. 1~6은 피질의 층 번호예요. 흰 막대가 500 µm, 곧 0.5 mm예요. 가는 줄처럼 보이는 것 몇몇은 핏줄이에요.',
          credit: 'Martin과 Sägesser (2024), Brain Structure and Function 그림 6 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1007/s00429-024-02806-3',
          want: '현미경으로 본 고양이 시각 피질'
        }
      },
      {
        label: '더 크게',
        scale: '사진 너비 약 1.1 mm',
        text: '앞 사진의 흰 네모 안이에요. 까만 점 하나하나가 신경 세포이고, 큰 세포에서는 가는 가지가 뻗어 나온 모습도 보여요. 이제 팔을 쭉 뻗고 엄지손톱을 보세요. 눈앞 한가운데를 맡은 세포의 작은 창은 그 손톱보다 작기도 하고, 커도 폭이 네 배쯤이에요. 세포 하나는 이 작은 창으로만 세상을 봐요.',
        photo: {
          src: 'assets/img/cat-cortex-cells.jpg',
          size: [793, 586],
          alt: '더 크게 본 고양이 시각 피질. 세모꼴이나 둥근 까만 세포 수백 개가 모여 있고, 큰 세포에서 짧고 가는 가지가 뻗어 있어요',
          caption: '앞 사진의 흰 네모 안을 더 크게 봤어요. 흰 막대가 200 µm, 곧 0.2 mm예요.',
          credit: 'Martin과 Sägesser (2024), Brain Structure and Function 그림 6 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1007/s00429-024-02806-3',
          want: '하나하나 보이는 고양이 신경 세포'
        }
      }
    ],
    how: {
      diagram: 'catvision',
      steps: [
        '눈이 보낸 점들의 신호는 시각 피질에서 짧은 선이 돼요. 세포 하나가 한 줄로 늘어선 점들의 신호를 함께 받는 것으로 보여요. 그래서 점 하나보다, 점들이 한 줄로 이어졌을 때 훨씬 세게 반응해요.',
        '이 일은 우연히 드러났어요. 1958년 미국에서 데이비드 허블(David Hubel)과 토르스텐 비셀(Torsten Wiesel)은 마취한 고양이의 뇌세포 하나를 살피고 있었어요. 둥근 점을 몇 시간이나 보여 줘도 세포는 시큰둥했어요. 그런데 검은 점을 붙인 유리판을 끼우는 순간 요란하게 반응했어요. 점이 아니라 유리 가장자리의 가는 그림자, 곧 선 하나에 반응한 거예요.',
        '두 사람은 이런 세포를 크게 두 가지로 나누었어요. ‘단순 세포’는 그림의 작은 동그라미예요. 저마다 작은 창 하나와 좋아하는 방향 하나가 있어요. 그 방향의 선이 창 안 제자리에 오면 세게 반응해요. 선이 돌아가거나 옆으로 비켜나면 잠잠해져요. 가로선, 세로선, 비스듬한 선을 찾는 세포가 저마다 따로 있어요.',
        '‘복합 세포’는 그림의 큰 동그라미예요. 방향만 맞으면 선이 창 안 어디에 있어도 반응해요. 같은 방향을 찾는 단순 세포 여럿의 신호를 모으는 것으로 보여요. 그래서 새가 조금 움직여도 같은 선으로 알아차려요.',
        '이렇게 모인 선들이 모양으로 이어져요. 두 사람이 1981년에 노벨상을 받을 때, 발표문은 이 일을 글 읽기에 빗댔어요. 글자를 모아 낱말을, 낱말을 모아 문장을 읽는 것처럼요. 다만 뇌가 선들을 모아 ‘새’라고 알아보기까지의 나머지 단계는 아직 다 밝혀지지 않았어요.'
      ]
    },
    principle: '전체를 한꺼번에 보려 하지 않고, 작은 자리마다 단순한 선부터 찾아 층층이 모으면, 모양이 조금 옮겨 가도 알아볼 수 있다.',
    human: [
      {
        name: '네오코그니트론, 숫자를 알아본 층층 그물',
        text: '일본 공영방송 NHK의 연구소에서 일하던 후쿠시마 구니히코(Kunihiko Fukushima)가 1980년에 논문으로 발표했어요. 컴퓨터 안에 만든 세포 그물, 곧 신경망이에요. 그는 이 그물이 허블과 비셀이 생각한 뇌의 층층 구조와 비슷하다고 썼어요. 특징을 찾는 층은 단순 세포를, 자리가 조금 달라도 같은 것으로 치는 층은 복합 세포를 닮았어요. 두 층을 번갈아 쌓자, 옮기거나 조금 일그러뜨린 숫자도 같은 숫자로 알아봤어요. 연구로 만든 것이지만, 뒤에 나온 신경망의 뿌리가 됐어요.'
      },
      {
        name: '합성곱 신경망, 사진 속 고양이를 찾는 프로그램',
        text: '얀 르쿤(Yann LeCun) 연구 팀은 이런 그물에, 정답과 견주며 스스로 고쳐 가는 방법을 더했어요. 이 합성곱 신경망은 1996년 6월부터 미국의 여러 은행에서 수표(돈 대신 쓰는 종이)에 적힌 금액을 읽었어요. 2013년에는 구글이, 2022년에는 애플이 사진첩에서 동물과 음식을 찾는 데 쓴다고 밝혔어요. 르쿤과 동료들은 2015년 논문에서, 이 신경망의 두 가지 층이 단순 세포와 복합 세포에서 바로 영감을 받았다고 썼어요. ‘고양이’ 같은 정답은 대개 사람이 붙여 주지만, 어떤 특징을 볼지는 신경망이 스스로 배워요. 그런데도 첫 층은 흔히 고양이 뇌처럼 짧은 선이나 가장자리를 찾아요. 합성곱 신경망은 널리 쓰이게 됐고, 요즘은 다르게 짠 신경망도 함께 쓰여요.',
        photo: {
          src: 'assets/img/alphago-rack.jpg',
          size: [1280, 964],
          alt: '유리문이 달린 키 큰 컴퓨터 선반 두 개. 칸마다 전자 부품을 단 판과 검은 전선이 가득하고, 왼쪽 선반에 ‘AlphaGo’라고 적힌 안내판이 붙어 있어요',
          caption: '알파고의 신경망을 가르치는 데 쓴 컴퓨터라고 안내판에 적혀 있어요. 알파고는 2016년 3월 서울에서 이세돌 9단과 바둑을 두었어요. 가로세로 19줄인 바둑판도 그림처럼 넣고, 합성곱 신경망의 작은 창으로 훑었어요. 2025년 1월 미국 캘리포니아에서 찍었어요.',
          credit: 'Immigrant laborer', license: 'CC0',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:AlphaGo_computer_rack.jpg',
          want: '합성곱 신경망을 돌린 실제 컴퓨터'
        }
      },
      {
        name: '고양이의 아픔을 살피는 프로그램',
        text: '고양이가 아파하는지는 전문가도 알아보기 어렵다고 해요. 이스라엘 하이파 대학교와 독일 하노버 수의과대학교 등의 연구 팀은 얼굴 사진에서 아픔을 알아보는 프로그램을 시험했어요. 2023년 논문에서는 동물병원에 온 고양이 84마리의 사진을 썼어요. 절반이 아파하는 고양이라서, 동전을 던져 정해도 100번에 50번쯤은 맞아요. 합성곱 신경망은 65번쯤, 사람이 귀와 눈과 입에 찍어 준 점을 견주는 방법은 77번쯤 맞혔어요. 이 프로그램은 아직 연구 단계예요. 연구 팀은 이런 프로그램이 수의사를 대신하지 않고 도와야 한다고 적었어요. 일본에서는 비슷한 휴대폰 앱이 2023년에 나왔어요.',
        photo: {
          src: 'assets/img/cat-pain-faces.jpg',
          size: [707, 480],
          alt: '고양이 얼굴 사진 여섯 장. 윗줄 세 마리는 눈을 뜨고 귀를 세웠고, 아랫줄 세 마리는 눈을 가늘게 뜨거나 감고 있어요',
          caption: '연구에 쓰인 여섯 마리로, 모두 동물병원에 온 고양이예요. 아픔을 재는 점수표로 보아 윗줄 세 마리는 아파하지 않는 쪽, 아랫줄 세 마리는 아파하는 쪽이에요. 눈의 모양을 견주어 보세요.',
          credit: 'Feighelstein 외 14명 (2023), Scientific Reports 그림 2', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41598-023-35846-6',
          want: '고양이 얼굴에서 아픔을 살피는 연구'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'cooperation', note: '세포 하나는 제 창 속의 짧은 선밖에 몰라요. 수많은 세포가 자리를 나눠 맡고 신호를 모아야 모양이 보여요. 사람이 만든 신경망도 이 나눔을 빌렸어요.' },
        { id: 'energy', note: '시각 피질의 세포는 고르게 밝은 벽에는 거의 반응하지 않고, 선과 가장자리에 반응해요. 알아볼 실마리만 골라내는 셈이에요. 사람이 만든 신경망은 배울 때 계산을 아주 많이 해요. 2012년에 발표한 논문에서 구글과 스탠퍼드 대학 연구 팀은 신경망 하나를 가르치느라 컴퓨터 1,000대를 사흘 동안 돌렸어요.' }
      ],
      ethos: '고양이의 뇌가 보는 방법을 알게 되기까지, 실험에 쓰인 고양이들의 희생이 있었어요. 1962년 논문에만 40마리가 나와요. 이 페이지의 현미경 사진도 실험에 쓰인 고양이의 뇌예요. 그 지식에서 나온 신경망이 이제 고양이의 아픔을 살피는 연구에 쓰이고 있어요. 하지만 신경망은 배운 사진에 기대어 답할 뿐이고, 사람 얼굴을 알아보는 데에도 쓰여요. 무엇으로 가르치고 어디에 쓸지는 사람이 함께 정해야 해요.'
    },
    papers: ['cat-visual-cortex', 'neocognitron', 'deep-learning-review'],
    sourcesNote: '이 페이지의 유리판 이야기는 허블의 1981년 노벨상 강연, 글 읽기에 빗댄 말은 그해 노벨상 발표문에서 보았어요. 수표는 르쿤(LeCun) 외 3명(1998), 사진첩은 구글(2013)과 애플(2021, 2022)의 연구 글, 모양과 무늬는 Geirhos 외 5명(2019)과 Burgert 외 3명(2025)에서 확인했어요. 고양이의 아픔은 Feighelstein 외 14명(2023), 휴대폰 앱은 AFP 통신(2023)에 나와요. 컴퓨터 1,000대는 Le 외 7명(2012), 알파고는 Silver 외 19명(2016)과 딥마인드 누리집, 눈동자는 Banks 외 4명(2015)에서 보았어요. 뇌가 모양을 알아보는 나머지 단계는 DiCarlo 외 2명(2012), 엄지손톱은 O’Shea(1991)의 논문 요약만 보았어요.',
    people: ['fukushima'],
    outside: {
      title: '작은 창으로 그림 알아맞히기',
      steps: [
        '먼저 창 종이를 만들어요. 짙은 색 도화지 한 장이나 겹친 A4 종이 세 장을 반으로 접어요. 접은 선 한가운데를 가위로 폭 2 cm쯤 되는 반달처럼 오리고 펴면, 작고 둥근 창이 생겨요. 가위를 쓸 때는 어른과 함께 해요.',
        '맞힐 사람은 뒤돌아 있어요. 다른 사람이 엽서만 한 종이에 동물이나 물건 하나를 굵은 사인펜으로 진하게 그려요. 그 위에 A4 종이 한 장을 긴 쪽끼리 나란히 겹쳐, 네 귀퉁이만 테이프로 책상에 붙여요. 창 종이도 같은 방향으로 덮어요.',
        '맞힐 사람은 창 종이를 천천히 밀다가, 창에 선이 비치면 멈춰요. 가로선인가요, 세로선인가요, 비스듬한 선인가요? 바로 그 자리에 연필로 짧게 따라 그어요. 이렇게 자리를 옮겨 가며 열다섯 번쯤 해요.',
        '맞힐 사람이 눈을 감은 사이에, 다른 사람이 창 종이를 치우고 밑그림을 빼내요. 이제 짧은 선들만 남았어요. 눈으로 이어 보세요. 무엇을 그린 그림일까요?'
      ],
      tip: [
        '고양이의 뇌는 창을 밀지 않아요. 자리마다 세포가 따로 있어서 한꺼번에 봐요. 창 하나를 밀며 보는 것은 컴퓨터 프로그램과 더 닮았어요.',
        '폭 2 cm인 창을 40 cm쯤 떨어져서 보면, 고양이 뇌세포 하나가 맡는 창과 크기가 비슷해요.'
      ]
    },
    think: '사진첩 프로그램은 고양이 사진을 잘 골라내요. 그렇다면 그 프로그램은 고양이가 무엇인지 ‘안다’고 말할 수 있을까요?'
  },
  /* ------------------------------------------------------------ 물곰 */
  {
    id: 'tardigrade',
    status: 'ready',
    organism: '물곰',
    sciName: '',
    group: '동물',
    functions: ['endure'],
    way: { endure: '마를 때 단백질이 그물로 이어져 세포 속을 붙드는 것으로 보여요' },
    kin: [{ id: 'pinecone', why: '마르면 벌어지고, 젖으면 다시 닫혀요' }],
    level: 'process',
    question: '물곰은 어떻게 바싹 말랐다가 다시 걸을까?',
    teaser: '몸을 통처럼 움츠리고, 단백질 그물로 세포 속을 붙드는 것으로 보여요.',
    summary: {
      problem: '이끼에 사는 물곰은 이끼가 마르면 함께 말라요. 세포에서 물이 빠지면 얇은 막 같은 여린 부품들이 찌그러지고 서로 엉겨 망가지기 쉬워요.',
      strategy: '마르면서 몸을 통 모양으로 움츠려요. 세포 속에서는 흩어져 있던 단백질이 그물로 이어져 여린 부품을 붙드는 것으로 보여요. 물이 돌아오면 그물이 풀리고, 물곰은 다시 걸어요.',
      human: 'RNA를 말려서 두게 해 주는 약품(팔던 제품, 지금도 파는지는 확인 못 함), 피를 굳히는 단백질을 말려서 두는 방법(연구)'
    },
    note: '‘물곰이 120년 만에 되살아났다’는 말은 사실이 아니에요. 1948년에 발표된 실험에서, 120년 된 마른 이끼 속 물곰 한 마리가 앞다리를 아주 조금 움직이고는 멈췄어요. 확인된 긴 기록은 영하 20 °C에 얼려 둔 남극 물곰이 30년 반 만에 깨어난 일이에요. ‘무엇에도 죽지 않는다’는 말도 지나쳐요. 깨어 있을 때는 더위에 약해서, 한 종은 37 °C쯤에서 하루 만에 절반이 죽었어요.',
    noteMore: '120년 된 이끼 실험은 이탈리아의 생물학자 티나 프란체스키(Tina Franceschi)가 했어요. 박물관에 있던 마른 이끼를 물에 적셨어요. 12일째 되던 날 한 마리가 움찔했고, 그 뒤로는 움직이지 않았어요. 원문이 이탈리아어라서인지, 이야기는 ‘되살아났다’로 바뀌어 퍼졌어요. 2001년 두 연구자가 원문을 찾아 읽고 바로잡았어요. 그런데도 아래에 나오는 RNA 약품 회사의 2007년 글과, 그 약품을 시험한 2014년 논문에는 여전히 ‘120년’이 적혀 있어요.',
    observe: {
      text: '물곰은 바다와 연못, 낙엽 속과 이끼 속에 살아요. 대부분 연필로 콕 찍은 점보다 작아서, 현미경으로 봐야 제대로 보여요. 통통한 몸에 짧은 다리가 네 쌍 있고, 발끝에는 발톱이 있어요. 생김새 때문에 물곰이라고 불러요. 학자들이 쓰는 이름은 완보동물이에요. 느리게 걷는 동물이라는 뜻이고, 여러 종을 함께 부르는 말이에요.',
      photo: {
        src: 'assets/img/tardigrade-light.jpg',
        size: [1280, 720],
        alt: '물속의 물곰을 옆에서 본 현미경 사진. 통통한 몸 아래로 짧은 다리와 발톱이 보이고, 둘레에 네모난 노란 알갱이들이 떠 있어요',
        caption: '물속의 물곰을 현미경으로 본 모습이에요. 머리는 오른쪽이에요. 몸이 투명해서 뱃속이 비쳐 보여요. 어떤 종인지는 적혀 있지 않아요.',
        credit: 'Philippe Garcelon', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vesikaru.jpg',
        want: '물속의 물곰을 옆에서 본 현미경 사진'
      }
    },
    zoom: [
      {
        label: '젖었을 때',
        scale: '몸길이 0.1~1 mm',
        text: '물곰은 물에 얇게라도 싸여 있어야 걷고, 먹고, 알을 낳아요. 사진은 다른 작은 동물을 잡아먹는 밀네시움(Milnesium inceptum)이에요. 물이 있을 때는 몸이 통통하고, 다리를 뻗어 발톱으로 디뎌요.',
        photo: {
          src: 'assets/img/tardigrade-wet-sem.jpg',
          size: [1280, 981],
          alt: '전자현미경으로 본 밀네시움. 주름진 통통한 몸을 짧은 다리로 받치고 서 있고, 발끝에 발톱이 있어요',
          caption: '움직이던 때의 밀네시움을 [[주사전자현미경]]으로 찍었어요. 빛 대신 전자로 찍어서 색이 없어요. 논문에는 2019년에 이름이 바뀌기 전의 Milnesium tardigradum으로 나와요.',
          credit: 'Schokraie 외 9명 (2012), PLOS ONE 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0045682',
          want: '활동하는 밀네시움의 전자현미경 사진'
        }
      },
      {
        label: '말랐을 때',
        scale: '사진 속 몸길이 약 0.3 mm',
        text: '밀네시움이 마른 모습이에요. 머리와 다리를 몸속으로 당겨 넣고 작은 통처럼 움츠렸어요. 다른 물곰(Richtersius ingemari)을 재 보니, 마르면서 몸의 부피가 87%쯤 줄었어요. 포도가 건포도로 바뀌듯 쪼글쪼글해져요.',
        photo: {
          src: 'assets/img/tardigrade-dry-sem.jpg',
          size: [1280, 981],
          alt: '전자현미경으로 본 마른 밀네시움. 다리가 안으로 들어가고 온몸이 깊은 주름으로 덮인 통 모양이에요',
          caption: '마른 밀네시움이에요. 다리는 몸속으로 들어가 거의 보이지 않아요. 젖었을 때 사진보다 더 크게 확대했으니, 두 사진의 크기를 그대로 견주면 안 돼요. 몸길이는 논문의 눈금으로 어림했어요.',
          credit: 'Schokraie 외 9명 (2012), PLOS ONE 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0045682',
          want: '말라서 통 모양이 된 밀네시움의 전자현미경 사진'
        }
      },
      {
        label: '단백질 그물',
        scale: '사진 너비 약 1 µm',
        text: '연구자들은 물곰의 CAHS라는 단백질만 따로 만들어 물에 진하게 녹였어요. 그러자 단백질들이 가는 실로 이어져 그물이 됐어요. 실 하나의 굵기는 약 10 [[nm]]예요. 이 그물에 물이 갇히면 말랑한 [[젤]]이 돼요. 이 단백질을 사람 세포가 만들게 한 실험에서는, 물을 빼앗자 실이 생기고 물을 돌려주자 몇 분 만에 풀렸어요.',
        photo: {
          src: 'assets/img/tardigrade-protein-net.jpg',
          size: [496, 276],
          alt: '전자현미경으로 본 흑백 사진. 가는 실들이 이리저리 이어져 그물을 이루고, 사이사이에 어두운 틈이 있어요',
          caption: '물곰(Hypsibius exemplaris)의 단백질로 실험실에서 만든 젤을 말려, 주사전자현미경으로 찍었어요. 물곰 몸속을 찍은 것은 아니에요. 오른쪽 아래 흰 눈금은 처음부터 끝까지 500 nm예요.',
          credit: 'Sanchez-Martinez 외 24명 (2024), Protein Science 그림 1d 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/pro.4941',
          want: '물곰 단백질이 이어져 만든 그물의 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'tardigrade',
      steps: [
        '세포 속에는 물이 가득하고, 그 속에서 얇은 막과 단백질 같은 여린 부품들이 일해요. 물이 빠지면 세포가 쪼그라들며 부품들이 눌리고 모양이 틀어져요. 서로 엉겨 붙기도 해요. 이렇게 망가지면 물을 다시 부어도 제 일을 하기 어려워요.',
        '물곰도 너무 빨리 마르면 죽어요. 견디는 빠르기는 종마다 달라요. 2013년에 발표한 실험에서 한 종(Richtersius ingemari)은 30분 만에 말라도 거의 다 깨어났어요. 그런데 에너지를 만들지 못하게 하는 약품을 쓰자, 통 모양이 되지 못하고 납작하게 찌그러졌어요. 물을 부어도 거의 깨어나지 못했어요. 몸을 움츠리는 데 에너지가 필요한 거예요.',
        '세포 속에서는 CAHS 단백질이 일해요. 물곰의 두 큰 무리 가운데 한 무리에서만 찾은 단백질이에요. 젖어 있을 때는 낱낱이 흩어져 있어요. 물이 줄어 진해지면 서로 이어져 가느다란 실이 되고, 실이 모여 그물이 된다고 해요. 그물은 여린 부품들이 움직이거나 엉기지 않게 붙드는 것으로 보여요. 2026년 12월에 나온 연구는, 마르기 전부터 세포 속이 유난히 빽빽한 것도 도움이 될 수 있다고 봤어요.',
        '연구자들은 초파리 세포가 이 단백질을 만들게 했어요. 그리고 진한 설탕물 같은 용액에 넣어 물을 빼앗았어요. 이 세포는 보통 초파리 세포보다 덜 쪼그라들고, 더 많이 살아남았어요. 물곰(Hypsibius exemplaris)에서 이 단백질의 유전자 넷을 하나씩 막자, 그중 둘에서 마른 뒤 살아남는 수가 줄었어요. 다만 물곰의 몸속에서도 똑같은 그물이 생기는지는 연구자마다 의견이 달라요.',
        '물이 더 빠지면 그물은 그대로 굳어요. 굳은 것이 유리처럼 부품을 지키는지는 아직 논쟁 중이에요. 이때는 몸속 활동도 거의 멈춰요. 물이 돌아오면 그물이 풀리고, 물곰은 몇십 분 안에 다시 움직일 수 있어요. 남극 물고기는 얼음 알갱이를 붙들어 버티고, 물곰은 자기 몸의 모양을 붙들어 버텨요.'
      ]
    },
    principle: '물이 빠질 때 그물처럼 이어지는 물질이 여린 것을 붙들고, 물이 돌아올 때 풀리면, 말라도 모양을 지킬 수 있다.',
    human: [
      {
        name: 'RNA를 말려서 두게 해 주는 약품',
        text: 'RNA는 세포가 단백질을 만들 때 쓰는 쪽지 같은 물질이에요. 쉽게 조각나서 보통 영하 80 °C 냉동고에 둬요. 미국 회사 바이오매트리카(Biomatrica)는 물곰처럼 말라도 버티는 생물의 원리를 바탕으로 약품 ‘RNAstable’을 만들었다고 소개했어요. 함께 말리면 유리 같은 껍질이 RNA를 감싼다는 것이 회사의 설명이에요. 2014년 미국 콜로라도 대학교 연구 팀은, 이 약품과 함께 말려 방 온도의 건조한 보관장에 1년 둔 RNA가 얼려 둔 RNA만큼 온전했다고 발표했어요. 이 연구의 재료는 회사가 대 줬어요. 회사는 2018년에 다른 회사로 넘어갔어요. 2026년 12월에 찾아봤지만, 지금도 파는지는 확인하지 못했어요.'
      },
      {
        name: '얼려 말린 혈소판',
        text: '혈소판은 피를 멎게 하는, 핏속의 작은 조각이에요. 상하기 쉬워서 며칠밖에 보관하지 못해요. 미국의 존 크로(John Crowe)는 고등학생이던 1961년에 물곰으로 처음 실험했어요. 뒷날 교수가 되어, 말라도 버티는 여러 생물이 [[트레할로스]]라는 당을 만든다는 데 주목했어요. 2001년 그의 연구 팀은 이 당을 넣어 얼려 말린 사람 혈소판이 물을 만난 뒤 85% 살아남았다고 발표했어요. 2004년 대학 소식에는 크로의 제자가 세운 회사가 이 기술의 권리를 샀다고 나와요. 그 회사가 신청한 말린 혈소판 특허는 뒤에 다른 회사(Cellphire)로 넘어갔어요. 지금은 그곳에 딸린 회사가 미국에서 얼려 말린 개 혈소판을 동물병원용으로 팔아요. 사람에게 쓰는 것은 아직 사람 몸에서 시험하는 단계(임상 시험)예요.',
        photo: {
          src: 'assets/img/freeze-dried-platelets.jpg',
          size: [1280, 1110],
          alt: '파란 천 위에 놓인 갈색 유리병 두 개. 병 아래쪽에 마른 가루가 담겨 있어요',
          caption: '건국대학교 연구 팀이 실험에 쓴 얼려 말린 개 혈소판이에요. 트레할로스를 넣어 말렸고, 쓰기 전에 물을 부어요. 파는 제품이 아니고, 논문에 물곰 이야기는 나오지 않아요.',
          credit: 'Mu-Young Kim, Hyun-Jung Han (2023), BMC Veterinary Research 그림 1', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1186/s12917-023-03614-3',
          want: '병에 담긴 얼려 말린 혈소판 가루'
        }
      },
      {
        name: '피를 굳히는 단백질을 말려서 두는 방법',
        text: '피를 굳히는 8번 응고 인자는 피가 잘 멎지 않는 병을 치료할 때 쓰는 단백질이에요. 보통은 차갑게 보관해요. 미국 와이오밍 대학교 연구 팀은 2023년, 이 단백질을 물곰의 CAHS 단백질과 함께 말린 결과를 발표했어요. 여섯 번 말렸다 적셔도 제 일을 했어요. 양 끝을 잘라 내고 가운데만 남긴 CAHS와 함께 말린 것은 방 온도에서 10주 동안 그대로였어요. 그런데 이 토막은 젤이 되지 않아요. 그물만이 답은 아닌 셈이에요. 아직 시험관 속 연구예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '물이 없는 때를 피하지 않고, 멈춰서 넘겨요. 그래서 말랐다 젖었다 하는 이끼나 지붕 물받이에서도 살아요.' },
        { id: 'energy', note: '말라 있는 동안에는 먹지도 움직이지도 않아요. 하지만 통 모양으로 움츠릴 때는 에너지가 들고, 그럴 시간이 없으면 죽어요.' },
        { id: 'diversity', note: '물곰이라고 모두 같은 방법을 쓰지는 않아요. 트레할로스를 쌓아 두는 종도 있지만, 밀네시움에서는 이 당을 찾지 못했어요. 피를 굳히는 단백질 연구에서도, 여러 번 말릴 때와 뜨거울 때 가장 잘 지켜 준 물질이 서로 달랐어요.' }
      ],
      ethos: '우리는 여린 것을 지키려고 흔히 차갑게 얼려 둬요. 물곰은 물이 없을 때 멈추고, 돌아오면 다시 시작하는 다른 길을 보여 줘요. 연구자들은 냉장고가 부족한 곳에도 약을 보낼 수 있기를 바라고 있어요. 하지만 여기서 본 것은 RNA와 단백질, 혈소판처럼 아주 작은 것뿐이에요. 커다란 몸을 통째로 되살리는 일과는 아주 멀어요. 존 크로는 얼린 사람 몸을 되살리려는 일을, 햄버거로 소를 만들려는 일에 빗댔어요.'
    },
    papers: ['tardigrade-cahs-gel', 'tardigrade-tun-muscle', 'tardigrade-120-years'],
    sourcesNote: '실험마다 물곰 종류가 달라요. 학명은 지금 이름이에요. CAHS 유전자와 유리 이야기는 Boothby의 2017년, 실과 젤은 Sanchez-Martinez의 2024년, 37 °C는 Neves의 2020년, 이끼는 Peng의 2023년 논문, 그물 논쟁은 2023년 「PNAS」 답글(Tanaka, Arakawa)이에요. RNA는 2007년 회사 글(GEN)과 Seelenfreund의 2014년, 응고 인자는 Packebush의 2023년 논문, 혈소판은 2004년 캘리포니아 대학교 데이비스 소식, 특허 US20060035383A1, BodeVet 누리집, ClinicalTrials.gov, 효모는 America’s Test Kitchen이에요. 30년 반 기록, 밀네시움의 당, 2001년 혈소판, 2026년 「네이처」 연구는 요약만 봤어요.',
    people: [],
    outside: {
      title: '마른 이끼가 깨어나는 10분',
      steps: [
        '차가 다니지 않는 평평한 길에서만 해요. 발목보다 높은 풀숲에 들어가거나 풀밭에 눕지 않아요. 물 한 병과 휴대폰을 챙겨요. 며칠 동안 비가 오지 않았고 물이 얼지 않는 맑은 날, 공원 길이나 학교 담에서 바싹 마른 이끼를 찾아요. 손이 닿는 낮은 곳만 골라요. 이끼는 떼지 말고 그 자리에서 봐요.',
        '적시기 전에 가까이에서 사진을 찍어요. 잎이 오므라들거나 뒤틀려 있나요?',
        '병뚜껑에 물을 담아 이끼가 흠뻑 젖게 살살 부어요. 1분, 3분, 10분 뒤에 같은 자리에서 다시 찍어요. 서리이끼의 한 종류(Racomitrium canescens)는 물에 담그자 1분 안에 잎이 펴졌고, 첫 3분 동안 가장 빨리 커졌어요. 더 느리거나 거의 달라지지 않는 이끼도 있을 수 있어요.',
        '사진을 나란히 놓고 달라진 곳을 찾아요. 이끼도 물곰처럼 말라서 버티다가 물이 오면 깨어나요. 잎 사이에 물곰이 있을 수도 있지만, 너무 작아서 맨눈으로는 알아보기 어려워요. 마치면 손을 씻어요.'
      ],
      tip: ['집에서는 빵을 부풀리는 마른 효모(이스트)로 해 봐요. 종이컵에 미지근한 물을 3분의 1쯤 담아요. 효모를 조금 풀고 설탕 1작은술을 넣어 저어요. 10분쯤 뒤에 거품이 올라오면, 말라 있던 효모가 깨어난 거예요. 효모도 트레할로스를 만드는 생물이에요. 실험한 물은 마시지 않아요.'],
      guides: [
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' },
        { title: '진드기가 옮기는 병 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/310842/artclView.do' },
        { title: '이끼의 특징과 기르는 법(농촌진흥청)', url: 'https://www.rda.go.kr/webzine/2024/07/sub2-6.html' }
      ]
    },
    think: '전기도 냉동고도 없는 곳에 한 가지를 말려서 보낼 수 있다면, 무엇을 보내고 싶나요? 왜 그것인가요?'
  },
  /* ------------------------------------------------------------ 남극 물고기 */
  {
    id: 'antarctic-fish',
    status: 'ready',
    organism: '남극 물고기',
    sciName: 'Nototheniidae',
    group: '바다 생물',
    functions: ['endure'],
    way: { endure: '몸에 들어온 얼음 알갱이에 단백질이 붙어 더 자라지 못하게 해요' },
    kin: [
      { id: 'silver-ant', why: '은빛 털로 뜨거운 사막의 한낮을 견뎌요' },
      { id: 'mussel', why: '단백질로 젖은 바위에 달라붙어요' }
    ],
    level: 'process',
    question: '남극 물고기는 어떻게 얼음 바다에서 얼지 않을까?',
    teaser: '몸에 들어온 얼음 알갱이마다 단백질이 내려앉아, 더 자라지 못하게 막아요.',
    summary: {
      problem: '바닷물고기의 피는 보통 영하 0.7~1 °C면 얼 수 있어요. 그런데 남극 바닷물은 영하 1.9 °C까지 차가워지고, 작은 얼음 알갱이가 자꾸 몸에 들어와요.',
      strategy: '핏속의 단백질이 얼음 알갱이에 내려앉아요. 그러면 얼음은 더 자라지 못하고 작은 채로 남아요.',
      human: '아이스크림의 얼음 알갱이 크기와 모양을 바꾸는 물고기 단백질(2003년 미국에서 쓰기 시작), 세포를 얼리지 않고 나르는 보존액(회사가 판매 시작을 발표), 단백질을 단순하게 흉내 낸 분자(연구)'
    },
    note: '‘남극 물고기 피에는 부동액이 들어 있다’는 말은 반만 맞아요. 얼지 않게 돕는 물질은 정말 있어요. 하지만 자동차가 얼지 않게 넣는 부동액과는 달라요. 부동액은 독이 있는 약품이고, 소금처럼 물에 녹은 양만큼 어는 온도를 낮춰요. 물고기의 단백질은 얼음 알갱이에 달라붙어 더 자라지 못하게 막아요. 그래서 몸속에 작은 얼음을 지닌 채로도 살 수 있어요.',
    noteMore: '물고기의 피에 든 소금기도 도움이 돼요. 하지만 남극 물고기 세 종을 살펴 1969년에 발표한 연구에서, 소금기 같은 작은 물질은 어는 온도를 낮추는 일의 절반쯤만 맡고 있었어요. 그리고 추위보다 위험한 것은 얼음이에요. 깊은 바다에는 이런 단백질 없이 사는 극지방 물고기도 있어요. 그곳 물은 피가 어는 온도보다 차가워요. 하지만 얼음에 닿을 일이 없어서, 물고기의 피는 얼지 않은 채로 있어요.',
    observe: {
      text: '사진 속 트레마토무스 베르나키는 남극 바다의 바닥 가까이에 사는 물고기예요. 흔히 25 cm쯤 되고, 머리와 눈이 커요. 같은 무리인 남극이빨고기는 2 m까지 자라기도 해요. 남극 바닷물은 0 °C보다도 차가워요. 이 물고기들은 몸을 스스로 데우지 않으니, 몸도 바닷물만큼 차가워요. 그런데도 얼지 않고 살아요. 비밀은 핏속에 있어요.',
      photo: {
        src: 'assets/img/antarctic-rockcod-genova.jpg',
        size: [1280, 961],
        alt: '돌 위에 배를 대고 앉은 물고기를 옆에서 본 모습. 머리와 눈이 크고, 초록빛 도는 갈색 몸에 하얀 얼룩이 있어요',
        caption: '이탈리아 제노바 수족관에서 찍은 트레마토무스 베르나키(Trematomus bernacchii)예요. 이 페이지에 나오는 2014년 연구에서도 이 종을 살폈어요.',
        credit: 'Hectonichus', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nototheniidae_-_Trematomus_bernacchii.JPG',
        want: '돌 위에 앉은 남극 물고기'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '얼음 조각은 흔히 지름 5 cm쯤',
        text: '물고기가 사는 바닷속에 밧줄을 몇 시간 걸어 두었더니 얇은 얼음 조각이 잔뜩 붙었어요. 바다 밑바닥에도 이런 얼음이 자라요. 물고기는 얼음에 몸이 닿고, 먹이와 물을 삼킬 때 얼음 알갱이도 함께 삼켜요.',
        photo: {
          src: 'assets/img/anchor-ice-rope.jpg',
          size: [1200, 1200],
          alt: '바닷속에 걸어 두었던 밧줄에 유리처럼 투명하고 얇은 얼음 조각이 여러 겹 붙어 있어요. 뒤쪽은 어두워요',
          caption: '남극 맥머도만(McMurdo Sound)의 바다에서 건져 올린 밧줄이에요. 유리 조각처럼 보이는 것이 모두 얼음이에요.',
          credit: 'Pcziko, DeVries/Cheng lab, University of Illinois (일부)', license: 'CC BY 2.5',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.5',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Anchor_ice_platelets_on_rope.JPG',
          want: '남극 바다에 걸어 두었던 밧줄에 붙은 얼음 조각'
        }
      },
      {
        label: '자외선으로',
        scale: '얼음 공 지름 약 3 cm',
        text: '단백질이 얼음 어디에 앉는지 보여 주는 실험이에요. 연구진은 단백질에 빛나는 염료(물들이는 색소)를 붙여 물에 풀고, 거기에 둥근 얼음을 두 시간 담갔어요. 자외선을 비추자 단백질이 앉은 자리만 빛났어요. 얼음 속 물 분자가 육각형으로 늘어서 있어서, 앉는 자리도 여섯 군데예요.',
        photo: {
          src: 'assets/img/ice-ball-fish-protein.jpg',
          size: [552, 539],
          alt: '자외선을 비춘 파란 얼음 공을 위에서 본 모습. 가장자리 여섯 군데가 노랗게 빛나요',
          caption: '노랗게 빛나는 가장자리 여섯 군데가 단백질이 앉은 자리예요. 북쪽 바다에 사는 빨간대구(Eleginus gracilis)의 단백질로 한 실험인데, 남극 물고기의 단백질과 거의 같은 종류예요. 오른쪽 아래의 C와 동그라미는 얼음 결정의 방향을 적은 표시예요.',
          credit: 'Tsuda 외 6명 (2020), Biomolecules 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/biom10030423',
          want: '얼음 겉에 달라붙어 빛나는 물고기 단백질'
        }
      },
      {
        label: '현미경으로',
        scale: '흰 막대 0.1 mm',
        text: '이번에는 작은 얼음 알갱이가 가득한 소금물을 영하 6 °C에 30분 동안 뒀어요. 단백질이 없으면 큰 알갱이가 작은 알갱이를 없애며 자라요. 남극이빨고기(Dissostichus mawsoni)의 단백질을 조금 넣었더니 알갱이가 작은 채로 남았어요.',
        photo: {
          src: 'assets/img/ice-grains-toothfish.jpg',
          size: [616, 282],
          alt: '현미경으로 본 얼음 알갱이 사진 두 장. 한 장에는 큰 알갱이 몇 개가 있고, 다른 한 장에는 아주 작은 알갱이 수백 개가 빽빽해요',
          caption: 'PBS는 단백질이 없는 소금물, AFGP는 남극이빨고기의 단백질을 넣은 소금물이에요. 논문에 실린 여섯 장 가운데 두 장을 나란히 놓았어요. 흰 막대가 0.1 mm예요.',
          credit: 'Sun 외 7명 (2021), Biomacromolecules 그림 5b 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1021/acs.biomac.1c00313',
          want: '단백질이 있을 때와 없을 때의 얼음 알갱이'
        }
      }
    ],
    how: {
      diagram: 'antarcticfish',
      steps: [
        '남극 바닷물은 영하 1.9 °C쯤에서 얼어요. 물고기의 피는 그보다 덜 차가워도 얼 수 있어요. 다행히 얼음이 하나도 없으면 바로 얼지는 않아요. 위험한 것은 몸에 들어온 얼음이에요. 작은 얼음 알갱이에 물이 자꾸 붙어 자라면 온몸이 얼어 버려요.',
        '남극 물고기는 몸을 데우지도, 피를 바닷물만큼 짜게 만들지도 않아요. 대신 핏속에 당이 달린 단백질이 많이 녹아 있어요. [[얼음결합 단백질]]의 한 종류예요. 얼음 알갱이가 들어오면 이 단백질이 그 겉에 내려앉아요. 한번 앉으면 떨어지지 않아요.',
        '이제 물은 단백질과 단백질 사이에만 붙을 수 있어요. 그러면 그 자리의 얼음이 볼록해져요. 얼음은 볼록할수록 더 차가워야 자라요. 그래서 알갱이는 작은 채로 멈춰요. 과학자들이 1977년에 발표한 설명이에요. 단백질이 얼음을 어떻게 붙드는지는 지금도 연구해요.',
        '그래서 이 물고기들은 몸속에 얼음이 있어도 살아요. 겨울처럼 물이 차가울 때 남극 맥머도만에서 잡은 물고기는 모두 몸속에 얼음이 있었어요. 피를 뽑아 재어 보니, 영하 2.5~3.5 °C쯤까지 차가워져야 얼음이 다시 자랐어요. 바닷물은 그만큼 차가워지지 않아요.',
        '그런데 뜻밖의 일도 생겨요. 단백질은 얼음이 녹는 것도 막아요. 여름에 물이 조금 따뜻해져도 몸속 얼음이 다 녹지 않아서, 평생 쌓일지도 몰라요. 그 얼음이 몸에 해로운지는 아직 밝혀지지 않았어요.'
      ]
    },
    principle: '얼음 알갱이 겉에 달라붙어 더 자라지 못하게 막으면, 얼음을 모두 없애지 않아도 얼어붙는 것을 막을 수 있다.',
    human: [
      {
        name: '아이스크림에 넣은 물고기의 단백질',
        text: '아이스크림은 온도가 오르내리면 얼음 알갱이가 커져서 거칠어져요. 식품 회사 유니레버(Unilever)는 북대서양 물고기 오션파우트(Zoarces americanus)의 얼음결합 단백질을 아이스크림에 넣었어요. 남극 물고기의 것과는 다른 종류예요. 이 단백질의 유전자를 넣은 효모(이스트)가 대신 만들어요. 회사는 이 단백질이 얼음 알갱이의 크기와 모양을 바꿔 아이스크림을 더 단단하게 한다고 설명했어요. 미국에서는 2003년에 팔기 시작했고, 유럽연합은 2009년에 써도 된다고 허가했어요. 흉내 낸 것이 아니라 물고기의 단백질을 그대로 쓴 예예요. 2026년 12월에 파는 제품에도 들어 있는지는 확인하지 못했어요.',
        photo: {
          src: 'assets/img/ocean-pout.jpg',
          size: [1024, 659],
          alt: '바다 밑 자갈과 바위 사이에 몸을 구부리고 있는 물고기. 머리가 넓적하고 입술이 두툼해요',
          caption: '캐나다 뉴펀들랜드 바다의 오션파우트예요. 우리나라 바다에 사는 등가시치와 가까운 물고기예요.',
          credit: 'Derek Keats', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ocean_pout,_Newfoundland,_Canada.jpg',
          want: '바다 밑의 오션파우트'
        }
      },
      {
        name: '얼리지 않고 차게 나르는 보존액',
        text: '세포를 얼리면 뾰족한 얼음이 세포를 망가뜨릴 수 있어요. 미국 회사 엑스서마(X-Therma)는 북극 물고기의 단백질에서 실마리를 얻어, 얼음을 막는 분자를 만들었다고 해요. 이 분자를 넣은 보존액은 영하 5 °C에서도 얼지 않아 세포와 조직을 닷새까지 지킨다고 해요. 회사는 2026년에 판매를 시작했다고 발표했어요. 콩팥 같은 몸속 기관(장기)에 쓰는 보존액은 다른 제품이에요. 돼지 콩팥을 이틀에서 사흘 동안 보관해 봤다고 해요. 모두 회사가 밝힌 내용이고, 사람의 장기에 쓴 기록은 찾지 못했어요.'
      },
      {
        name: '물고기 단백질을 단순하게 흉내 낸 분자',
        text: '미국 유타 대학 연구진은 극지방 물고기의 단백질을 본떠, 훨씬 단순한 분자를 만들어 2025년에 발표했어요. 단백질의 재료인 아미노산을 두 가지만 이어 붙이고, 물고기도 효모도 없이 화학으로 만들어요. 녹인 아이스크림에 넣고 다시 얼리자 얼음 알갱이가 잘 커지지 않았어요. 다만 물고기의 단백질처럼 어는 온도를 낮추는 일은 나타나지 않았어요. 미국 콜로라도 대학교 연구진도 2020년에 극지방 생물의 분자를 본뜬 물질을 발표했어요. 이 물질을 넣은 콘크리트는 얼었다 녹아도 덜 갈라졌어요. 둘 다 연구 단계이고, 파는 제품은 찾지 못했어요.',
        photo: {
          src: 'assets/img/ice-grains-mimic.jpg',
          size: [1232, 440],
          alt: '현미경으로 본 얼음 알갱이 사진 세 장. 첫 장은 알갱이가 크고, 나머지 두 장은 알갱이가 아주 잘아요',
          caption: '얼음을 40분 동안 자라게 한 뒤의 모습이에요. A는 소금물, B는 물고기의 단백질을 넣은 소금물, C는 흉내 낸 분자를 넣은 소금물이에요. 흰 막대가 0.2 mm예요.',
          credit: 'McPartlon 외 5명 (2025), Advanced Materials 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/adma.202420504',
          want: '물고기의 단백질이나 흉내 낸 분자를 넣은 얼음 알갱이'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'curbs', note: '얼음이 넘치게 자라는 것을 몸속에서 스스로 막아요. 하지만 얼음이 잘 녹지도 않아서 몸속에 쌓일 수 있어요.' },
        { id: 'energy', note: '몸을 통째로 데우지 않고, 얼음이 있는 자리에서만 막아요. 그 대신 피 1 L에 30 g이 넘는 단백질을 늘 지니고 있어야 해요.' },
        { id: 'limits', note: '다른 물고기가 살기 어려운 얼음 바다를 집으로 삼았어요. 가까운 친척까지 더하면, 얼어붙는 남극 바닷가에 사는 물고기 무게의 90~95%가 이 무리예요.' }
      ],
      ethos: '우리는 길에 소금을 뿌리거나 열을 써서 얼음을 통째로 녹일 때가 많아요. 이 물고기는 커지는 자리만 붙잡아요. 문제가 작을 때 붙잡는 방법은 우리에게도 쓸모가 있어요. 다만 물고기의 단백질은 비싸고, 콩팥 같은 몸속 기관을 얼지 않게 오래 지키는 일은 아직 풀리지 않은 숙제예요.'
    },
    papers: ['antifreeze-adsorption', 'antarctic-fish-ice', 'antifreeze-polypeptide'],
    sourcesNote: '이 페이지의 ‘남극 물고기’는 남극암치 무리(Nototheniidae)에 드는 여러 종을 함께 가리켜요. 단백질의 양과 무리의 크기, 빨간대구와 닮은 점은 천(Chen) 연구진의 1997년 논문 두 편에서 봤어요. 1969년 연구는 드브리스(DeVries) 연구진의 논문 요약만 봤어요. 얼음을 붙드는 방법은 2026년 「미국화학회지(JACS)」 논문, 몸속 기관을 보관하기 어려운 까닭은 2019년 「Biomolecules」 논문을 봤어요. 물고기의 크기는 FishBase, 부동액의 원리는 OpenStax 화학 교과서, 다시 언 아이스크림은 과학 누리집 ScienceABC에 나와요. 사람의 적용은 미국 식품의약국(FDA)의 2003년 편지, 유럽연합의 2009년 결정, 유니레버의 2007년 글, 엑스서마와 두 대학의 누리집에서 확인했어요.',
    people: [],
    outside: {
      title: '녹았다 다시 언 아이스크림 들여다보기',
      steps: [
        '우유나 달걀 알레르기가 있으면 아이스크림을 만지지 않아요. 녹았다 다시 언 아이스크림은 먹지 않고, 다 살펴본 뒤 버려요. 작은 종이컵 두 개에 먼저 이름을 적어요. 하나는 ‘그대로’, 하나는 ‘녹였다 얼림, 먹지 않아요’예요. 컵마다 바닐라 아이스크림을 두 숟가락씩 담아요.',
        '‘그대로’ 컵은 바로 냉동실에 넣어요. 다른 컵은 식탁에 두고, 다 녹으면 냉동실에 넣어요. 두 컵 모두 하룻밤 둬요.',
        '다음 날 두 컵을 나란히 놓고 숟가락으로 긁어 봐요. 돋보기나 휴대폰 카메라로도 들여다봐요. 얼음 알갱이는 어느 쪽이 더 굵은가요?'
      ],
      tip: [
        '녹은 아이스크림이 냉동실에서 천천히 다시 얼면 큰 얼음 알갱이가 생겨요. 속에 든 공기도 빠져나가서 더 납작하고 단단해져요. 얼음 알갱이마다 물고기의 단백질이 앉아 있었다면 어떻게 달라졌을까요?',
        '남극 물고기는 우리나라에도 왔어요. 2018년 6월, 얼음을 깨며 나아가는 연구선 아라온호가 100여 마리를 인천 송도에 있는 극지연구소의 연구용 수조로 데려왔어요.'
      ],
      guides: [
        { title: '해동한 식품을 다시 얼리지 않는 원칙(식품의약품안전처)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148907824' },
        { title: '우리나라에 온 남극 물고기(극지연구소)', url: 'https://repository.kopri.re.kr/handle/201206/9552' }
      ]
    },
    think: '다 없애지 않아도, 더 커지지 않게만 하면 되는 문제가 우리 둘레에 또 있을까요?'
  },
  /* ------------------------------------------------------------ 전기가오리 */
  {
    id: 'electric-ray',
    status: 'ready',
    organism: '전기가오리',
    sciName: 'Torpediniformes',
    group: '바다 생물',
    functions: ['energy'],
    way: { energy: '세포를 전지처럼 층층이 쌓아, 먹이의 에너지를 전기로 바꿔요' },
    kin: [
      { id: 'gecko', why: '게코도마뱀은 아주 약한 힘을 수없이 모아 벽에 붙어요' },
      { id: 'bat', why: '박쥐는 몸에서 소리를 내보내 어두운 밤에 먹이를 찾아요' }
    ],
    level: 'form',
    question: '전기가오리는 어떻게 몸으로 전기를 만들까?',
    teaser: '아주 약한 전기를 내는 납작한 세포를 1,000개쯤 쌓아, 먹이를 기절시킬 전기를 만들어요.',
    summary: {
      problem: '전기가오리는 낮에 모래 속에 숨어 지내는 넓적한 물고기예요. 전기로 적을 쫓아내고, 큰 종은 물고기도 잡아요. 그런데 세포 하나가 내는 전기는 건전지보다 훨씬 약해요.',
      strategy: '납작한 세포를 동전처럼 차곡차곡 쌓아요. 뇌가 신호를 보내면 세포들이 한꺼번에 켜지고, 작은 [[전압]]이 층층이 더해져요.',
      human: '오늘날 건전지의 조상이 된 볼타 전지, 말랑한 [[젤]] 전지(연구 중), 물방울 전지(연구 중)'
    },
    note: '이탈리아의 과학자 알레산드로 볼타(Alessandro Volta)는 1800년, 자기가 만든 전지가 전기가오리의 전기 기관과 바탕이 같다고 썼어요. 층층이 쌓아 전압을 더하는 방법은 정말 닮았어요. 하지만 전기가 생기는 까닭은 달라요. 가오리는 [[이온]]을 세포 안팎으로 옮겨 전기를 내고, 먹이의 에너지로 되돌려 놓아요. 볼타 전지는 아연이라는 금속이 녹으며 전기를 내서, 쓴 만큼 닳아요.',
    noteMore: '이탈리아의 의사 루이지 갈바니(Luigi Galvani)는 죽은 개구리 다리에 금속을 대면 움찔하는 것을 보고, 동물의 몸에 전기가 있다고 발표했어요. 볼타는 전기가 두 금속이 닿는 곳에서 생긴다고 맞섰어요. 1797년 갈바니는 전기가오리를 증거로 들었고, 이듬해 세상을 떠났어요. 1799년 볼타는 가오리의 기관처럼 쌓은 장치를 동물 없이 만들었어요. 지금 보면 둘 다 옳은 데가 있어요. 동물의 몸에는 정말 전기 신호가 흐르고, 서로 다른 금속이 닿으면 약한 전기가 생겨요. 하지만 전지에서 계속 흐르는 전기는 화학 반응에서 나와요.',
    observe: {
      text: '모랫바닥에 넓적한 물고기가 엎드려 있어요. 몸은 접시처럼 둥글고, 갈색과 흰색 얼룩무늬가 있어요. 눈은 아주 작고, 전기가 나올 것 같은 곳은 보이지 않아요. 전기를 만드는 기관은 머리 양옆의 살 속에 숨어 있어요.',
      photo: {
        src: 'assets/img/marbled-electric-ray.jpg',
        size: [913, 685],
        alt: '모랫바닥에 엎드린 가오리를 비스듬히 내려다본 모습. 몸은 둥글고, 갈색과 흰색 얼룩무늬가 있어요',
        caption: '스페인 테네리페섬 바다의 전기가오리(Torpedo marmorata)예요. 우리나라 전기가오리와 같은 무리의 다른 종이에요.',
        credit: 'Philippe Guillaume', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Torpedo_marmorata2.jpg',
        want: '모랫바닥에 엎드린 전기가오리의 온몸',
        focus: 'center 60%'
      }
    },
    zoom: [
      {
        label: '가까이서',
        scale: '우리나라 종은 40 cm까지',
        text: '우리나라 제주와 남해 바다에도 사는 작은 전기가오리의 앞쪽이에요. 피부에는 잔주름이 가득해요. 아주 작은 눈 바로 뒤에는 숨 쉴 물을 빨아들이는 둥근 구멍이 있어요. 더 큰 종은 낮에 모래에 몸을 묻고 기다려요. 머리 위로 물고기가 지나가면 몸을 구부려 전기로 기절시켜요.',
        photo: {
          src: 'assets/img/electric-ray-kelp.jpg',
          size: [1280, 960],
          alt: '갈색 바닷말 사이 바닥에 엎드린 가오리의 앞쪽. 볼록 솟은 두 곳에 작은 눈과 둥근 구멍이 있고, 피부에 잔주름이 가득해요',
          caption: '바닷속에서 앞쪽을 가까이 찍은 전기가오리(Narke japonica)예요. 물빛 때문에 푸르게 보이지만, 이 종은 대개 갈색이에요.',
          credit: 'RYO SATO from Hamamatsu, Shizuoka, Japan', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Narke_japonica.jpg',
          want: '우리나라에도 사는 전기가오리의 앞쪽'
        }
      },
      {
        label: '몸속',
        scale: '기관 하나에 기둥 수백 개',
        text: '머리 양옆에 커다란 전기 기관이 하나씩 있어요. 기관 속에는 가는 기둥이 빽빽하게 서 있어요. 벌집 같은 작은 칸 하나하나가 그 기둥의 끝이에요. 대서양에 사는 큰 종(Tetronarce nobiliana)은 기관 하나에 기둥이 500~1,000개 있어요. 뇌에서 뻗어 나온 굵은 신경이 이 기둥들로 이어져요.',
        photo: {
          src: 'assets/img/electric-organ-dissection.jpg',
          size: [1280, 960],
          alt: '살갗을 걷어 낸 가오리 표본. 가운데 뇌에서 굵은 신경이 양옆으로 뻗고, 양쪽에 작은 칸이 촘촘한 기관이 있어요',
          caption: '살갗을 걷어 내고 보존한 전기가오리 표본이에요. 위쪽이 머리 앞이에요. 양옆의 촘촘한 칸이 전기 기관이고, 가운데에서 뻗은 굵은 줄이 신경이에요. 종 이름은 적혀 있지 않아요.',
          credit: 'OJJ (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Torpediniformes_electric_organ.jpg',
          want: '전기가오리의 전기 기관과 신경'
        }
      },
      {
        label: '현미경으로',
        scale: '사진 너비 약 0.7 mm',
        text: '기둥 속에는 납작한 세포가 동전처럼 쌓여 있어요. 대서양의 큰 종은 세포 하나가 너비 6 mm, 두께 20 [[µm]]쯤으로 종이보다 얇아요. 등뼈가 있는 동물 가운데 적어도 여섯 무리에서 전기 기관이 따로따로 생겨났어요. 사진 속 아프리카 물고기도 그런 무리이고, 역시 납작한 세포를 나란히 포개요.',
        photo: {
          src: 'assets/img/electric-cells-stacked.jpg',
          size: [612, 510],
          alt: '회색 현미경 사진. 밝은 띠 네 개가 간격을 두고 나란히 서 있어요',
          caption: '약한 전기를 내는 아프리카 물고기(Campylomormyrus compressirostris)의 전기 기관이에요. 나란한 밝은 띠 넷이 납작한 세포를 옆에서 본 모습이에요. 화살표와 별표는 연구진이 넣었어요.',
          credit: 'Baumann 외 3명 (2025), Cell and Tissue Research 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1007/s00441-024-03938-y',
          want: '나란히 포개진 납작한 전기 세포의 현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'electricray',
      steps: [
        '세포는 쉴 때도 먹이에서 얻은 에너지로 작은 펌프를 돌려요. 펌프는 전기를 띤 알갱이인 이온을 세포 안팎에 다르게 나눠 놓아요. 그래서 세포를 감싼 얇은 막에는 늘 전기가 모여 있어요. 하지만 윗면과 아랫면이 줄다리기하듯 똑같은 힘으로 맞서서, 전기가 밖으로 나오지 않아요.',
        '먹이가 다가오면 뇌가 신호를 보내요. 신경은 세포의 아랫면, 곧 배 쪽에만 닿아 있어요. 신호를 받으면 아랫면의 작은 문이 열리고, 밖에 있던 이온이 안으로 쏟아져 들어와요. 아랫면이 줄을 놓은 셈이에요.',
        '그 순간 세포 하나하나가 작은 전지가 돼요. 등 쪽이 +, 배 쪽이 −예요. 세포 하나의 전압은 약 0.06 V로, 1.5 V 건전지의 25분의 1이에요. 이 전지는 1초의 수백분의 1 동안만 켜졌다가 꺼져요.',
        '세포들은 모두 같은 방향으로 쌓여 있어서 전압이 층층이 더해져요. 0.06 V짜리 세포 1,000개면 60 V예요. 대서양의 큰 종에서는 60 V쯤까지 나온 연구도 있고, 한 마리가 220 V를 낸 연구도 있어요. 우리나라에도 사는 작은 종(Narke japonica)은 갓 잡아서 재니 약 19 V였어요.',
        '전기가오리의 기관은 낮고 넓어요. 기둥이 수백 개 나란히 서 있어서 [[전류]]가 커져요. 바닷물은 전기가 잘 통해서, 전압이 낮아도 전류가 크면 센 전기를 낼 수 있어요. 민물에 사는 전기뱀장어는 거꾸로 세포를 길게 이어 전압을 키워요. 860 V를 낸 기록도 있어요.'
      ]
    },
    principle: '아주 약한 전지라도 같은 방향으로 층층이 쌓아 한꺼번에 켜면, 전압이 하나씩 더해져 센 전기가 된다.',
    human: [
      {
        name: '볼타 전지',
        text: '볼타가 1799년에 만들고, 1800년 3월 20일 영국에 보낸 편지로 알렸어요. 은이나 구리 원반을 아연이나 주석 원반과 짝짓고, 소금물에 적신 두꺼운 종이나 가죽을 끼워 기둥처럼 쌓았어요. 볼타는 이 장치가 전기가오리의 기관과 닮았다며 “인공 전기 기관”이라고 부르고 싶다고 썼어요. 많이 쌓을수록 전기가 세졌고, 한 번에 쏟아 내고 끝나던 그때의 장치와 달리 전기가 계속 흘렀어요. 이 기둥은 이제 박물관에 있지만, 오늘날의 건전지가 여기에서 시작됐어요.',
        photo: {
          src: 'assets/img/voltaic-pile-como.jpg',
          size: [1280, 1920],
          alt: '나무 받침 위 네 막대 사이에 얇은 금속 원반을 높이 쌓은 기둥. 위에서 초록빛 녹이 슨 금속 띠가 내려와요',
          caption: '이탈리아 코모의 볼타 기념관(Tempio Voltiano)에 전시된 볼타 전지예요. 볼타가 쓰던 것인지, 나중에 다시 만든 것인지는 사진 설명에 적혀 있지 않아요.',
          credit: 'Dario Crespi', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pila_di_Volta_presso_il_Tempio_Voltiano_a_Como.jpg',
          want: '금속 원반을 쌓은 볼타 전지',
          focus: 'center 45%'
        }
      },
      {
        name: '젤 전지 (미시간 대학교, 프리부르 대학교)',
        text: '미국과 스위스 연구진이 2017년에 발표한 전지예요. 짠 젤과 싱거운 젤 사이에 이온을 골라 통과시키는 젤을 끼워, 전기뱀장어의 세포를 흉내 냈어요. 방울처럼 찍어 낸 젤 2,449개를 이으니 전압이 더해져 110 V가 됐어요. 하지만 전류가 너무 약해서 전자 기기를 켜지 못했어요. 2021년에 발표한 전지는 본보기를 전기가오리로 바꿔, 젤이 스며든 얇고 넓은 종이를 쌓았어요. 이번에는 작은 컴퓨터 칩과 LED(작은 전등)가 켜졌지만, LED의 밝기가 5분 안에 90% 줄었어요. 몸속에 넣는 기기에 쓰려는 연구이고, 파는 제품은 2026년 12월까지 찾지 못했어요.'
      },
      {
        name: '물방울 전지 (옥스퍼드 대학교)',
        text: '영국 연구진이 2023년에 발표한 아주 작은 전지예요. 짠 젤 물방울과 싱거운 젤 물방울 사이에 이온을 골라 통과시키는 물방울을 끼워, 모두 다섯 개를 한 줄로 붙이면 약 0.13 V가 나와요. 전기뱀장어의 세포 하나와 비슷한 전압이에요. 이런 묶음 스무 개를 이어 빨간 LED를 켰고, 몸 밖에 꺼내 둔 생쥐 뇌 조각의 신경 활동도 바꿨어요. 언젠가 살아 있는 몸에서 쓰기를 바라지만, 아직 실험실 연구예요.',
        photo: {
          src: 'assets/img/gel-droplet-battery.jpg',
          size: [678, 325],
          alt: '작은 물방울들이 구슬 목걸이처럼 이어져 소용돌이 모양을 이룬 사진과, 그 물방울로 빨간 LED를 켠 실험 장치 사진',
          caption: '물방울 다섯 개짜리 묶음 스무 개를 소용돌이 모양으로 이었어요. 검은 막대의 길이는 1.2 mm예요. 옆 사진에서 주황색 판 위에 하얗게 보이는 둥근 점이, 이 전지로 켠 빨간 LED예요. 점선은 연구진이 넣었어요.',
          credit: 'Zhang 외 6명 (2023), Nature 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41586-023-06295-y',
          want: '젤 물방울을 이은 전지와 켜진 LED'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '세포 하나하나의 전기는 약해요. 납작하게 만들어 같은 방향으로 쌓은 모양이 전압을 키워요. 볼타가 따라 한 것도 바로 이 모양이에요.' },
        { id: 'local', note: '바다와 민물은 전기가 통하는 정도가 달라요. 전기가오리는 넓게, 전기뱀장어는 길게 쌓아, 저마다 사는 물에 맞춰요. 전기뱀장어는 이름과 달리 뱀장어가 아닌 민물고기예요.' },
        { id: 'energy', note: '전기는 주로 먹이를 잡거나 몸을 지킬 때, 아주 짧게 내요. 쓰고 나면 먹이의 에너지로 이온을 되돌려 놓아요. 볼타 전지의 아연은 한번 녹으면 저절로 돌아오지 않아요.' }
      ],
      ethos: '약한 전기도 같은 방향으로 모으면 세져요. 전기가오리는 금속 없이, 소금기 있는 물과 먹이만으로 전기를 만들어요. 젤 전지가 그 길을 따라가고 있지만, 아직 약하고 금세 닳아요. 우리나라에도 사는 종(Narke japonica)은 2021년 국제자연보전연맹(IUCN)이 멸종 위기 등급 가운데 ‘취약’으로 평가했어요. 야생에서 사라질 위험이 크다는 뜻이에요.'
    },
    papers: ['volta-pile-letter', 'torpedo-organ-generator', 'torpedo-paper-gel'],
    sourcesNote: '이 페이지에서 대서양 큰 종의 기둥 수와 60 V는 1961년 「The Journal of General Physiology」의 베넷(Bennett) 등, 220 V는 1942년 「Zoologica」의 코츠(Coates) 등의 논문이에요. 860 V는 2019년 「네이처 커뮤니케이션스」, 젤과 물방울 전지는 2017년과 2023년 「네이처」예요. 갈바니와 볼타 이야기는 미국 물리학회(APS), 「IEEE Spectrum」, 「JSTOR Daily」, 볼타 기념관 책자에서 봤어요. 사냥은 텍사스 대학교 해양과학연구소, 몸길이와 눈 뒤 구멍과 등급은 FishBase, 사는 곳은 세계생물다양성정보기구(GBIF)의 국립해양생물자원관 표본, 동전 전지는 호주 National Science Week, 동전 재료는 한국은행 자료예요.',
    people: ['volta'],
    outside: {
      title: '동전으로 볼타 전지 쌓기',
      steps: [
        '어른과 함께 해요. LED와 동전, 쇠고리를 벽의 콘센트에 절대 대지 않아요. 전기가 나오는지는 손이나 혀가 아니라 LED로만 확인해요. 어린 동생이 삼킬 수 있으니 손이 닿지 않는 곳에서 쓰고, 끝나면 바로 치워요.',
        '100원 동전 5개, 아연을 입힌 쇠고리(아연 도금 와셔) 5개, 두꺼운 도화지, 다리가 둘 달린 빨간 LED 하나, 소금과 식초를 준비해요. 스테인리스 쇠고리는 안 돼요. 100원 동전은 구리가 75%라서 볼타의 구리 원반을 대신해요. 쇠고리는 동전처럼 지름이 24 mm쯤 되면 좋아요.',
        '도화지를 동전보다 조금 작게 5장 잘라요. 자르는 일은 어른이 도와줘요. 물에 소금을 더 녹지 않을 때까지 넣고 식초를 조금 타서, 자른 종이를 15분 동안 담가요. 꺼낸 종이는 물이 떨어지지 않게 키친타월로 눌러요.',
        '쇠고리, 젖은 종이, 동전 순서로 한 층씩 쌓아요. 한 층을 올릴 때마다 LED의 긴 다리를 맨 위 동전에, 짧은 다리를 맨 아래 쇠고리에 대 봐요. 몇 층부터 빛이 날까요? 호주의 한 실험에서는 한 층이 0.8 V, 다섯 층이 4 V여서 빨간 LED를 켰어요.'
      ],
      tip: [
        '불이 켜지지 않으면 쌓은 순서가 맞는지, 종이가 마르지 않았는지, LED 다리가 가운데 층에 닿지 않는지 봐요. 소금물은 마시지 않고, 끝나면 버려요. 다 쓴 동전은 물에 씻어 말리고, 손도 씻어요.',
        '바다나 어시장에서 전기가오리를 보면 절대 만지지 말아요. 죽은 것처럼 보여도 아직 살아 있을 수 있어요.'
      ],
      guides: [
        { title: '감전사고 예방(행정안전부)', url: 'https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=64218' },
        { title: '집에서 일어나는 영유아 사고 예방(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/45/311220/artclView.do' },
        { title: '전기가오리를 만났을 때(다이버 안전 단체 DAN, 영어)', url: 'https://dan.org/alert-diver/article/torpedo-rays/' }
      ]
    },
    think: '전기가오리는 소금기 있는 물로 전기를 만들어요. 우리 몸속에도 소금기 있는 물이 가득해요. 몸속에서 쓰는 말랑한 전지가 있다면, 어떤 일을 맡기면 좋을까요?'
  },
  /* ------------------------------------------------------------ 나뭇잎 */
  {
    id: 'leaf',
    status: 'ready',
    organism: '나뭇잎',
    sciName: '',
    group: '식물',
    functions: ['energy'],
    way: { energy: '빛에 튀어 오른 전자를 얼른 옆으로 넘겨, 햇빛을 양분으로 바꿔요' },
    kin: [
      { id: 'morpho', why: '색소가 아니라 얇은 선반이 겹친 구조로 파란색을 내요' },
      { id: 'victoria', why: '얇은 잎을 크게 펼쳐 햇빛을 넓게 받아요' }
    ],
    level: 'process',
    question: '나뭇잎은 어떻게 햇빛을 붙잡아 쓸까?',
    teaser: '빛에 튀어 오른 전자를, 물 양동이를 이어 나르듯 얼른 옆으로 넘겨 양분을 만들어요.',
    summary: {
      problem: '식물은 햇빛으로 양분을 스스로 만들어요. 그런데 빛을 받아 튀어 오른 [[전자]]는 10억분의 몇 초면 도로 떨어져요. 그러면 받은 에너지는 열이나 붉은빛으로 새어 나가요.',
      strategy: '잎의 초록 색소 곁에는 전자를 받아 줄 분자가 줄지어 있어요. 튀어 오른 전자를 얼른 받아 옆으로 넘기고, 그 에너지로 양분을 만들어요. 전자를 내준 빈자리는 물에서 온 전자가 채워요.',
      human: '색소로 빛을 받는 태양전지(헤드폰 같은 제품으로 나옴), 색유리처럼 보이는 스위스의 태양전지 벽(실제 건물에 세웠지만 상한 전지가 많았음), 빛의 에너지를 연료에 담는 인공 광합성(연구 단계)'
    },
    note: '“나뭇잎이 태양전지보다 햇빛을 더 잘 쓴다”는 말은 첫걸음만 본 이야기예요. 좋은 조건에서는 잎이 빨아들인 빛 거의 모두가 전자를 옮겨요. 하지만 끝까지 따지면, 농작물이 한 해 동안 몸에 담는 에너지는 보통 받은 햇빛의 1%를 넘지 않아요. 태양전지의 전기로 수소를 만들면 10~11%쯤을 담는다는 계산이 있어요. 한 해 전체로 견주면 태양전지가 앞서요.',
    noteMore: '잎은 양분을 만들고 태양전지는 전기를 만들어서, 그냥은 견줄 수 없어요. 그래서 2011년에 발표한 논문에서 과학자 18명은 태양전지의 전기로 물에서 수소를 얻는다고 치고, 연료끼리 견줬어요. 농작물도 한창 자라는 때만 재면 3.5~4.3%까지 올라가요. 게다가 잎은 그 에너지로 스스로 자라고, 상한 곳도 고쳐요.',
    observe: {
      text: '햇빛이 비쳐 든 나뭇잎은 환한 연두색으로 빛나요. 잎은 얇고 넓적해서 빛을 넓게 받아요. 이 초록은 [[엽록소]]라는 색소의 색이에요. 엽록소는 파란빛과 붉은빛을 많이 빨아들이고, 초록빛은 덜 빨아들여요. 가을에는 엽록소가 먼저 사라져서, 가려져 있던 노란 색소가 드러나요.',
      photo: {
        src: 'assets/img/leaf-birch-backlit.jpg',
        size: [1280, 853],
        alt: '파란 하늘을 배경으로 가지에 달린 자작나무 잎들. 햇빛이 비쳐 들어 연두색으로 환하게 빛나고, 잎맥과 톱니 모양 가장자리가 또렷해요',
        caption: '햇빛이 비쳐 든 자작나무 무리(Betula)의 잎이에요. 빛이 잎을 지나와서, 가운데 잎맥에서 갈라져 나온 가는 잎맥까지 보여요.',
        credit: 'Михаил Лазарев', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Betula_leaves_(51380323608).jpg',
        want: '햇빛이 비쳐 든 나뭇잎'
      }
    },
    zoom: [
      {
        label: '현미경으로',
        scale: '사진 너비 약 0.12 mm',
        text: '현미경으로 보면 잎은 통째로 초록이 아니에요. 투명한 세포 속에 초록 알갱이가 들어 있어요. 이 알갱이가 [[엽록체]]예요. 햇빛으로 양분을 만드는 [[광합성]]은 바로 이 속에서 일어나요. 나뭇잎에는 세포 하나에 100개쯤 들어 있기도 해요.',
        photo: {
          src: 'assets/img/leaf-moss-cells.jpg',
          size: [1280, 852],
          alt: '하얀 벽으로 나뉜 길쭉한 세포들. 세포마다 둥근 초록 알갱이가 열 개 안팎 들어 있고, 어떤 알갱이에는 길쭉한 무늬가 있어요',
          caption: '나뭇잎이 아니라 이끼(Bryum capillare)의 잎이에요. 이끼 잎은 대개 세포 한 겹이라, 살아 있는 채로 속이 들여다보여요. 둥근 초록 알갱이가 엽록체이고, 그 속의 길쭉한 무늬는 모아 둔 녹말이에요.',
          credit: 'Des Callaghan (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bryum_capillare_leaf_cells.jpg',
          want: '잎 세포 속의 엽록체'
        }
      },
      {
        label: '전자현미경으로',
        scale: '사진 너비 약 0.007 mm',
        text: '엽록체 하나를 통째로 본 모습이에요. 전자현미경 사진이라 초록색은 보이지 않아요. 그 대신 속에 가득한 가는 줄무늬가 보여요. 이 줄이 겹겹이 쌓인 얇은 막이에요. 엽록소는 바로 이 막에 박혀 있어요.',
        photo: {
          src: 'assets/img/leaf-chloroplast-tem.jpg',
          size: [680, 432],
          alt: '전자현미경으로 본 흑백 사진. 길쭉한 주머니 속에 가는 줄무늬가 가득하고, 둥근 회색 방울이 몇 개 있어요',
          caption: '집 안에서 많이 기르는 스킨답서스(Epipremnum aureum)의 잎이에요. 크고 길쭉한 것이 엽록체 하나예요. 오른쪽 아래 막대는 1 µm예요. 1 mm를 1,000으로 나눈 길이예요.',
          credit: 'Falcioni 외 4명 (2026), Cells 그림 6B 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/cells15060514',
          want: '잎의 엽록체 하나를 통째로 찍은 전자현미경 사진'
        }
      },
      {
        label: '더 가까이',
        scale: '사진 너비 약 0.001 mm',
        text: '엽록체 속을 더 크게 본 모습이에요. 얇은 막이 여러 장 나란히 겹쳐 있어요. 엽록소도, 전자를 받아 줄 분자도 이 막에 있어요. 그래서 튀어 오른 전자를 바로 곁에서 받아 넘길 수 있어요.',
        photo: {
          src: 'assets/img/leaf-thylakoid-tem.jpg',
          size: [692, 438],
          alt: '전자현미경으로 본 흑백 사진. 가는 줄 수십 개가 비스듬히 나란하게 겹쳐 있고, 왼쪽 가장자리에는 매끈한 회색 부분이 있어요',
          caption: '앞 사진과 같은 엽록체예요. 그 속에 있는 큰 회색 방울 둘 가운데 오른쪽 방울의 바로 곁이에요. 나란한 검은 줄이 겹겹이 쌓인 막이에요. 오른쪽 아래 막대는 100 nm예요. 머리카락 굵기를 700으로 나눈 길이쯤이에요.',
          credit: 'Falcioni 외 4명 (2026), Cells 그림 6K 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/cells15060514',
          want: '엽록체 속에 겹겹이 쌓인 막'
        }
      }
    ],
    how: {
      diagram: 'leaf',
      steps: [
        '빛을 받아요. 색소 수백 개가 안테나처럼 빛을 받아, 그 에너지를 한가운데 엽록소로 보내요. 그러면 그 엽록소의 전자가 튀어 올라요. 위로 던진 공처럼, 그냥 두면 곧 도로 떨어져요.',
        '얼른 넘겨요. 바로 옆 분자가 전자를 받아 다음 분자에게 넘기고, 그 분자는 또 다음 분자에게 넘겨요. 불을 끄려고 한 줄로 서서 물 양동이를 나르는 사람들 같아요. 한쪽으로만 넘기니 전자가 되돌아오기 어려워요. 과학자들이 따로 꺼낸 엽록소는 빛을 비추면 붉게 빛나요. 받아 줄 이웃이 없는 전자가 도로 떨어지며 내는 빛이에요.',
        '빈자리를 채워요. 전자를 내준 엽록소에는 빈자리가 생겨요. 그 자리는 물에서 온 전자가 채워요. 물이 쪼개지면서 산소가 남아 잎 밖으로 나가요. 빈자리가 차야 다음 빛을 또 받을 수 있어요.',
        '양분을 만들어요. 잎은 넘겨받은 에너지로 공기 속 이산화탄소를 당으로 바꿔요. 당은 식물이 자라고 살아가는 데 쓰는 양분이에요. 이렇게 햇빛의 에너지가 양분 속에 담겨요.',
        '색소 태양전지는 앞의 세 걸음만 따라 해요. 엽록소 대신 염료라는 색소가 빛을 받고, 하얀 [[이산화타이타늄]] 알갱이가 전자를 받아 전선으로 보내요. 빈자리는 [[전해질]]이 채워요. 양분은 만들지 못하고 전기만 만들어요.'
      ]
    },
    principle: '빛을 받아 튀어 오른 전자를 도로 떨어지기 전에 한쪽으로만 넘기면, 빛의 에너지를 다른 에너지로 바꿔 쓸 수 있다.',
    human: [
      {
        name: '색소 태양전지',
        text: '스위스 로잔 연방 공과대학교(EPFL)의 미하엘 그레첼(Michael Grätzel)은 식물이 잎으로 햇빛의 에너지를 어떻게 붙잡는지 궁금했다고 해요. 그래서 엽록소 대신 염료를 쓰는 전지를 연구했어요. 1988년에는 브라이언 오리건(Brian O’Regan)이 전자를 받아 줄 알갱이 층을 가져와, 둘이 지금과 같은 꼴의 첫 전지를 만들었다고 해요. 1991년에 발표한 이 전지를 염료감응 태양전지, 또는 그레첼 전지라고 불러요. 센 햇빛에서는 흔히 쓰는 실리콘 태양전지보다 못하지만, 실내등 같은 약한 빛에서는 일을 잘해요. 스웨덴 회사 엑세거(Exeger)가 헤드폰과 스피커, 자전거 헬멧에 넣었어요. 하지만 회사도 2025년 보고서에, 아직 세계로 널리 퍼지지는 못했다고 적었어요.',
        photo: {
          src: 'assets/img/dye-cell-clips.jpg',
          size: [1280, 960],
          alt: '쇠 집게 세 개로 묶은 작은 판. 한쪽에 둥글고 밝은 불빛이 비치고 나머지는 보라색이에요. 빨간 선과 파란 선이 판에 물려 있고, 옆의 측정기 화면에 숫자가 떠 있어요',
          caption: '집게로 묶은 작은 색소 태양전지예요. 보라색은 염료의 색으로 보여요. 불빛을 비추면서 전기를 재고 있어요.',
          credit: 'Sebastian Spohner, Dr. Dietmar Scherr', license: 'Public domain',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gr%C3%A4tzelzellembs.jpg',
          want: '빛을 받아 전기를 만드는 작은 색소 태양전지'
        }
      },
      {
        name: '색유리처럼 보이는 태양전지 벽',
        text: '2014년에 문을 연 스위스 로잔의 스위스텍 컨벤션 센터에는 빨강, 주황, 초록 색소 태양전지 1,400장으로 벽을 세웠어요. 전기를 만들면서 햇빛도 가리게 한 벽이에요. 짓기 전에 어림해 보니, 여기서 나올 전기는 건물이 쓰는 양의 작은 부분이었어요. 전지를 만든 회사를 2019년에 찾아간 독일 대학생들의 글에 따르면, 이렇게 만든 전지는 3~4년밖에 못 갔어요. 2021년에 발표한 논문도 전해질이 새는 등 상한 전지가 많다고 적었어요. 우리나라에서도 2012년에 이건창호가 서울시 인재개발원 기숙사에 이런 전지를 넣은 창을 시험 삼아 달았어요. 그 뒤 소식은 찾지 못했어요.',
        photo: {
          src: 'assets/img/swisstech-wall-dusk.jpg',
          size: [1280, 1054],
          alt: '낮은 저녁 해가 비치는 건물의 큰 벽을 밖에서 본 모습. 빨강, 주황, 초록 판이 위아래로 촘촘히 줄지어 있고, 벽 두 군데에 해가 비쳐 밝게 빛나요. 위로는 비늘무늬 지붕이 비스듬히 뻗어 있어요',
          caption: '스위스텍 컨벤션 센터의 벽을 2014년 3월 저녁에 밖에서 찍은 사진이에요. 빨강, 주황, 초록으로 보이는 판이 색소 태양전지예요.',
          credit: 'Ramoul (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:SwissTech_Convention_Center_02.jpg',
          want: '색소 태양전지로 만든 건물 벽'
        }
      },
      {
        name: '광합성을 한 걸음 더 따라 하는 연구',
        text: '울산과학기술원(UNIST) 연구진은 2022년에 잎처럼 전자를 한쪽으로만 넘기는 염료를 발표했어요. 넘긴 전자가 도로 돌아오는 일이 예전 염료의 8분의 1로 줄었어요. 이 연구진이 참여해 2026년에 알린 장치는 염료로 빛을 받아, 받은 빛의 4.15%를 과산화수소라는 연료에 담았어요. 같은 대학의 다른 연구진은 2025년에 햇빛으로 물을 쪼개 수소를 얻는 ‘인공 잎’을 발표했어요. 받은 빛의 11.2%를 수소에 담았지만, 빛을 받는 재료는 색소가 아니에요. 빛의 에너지를 연료에 담는 이런 기술을 인공 광합성이라고 불러요. 모두 아직 연구 단계예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'sunlight', note: '잎도 색소 태양전지도 햇빛으로 일해요. 하지만 잎은 받은 에너지를 양분에 담아 두었다가 나중에 써요. 색소 태양전지의 전기는 저절로 담기지 않아서, 밤에 쓰려면 배터리가 따로 있어야 해요.' },
        { id: 'curbs', note: '햇빛이 아주 셀 때 잎은 빨아들인 에너지의 80%까지 버려요. 버리지 않으면 크게 상할 수 있기 때문이에요. 많이 받는 것보다 다치지 않는 것이 먼저예요.' },
        { id: 'recycle', note: '색소 태양전지의 전해질은 전자를 내주고 돌려받으며 되풀이해 쓰여요. 하지만 새거나 상하면 스스로 고치지 못해요. 잎은 빛에 상한 부분을 스스로 고쳐요.' }
      ],
      ethos: '잎의 솜씨는 빛을 모으는 색소에만 있지 않아요. 얻은 것을 잃기 전에 얼른 넘겨주는 짜임새에도 있어요. 색소 태양전지는 앞의 세 걸음을 따라 했어요. 하지만 넷째 걸음처럼 에너지를 연료에 담는 일과, 상한 염료를 새것으로 바꾸는 일은 아직 연구실에서 시험하는 단계예요. ‘어느 쪽이 더 낫다’고 말하기 전에, 무엇을 얼마 동안 견줬는지 먼저 물어봐야 해요.'
    },
    papers: ['leaf-photosynthesis', 'leaf-vs-solar-cell', 'dye-cell-review'],
    sourcesNote: '붉게 빛나는 엽록소는 영국 왕립화학회(RSC)의 교사용 자료, 이끼 잎은 호주 국립식물원 누리집에서 봤어요. 이 페이지에 옮긴 그레첼의 말은 2022년 밀레니엄 기술상 인터뷰, 첫 전지를 만든 이야기는 오리건이 쓴 글에 나와요. 스위스의 벽은 EPFL이 2012년과 2013년에 낸 소식과 2019년에 회사를 찾아간 독일 대학생들의 글, 서울의 창은 2012년 「산업일보」 기사로 확인했어요. UNIST의 연구는 2022년 「아시아경제」와 2026년 「헤럴드경제」 기사, 2025년 「네이처 커뮤니케이션스」 논문에서 봤어요. 엑세거의 제품과 형편은 회사 누리집과 2025년 보고서에서 봤어요. 물풀 관찰은 영국 SAPS의 수업 자료를 바탕으로 하되, 전등과 시험관 대신 햇빛과 네모난 통을 썼어요.',
    people: ['gratzel'],
    outside: {
      title: '물풀은 1분에 방울을 몇 개 낼까',
      steps: [
        '물이 든 둥근 병은 돋보기처럼 햇빛을 모아 불을 낼 수 있어요. 그래서 벽이 평평한 네모난 투명 통을 쓰고, 햇빛 드는 곳에 둔 채 자리를 비우지 않아요. 해를 똑바로 쳐다보지도 않아요. 콘센트에서 먼 창가를 골라요. 물풀보다 깊은 통에 수돗물을 받아 하루 동안 그늘에 둬요. 수족관에서 파는 붕어마름 같은 물풀도 한 줄기 준비해요.',
        '어른이 물풀 줄기를 물에 담근 채 가위로 잘라 줘요. 잎이 많은 끝에서 7~10 cm쯤이면 돼요. 그 끝에 클립을 한두 개 끼워 가라앉혀요. 자른 쪽이 위로 가게 거꾸로 넣고, 자른 곳까지 물에 잠기게 해요.',
        '맑은 날, 통을 창가로 옮겨 물풀에 햇빛이 닿게 해요. 자른 곳에서 1분 동안 나오는 방울을 세어요. 2분이 지나도 방울이 없으면 자른 곳을 어른이 조금 더 잘라 줘요.',
        '이번에는 통을 방 안 어두운 곳으로 옮겨요. 몇 분 기다렸다가 다시 1분 동안 세어요. 방울이 줄거나 멈춰요. 다 쓴 물풀은 개울이나 연못에 버리지 말고 쓰레기통에 버려요. 끝나면 손을 씻어요.'
      ],
      tip: [
        '방울에는 산소가 들어 있어요. 빈자리를 채우려고 물에서 전자를 떼어 내고 남은 산소예요. 물에 녹아 있던 공기도 통 벽에 방울로 맺혀요. 그래서 자른 곳에서 나오는 방울만 세어요.',
        '겨울에는 방울이 잘 나오지 않는 물풀도 있어요. 붕어마름은 겨울에 줄기가 단단해지기도 해요. 그럴 때는 다른 물풀로 바꾸거나 따뜻한 철에 다시 해 봐요.'
      ],
      guides: [
        { title: '햇빛이 모여 나는 불(한국화재보험협회)', url: 'https://www.kfpa.or.kr/webzine/202009/sub/disasters6.html' },
        { title: '해를 볼 때의 안전(미국 항공우주국 NASA, 영어)', url: 'https://science.nasa.gov/eclipses/safety/' },
        { title: '물풀 방울 세기 수업 자료(영국 SAPS, 영어)', url: 'https://www.saps.org.uk/teaching-resources/resources/190/demonstrating-oxygen-evolution-during-photosynthesis-using-pondweed/' }
      ]
    },
    think: '우리 생활에서 ‘많이 모으는 것보다 얼른 넘겨주는 것이 더 중요한 일’에는 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 나방 눈 */
  {
    id: 'moth-eye',
    status: 'ready',
    organism: '나방 눈',
    sciName: '',
    group: '곤충',
    functions: ['light'],
    way: { light: '빛의 물결보다 작은 돌기로 덮여, 빛을 거의 튕기지 않아요' },
    kin: [
      { id: 'morpho', why: '햇빛 가운데 파란빛만 골라 세게 되돌려요' },
      { id: 'lotus', why: '훨씬 큰 돌기로 물방울을 굴려 먼지를 쓸어 가요' }
    ],
    level: 'form',
    question: '나방 눈은 왜 유리처럼 번들거리지 않을까?',
    teaser: '많은 나방의 눈은 빛의 물결보다 작은 돌기로 덮여 있어서, 빛이 거의 튕기지 않아요.',
    summary: {
      problem: '매끈한 눈은 유리처럼 빛을 조금 튕겨요. 그만큼 들어오는 빛이 줄고, 겉이 번들거려요.',
      strategy: '빛의 물결보다 작은 돌기로 눈을 덮어요. 공기와 눈의 경계가 흐릿해져서 빛이 거의 튕기지 않아요.',
      human: '화면과 진열창의 비침을 줄이는 필름(판매 중), 태양전지에 붙이는 필름(연구)'
    },
    note: '나방 눈의 돌기는 ‘밤에 더 잘 보려고’, 또는 ‘천적에게 들키지 않으려고’ 생겼다고 흔히 말해요. 돌기가 빛을 덜 튕기게 한다는 것은 실험에서 확인됐어요. 하지만 그것이 나방에게 왜 좋은지는 아직 밝혀지지 않았어요. 밤에 나는데 돌기가 없는 나방도 있고, 낮에 나는데 돌기가 긴 나방도 있어요.',
    noteMore: '돌기가 있어도 눈에 들어오는 빛은 96%에서 99% 남짓으로 조금 늘 뿐이에요. 그래서 2006년에 발표한 나비 눈 연구는, 번들거림을 줄여 천적 눈에 덜 띈다는 설명이 더 그럴듯하다고 보았어요. 다만 직접 시험한 증거는 없다고 했어요. 2019년에 발표한 연구는 그 설명도 맞지 않는다고 보았어요. 낮에 숨어 지내는데도 돌기가 없는 나방을 예로 들었어요. 이 연구가 견준 스무 종 남짓에서는, 밤낮 생활과 돌기 높이 사이에도 뚜렷한 관계가 보이지 않았어요. 살핀 종의 수가 적은 탓일 수도 있다고 해요.',
    observe: {
      text: '주홍박각시는 분홍색과 올리브색 털을 두른 나방이에요. 우리나라에서도 봄부터 가을까지 볼 수 있어요. 밤에 날아다녀요. 별빛만 있는 어둠에서도 색을 가려냈다는 실험이 있어요. 사람은 그만큼 어두우면 색을 전혀 못 봐요. 사진에서 잎과 털은 환하게 빛나요. 그런데 둥근 눈은 검기만 하고, 번쩍이는 점이 보이지 않아요. 밤에 손전등을 비추면 눈이 빛나 보이기도 해요. 그 빛은 겉면이 아니라 눈 속 깊은 곳에서 되돌아온 거예요.',
      photo: {
        src: 'assets/img/moth-eye-hawkmoth-head.jpg',
        size: [1280, 850],
        alt: '분홍색과 올리브색 털이 난 나방이 초록 잎에 머리를 대고 있고, 크고 둥근 검은 눈이 보이는 모습',
        caption: '잎에 앉은 주홍박각시예요. 분홍 털 사이의 크고 검은 공이 눈이에요. 그 곁에 돌돌 말린 금빛 관은 입이에요.',
        credit: 'hamon jp (일부)', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Deleiphila_elpenor_003.JPG',
        want: '번들거리지 않는 나방 눈이 크게 보이는 사진'
      }
    },
    zoom: [
      {
        label: '돋보기로',
        scale: '눈 하나의 높이 약 0.4 mm',
        text: '이제 몸길이 6~7 mm인 작은 나방, 복숭아순나방의 얼굴로 다가가요. 양옆에 공처럼 불룩한 것이 [[겹눈]]이에요. 겹눈 하나에는 육각형의 작은 눈, [[낱눈]]이 천 개 넘게 모여 있어요.',
        photo: {
          src: 'assets/img/moth-eye-fruit-moth-face-sem.jpg',
          size: [680, 470],
          alt: '작은 나방의 얼굴을 앞에서 본 흑백 사진. 양옆의 둥근 눈이 벌집 같은 육각형 칸으로 덮여 있어요',
          caption: '복숭아순나방 수컷의 얼굴이에요. CE는 겹눈, Ant는 더듬이가 붙은 자리, OC는 겹눈과 따로 있는 작은 홑눈이에요. 여기 있는 세 사진은 모두 [[주사전자현미경]]으로 찍어서 색이 없어요.',
          credit: 'Yang 외 5명 (2024), Frontiers in Physiology 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fphys.2024.1343702',
          want: '나방 얼굴과 겹눈 전체를 찍은 사진'
        }
      },
      {
        label: '현미경으로',
        scale: '낱눈 하나의 폭 약 15 µm',
        text: '육각형 하나하나는 낱눈을 덮은 볼록한 렌즈예요. 폭은 머리카락 굵기(약 70 [[µm]])의 5분의 1쯤이에요. 매끈해 보이던 겉면에 고운 점무늬가 나타나기 시작해요.',
        photo: {
          src: 'assets/img/moth-eye-facets-sem.jpg',
          size: [680, 404],
          alt: '볼록한 육각형 칸들이 벌집처럼 맞붙어 있고, 칸마다 고운 점무늬가 덮여 있는 모습',
          caption: '같은 나방의 낱눈이에요. 화살표는 낱눈 사이에 난 짧은 털 하나를 가리켜요.',
          credit: 'Yang 외 5명 (2024), Frontiers in Physiology 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fphys.2024.1343702',
          want: '낱눈이 육각형으로 맞붙은 모습을 확대한 사진'
        }
      },
      {
        label: '전자현미경으로',
        scale: '돌기 높이 약 256 nm',
        text: '점은 모두 작은 돌기였어요. 높이는 약 256 [[nm]]예요. 굵기도, 돌기 사이의 틈도 100 nm쯤이라, 200 nm쯤마다 하나씩 서 있는 셈이에요. 300개 넘게 한 줄로 세워야 겨우 머리카락 굵기가 돼요.',
        photo: {
          src: 'assets/img/moth-eye-bumps-sem.jpg',
          size: [678, 404],
          alt: '끝이 둥근 작은 돌기 수백 개가 고른 간격으로 빽빽하게 서 있는 모습',
          caption: '같은 나방의 낱눈 겉면이에요. 돌기가 고르게 줄지어 서 있어요.',
          credit: 'Yang 외 5명 (2024), Frontiers in Physiology 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3389/fphys.2024.1343702',
          want: '낱눈 겉면의 돌기를 찍은 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'motheye',
      steps: [
        '빛은 물질이 갑자기 바뀌는 자리에서 조금 튕겨요. 밤에 유리창에 얼굴이 비치는 것은 공기에서 유리로 갑자기 바뀌기 때문이에요. 매끈한 눈이라면 빛 100 가운데 4쯤이 튕겨 나가요.',
        '나방 눈의 돌기는 흔히 높이가 250 nm쯤이고, 200 nm쯤마다 하나씩 서 있어요. 우리 눈에 보이는 빛은 물결 하나의 길이가 400~700 nm쯤이에요. 돌기 두세 개를 나란히 놓은 만큼 길어요. 그래서 빛은 돌기를 하나하나 가려내지 못해요. 공기와 눈이 섞인 층을 만나는 셈이에요.',
        '돌기는 끝이 가늘고 밑동이 굵어요. 끝에서 밑동으로 내려갈수록 공기는 줄고 눈은 늘어요. 공기에서 눈으로 서서히 바뀌니, 빛이 튕길 만한 또렷한 경계가 없어요.',
        '돌기가 충분히 높으면 튕기는 빛이 1% 안팎으로 줄어든다는 계산이 나왔어요. 실제로 재 본 실험도 있어요. 줄녹색박각시라는 나방은 투명한 날개에도 같은 돌기가 있어요. 그 돌기를 없애자 튕기는 빛이 1.5%쯤에서 4%로 늘었어요.',
        '크기가 맞아야 해요. 나방 눈을 본뜬 필름의 무늬를 1,000 nm로 키웠더니, 필름이 무지갯빛을 띠었어요. 무늬가 빛의 물결보다 커지면, 빛이 색마다 다른 쪽으로 갈라져 튕기기 때문이에요.'
      ]
    },
    principle: '빛은 물질이 갑자기 바뀌는 곳에서 튕기므로, 빛의 물결보다 작고 끝이 가는 돌기로 서서히 바뀌게 하면 튕기는 빛이 크게 줄어든다.',
    human: [
      {
        name: '유리문에 붙인 넓은 필름',
        text: '일본 회사 지오마테크(Geomatec)와 도쿄이과대학이 2023년에 발표한 필름이에요. 길이 1.56 m인 원통에 나방 눈 같은 무늬를 새기고, 도장처럼 굴려 넓은 필름에 돌기를 찍었어요. 돌기가 난 면에서 튕기는 빛은 색에 따라 0.1~0.3%쯤이었어요. 회사는 나방 눈을 본떴다고 밝힌 필름을 2026년 12월에도 팔고 있어요. 다만 파는 필름은 폭이 60 cm까지예요.',
        photo: {
          src: 'assets/img/moth-eye-film-door.jpg',
          size: [896, 1060],
          alt: '나란한 유리문 두 짝. 왼쪽 문은 안의 진열대와 바닥이 또렷이 보이고, 오른쪽 문에는 흐린 하늘과 나무가 비쳐요',
          caption: '왼쪽 문에는 필름을 붙였고, 오른쪽 문에는 붙이지 않았어요. 왼쪽은 안이 또렷이 보이고, 오른쪽에는 바깥 하늘과 나무가 비쳐요. 비 오는 날 찍어서, 오른쪽 유리의 흰 점은 빗방울이에요.',
          credit: 'Kato 외 2명 (2023), Nanomaterials 그림 11 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/nano13101591',
          want: '나방 눈을 본뜬 필름을 붙인 유리와 붙이지 않은 유리를 견준 사진'
        }
      },
      {
        name: '비침을 줄이는 필름 ‘모스마이트(MOSMITE)’',
        text: '일본 미쓰비시케미컬(Mitsubishi Chemical)이 나방 눈의 기능을 본떠 만들었다고 밝힌 필름이에요. 높이 200 nm인 돌기가 가로세로 1 mm 안에 1억 개나 서 있어요. 회사는 유리나 플라스틱에서 튕기는 빛이 4~5%에서 0.1~0.3%로 줄어든다고 해요. 박물관 진열창과 자동차 화면에 쓰인다고도 소개해요. 손이 닿으면 돌기 사이에 기름이 끼어, 마른 천으로는 닦이지 않는 것이 약점이에요. 2026년 12월에도 이 필름을 쓴 유리용 시트가 일본에서 팔리고 있어요.'
      },
      {
        name: '빛을 더 받는 태양전지',
        text: '서울대학교와 한밭대학교, 충남대학교 연구진이 2019년에 이런 전지를 발표했어요. 나방 눈에서 배운 무늬를 300 nm 크기로 투명한 필름에 찍어, 작은 태양전지의 앞 유리에 붙였어요. 이번에는 돌기 대신 오목한 홈을 냈어요. 튕기는 빛은 약 7.9%에서 4.3%로 줄었어요. 가장 좋은 전지를 보면, 빛을 전기로 바꾸는 비율이 19.66%에서 20.93%로 올랐어요. 연구실에서 시험한 단계예요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '약품을 바른 것이 아니라 생김새로 빛을 다뤄요. 같은 날개라도 돌기를 없애면 빛이 더 튕겼어요.' },
        { id: 'diversity', note: '답은 하나가 아니에요. 멧누에나방의 눈은 돌기 대신 얕은 홈으로도 빛을 덜 튕겨요. 바닷가재 눈은 거꾸로 빛을 거울처럼 튕겨 한곳에 모아요.' }
      ],
      ethos: '나방은 제 몸의 단백질과 기름 성분으로 눈 겉면의 무늬를 지어요. 사람은 그 모양만 빌려 플라스틱 같은 필름에 찍어요. 이 무늬가 나방에게 왜 필요한지는 아직 찾고 있어요. 까닭을 다 알기 전에 쓸모부터 빌린 셈이에요.'
    },
    papers: ['moth-eye-nipple-array', 'moth-eye-function', 'moth-eye-solar-film'],
    sourcesNote: '현미경 사진과 눈 크기는 Yang 외 5명(2024), 유리문 필름은 Kato 외 2명(2023), 멧누에나방은 Kryuchkov 외 6명(2017)의 논문에서 왔어요. 줄녹색박각시는 Yoshida 외 3명(1997)의 논문 요약과 위의 2006년 논문, 주홍박각시의 색 구별은 Kelber 외 2명(2002)의 논문 요약에 나와요. 나방이 보이는 때는 세계생물다양성정보기구(GBIF), 몸길이는 농촌진흥청의 ‘농사로’를 따랐어요. 모스마이트는 미쓰비시케미컬 소식지(2019)와 광고 기사(비즈니스 인사이더 재팬, 2024), 필름 판매는 지오마테크와 나카가와케미컬 제품 소개를 따랐어요. 창문 빛점은 독일 회사 autarc의 안내인데, 이 페이지는 불꽃 대신 휴대폰 빛을 써요. 젖은 종이는 미국 MIT의 1999년 연구예요.',
    people: [],
    outside: {
      title: '밤 유리창에 빛점이 몇 개 비칠까',
      steps: [
        '해가 진 뒤 창문을 꼭 닫고, 방의 불을 꺼요. 휴대폰 손전등을 켜고 유리 가운데쯤을 비춰요. 유리에서 손가락 하나 길이만큼 떼면 돼요. 빛을 사람 눈에 비추지 않아요.',
        '휴대폰 옆에서 비스듬히 유리를 봐요. 휴대폰을 움직이면 함께 움직이는 환한 빛점이 있어요. 빛은 공기와 유리가 만나는 면마다 한 번씩 튕겨요. 유리 한 장에는 앞면과 뒷면이 있으니 빛점도 두 개예요. 둘은 바짝 붙어서 길쭉한 점 하나로 보이기도 해요.',
        '한데 붙어 보이는 빛점은 유리 한 장이에요. 조금 떨어진 곳에 또 있으면, 유리가 한 장 더 있는 거예요. 안쪽 창과 바깥 창이 따로 있으면, 휴대폰에서 더 떨어진 곳도 살펴봐요. 아주 흐린 점은 세지 않아요. 유리창에 나방 눈 같은 필름을 붙이면 빛점들은 어떻게 달라질까요?',
        '이번에는 불을 켜고, 얇은 흰 종이에 물 한 방울을 스며들게 해요. 종이를 천장의 전등 쪽으로 들어 보면 젖은 자리가 더 환해요. 종이 속에는 빈틈이 많아서, 빛이 종이와 공기의 경계를 만날 때마다 튕겨요. 빈틈에 물이 들어가면 그 경계가 덜 또렷해져요. 그래서 빛이 덜 튕기고 더 많이 지나와요. 나방 눈은 물 없이 돌기만으로 그 일을 해요.'
      ],
      tip: ['빛점 하나만 색이 다를 때도 있어요. 유리 한 면에 열을 되돌리는 얇은 막을 입힌 창이에요.']
    },
    think: '집과 학교에서 빛이 덜 튕기면 좋을 곳은 어디일까요? 거꾸로, 빛이 꼭 튕겨야 하는 곳은 어디일까요?'
  },
  /* ------------------------------------------------------------ 바닷가재 눈 */
  {
    id: 'lobster-eye',
    status: 'ready',
    organism: '바닷가재 눈',
    sciName: 'Homarus gammarus',
    group: '바다 생물',
    functions: ['light'],
    way: { light: '네모난 대롱의 벽을 거울 삼아 빛을 한 점에 모아요' },
    kin: [
      { id: 'bat', why: '빛을 모으는 대신 소리를 내보내고, 되돌아온 메아리로 어둠 속을 살펴요' },
      { id: 'chameleon', why: '피부 속 작은 결정으로 빛을 되돌려 색을 내요' }
    ],
    level: 'form',
    question: '바닷가재의 눈은 어떻게 어두운 물속에서 빛을 모을까?',
    teaser: '눈에 빼곡히 박힌 네모난 거울 대롱이 빛을 튕겨 한 점에 모아요.',
    summary: {
      problem: '바닷가재와 새우는 어두운 물속에서 약한 빛을 모아야 해요. 그런데 물속에서는 렌즈가 빛을 덜 꺾어서, 렌즈로 모으기가 더 어려워요.',
      strategy: '눈 겉에 네모난 대롱이 빼곡히 박혀 있고, 대롱 벽이 거울이에요. 여러 대롱이 빛을 튕겨 같은 점에 보태요.',
      human: '[[엑스선]]을 모으는 네모 구멍 유리판(실제로 쓰임), 하늘을 넓게 살피는 위성(일하는 중), 달에 내린 엑스선 카메라(임무를 마침)'
    },
    note: '이 눈을 본뜬 엑스선 망원경을 흔히 ‘바닷가재 눈’이라고 불러요. 하지만 거울 눈의 비밀은 가재와 새우에서 먼저 밝혀졌어요. 바닷가재의 눈도 같은 방식이에요. 그렇다고 바닷가재가 엑스선을 보는 것은 아니에요.',
    noteMore: '1975년에 클라우스 포크트(Klaus Vogt)는 가재의 눈이 거울로 빛을 모은다고 발표했어요. 이듬해 마이클 랜드(Michael Land)는 먼바다 새우의 눈도 그렇다고 발표했어요. 그 무렵 슈미트(W. K. H. Schmidt)는 거울판을 늘어세운 엑스선 망원경을 제안했지만, 볼 수 있는 넓이에 한계가 있었어요. 1979년에 로저 에인절(Roger Angel)은 네모 대롱을 이 눈처럼 공 모양으로 늘어놓으면 그 한계가 없어진다고 썼어요.',
    observe: {
      text: '붉은 더듬이 옆에 까만 구슬 같은 눈이 있어요. 눈은 짧은 자루 끝에 달려 있어요. 사람 눈과 달리 빛을 모으는 큰 렌즈가 없어요. 대신 둥근 겉면에 아주 작은 네모 칸이 빼곡해요. 가까운 종인 미국바닷가재의 눈 하나에는 칸이 14,000개쯤 있다고 어림해요.',
      photo: {
        src: 'assets/img/lobster-eye-head.jpg', size: [1280, 854],
        alt: '어두운 물속 유럽바닷가재의 머리. 점무늬 등딱지 앞쪽에 까맣고 둥근 눈이 있고, 그 옆으로 붉은 더듬이들이 뻗어 있어요',
        caption: '덴마크 바다에서 찍은 유럽바닷가재(Homarus gammarus)예요.',
        credit: 'Klaus Kevin Kristensen',
        license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Homarus_gammarus_168550328.jpg',
        want: '바닷가재의 눈'
      }
    },
    zoom: [
      {
        label: '현미경으로', scale: '자루 끝에 달린 눈 하나',
        text: '바닷가재의 친척인 새우의 눈이에요. 같은 방법으로 빛을 모아요. 투명한 가장자리에 가는 줄이 가로세로로 얽혀 그물처럼 촘촘해요. 이 줄들은 대롱과 대롱의 경계로 보여요.',
        photo: {
          src: 'assets/img/lobster-eye-prawn.jpg', size: [960, 720],
          alt: '자루 끝에 달린 새우의 둥근 눈. 투명한 노란 테두리에 가는 줄이 촘촘하고, 안쪽은 짙은 갈색에 검푸른 얼룩이 있어요. 자루에는 별 모양 붉은 점이 흩어져 있어요',
          caption: '새우(Palaemon adspersus)의 눈이에요. 자루의 별 모양 점은 색소 세포예요. 검푸른 얼룩은 어두운 곳이 사진에 푸르게 나온 것으로 보여요.',
          credit: 'Ar rouz (일부)',
          license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palaemon-adspersus-oeil-statocyste-DSCN7208.JPG',
          want: '새우의 눈 전체'
        }
      },
      {
        label: '전자현미경으로', scale: '한 칸 너비 약 12 µm',
        text: '다른 새우의 눈 겉면이에요. 칸이 바둑판처럼 네모나요. 칸 하나는 머리카락 굵기의 6분의 1쯤이에요. 작은 칸이 모인 이런 눈을 [[겹눈]]이라고 해요. 다른 방식의 겹눈은 칸이 대개 육각형이에요. 이렇게 가지런한 네모 칸은 동물 가운데 아주 드물어요.',
        photo: {
          src: 'assets/img/lobster-eye-facets.jpg', size: [750, 562],
          alt: '흑백 전자현미경 사진. 도드라진 줄이 새우 눈의 겉면을 네모난 칸으로 나누고, 오른쪽 아래에 흰 눈금 막대가 있어요',
          caption: '작은 새우(Cuapetes americanus)의 눈이에요.',
          credit: 'Dobson, De Grave, Johnson (2014), PLOS ONE 그림 1 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0099505',
          want: '네모 칸이 또렷한 새우 눈'
        }
      },
      {
        label: '얇게 잘라', scale: '한 칸 너비 약 18 µm',
        text: '흰다리새우의 눈을 얇게 잘라 물들였어요. 속의 대롱도 네모나요. 검은 줄은 대롱 사이에 낀 색소예요. 거울은 이 사진에서 보이지 않아요. 가재와 민물새우를 살핀 연구를 보면, 아주 작은 판 모양의 결정이 대롱 둘레에 서너 겹 쌓여 거울 노릇을 해요. 결정은 분자가 줄을 맞춰 단단하게 굳은 조각이에요.',
        photo: {
          src: 'assets/img/lobster-eye-section.jpg', size: [780, 585],
          alt: '새우 눈을 얇게 잘라 물들인 현미경 사진. 살구색 네모들이 바둑판처럼 줄지어 있고, 사이에 검은 줄이 끼어 있어요',
          caption: '흰다리새우(Litopenaeus vannamei)의 눈이에요. 살구색 네모 하나가 대롱 하나예요.',
          credit: 'Hague, Rimmer, James (2025), PLOS ONE 그림 3 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0317706',
          want: '네모난 대롱의 단면'
        }
      }
    ],
    how: {
      diagram: 'lobstereye',
      steps: [
        '칸마다 네모난 대롱이 눈 안쪽으로 뻗어 있어요. 대롱 벽은 빛을 튕기는 거울이에요. 칸 겉에도 렌즈가 있지만 빛을 조금만 꺾어서, 빛을 모으는 일은 주로 벽이 맡아요.',
        '한쪽에서 온 빛은 여러 대롱에 나뉘어 들어가요. 대롱마다 기울기가 조금씩 달라서, 벽에서 튕긴 빛이 같은 점 쪽으로 모여요. 어두운 곳에서는 약한 빛도 이렇게 보태져 밝아져요. 밝은 곳에서는 검은 색소가 움직여 대롱 사이를 가려요.',
        '대롱이 네모인 데에는 까닭이 있어요. 이웃한 두 벽은 직각으로 만나요. 그래서 두 벽에서 한 번씩 튕긴 빛은 옆으로 가던 방향만 뒤집히고, 안으로는 계속 들어가요. 한 점에 모이는 것은 이 빛뿐이에요. 한 벽에서만 튕긴 빛은 점 대신 줄을 그리고, 나머지는 그냥 지나가요.',
        '다른 쪽에서 온 빛은 다른 점에 모여요. 이 점들을 이으면 둥근 면이 되고, 거기에 빛을 느끼는 세포가 있어요. 바닷가재의 눈은 180도를 조금 넘게 본다고 해요.',
        '엑스선은 렌즈로 모으기 어려워요. 거울에 똑바로 부딪쳐도 튕기지 않고 속으로 파고들어요. 하지만 아주 매끈한 벽을 스치듯 만나면 튕겨요. 그래서 벽으로 빛을 모으는 이 눈이 하늘을 넓게 보는 엑스선 망원경의 본보기가 됐어요.'
      ]
    },
    principle: '안쪽 벽이 거울인 네모난 대롱을 둥글게 늘어놓으면, 렌즈 없이도 넓은 곳에서 오는 빛을 튕겨 모을 수 있다.',
    human: [
      {
        name: '네모 구멍을 뚫은 유리판',
        text: '1979년 미국 애리조나 대학교의 로저 에인절(Roger Angel)이 새우와 바닷가재의 눈을 본뜬 엑스선 망원경을 제안했어요. 그는 현미경 받침유리로 네모 대롱 하나를 만들고, 조금씩 옮겨 가며 불빛이 한 점에 모이는 모습을 사진으로 보여 줬어요. 엑스선 대신 불빛으로 한 시험이에요. 지금은 네모 구멍을 빼곡히 뚫은 유리판을 둥글게 휘고, 이리듐이라는 금속을 입혀 써요.',
        photo: {
          src: 'assets/img/lobster-eye-glass-plate.jpg', size: [1280, 960],
          alt: '현미경으로 본 유리판. 밝은 유리 벽이 바둑판처럼 얽혀 있고, 그 사이로 검고 네모난 구멍이 가지런히 줄지어 있어요',
          caption: '현미경으로 본 유리판이에요. 검은 네모가 너비 40 µm의 구멍이에요. 가까이 보기의 새우 눈과 견주어 보세요.',
          credit: 'Feldman 외 8명 (2026), arXiv 2605.10263 그림 1 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.48550/arXiv.2605.10263',
          want: '네모 구멍이 뚫린 유리판'
        }
      },
      {
        name: '하늘을 넓게 살피는 아인슈타인 프로브',
        text: '중국과학원이 유럽우주국(ESA) 등과 힘을 모아 2024년 1월에 올려 보낸 위성이에요. 유럽우주국은 이 위성의 넓게 보는 엑스선 망원경이 바닷가재의 눈에서 배운 것이라고 소개해요. 네모 구멍이 빼곡한 유리판 432장으로 하늘의 11분의 1쯤을 한꺼번에 봐요. 갑자기 나타났다가 사라지는 엑스선을 2026년 1월까지 180번 넘게 찾았다고 해요. 다만 흐릿하게 보여서, 자세히 볼 때는 함께 실은 다른 망원경을 그쪽으로 돌려요. 그 망원경은 좁게 보지만 또렷해요.',
        photo: {
          src: 'assets/img/lobster-eye-leia.jpg', size: [986, 651],
          alt: '실험실에 놓인 엑스선 망원경의 앞모습. 네모난 틀 안에 유리판 서른여섯 장이 볼록하게 솟아 있어요',
          caption: '2022년에 먼저 올려 보낸 시험용 망원경 레이아(LEIA)예요. 유리판 36장을 이어 붙인 앞면이 눈처럼 볼록해요.',
          credit: 'Zhang 외 77명 (2022), ApJ Letters 그림 1 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:LEIA_instrument.jpg',
          want: '유리판을 이어 붙인 앞면'
        }
      },
      {
        name: '달에 내린 엑스선 카메라 렉시(LEXI)',
        text: '미국 항공우주국(NASA)과 보스턴 대학교, 존스홉킨스 대학교의 과학자들이 만들었어요. 이 눈을 본뜬 유리판 아홉 장으로 엑스선을 모아요. 2025년 3월 2일 달에 내려, 두 주쯤 이어지는 달의 낮 동안 일했어요. 태양에서 날아온 아주 작은 알갱이가 지구 둘레의 옅은 공기와 부딪히면 희미한 엑스선이 나와요. 렉시는 이 빛을 찍어, 지구의 자석 같은 힘(자기장)이 그 알갱이를 어디에서 막아 내는지 살폈어요. 찍은 자료를 다룬 글은 2026년 12월까지 학회의 짧은 요약만 찾았어요.',
        photo: {
          src: 'assets/img/lobster-eye-lexi.jpg', size: [782, 744],
          alt: '파란 탁자 위 은색 상자 모양 카메라의 사진 세 장. 문을 닫은 모습, 문을 연 모습, 검은 유리판 아홉 장을 볼록하게 붙인 부품이에요',
          caption: '달에 가기 전의 렉시예요. (c)가 유리판 아홉 장을 붙인 부분이에요.',
          credit: 'Walsh 외 25명 (2024), Space Science Reviews 그림 5',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1007/s11214-024-01063-4',
          want: '달에 간 엑스선 카메라'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '거울 벽을 가진 대롱의 모양과 놓인 방향으로 빛을 모아요. 다만 지금의 유리판으로 본 모습은 흐릿해요.' },
        { id: 'limits', note: '빛이 모자란 물속에서, 이 눈은 수많은 칸의 빛을 한 점에 겹쳐요. 하지만 어둠에 맞춘 눈은 밝은 빛에 약해요. 깊은 바다에 살던 노르웨이바닷가재(Nephrops norvegicus)는 햇빛만으로도 눈이 멀 수 있어요.' }
      ],
      ethos: '망원경이 빌린 것은 대롱의 모양과 놓는 방법뿐이에요. 새우와 가재는 몸속에서 작은 결정을 쌓아 거울을 만들어요. 사람은 유리를 약품으로 녹여 구멍을 내고 귀한 금속을 입혀요. 거울을 짓는 방법은 아직 배울 것이 남아 있어요.'
    },
    papers: ['lobster-mirror-crystals', 'lobster-eye-xray', 'lexi-telescope'],
    sourcesNote: '이 페이지에서 네모 칸이 드물다는 말은 게이튼(Gaten)의 1998년 논문, 칸 수와 움직이는 색소는 헤릭(Herrick)의 1911년 글, 밝은 빛에 약하다는 말은 세 번째 확대 사진이 실린 논문, 포크트의 발견은 그의 1975년 논문 요약을 따랐어요. 엑스선이 튕기는 까닭은 미국 항공우주국(NASA)과 찬드라 망원경의 누리집, 유리판은 그 사진이 실린 논문, 아인슈타인 프로브는 유럽우주국 누리집과 위안웨이민(Yuan) 외 3명의 2022년 글과 연구 팀의 2026년 1월 소식지, 렉시는 NASA의 2026년 9월 글로 확인했어요. 두 거울 실험은 미국 과학관 익스플로라토리움(Exploratorium)의 글을 참고했어요.',
    people: [],
    outside: {
      title: '직각으로 세운 두 거울 속 얼굴 찾기',
      steps: [
        '테두리가 없고 휘지 않는, 손바닥만 한 네모난 플라스틱 거울 두 장을 준비해요. 유리 거울은 깨지면 다칠 수 있으니 쓰지 않아요. 햇빛이 곧장 들지 않는 방에서 해요.',
        '두 거울의 긴 변을 맞대고 뒤쪽을 테이프로 붙여요. 펼친 책처럼 탁자에 세우고, 공책 모서리에 맞춰 직각으로 벌려요.',
        '몸을 낮춰 눈높이를 거울에 맞춰요. 맞닿은 줄을 똑바로 바라보며 얼굴을 찾아요. 얼굴이 홀쭉하거나 넓적하면 각도를 조금씩 고쳐요. 한쪽 눈을 감아 보세요. 감은 눈이 거울에서는 어느 쪽에 보이나요?',
        '직각이 흐트러지지 않게 공책을 댄 채로, 맞닿은 줄을 가운데 삼아 거울과 공책을 함께 조금씩 돌려 봐요. 얼굴도 따라 움직이나요?'
      ],
      tip: [
        '오른쪽 눈을 감으면, 보통 거울에서는 감은 눈이 내 오른쪽에 보이고 직각 거울에서는 내 왼쪽에 보여요. 위에서 보면, 두 거울에서 한 번씩 튕긴 빛은 온 쪽으로 되돌아가요. 그래서 보통 거울과 달리, 조금 돌려도 얼굴이 그대로 있어요.',
        '네모난 대롱의 이웃한 두 벽도 이렇게 직각으로 만나요. 설명 그림의 ‘입구에서 본 대롱 하나’가 이 두 거울을 위에서 본 모습이에요. 대롱에서는 빛이 안쪽으로도 나아가서, 되돌아 나가지 않고 눈 속으로 들어가요.'
      ]
    },
    think: '넓게 보지만 흐릿한 눈과, 좁게 보지만 또렷한 눈이 있어요. 저마다 어떤 일에 쓸모 있을까요?'
  },
  /* ------------------------------------------------------------ 민들레 */
  {
    id: 'dandelion',
    status: 'ready',
    organism: '민들레',
    sciName: 'Taraxacum',
    group: '식물',
    functions: ['fly'],
    way: { fly: '씨앗이 빈틈투성이 털 낙하산으로 공기를 막아, 아주 천천히 내려와요' },
    kin: [
      { id: 'burdock', why: '같은 국화과인데, 지나가는 동물의 털에 갈고리로 걸려요' },
      { id: 'pinecone', why: '마르면 벌어지고, 젖으면 다시 닫혀요' }
    ],
    level: 'form',
    question: '민들레 씨앗은 빈틈투성이 낙하산으로 어떻게 천천히 내려올까?',
    teaser: '씨앗의 털 낙하산은 92%가 빈틈인데도, 공기가 잘 빠져나가지 못해 천천히 내려와요.',
    summary: {
      problem: '씨앗이 모두 어미 민들레 곁에 떨어지면, 좁은 땅에서 서로 자리를 다퉈요. 바람을 타고 멀리 가려면 천천히 내려와야 하는데, 낙하산이 무거우면 소용없어요.',
      strategy: '가는 털 100가닥쯤을 성기게 펼쳐요. 92%가 빈틈이지만, 이렇게 가는 털 사이로는 공기가 잘 빠져나가지 못해요. 그래서 1초에 30~50 cm씩 천천히 내려와요.',
      human: '바람에 흩어지는 전지 없는 센서(연구), 씨앗을 실어 나르는 작은 낙하산(시제품), 빛으로 움직이는 인공 씨앗(연구)'
    },
    note: '노래에도 나오는 ‘민들레 홀씨’는 사실 홀씨가 아니라 씨앗이에요. 홀씨는 고사리나 버섯이 퍼뜨리는 가루 같은 [[포자]]를 말해요. 민들레는 꽃을 피우고 씨앗을 맺어요. 더 꼼꼼히 말하면, 씨앗을 하나씩 품은 작고 마른 열매가 날아가요. 이 페이지에서는 쉽게 ‘씨앗’이라고 불러요.',
    noteMore: '씨앗은 얼마나 멀리 갈까요? 100 km를 난다는 이야기도 있는데, 근거로 드는 글은 100년도 더 전의 것이에요. 1919년에 나온 책은 털이 달린 국화과 열매가 가끔 160 km 넘게 난다고 적었어요. 하지만 보기로 든 두 화산섬은 씨앗이 떠나온 땅에서 6 km와 18 km쯤 떨어져 있었어요. 160 km는 민들레 씨앗을 따라가며 잰 값도 아니에요. 2022년에 발표한 컴퓨터 계산에서는 씨앗의 절반쯤이 5 m 안에 내려앉았어요. 훨씬 멀리 가는 씨앗도 있지만, 끝까지 따라가 재기는 어려워요.',
    observe: {
      text: '민들레꽃이 지고 나면 하얗고 둥근 솜뭉치가 남아요. 낙하산을 하나씩 단 씨앗들이 모인 거예요. 바람을 탄 씨앗은 뚝 떨어지지 않고 둥실 떠가요. 그런데 낙하산을 자세히 보면 천이 아니라 가는 털이에요. 털과 털 사이로 뒤가 훤히 비쳐요.',
      photo: {
        src: 'assets/img/dandelion-seeds-leaving.jpg',
        size: [1280, 850],
        alt: '초록 배경 앞에 씨앗이 반쯤 떠난 하얀 민들레 솜뭉치가 있고, 떨어져 나온 씨앗들이 왼쪽으로 떠가는 모습',
        caption: '씨앗이 떠나는 민들레예요. 떠가는 씨앗마다 하얀 털이 펼쳐져 있어요. 2011년 3월 미국 캘리포니아주에서 찍었고, 어느 종인지는 사진 기록에 적혀 있지 않아요.',
        credit: 'John Liu', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blown_dandelions,_green_background.jpg',
        want: '씨앗이 떠나는 민들레 솜뭉치'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '낙하산 너비 약 14 mm',
        text: '맨 아래 갈색 알갱이 속에 씨앗이 들어 있어요. 그 위로 가는 자루가 뻗고, 자루 끝에 하얀 털이 둥글게 펼쳐져요. 꽃받침이 변한 이 털을 ‘갓털’이라고 해요. 갓털까지 단 씨앗 1,000개를 모아도 1 g이 안 돼요.',
        photo: {
          src: 'assets/img/dandelion-seed-on-grass.jpg',
          size: [1280, 1280],
          alt: '하얀 갓털이 풀잎에 걸려 매달린 민들레 씨앗 하나. 길고 가는 자루 끝에 갈색 알갱이가 달려 있어요',
          caption: '풀잎에 걸린 서양민들레 씨앗이에요. 2023년 5월 폴란드 브로츠와프에서 찍었어요.',
          credit: 'hedera.baltica', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dandelion_seed_(52913751919).jpg',
          want: '갓털과 자루, 갈색 열매가 모두 보이는 민들레 씨앗 하나'
        }
      },
      {
        label: '연기와 빛으로',
        scale: '흰 막대가 2 mm',
        text: '공기의 움직임은 눈에 보이지 않아요. 그래서 연구 팀은 씨앗을 붙잡아 두고, 아래에서 연기를 흘려 올렸어요. 그리고 얇게 편 빛을 비추며 카메라 셔터를 오래 열어 찍었어요. 가는 줄은 연기가 지나간 길이에요. 아래쪽에 부챗살처럼 펼쳐진 것이 갓털이에요. 그 위에는 공기가 도넛 모양으로 도는 고리가 떠 있어요. 도넛을 세로로 자르면 잘린 자리가 둘이듯이, 소용돌이도 둘로 보여요.',
        photo: {
          src: 'assets/img/dandelion-air-ring.jpg',
          size: [868, 1082],
          alt: '아래쪽에 하얗게 빛나는 갓털이 부챗살처럼 펼쳐져 있고, 그 위에 공기가 한 쌍의 소용돌이를 그리며 도는 흑백 사진',
          caption: '아래에서 위로 바람이 부는 [[풍동]]에서 찍은 서양민들레 씨앗이에요. 고리가 잘 보이도록 연구진이 밝기를 고쳤어요. ‘dry’는 ‘마른’이라는 뜻이에요.',
          credit: 'Seale 외 11명 (2022), eLife 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.7554/eLife.81962',
          want: '진짜 민들레 씨앗 위에 뜬 공기 고리'
        }
      },
      {
        label: '전자현미경으로',
        scale: '털 굵기 약 0.016 mm',
        text: '갓털을 [[주사전자현미경]]으로 보면, 털마다 짧은 가시가 비스듬히 돋아 있어요. 털 한 가닥의 굵기는 머리카락의 4분의 1도 안 돼요. 털이 이렇게 가늘어서, 빈틈투성이인데도 낙하산이 돼요.',
        photo: {
          src: 'assets/img/dandelion-pappus-sem.jpg',
          size: [1280, 797],
          alt: '짧은 가시가 비스듬히 돋은 가는 털 여러 가닥을 찍은 흑백 전자현미경 사진',
          caption: '민들레 갓털을 550배로 키운 전자현미경 사진이에요.',
          credit: 'JoCaiy', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dandelion_pappus.jpg',
          want: '민들레 갓털의 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'dandelion',
      steps: [
        '갓털은 한곳에서 사방으로 펼쳐진 털 100가닥쯤으로 이루어져요. 한 가닥의 굵기는 0.016 mm예요. 위에서 보면 92%가 빈틈이에요. 갓털은 우산처럼 아래로 처지지 않고, 얕은 그릇처럼 가장자리가 위를 향해요.',
        '공기에도 끈끈한 성질([[점성]])이 있어요. 우리는 거의 느끼지 못하지만, 아주 가는 털에는 공기가 물엿이나 마찬가지예요. 털이 곁의 공기를 붙잡아 느리게 하니, 털과 털 사이가 느린 공기로 채워져요. 그래서 공기는 조금씩만 빠져나가고, 나머지는 둘레로 돌아가요. 포크로 뜬 물엿이 포크 살 사이에 걸려 있는 것과 비슷해요.',
        '털 사이로 빠져나온 공기와 둘레로 비켜 온 공기는 갓털 위에서 만나, 도넛 모양으로 돌며 고리를 이뤄요. 이 공기 고리는 갓털에 닿지 않은 채 줄곧 따라와요. 영국 에든버러 대학교 연구 팀이 찾아내 2018년에 발표했어요. 고리가 엔진처럼 씨앗을 밀어 올리는 것은 아니에요. 갓털이 공기를 막으면 그 위쪽의 공기 압력이 낮아져서, 씨앗이 천천히 내려와요. 고리도 바로 그 자리에 생겨요.',
        '연구 팀은 같은 무게를 달고 같은 빠르기로 떨어지는, 구멍 없는 원반의 크기도 계산했어요. 갓털의 너비는 13.8 mm인데, 구멍 없는 원반은 8.6 mm면 돼요. 하지만 넓이를 계산해 보면, 털이 실제로 덮은 곳은 그 원반의 4분의 1도 안 돼요. 빈틈이 있어서 더 천천히 내려오는 것은 아니에요. 재료를 훨씬 적게 쓰고도 똑같이 천천히 내려오는 거예요.',
        '비나 안개에 젖으면 털이 위로 모여 붓처럼 오므라들어요. 그러면 씨앗이 두세 배 빨리 내려오고, 솜뭉치에서 잘 떨어지지도 않아요. 마르면 다시 펼쳐져요. 공기가 축축하기만 해서는 조금밖에 오므라들지 않아요.'
      ]
    },
    principle: '작고 가벼운 것은, 아주 가는 털을 성기게 펼치기만 해도 공기가 잘 빠져나가지 못해, 적은 재료로 천천히 내려올 수 있다.',
    human: [
      {
        name: '바람에 흩어지는 전지 없는 센서',
        text: '온도와 습도를 재어 알리는 작은 장치예요. 2022년에 미국 워싱턴 대학교 연구 팀이 민들레 씨앗에서 실마리를 얻어 발표했어요. 전지 대신, 햇빛으로 전기를 만들어 써요. 그런데 씨앗보다 30배 넘게 무거워서, 갓털을 닮은 모양은 너무 빨리 떨어졌어요. 구멍 없는 원반은 가장 천천히 내려왔지만, 펄럭이다가 절반쯤은 똑바로 내려앉지 못했어요. 그러면 햇빛을 잘 받을 수 없어요. 구멍을 알맞게 낸 원반은 90~100%가 똑바로 내려앉았어요. 드론으로 22 m 위에서 떨어뜨린 것은 35~56 m쯤 날아갔고, 한 번은 센 바람을 만나 100 m를 갔어요. 이때는 전자 부품 대신 같은 무게의 추를 달았어요. 아직 연구 단계이고, 파는 제품은 2026년 12월까지 찾지 못했어요.'
      },
      {
        name: '씨앗을 실어 나르는 작은 낙하산',
        text: '이탈리아 기술연구소(IIT)의 바르바라 마촐라이(Barbara Mazzolai) 연구 팀이 2024년에 발표한 시제품이에요. 본보기는 쇠채아재비 무리의 풀(Tragopogon pratensis)이에요. 민들레의 친척으로, 갓털이 훨씬 커요. 흙에서 썩는다고 알려진 재료를 3D 프린터로 얇게 찍어 너비 4 cm쯤 되는 낙하산을 만들었어요. 겨자씨를 하나씩 붙인 다섯 개를 실험실 안 1 m 높이에서 떨어뜨리고 비처럼 물을 주자, 사흘 뒤 다섯 알 모두 싹이 텄어요. 넓은 땅에 뿌려 본 기록은 찾지 못했어요.',
        photo: {
          src: 'assets/img/dandelion-flier-sprouts.jpg',
          size: [852, 720],
          alt: '검은 상자 속 짙은 갈색 흙에 꽂힌 작은 낙하산 다섯 개. 가는 막대 끝에 작은 하얀 원판과 투명한 그물이 달렸고, 막대마다 곁에 잎이 두 장인 새싹이 돋아 있어요',
          caption: '흙에 내려앉은 낙하산 다섯 개예요. 엿새째 무렵의 모습이고, 하나마다 곁에 겨자 싹이 돋았어요. 논문에 딸린 영상의 한 장면이에요.',
          credit: 'Mariani 외 5명 (2024), Small 보충 영상 3의 한 장면 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/smll.202403582',
          want: '흙에 내려앉은 작은 낙하산과 그 곁에서 튼 싹'
        }
      },
      {
        name: '빛으로 움직이는 인공 씨앗',
        text: '핀란드 탐페레 대학교 연구 팀은 민들레 씨앗을 본떠, 빛을 받으면 휘는 얇은 막에 가는 섬유 54가닥을 붙였어요. 빛을 비추면 섬유가 오므라들고, 끄면 다시 펼쳐져 바람을 타고 떠올라요. 2022년 12월에 온라인으로 발표했어요. 2026년에는 영국 에든버러 대학교와 함께, 빛을 비춰 옆으로도 움직이는 인공 씨앗을 발표했어요. 아직 실험실의 고른 바람 속에서만 시험한 연구예요. 바깥의 고르지 않은 바람에서 조종하려면 연구가 더 필요하다고 해요.',
        photo: {
          src: 'assets/img/dandelion-real-artificial-ring.jpg',
          size: [1096, 704],
          alt: '초록빛 속의 진짜 민들레 씨앗(왼쪽)과 인공 씨앗(오른쪽). 둘 다 위쪽에 길쭉한 소용돌이 한 쌍이 보여요',
          caption: '왼쪽은 진짜 민들레 씨앗, 오른쪽은 탐페레 대학교의 인공 씨앗이에요. 물안개와 얇게 편 초록빛으로 위쪽의 공기 고리를 보이게 했어요. 연구진이 적은 영어는 ‘공기가 멈추는 자리’라는 뜻이고, 흰 막대는 5 mm예요.',
          credit: 'Yang 외 4명 (2022), Advanced Science 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202206752',
          want: '진짜 씨앗과 인공 씨앗 위의 공기 고리를 나란히 찍은 사진'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '재료를 더 쓰지 않고, 가는 털을 알맞게 벌려 공기를 막아요. 다만 작고 가벼운 것에 맞는 모양이에요. 씨앗보다 30배 넘게 무거운 센서는 너비를 갓털의 두 배로 늘리고 빈틈도 줄여야 했어요.' },
        { id: 'limits', note: '재료가 적다는 한계 안에서 거의 빈틈뿐인 낙하산을 펼쳐요. 대신 바람이 실어다 주는 대로 갈 뿐, 내려앉을 곳을 고르지 못해요.' },
        { id: 'recycle', note: '사람이 만든 것은 아직 이 원칙에 다 미치지 못해요. 워싱턴 대학교 연구진은 센서의 전자 부품이 썩지 않는다고 스스로 밝혔어요. 이탈리아 낙하산의 재료는 축축한 흙에서 썩는다고 알려졌지만, 물속에서는 일 년 동안 무게가 5~10%만 줄었다는 다른 연구도 있어요.' }
      ],
      ethos: '바람에 날려 보낸 것은 다시 모으기 어려워요. 민들레 씨앗은 알맞은 곳에 내려앉으면 싹을 틔워 새 민들레가 돼요. 사람이 만드는 것도 천천히 내려오는 모양만이 아니라, 내려앉은 뒤에 무엇이 될지까지 처음부터 생각해야 해요.'
    },
    papers: ['dandelion-air-ring', 'dandelion-wet-pappus', 'dandelion-sensor'],
    sourcesNote: '이 페이지에 나온 갓털의 크기와 빈틈은 2018년 논문에서 서양민들레로 잰 값이에요. 멀리 난다는 이야기는 이 논문의 참고 문헌을 따라가, 제임스 스몰(James Small)의 1919년 책 『The Origin and Development of the Compositae』에서 봤어요. ‘홀씨’와 ‘갓털’의 뜻은 표준국어대사전에서, 서양민들레가 흔하다는 이야기는 국립수목원의 ‘이달의 야생화’ 글(2016)에서 봤어요. 이탈리아 낙하산과 그 재료 이야기는 학술지 「Small」의 2024년 논문에서, 빛으로 움직이는 인공 씨앗 이야기는 「Advanced Science」의 2022년 논문과 「Science Advances」의 2026년 논문에서 봤어요. 씨앗이 내려오는 빠르기는 이 논문들의 값도 함께 봤어요.',
    people: ['cayley', 'mazzolai'],
    outside: {
      title: '솜으로 씨앗 낙하산 만들기',
      steps: [
        '난로나 촛불이 없는 방에서 창문을 닫고, 선풍기와 에어컨, 온풍기를 꺼요. 탈지면처럼 손으로 잘 뜯기는 솜을 탁구공만큼 준비해, 반으로 갈라 두 쪽의 양을 똑같이 맞춰요. 쌀도 두 톨 준비해요.',
        '한쪽 솜은 손바닥 사이에서 꼭꼭 굴려 작은 공으로 만들어요. 다른 쪽은 사방으로 살살 잡아당겨, 밥그릇만큼 넓어지고 건너편이 비쳐 보일 때까지 펴요.',
        '바닥에 서서 두 솜을 한 손에 하나씩 손끝으로 살짝 집고, 팔을 높이 들어 한꺼번에 놓아요. 솜의 양은 똑같은데도, 공은 1초도 안 되어 바닥에 닿고 편 솜은 훨씬 오래 떠 있어요. 편 솜도 빈틈투성이지만, 공기가 잘 빠져나가지 못하거든요.',
        '이번에는 편 솜 한가운데에 쌀 한 톨을 끼우고, 다른 쌀 한 톨과 함께 놓아요. 솜 없는 쌀은 금세 떨어지고, 솜에 실린 쌀은 천천히 내려와요. 갓털도 이렇게 씨앗을 태우고 가는데, 이 솜보다 훨씬 성겨요.'
      ],
      tip: [
        '봄이나 가을의 덥지 않고 마른 날, 어른과 함께 공원 산책길을 걸으며 길옆에서 민들레 솜뭉치를 찾아봐요. 비가 그친 뒤에 다시 찾아보면, 갓털이 붓처럼 오므라든 솜뭉치를 만날 수 있어요.',
        '우리 주변에서 흔히 보는 노란 민들레는 대부분 서양민들레예요. 갓털을 재고 공기 고리를 찾아낸 연구도 서양민들레로 했어요.'
      ],
      guides: [
        { title: '전기난로 화재 예방(행정안전부, 정책브리핑)', url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148936776' }
      ]
    },
    think: '바람에 실어 보내면 어디에 내려앉을지 알 수 없어요. 그래도 괜찮은 물건과, 그러면 안 되는 물건에는 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 공작갯가재 */
  {
    id: 'mantis-shrimp',
    status: 'ready',
    organism: '공작갯가재',
    sciName: 'Odontodactylus scyllarus',
    group: '바다 생물',
    functions: ['tough'],
    way: { tough: '주먹 속에 얇은 섬유층을 조금씩 돌려 쌓아, 금이 곧게 뻗지 못해요' },
    kin: [
      { id: 'lobster-eye', why: '같은 갑각류인데, 눈 속의 작은 거울들로 빛을 모아요' },
      { id: 'kangaroo', why: '늘어난 힘줄에 에너지를 담았다가 뛰어오를 때 돌려받아요' }
    ],
    level: 'form',
    question: '공작갯가재의 주먹은 금이 가도 왜 쉽게 쪼개지지 않을까?',
    teaser: '주먹 속에 얇은 섬유층이 방향을 조금씩 돌려 가며 쌓여 있어서, 금이 빙 돌다 멈춰요.',
    summary: {
      problem: '공작갯가재는 단단한 고둥을 때려서 깨 먹어요. 때리는 곳은 주먹처럼 뭉툭한 앞다리 마디예요. 세게 때리면 이 주먹도 똑같이 센 충격을 받아요.',
      strategy: '주먹의 겉은 아주 단단해요. 그 아래에는 가는 섬유가 나란히 누운 얇은 층이, 방향을 조금씩 돌려 가며 쌓여 있어요. 금은 섬유를 따라 빙 돌다 멈춰요. 닳은 주먹은 허물을 벗을 때 새것으로 바뀌어요.',
      human: '층을 돌려 쌓은 하키 채의 날(2023년에 제품으로 나옴), 물결 모양으로 돌려 쌓은 모르타르(모래 섞은 시멘트) 층(연구), 갯가재 크기의 때리는 로봇(연구)'
    },
    note: '“총알만큼 빠른 주먹”이라는 말이 널리 퍼졌어요. 하지만 공작갯가재의 주먹은 빠를 때도 1초에 23 m쯤 나아가요. 작은 소총의 총알은 대개 1초에 300 m 넘게 날아가니, 열 배 넘게 빨라요. 학자들이 총알에 견주는 것은 빠르기가 아니라, 멈춰 있다가 얼마나 갑자기 빨라지느냐예요.',
    noteMore: '공작갯가재를 공작사마귀새우라고도 해요. 하지만 새우가 아니라 갯가재 무리예요. 이 무리에는 주먹으로 때리는 종도 있고, 창처럼 뾰족한 앞다리로 찌르는 종도 있어요. 우리가 흔히 먹는 갯가재(Oratosquilla oratoria)는 앞다리가 찌르는 모양이라, 이런 주먹이 없어요.',
    observe: {
      text: '공작갯가재는 인도양과 태평양의 따뜻한 산호초 둘레에 살아요. 사진 속 공작갯가재는 몸이 초록빛이고 다리가 붉어서, 온몸이 알록달록해요. 꼬리에는 파란 테를 두른 검은 무늬가 있고, 커다란 두 눈은 자루 끝에 달려 있어요. 때리는 앞다리는 머리 아래에 접어 두었어요. 그래서 그 끝의 둥근 주먹은 이 사진에서 잘 보이지 않아요.',
      photo: {
        src: 'assets/img/mantis-shrimp-lembeh.jpg', size: [1134, 852],
        alt: '울퉁불퉁한 붉은빛 바닥 위에 선 공작갯가재의 옆모습. 초록빛 몸에 마디가 있고 다리는 붉어요. 머리 위로 두 눈이 솟아 있고, 꼬리에는 파란 테를 두른 검은 무늬가 있어요',
        caption: '2011년 인도네시아 렘베 해협에서 찍은 공작갯가재예요. 둥근 주먹은 ‘가까이 보기’의 첫 사진에서 잘 보여요.',
        credit: 'Lakshmi Sawitri',
        license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lembeh50_6-12-11_-_52_ready_to_strike_(6569450893).jpg',
        want: '몸 전체가 보이는 공작갯가재'
      }
    },
    zoom: [
      {
        label: '맨눈으로', scale: '몸길이 9~16 cm(연구에 쓴 것)',
        text: '얼굴 아래에 붉은 주먹 두 개가 권투 장갑처럼 매달려 있어요. 때리는 쪽은 둥글고 빛깔이 옅어요. 공작갯가재는 고둥을 단단한 바닥이나 바위에 잘 놓은 다음, 이 둥근 쪽으로 때려요.',
        photo: {
          src: 'assets/img/mantis-shrimp-clubs.jpg', size: [1280, 966],
          alt: '바위틈에서 앞을 보는 공작갯가재. 보랏빛 큰 눈 두 개 아래로, 끝이 둥글고 분홍빛인 붉은 앞다리 두 개가 매달려 있어요',
          caption: '2008년 태국 앞 안다만해에서 찍은 공작갯가재예요. 앞 사진과 달리 몸이 주황빛 도는 갈색이에요. 같은 종이라도 몸빛은 저마다 달라요.',
          credit: 'Silke Baron',
          license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:OdontodactylusScyllarus.jpg',
          want: '두 주먹이 보이는 앞모습'
        }
      },
      {
        label: '현미경으로', scale: '주먹 벽 두께 약 2 mm',
        text: '주먹을 잘라 현미경으로 본 모습이에요. 위쪽이 때리는 면이에요. 단단한 바깥층 아래에는 얇은 줄이 나이테처럼 겹겹이 이어져요. 섬유층을 조금씩 돌려 쌓을 때 생기는 무늬예요. 맨 아래 가운데 빈 곳은 살아 있을 때 속살과 피가 차 있던 자리예요.',
        photo: {
          src: 'assets/img/mantis-shrimp-club-cut.jpg', size: [844, 604],
          alt: '둥근 지붕처럼 생긴 주먹의 자른 면. 갈색 테두리 안쪽의 푸른 회색 부분에 얇은 줄이 활처럼 겹겹이 이어지고, 맨 아래 가운데가 비어 있어요',
          caption: '공작갯가재의 주먹이에요. 연구 팀이 적은 영어는 위부터 때리는 면(Impact surface), 단단한 바깥층(Impact region), 돌려 쌓은 층(Periodic region), 옆을 감싼 층(Striated region)이라는 뜻이에요.',
          credit: 'Dong 외 10명 (2022), Journal of Synchrotron Radiation 그림 1 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1107/S1600577522001217',
          want: '주먹을 자른 면'
        }
      },
      {
        label: '전자현미경으로', scale: '흰 막대가 0.3 mm',
        text: '갯가재 주먹의 벽을 더 크게 본 모습이에요. 노란 점선 아래로 비슷한 띠가 층층이 되풀이돼요. 띠 하나에는 섬유층이 수십 겹 들어 있어요. 섬유가 누운 방향이 한 겹마다 조금씩 돌아서, 띠 하나를 지나면 반 바퀴를 돌아요.',
        photo: {
          src: 'assets/img/mantis-shrimp-layers-sem.jpg', size: [1202, 804],
          alt: '흑백 전자현미경 사진. 노란 점선 위쪽은 촘촘하고, 아래쪽은 거친 섬유 띠가 기왓장처럼 층층이 되풀이돼요',
          caption: '점선 위가 단단한 바깥층, 아래가 돌려 쌓은 층이에요. 물결 모양 노란 줄은 바깥층의 섬유가 굽은 모양을 보여 주려고 연구 팀이 그렸어요. 어느 종인지는 논문에 적혀 있지 않아요.',
          credit: 'Wang 외 7명 (2026), Advanced Materials 그림 1 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/adma.75205',
          want: '돌아가며 쌓인 섬유층'
        }
      }
    ],
    how: {
      diagram: 'mantisshrimp',
      steps: [
        '공작갯가재는 앞다리 껍데기를 용수철처럼 휘어 [[탄성 에너지]]를 담아요. 걸쇠를 건 것처럼 꼭 붙잡고 있다가 한꺼번에 놓으면 주먹이 튀어 나가요. 가장 빠른 순간을 재어 보니 평균 1초에 약 14 m, 빠른 것은 23 m가 넘었어요. 부딪칠 때 물속에 잠깐 생긴 거품이 꺼지면서 두 번째 충격도 와요. 주먹은 이 충격을 다 견뎌야 해요.',
        '때리는 면은 두께가 약 0.07 mm인 아주 단단한 막이에요. 그 아래로 약 0.5 mm는 단단한 바깥층이고, 여기에서는 섬유가 물결처럼 굽어 있어요. 고둥을 깨려면 이렇게 단단해야 해요. 하지만 유리처럼 단단하기만 하면 금이 갔을 때 한꺼번에 깨지기 쉬워요.',
        '그래서 안쪽은 달라요. 나란히 누운 [[키틴]] 섬유를 돌의 성분인 광물로 굳힌 아주 얇은 층이 겹겹이 쌓여 있어요. 섬유가 누운 방향은 한 층마다 1.6~6.2도쯤 돌아가요. 빙 도는 계단에 디딤판을 아주 촘촘히 놓은 것과 비슷해요. 이런 층은 바닷가재 같은 다른 갑각류(새우와 게가 든 동물 무리)의 껍데기에도 있어요.',
        '때리는 순간을 컴퓨터로 계산해 보니, 금은 겉이 아니라 단단한 바깥층이 끝나는 경계 가까이에서 생기기 쉬웠어요. 금은 대개 섬유를 끊지 않고 섬유 사이로 나아가요. 그래서 층마다 방향을 틀어야 하고, 쪼개야 할 면이 넓어져 에너지를 많이 잃어요. 진짜 주먹을 잘라 현미경으로 보니, 금은 대부분 돌려 쌓은 층 안에 머물렀고 끝까지 가로지른 금은 보이지 않았어요.',
        '그래도 겉은 닳아요. 주먹으로 때리는 갯가재는 허물을 벗기 전까지 수천 번에서 수만 번 때린다고 해요. 엑스선으로 찍어 본 공작갯가재의 주먹 다섯 개도 모두 닳아 있었어요. 허물을 벗으면 주먹도 새것이 돼요. 벗은 지 두 시간 된 새 주먹은 벽이 0.026 mm로 얇고 말랑했어요. 2주 된 주먹은 1.29 mm로 두꺼웠고, 벌써 때린 자국이 있었어요.'
      ]
    },
    principle: '한쪽으로 쉽게 갈라지는 얇은 층도 방향을 조금씩 돌려 가며 쌓으면, 금이 층마다 방향을 트느라 에너지를 잃어 곧게 멀리 뻗지 못한다.',
    human: [
      {
        name: '층을 돌려 쌓은 하키 채의 날',
        text: '아이스하키 채에서 퍽(고무 원반)을 치는 납작한 끝을 날이라고 해요. 미국 캘리포니아 대학교 리버사이드 등의 연구진은 공작갯가재의 주먹을 본떠 [[탄소 섬유]] 48겹을 조금씩 돌려 쌓은 판을 만들었어요. 2014년에 발표한 시험에서, 비행기에 흔히 쓰는 방식의 판은 추에 맞아 뒤까지 뚫렸지만 돌려 쌓은 판은 뚫리지 않고 뒷면이 갈라졌어요. 대신 속의 상처는 더 넓었어요. 하키 용품 회사 CCM은 이 기술의 특허를 빌려 써서, 2023년 11월에 날을 이렇게 쌓은 하키 채를 내놓았어요. CCM은 더 오래간다고 하지만, 다른 곳에서 시험한 결과는 찾지 못했어요. 2025년 모델까지는 가게 소개 글에 이 기술 이름이 있었지만, 2026년 새 모델의 글에서는 찾지 못했어요.',
        photo: {
          src: 'assets/img/mantis-shrimp-carbon-stack.jpg', size: [632, 676],
          alt: '검은 탄소 섬유 천을 조금씩 돌려 여러 장 포갠 모습. 네모난 천의 모서리들이 빙 둘러 톱니처럼 나와 있어요',
          caption: '하키 채가 아니에요. 중국의 다른 연구 팀이 갯가재의 주먹을 본뜬 시험용 판을 만들려고, 탄소 섬유 천을 조금씩 돌려 포갠 모습이에요.',
          credit: 'Du 외 6명 (2025), Biomimetics 그림 2 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/biomimetics10080525',
          want: '돌려 쌓은 탄소 섬유 천'
        }
      },
      {
        name: '물결 모양으로 돌려 쌓은 모르타르 층',
        text: '모르타르는 모래를 섞은 시멘트예요. 미국 퍼듀 대학교와 캘리포니아 대학교 어바인 등의 연구진은 갯가재 주먹의 단단한 바깥층을 본떠, 물결 모양 층을 조금씩 돌려 가며 3D 프린터로 찍었어요. 짧은 강철 섬유도 섞었어요. 2026년 10월에 발표한 시험에서 한 층에 10도씩 돌린 덩어리는 틀에 부어 만든 것보다 누르는 힘을 13.5% 더 버텼고, 부서질 때까지 에너지를 35% 더 받아 냈어요. 5도씩 돌린 것은 누르는 힘을 틀에 부은 것과 비슷하게 버텼어요. 물결 없이 돌리기만 한 것은 누르는 힘은 덜 버텼지만, 추에 맞고도 조각나지 않았어요. 아직 손바닥만 한 덩어리로 연구하는 단계예요.',
        photo: {
          src: 'assets/img/mantis-shrimp-cement-blocks.jpg', size: [696, 368],
          alt: '추에 맞은 모르타르 덩어리 사진 두 장. 왼쪽 덩어리는 여러 조각으로 부서졌어요. 오른쪽 덩어리는 검은 막대 끝에서 사방으로 금이 갔지만 한 덩어리로 붙어 있고, 옆면에 물결 모양 층이 보여요',
          caption: '무거운 추를 떨어뜨린 뒤예요. 논문에 실린 네 장 가운데 두 장을 나란히 놓았어요. 틀에 부은 덩어리(Cast)는 조각났고, 물결 모양으로 돌려 쌓은 덩어리(SinBu)는 금이 갔지만 붙어 있어요. 글에 나온 13.5%와 35%는 천천히 누른 다른 시험의 값이에요.',
          credit: 'Wang 외 7명 (2026), Advanced Materials 그림 3 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/adma.75205',
          want: '추에 맞은 모르타르 덩어리'
        }
      },
      {
        name: '갯가재 크기의 때리는 로봇',
        text: '하버드 대학과 듀크 대학교 연구진이 2021년에 발표한 무게 1.5 g의 로봇이에요. 아주대학교 고제성 교수도 함께했어요. 주먹의 속이 아니라 때리는 방법을 본떴어요. 갯가재의 주먹이 어떻게 그렇게 갑자기 빨라지는지 알아보려고 만든 모형이에요. 물속에서 때리는 빠르기는 1초에 5 m쯤으로, 공작갯가재보다 느렸어요. 처음 만든 것들은 제힘을 못 이겨 몇 번 만에 부서졌어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '더 단단한 재료를 찾는 대신, 섬유를 놓는 방향으로 금의 길을 바꿔요. 다만 돌려 쌓은 층 혼자 하는 일은 아니에요. 위의 현미경 사진이 실린 2022년 연구에서는 떼어 낸 주먹에 작은 구슬을 빠르게 쏘았어요. 바닷속에서처럼 젖은 주먹은 맞은 자리 바로 아래가 찌그러졌어요. 이곳에서는 금이 방향을 틀 때보다 찌그러질 때 에너지를 더 많이 쓴다고 봤어요. 돌려 쌓은 층이, 거품이 꺼질 때 생기는 아주 빠른 떨림을 걸러 준다는 2025년 연구도 있어요.' },
        { id: 'limits', note: '닳지 않는 주먹을 만드는 대신, 닳으면 새 주먹으로 바꿔요. 그 대가로 허물을 벗을 때는 며칠 동안 때리지 못해요.' }
      ],
      ethos: '공작갯가재의 주먹은 금이 안 가는 주먹이 아니라, 금이 가도 쓸 수 있는 주먹이에요. 튼튼한 물건을 만들 때도 안 깨지게 하는 데서 그치지 말고, 금이 간 다음에 어떻게 될지까지 생각하면 더 안전해요. 다만 하키 채의 날은 닳거나 부러지면 새로 사야 해요. 허물을 벗듯 저절로 새것이 되지는 않아요.'
    },
    papers: ['mantis-club-layers', 'twisted-carbon-panels', 'wavy-layer-mortar'],
    sourcesNote: '이 페이지에서 때리는 모습과 빠르기는 파텍(Patek) 등의 2005년과 2007년, 바깥층은 야라기(Yaraghi) 등의 2016년, 닳은 주먹과 총알에 견준 말은 크리스텐센(Christensen) 등의 2023년, 새 주먹은 추아(Chua) 등의 2023년 논문을 따랐어요. 총알 빠르기는 영어 위키백과, 다른 이름과 떨림은 「동아사이언스」 2025년 기사, 찌르는 무리 이야기는 황(Hwang) 등의 2022년 논문에서 봤어요. 하키 채 이야기는 캘리포니아 대학교 리버사이드 2024년 소식, 헬리코이드 인더스트리스 2023년 발표문, 가게 하키멍키(HockeyMonkey)와 CCM 누리집에서, 로봇 이야기는 스타인하트(Steinhardt) 등의 2021년 논문 요약과 미국기계학회(ASME) 글에서 봤어요.',
    people: ['kisailus', 'cho-kyujin'],
    outside: {
      title: '젓가락 뗏목으로 금의 길 막기',
      steps: [
        '쪼개 쓰는 나무젓가락 열두 벌, 테이프, 명함처럼 긴 쪽이 9 cm쯤 되는 빳빳한 카드를 준비해요. 젓가락을 쪼개고, 가시가 일어난 것은 빼요. 다섯 개를 1.5 cm쯤씩 띄워 나란히 놓고, 양 끝 가까이에 테이프를 가로질러 붙여요. 이 뗏목에 대고 간격을 똑같이 맞춰, 뗏목을 세 개 더 만들어요. 뗏목 하나가 섬유층 한 겹이에요.',
        '젓가락 위에 젓가락이 오도록 뗏목 네 개를 포개요. 카드의 긴 쪽을 아래로 해서 가운데 젓가락 바로 옆 틈에 반듯이 세워 넣으면, 맨 아래까지 쑥 내려가요. 이 카드를 곧게 뻗는 금이라고 생각해 봐요.',
        '이번에는 한 층 올릴 때마다 시계 숫자 한 칸만큼씩 돌려 쌓아요. 카드를 똑같이 넣으면 바로 아래층 젓가락에 걸려 멈춰요. 틈의 크기는 그대로인데, 곧은길이 사라졌어요.',
        '위에서 내려다보며, 맨 위층부터 젓가락이 누운 쪽을 허공에 손가락으로 차례차례 그려요. 한 층 내려갈 때마다 조금씩 돌아가요. 진짜 금은 카드처럼 딱 걸리지 않고, 이렇게 방향을 틀며 나아가요. 진짜 주먹에는 이런 빈틈이 없고, 층마다 훨씬 조금씩 돌아요.'
      ],
      tip: [
        '신문지 한 장으로도 섬유의 결을 느낄 수 있어요. 한 번은 위에서 아래로, 한 번은 옆으로 찢어 보세요. 한쪽이 더 곧게 찢어져요. 종이 속 나무 섬유가 한쪽으로 더 많이 누워 있어서, 찢어지는 길이 섬유를 따라가기 쉽기 때문이에요.'
      ],
      guides: [
        { title: '신문지 찢기(하이라이츠 키즈, 영어)', url: 'https://www.highlightskids.com/explore/experiment/paper-news' },
        { title: '종이는 왜 한쪽으로 곧게 찢어질까(인디애나 대학교, 영어)', url: 'https://www.ipm.org/amomentofscience/science-tearing-paper/' }
      ]
    },
    think: '아주 단단해서 좀처럼 닳지 않는 물건과, 잘 닳지만 쉽게 새것으로 바꿀 수 있는 물건이 있어요. 신발, 칫솔, 자동차 바퀴는 어느 쪽이 더 좋을까요?'
  },
  /* ------------------------------------------------------------ 벌레잡이통풀 */
  {
    id: 'pitcher-plant',
    status: 'ready',
    organism: '벌레잡이통풀',
    sciName: 'Nepenthes',
    group: '식물',
    functions: ['no-stick'],
    way: { 'no-stick': '입구에 얇은 물막을 붙잡아, 개미 발이 표면에 닿지 못하고 미끄러져요' },
    kin: [
      { id: 'salvinia', why: '물 대신 공기를 붙잡아, 물속에서도 잎 윗면이 젖지 않아요' },
      { id: 'gecko', why: '발바닥을 벽에 바짝 닿게 해서, 미끄러지지 않고 붙어요' }
    ],
    level: 'form',
    question: '개미가 잘 걷던 벌레잡이통풀 입구는 왜 갑자기 미끄러워질까?',
    teaser: '비나 이슬에 젖으면 입구에 얇은 물막이 생겨, 개미 발이 표면에 닿지 못하고 미끄러져요.',
    summary: {
      problem: '벌레잡이통풀은 양분이 적은 땅에 살아요. 그래서 벌레를 잡아 모자란 양분을 채워요. 하지만 식물은 벌레를 쫓아갈 수 없어요.',
      strategy: '통처럼 생긴 잎의 입구에서 꿀을 내어 개미를 불러요. 입구 테두리에는 밭이랑처럼 솟은 가는 이랑이 촘촘해서, 비나 이슬이 얇은 물막으로 퍼져요. 그러면 개미는 발이 테두리에 닿지 못해 미끄러지고, 통 속에 빠져요.',
      human: '기름막을 붙잡아 둔 미끄러운 표면(2019년에 배 바닥 페인트로 나옴), 변기에 뿌리는 막(미국에서 판매 중), 물을 머금은 기름 뜰채(바다 기름 사고 현장에서 시험)'
    },
    note: '뚜껑이 탁 닫혀 벌레를 가둔다고 생각하기 쉬워요. 하지만 벌레잡이통풀의 통은 대개 움직이지 않는 함정이에요. 뚜껑은 열린 채로, 통에 빗물이 덜 들어가게 막는 지붕이 돼요. 벌레를 빠뜨리는 것은 미끄러운 입구와 안쪽 벽이에요. 다만 네펜테스 그라킬리스라는 종에서는, 빗방울에 튕긴 뚜껑도 벌레를 통 속으로 떨어뜨려요. 잎을 탁 닫아 벌레를 잡는 것은 파리지옥 같은 식물이에요.',
    noteMore: '입구가 마르면 함정은 쉬어요. 그런데 이 시간이 손해만은 아니에요. 2015년에 발표한 연구는 브루나이에서 네펜테스 라플레시아나의 통 23쌍을 견줬어요. 개미는 늘 적셔 둔 통에 136마리, 그냥 둔 통에 339마리 빠졌어요. 모든 통이 그런 것은 아니에요. 떼로 빠진 몇 번이 이 차이를 만들었어요. 말라 있을 때 무사히 돌아간 개미가 동료를 데려오고, 그때 입구가 젖으면 떼로 빠진다고 연구 팀은 설명해요. 개미가 아닌 먹이는 거꾸로, 늘 적셔 둔 통에 223마리, 그냥 둔 통에 151마리였어요.',
    observe: {
      text: '보르네오섬의 숲에서 자라는 벌레잡이통풀이에요. 통처럼 생긴 잎의 입구에 줄무늬 테두리가 둘려 있고, 테두리 바로 아래와 뚜껑 쪽 좁은 목에 검은 개미가 있어요. 개미는 테두리와 뚜껑 밑에서 나오는 꿀을 먹으러 와요. 맑은 낮에는 테두리 위를 잘 걸어 다녀요. 그런데 비나 이슬에 젖으면, 똑같은 테두리에서 미끄러져 통 속으로 떨어져요.',
      photo: {
        src: 'assets/img/pitcher-plant-ants.jpg', size: [1280, 1024],
        alt: '벌레잡이통풀의 통 윗부분. 노란 바탕에 검붉은 줄무늬가 있는 테두리가 입구를 두르고, 그 위로 얼룩무늬 뚜껑이 솟아 있어요. 앞쪽 테두리 아래와 위쪽 좁은 목에 검은 개미가 있어요',
        caption: '2014년 말레이시아 바코 국립공원에서 찍은 네펜테스 라플레시아나(Nepenthes rafflesiana)예요. 네펜테스는 벌레잡이통풀 무리의 학명이에요. 이 페이지의 통 사진은 모두 이 종이에요.',
        credit: 'Bernard DUPONT (일부)',
        license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Raffles%27_Pitcher_Plant_(Nepenthes_rafflesiana)_(15589450910).jpg',
        want: '뚜껑과 입구 테두리, 개미가 함께 보이는 통'
      }
    },
    zoom: [
      {
        label: '맨눈으로', scale: '통 하나',
        text: '통은 열매가 아니라 잎이에요. 잎끝에서 자란 덩굴손의 끝이 부풀어 이런 통이 돼요. 입구 위에는 뚜껑이 지붕처럼 솟아 있어요. 통 속에는 벌레를 소화하는 물이 고여 있어요.',
        photo: {
          src: 'assets/img/pitcher-plant-hanging.jpg', size: [1280, 1707],
          alt: '초록 잎 사이에 달린 길쭉한 연둣빛 통. 아래쪽 끝이 갈고리처럼 휘어 올라가고, 위에는 붉은 얼룩무늬 뚜껑이 입구 위로 솟아 있어요. 뒤쪽에 통이 하나 더 보여요',
          caption: '첫 사진과 같은 날, 같은 산책길에서 찍었어요.',
          credit: 'Bernard DUPONT',
          license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Raffles%27_Pitcher_Plant_(Nepenthes_rafflesiana)_(15154338274).jpg',
          want: '덩굴손에 달린 통 전체'
        }
      },
      {
        label: '돋보기로', scale: '입구 테두리',
        text: '테두리는 반들반들해 보이지만 매끈하지 않아요. 밭이랑처럼 솟은 줄(이랑)이 빽빽하게 늘어서 있어요. 이랑은 모두 바깥에서 통 안쪽으로 뻗어 있고, 안쪽 끝은 빗살처럼 뾰족해요. 물이 닿으면 이랑 사이의 골을 따라 얇게 퍼져요.',
        photo: {
          src: 'assets/img/pitcher-plant-rim.jpg', size: [1000, 750],
          alt: '아래가 둥글고 위로 갈수록 좁아지는 통 입구. 노랗고 검붉은 테두리에 이랑이 빽빽하고, 안쪽 가장자리에는 검은 빗살 같은 끝이 줄지어 있어요',
          caption: '2007년 바코 국립공원의 낙엽 위에서 찍은 통이에요. 같은 종이라도 땅 가까이 달린 통과 높이 달린 통은 모양이 달라요.',
          credit: 'Bernard DUPONT (일부)',
          license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pitcher_Plant_(Nepenthes_rafflesiana)_(6707435749).jpg',
          want: '이랑이 보이는 입구 테두리'
        }
      },
      {
        label: '전자현미경으로', scale: '가로 약 0.9 mm',
        text: '이랑 끝을 통 안쪽에서 본 모습이에요. 뾰족한 끝 사이마다 둥근 꿀샘이 하나씩 들어 있어요. 이랑 위에는 훨씬 가는 이랑이 또 나란히 나 있어요. 다른 다섯 종에서 재어 보니, 가는 이랑 사이의 골은 폭이 0.01~0.02 mm쯤이었어요.',
        photo: {
          src: 'assets/img/pitcher-plant-rim-sem.jpg', size: [785, 672],
          alt: '흑백 전자현미경 사진. 상어 이빨처럼 뾰족한 끝이 줄지어 있고, 그 위로 가는 줄이 나란히 이어져요. 끝과 끝 사이의 오목한 곳마다 둥근 알갱이 같은 꿀샘이 있어요',
          caption: '높이 달린 통의 다 자란 테두리예요. 말린 다음 얇은 금속 막을 입혀 찍었어요. 뾰족한 끝 쪽이 통 안쪽이에요.',
          credit: 'Schwallier 외 7명 (2020), Plants 그림 3 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/plants9111603',
          want: '가는 이랑과 꿀샘'
        }
      }
    ],
    how: {
      diagram: 'pitcherplant',
      steps: [
        '벌레잡이통풀은 꿀로 개미를 테두리까지 불러요. 그런데 테두리가 말라 있으면 개미는 그냥 걸어 다녀요. 브루나이에서 네펜테스 비칼카라타(Nepenthes bicalcarata)의 통 곁에 개미 네 종을 데려다 놓고 세어 보니, 개미가 마른 테두리를 170번 지나는 동안 통에 빠진 것은 4번뿐이었어요.',
        '테두리에는 통 안쪽으로 뻗은 이랑이 촘촘하고, 그 위에 훨씬 가는 이랑이 또 있어요. 물이 잘 퍼지는 표면이라, 비나 이슬이 닿으면 방울로 뭉치지 않고 얇은 물막이 돼요. 네펜테스 비칼카라타에서 재어 보니 1초에 20 mm쯤 퍼졌어요. 연잎은 공기를 붙잡아 물을 굴려 보내지만, 이 테두리는 거꾸로 물을 붙잡아요.',
        '개미는 말랑한 발바닥과 발톱으로 버티며 걸어요. 테두리가 젖으면 발바닥과 이랑 사이에 물막이 끼어, 발바닥이 이랑에 닿지 못해요. 빗길에서 자동차 바퀴에 생기는 [[수막현상]]과 비슷해요. 발톱도 통 안쪽으로 미끄러질 때는 잘 걸리지 않아요. 네펜테스 비칼카라타의 젖은 테두리에서는, 개미가 100번 지나는 동안 82번 통에 빠졌어요.',
        '얇은 물막은 발에 눌리면 군데군데 끊기기 쉬워요. 가는 이랑은 물막이 끊기지 않게 붙잡아요. 2021년에 발표한 실험에서는, 테두리만큼 물이 퍼지는 표면을 만들어 적시고 대벌레의 발바닥을 끌어 보았어요. 가는 이랑이 있으면 죽 미끄러졌고, 없으면 걸렸다 미끄러졌다를 되풀이했어요.',
        '미끄러진 벌레는 통 속의 물에 빠져 소화돼요. 통 안쪽 벽이 미끄러운 [[왁스 결정]]으로 덮인 종도 많아서, 빠진 벌레는 기어 나오기 어려워요. 물막이 마르면 테두리는 다시 걸을 수 있는 길이 돼요. 네펜테스 라플레시아나의 테두리는 낮에 여덟 시간까지 말라 있기도 해요.'
      ]
    },
    principle: '거친 표면에 얇은 액체를 붙잡아 두면, 그 위에 닿는 것은 단단한 표면 대신 액체를 만나 달라붙지 못하고 미끄러진다.',
    human: [
      {
        name: '기름막을 붙잡아 둔 미끄러운 표면(SLIPS)',
        text: '미국 하버드 대학 연구 팀이 벌레잡이통풀을 본떠 만든 표면이에요. 2011년 「네이처」에 SLIPS라는 이름으로 발표했어요. 아주 작은 구멍이 많은 재료에 기름을 스며들게 해서, 겉에 얇은 기름막을 붙잡아 두었어요. 식물의 물막을 기름막으로 바꾼 셈이에요. 물도, 원유도, 피도 달라붙지 않고 흘러내렸어요. 긁혀도 1초 안에 다시 미끄러워졌어요. 2019년에는 이 연구에서 갈라져 나온 회사가 배 바닥에 바르는 페인트로 내놓았는데, 지금도 파는지는 확인하지 못했어요. 2026년에도 비행기에 얼음이 덜 붙게 하려는 시험처럼, 여러 연구 팀이 이 방법을 연구하고 있어요.',
        photo: {
          src: 'assets/img/pitcher-plant-drinks-test.jpg', size: [1183, 1139],
          alt: '노란 주스가 든 비커와 콜라가 든 비커. 위 두 장은 담가 둔 검은 판을 집게로 꺼내는 모습이고, 아래 두 장은 더 들어 올린 모습이에요. 판에 묻은 것이 거의 보이지 않아요',
          caption: '중국 연구 팀이 2026년에 발표한, 기름을 머금은 판이에요. 비행기에 얼음이 덜 붙게 하려고 만들었어요. 주스와 콜라에 15분 담갔다 꺼냈는데 묻은 자국이 거의 없어요.',
          credit: 'Wei 외 6명 (2026), Polymers 그림 10 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/polym18222923',
          want: '기름을 머금은 판을 음료에 담갔다 꺼내는 시험'
        }
      },
      {
        name: '변기에 뿌리는 미끄러운 막',
        text: '변기에 뿌려 오물이 덜 달라붙게 하는 막이에요. SLIPS를 함께 만든 웡(Tak-Sing Wong) 교수의 연구 팀이 미국 펜실베이니아 주립 대학교에서 만들어, 2019년에 발표했어요. 먼저 뿌린 약품이 아주 가는 털이 되고, 다음에 뿌린 기름이 그 사이에 머물러요. 웡 교수가 함께 세운 회사 스폿리스 머티리얼스(spotLESS Materials)는 2026년 12월에 변기용 스프레이를 미국에서 팔고 있었고, 한 달에 한 번쯤 다시 뿌리라고 안내했어요. 벌레잡이통풀을 본떴다는 말은 대학 소식과 회사 누리집의 글에 모두 나와요.'
      },
      {
        name: '물을 머금은 기름 뜰채',
        text: '떠낸 기름이 잘 떨어지는 뜰채예요. 바다에 쏟아진 무거운 기름은 끈끈해서 보통 천에는 들러붙어요. 한국과학기술연구원(KIST)과 고려대학교 연구 팀은 뜰채 천에 아주 가는 털을 만들어, 물을 머금게 했어요. 기름은 천 대신 물막을 만나, 뜰채를 기울이면 떨어져요. 2017년 3월에 해양경찰의 도움을 받아 목포 근처 바닷가의 기름 사고 현장에서 시험했고, 2022년에 논문으로 발표했어요. 본보기는 벌레잡이통풀이 아니라, 통 모양 잎을 가진 다른 식물의 젖은 털이에요. 2026년 12월에는 비슷한 뜰채를 파는 한국 회사도 있었지만, 이 연구의 뜰채와 같은 것인지는 확인하지 못했어요.',
        photo: {
          src: 'assets/img/pitcher-plant-oil-scoop.jpg', size: [1056, 352],
          alt: '하얀 뜰채를 차례로 찍은 사진 세 장. 검고 끈끈한 기름이 뜰채를 덮고 늘어져 있다가, 기울이자 덩어리로 떨어져요. 마지막에는 하얀 천이 드러나고, 가장자리에만 기름이 조금 남아 있어요',
          caption: '바다가 아니라 수조에서 한 시험이에요. 검은 기름을 떠서 기울이자 덩어리로 떨어졌어요. 파란 점선은 깨끗해진 천을 표시한 것이고, 흰 막대는 10 cm예요.',
          credit: 'Lee 외 8명 (2022), Advanced Science 그림 4 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202103950',
          want: '기름이 떨어지고 깨끗해지는 뜰채'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '벌레잡이통풀은 가는 이랑이라는 생김새로 물막을 지켜요. 하지만 생김새만으로는 모자라요. 2021년에 발표한 실험에서, 물을 튕기는 재료로 만든 이랑에서는 젖어도 대벌레의 발바닥이 꽤 버텼어요. 진짜 테두리에는 물이 잘 퍼지는 겉면과 가는 이랑이 함께 있어요.' },
        { id: 'limits', note: '테두리는 젖어야만 미끄러워서 날씨에 기대요. 그래도 이 약점이 손해만은 아니었어요. 2015년에 발표한 연구에서 통에 빠진 벌레를 모두 세어 보니, 개미는 가끔 마르는 통에, 다른 벌레는 늘 젖은 통에 더 많았어요. 무엇을 잡느냐에 따라 좋은 함정이 달라져요. 안쪽 벽이 왁스로 덮인 종은 테두리가 말라도 벌레를 잡아요.' }
      ],
      ethos: '벌레잡이통풀은 비와 이슬, 제 꿀로 막을 만들고, 마르면 밤이슬이나 다음 비로 다시 채워요. 사람이 만든 것은 대개 기름을 써요. 기름은 조금씩 닳아서 다시 발라야 하고, 여러 연구에서 쓴, 불소가 든 기름은 자연에서 잘 분해되지 않아요. 실리콘 기름을 쓰기도 해요. 위 사진의 검은 판이 그렇고, 변기 스프레이도 실리콘을 쓴다고 회사가 밝혀요. 식물처럼 물을 붙잡는 길도 있어요. 위의 기름 뜰채가 그래요.'
    },
    papers: ['pitcher-aquaplaning', 'pitcher-resting-trap', 'slips-nature-2011'],
    sourcesNote: '이 페이지에서 가는 이랑과 대벌레 이야기는 라본테(Labonte) 등의 2021년 논문, 뚜껑과 네펜테스 그라킬리스(Nepenthes gracilis)는 렌츠(Lenz)와 바우어(Bauer)의 2022년 논문, 통과 꿀샘은 전자현미경 사진을 실은 2020년 논문에서 봤어요. 배 바닥 페인트는 회사의 2019년 발표, 변기 막은 펜실베이니아 주립 대학교의 2019년과 2022년 소식과 회사 누리집, 뜰채는 한국과학기술연구원과 고려대학교의 2022년 논문, 비슷한 뜰채는 오즈세파(OZ-Sepa) 누리집에서 봤어요. 비행기 얼음과 음료 시험은 웨이(Wei) 등의 2026년, 불소가 든 기름은 옴(Orme) 등의 2025년, 비눗물 묻은 손이 미끄러운 것은 시드니 대학교의 2001년 논문을 따랐어요.',
    people: [],
    outside: {
      title: '손가락으로 개미 발 흉내 내기',
      steps: [
        '위와 아래가 모두 매끈하고, 미끄럼 방지 고무나 무늬가 없는 가벼운 플라스틱 쟁반을 씻어 말려요. 손도 씻고 물기를 닦아요. 쟁반을 매끈하고 마른 식탁 위에 놓아요. 손가락은 개미 발이고, 쟁반은 통의 입구 테두리예요. 물이 방바닥에 떨어지면 미끄러우니 바로 닦아요.',
        '마른 손가락 끝을 쟁반에 꾹 대고 열까지 세어요. 그대로 천천히 옆으로 끌면 쟁반이 손가락을 따라와요. 손가락이 쟁반에 바로 닿아 버티기 때문이에요. 마른 테두리를 걷는 개미 발과 같아요. 쟁반이 따라오지 않으면 더 꾹 누르고 스물까지 센 다음 끌어 봐요.',
        '쟁반에 물 두 숟가락과 주방 세제 한 방울을 떨어뜨려 넓게 펴요. 손가락으로 아까와 똑같이 누르고, 똑같이 센 다음 끌어요. 이번에는 쟁반은 그대로 있고 손가락만 미끄러져요. 손가락과 쟁반 사이에 미끄러운 물막이 끼었어요.',
        '세제는 물이 방울로 뭉치지 않고 얇게 퍼지게 도와줘요. 통의 테두리는 세제가 없어도 물이 저절로 퍼져요. 다 했으면 손과 쟁반을 물로 헹구고, 식탁을 닦아요.'
      ],
      tip: [
        '식물원 온실에서 벌레잡이통풀을 만나면 눈으로만 살펴보세요. 테두리의 이랑은 어느 쪽으로 뻗어 있나요? 테두리는 말라 있나요, 젖어 있나요? 뚜껑이 아직 열리지 않은 어린 통도 찾아보세요.'
      ]
    },
    think: '벌레잡이통풀의 테두리는 마르면 쉬고, 젖으면 다시 일해요. 늘 켜져 있는 것보다 가끔 쉬는 편이 더 나은 물건이나 일에는 무엇이 있을까요?'
  },
  /* ------------------------------------------------------------ 말벌집 */
  {
    id: 'wasp-nest',
    status: 'ready',
    organism: '말벌집',
    sciName: 'Vespinae',
    group: '곤충',
    functions: ['build'],
    way: { build: '나무를 긁어 침과 함께 씹고, 얇은 띠로 붙여 종이 집을 지어요' },
    kin: [
      { id: 'spider-silk', why: '몸속에서 만든 단백질 실로, 벌레 잡는 그물을 쳐요' },
      { id: 'tree-branch', why: '해마다 새 나무를 덧입혀, 가지 밑동을 튼튼하게 해요' }
    ],
    level: 'process',
    question: '말벌은 어떻게 나무로 종이 집을 지을까?',
    teaser: '나무를 긁어 침과 함께 씹고, 얇은 띠로 펴 붙여 말리면 종이 집이 돼요.',
    summary: {
      problem: '새끼를 키우려면 따뜻한 집이 필요해요. 그런데 말벌에게는 톱도, 불도, 가게도 없어요.',
      strategy: '오래된 나무를 긁어 침과 함께 씹어요. 이 반죽을 얇은 띠로 펴 붙이면, 말라서 종이가 돼요. 종이를 겹겹이 두르고 겹 사이에는 공기를 남겨요.',
      human: '나무로 만든 종이(18세기에는 시험만 함), 날아다니며 함께 짓는 드론(연구)'
    },
    note: '말벌집을 본 한 사람이 나무 종이를 뚝딱 발명했다는 이야기가 있어요. 실제로는 여러 사람이 오래 걸려 이룬 일이에요. 말벌처럼 나무로 종이를 만들어 보자는 글은 1721년에 찍은 책에 실렸고, 나무를 곱게 가는 기계는 1860년대에야 유럽 공장에 퍼졌어요. 종이 공장은 말벌처럼 씹어서 띠로 붙이지도 않아요. 섬유를 물에 풀어 넓게 펴요. 다만 젖은 섬유가 마르면서 서로 붙는 것은 같아요.',
    noteMore: '나무를 곱게 가는 기계는 독일에서 천을 짜던 켈러(Friedrich Gottlob Keller)가 1840년대에 만들었어요. 숲에서 말벌집을 보고 떠올렸다는 이야기는 1897년의 글에서 퍼진 것으로 보여요. 켈러가 스스로 들려준 이야기는 더 길어요. 그는 말벌집이 나무 섬유로 된 것을 알아보고, 어릴 때 하던 놀이를 떠올렸어요. 나무판에 끼운 버찌 씨를 젖은 숫돌에 갈면, 함께 갈린 나무 섬유가 마르면서 종잇조각처럼 엉겨 붙었거든요.',
    observe: {
      text: '말벌집의 겉은 조개껍데기를 겹쳐 놓은 것 같아요. 크림색, 갈색, 주황색 줄무늬가 물결처럼 이어져요. 물감으로 그린 무늬가 아니에요. 줄 하나하나가 말벌이 나무를 긁어 와 붙인 종이 띠예요.',
      photo: {
        src: 'assets/img/wasp-nest-shell-stripes.jpg',
        size: [1280, 960],
        alt: '크림색, 갈색, 주황색 줄무늬가 조개껍데기처럼 둥글게 겹친 말벌집 겉면. 노랗고 검은 벌 두 마리가 그 위에 앉아 있어요',
        caption: '점박이땅벌(Vespula vulgaris)이 짓는 집이에요. 땅벌도 말벌 무리예요.',
        credit: 'IgorArenz', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nestbau_der_gemeinen_Wespe.jpg',
        want: '여러 색 줄무늬가 또렷한 말벌집 겉면과 말벌'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '벌 한 마리',
        text: '독일땅벌이 볕에 바랜 나무를 긁고 있어요. 턱을 벌렸다 오므리며 나뭇결을 따라 긁어, 실처럼 가는 섬유를 벗겨 내요. 머리 옆으로 길게 난 밝은 자국이 긁힌 자리예요.',
        photo: {
          src: 'assets/img/wasp-nest-scraping-wood.jpg',
          size: [1280, 925],
          alt: '회색으로 바랜 나무에 엎드려 입을 대고 있는 노랗고 검은 벌. 머리 옆으로 밝은 갈색 자국이 길게 나 있어요',
          caption: '집 지을 나무를 긁는 독일땅벌(Vespula germanica)이에요. 2016년 9월 독일 슈투트가르트에서 찍었어요.',
          credit: 'Pjt56', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vespula_germanica-pjt6.jpg',
          want: '나무를 긁어 섬유를 벗기는 말벌'
        }
      },
      {
        label: '돋보기로',
        scale: '띠 너비 약 2 mm',
        text: '둥근 띠가 나란히 이어져 있어요. 띠 하나가 말벌이 한 번 물고 온 반죽이에요. 300년쯤 전 프랑스 학자 레오뮈르(René Antoine Ferchault de Réaumur)는 말벌집을 유리 벌통에 옮겨 놓고 들여다봤어요. 말벌이 물고 온 반죽은 색이 저마다 달랐고, 그 색이 그대로 띠의 색이 되었어요.',
        photo: {
          src: 'assets/img/wasp-nest-bands-close.jpg',
          size: [960, 720],
          alt: '크림색, 주황색, 짙은 갈색 띠가 둥글게 휘어 겹겹이 이어진 말벌집 겉면. 거친 종이에 짧은 섬유가 보여요',
          caption: '점박이땅벌 집의 겉면이에요. 띠마다 색과 너비가 조금씩 달라요.',
          credit: 'IgorArenz (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nestbau_der_gemeinen_Wespe_IV.jpg',
          want: '띠 하나하나가 보이는 말벌집 겉면'
        }
      },
      {
        label: '현미경으로',
        scale: '사진 너비 1 cm',
        text: '잘게 뜯긴 나무 섬유가 이리저리 엉켜 있어요. 길쭉한 나무 부스러기도 섞여 있어요. 사진을 찍으려고 물들인 것이 아닌데도 파란 섬유와 붉은 섬유가 모여 있어요. 이 색이 어디에서 왔는지는 사진 기록에 적혀 있지 않아요.',
        photo: {
          src: 'assets/img/wasp-nest-paper-fibers.jpg',
          size: [1280, 960],
          alt: '말벌집 종이의 현미경 사진. 위에는 파란 섬유가 넓은 띠로 모여 있고, 그 옆에 벽돌색 섬유 뭉치가 있어요. 아래에는 누런 섬유와 길쭉한 짙은 갈색 부스러기가 보여요',
          caption: '말벌집 종이를 해부 현미경으로 본 모습이에요. 어느 종의 집인지는 적혀 있지 않아요.',
          credit: 'Kevin Mackenzie, University of Aberdeen (일부)', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://wellcomecollection.org/works/j77hptrt',
          want: '섬유가 엉킨 모습과 색이 다른 띠가 보이는 말벌집 종이의 현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'waspnest',
      steps: [
        '말벌은 바랜 나무나 삭은 나무를 턱으로 긁어, 가는 섬유를 벗겨 내요. 섬유를 침과 함께 씹으면 말랑한 반죽 공이 돼요. 우리가 쓰는 종이도 이런 식물 섬유로 만들어요. 주된 성분은 [[셀룰로스]]예요.',
        '집에 돌아온 말벌은 종이 가장자리에 반죽을 눌러 붙이고, 뒷걸음질하며 띠 모양으로 늘여 놓아요. 그러고는 네 번쯤 되짚어가며 턱으로 눌러 얇게 펴요. 프랑스 학자 레오뮈르는, 옹기장이가 그릇 가장자리에 무른 흙을 덧붙여 높이는 것과 비슷하다고 적었어요.',
        '갓 붙인 띠는 젖어 있어서 색이 더 짙어요. 물이 마르면 섬유끼리 바짝 다가가 서로 붙어요. 침도 섬유를 붙잡아 줘요. 그래서 불에 굽지 않아도 반죽이 종이가 돼요.',
        '한 겹은 얇지만, 사계절이 있는 지방의 말벌은 흔히 여러 겹을 둘러요. 스코틀랜드에서 땅벌과 가까운 중땅벌 무리 두 종의 집을 재어 보니, 다 지은 집은 평균 여덟 겹이 넘었어요. 겹 사이는 2 mm쯤 비어 있었어요. 그 사이에 갇힌 공기가 두 겹 유리창처럼 온기를 지켜요. 새끼 방은 30 °C쯤으로 따뜻해요.',
        '식구가 늘면 방도 늘려야 해요. 그래도 집을 처음부터 다시 짓지는 않아요. 안쪽 종이를 뜯어내고, 바깥에 새 종이를 둘러 조금씩 넓혀요.'
      ]
    },
    principle: '곁에 있는 재료를 적셔 부드럽게 하고, 조금씩 붙여 말리기를 되풀이하면, 한 번에 나를 수 있는 양보다 훨씬 큰 것을 지을 수 있다.',
    human: [
      {
        name: '나무로 만든 종이',
        text: '옛날 유럽에서는 낡은 천을 풀어 종이를 만들었는데, 천이 모자랐어요. 레오뮈르는 1719년에 말벌 이야기를 발표했어요. 1721년에 찍은 책에는, 말벌이 나무로 종이를 만들어 보라고 권하는 것 같다는 말을 덧붙였어요. 독일의 목사 셰퍼(Jacob Christian Schäffer)는 1765년에 포플러 솜털, 말벌집, 톱밥으로 만든 종이를 책에 한 장씩 묶어 넣었어요. 말벌집이 없었다면 나무 종이를 떠올리지 못했을 거라고 했어요. 책에 묶은 종이 여러 장에는 낡은 천이 섞여 있어요. 셰퍼가 조금 섞었다고 밝힌 종이도 있고, 일꾼이 몰래 섞은 것으로 보이는 종이도 있어요. 셰퍼의 시험이 종이 공장의 재료를 바꾸지는 못했어요.',
        photo: {
          src: 'assets/img/wasp-nest-paper-sample-1765.jpg',
          size: [1240, 930],
          alt: '잿빛이 도는 갈색의 거친 종이. 가는 섬유가 점점이 보이고, 가운데에 옛 독일 글자가 네 줄 찍혀 있어요',
          caption: '셰퍼의 1765년 책에 묶인, 말벌집으로 만든 종이예요. ‘두 번째 견본. 말벌집으로 한 시험’이라고 찍혀 있어요.',
          credit: 'Smithsonian Libraries (일부)', license: 'Public domain',
          sourceUrl: 'https://archive.org/details/djacobchristian1scha',
          want: '말벌집으로 만든 종이 견본의 실물'
        }
      },
      {
        name: '날아다니며 함께 짓는 드론',
        text: '말벌은 여러 마리가 날아다니며 한 집을 함께 지어요. 이 방법을 본뜬 드론을 영국 임페리얼 칼리지 런던 등의 연구 팀이 2022년 「네이처」에 발표했어요. 한 드론이 재료를 짜 놓으면, 다른 드론이 모양을 재어 다음 층을 맞춰 줘요. 부풀어 굳는 거품으로는 높이 2.05 m의 기둥을 쌓았어요. 시멘트 반죽으로는 드론 두 대가 2시간 13분 동안 짜서 18 cm를 쌓았어요. 실험실 안에서 한 연구예요. 스위스 연구소 엠파(Empa)는 2025년에, 드론이 땅 위의 건설 로봇보다 에너지를 여덟 배에서 열 배 더 쓴다고 했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'local', note: '말벌은 가까운 나무를 써요. 셰퍼도 포플러 솜털과 톱밥처럼 둘레에서 얻는 것으로 종이를 만들어 봤어요.' },
        { id: 'recycle', note: '말벌은 뜯어낸 안쪽 종이를 다시 씹어 쓰기도 해요. 우리도 헌 종이를 물에 풀어 새 종이로 만들어요. 다만 되풀이할수록 섬유가 짧아져 잘 붙지 않아요. 그래서 공장에서는 새 섬유를 섞기도 해요.' },
        { id: 'limits', note: '말벌집은 대개 한 해만 쓰는 집이에요. 겨울이면 식구가 거의 다 죽고, 살아남은 암컷은 봄에 집을 새로 지어요. 그래서 종이로도 넉넉해요. 사람의 집은 훨씬 오래 버텨야 해요.' }
      ],
      ethos: '말벌은 무섭기만 한 벌로 여기기 쉬워요. 하지만 집을 짓는 방식은 슬기로워요. 재료를 가까이에서 구하고, 불을 때지 않고, 헌 종이를 다시 쓰기도 해요. 집 짓는 드론은 아직 더 시험해 봐야 해요. 이미 있는 종이를 아껴 쓰고 다시 쓰는 일은 오늘도 할 수 있어요.'
    },
    papers: ['reaumur-wasps', 'schaeffer-paper', 'aerial-am'],
    sourcesNote: '말벌이 띠를 펴고 겹을 두르는 이야기는 콜(Mark R. Cole)의 글래스고 대학교 박사 논문(1998)에서도 봤어요. 셰퍼와 켈러 이야기는 독일 인물 사전(ADB 1907, NDB 2005), 독일박물관 누리집, 「Sächsische Heimatblätter」(2016)와 「Forest History Today」(2022)의 글을 견주었어요. 드론의 에너지는 엠파(Empa)의 글(2025), 겨울 말벌집은 오하이오 주립 대학교의 글, 종이 공장과 헌 종이는 「사이언티픽 아메리칸」의 글에서 봤어요. 종이 만들기는 미국 해양대기청(NOAA)과 조지아 공대 종이 박물관의 자료를 바탕으로 했어요.',
    people: ['reaumur'],
    outside: {
      title: '헌 종이로 줄무늬 종이 만들기',
      steps: [
        '신문지와 하얀 두루마리 화장지를 손으로 잘게 찢어, 음식을 담지 않는 헌 통 두 개에 따로 담아요. 물을 부어 하룻밤 둬요.',
        '다음 날 종이 모양이 보이지 않을 때까지 손으로 주물러요. 말벌의 턱이 하는 일을 손이 하는 거예요. 반죽을 조금 집어, 맑은 물을 담은 다른 헌 통에 넣고 저어 봐요. 섬유가 금세 흩어져요.',
        '쟁반에 헌 수건을 깔고, 그 위에 낡은 모기장이나 얇은 천을 펴요. 반죽을 손가락 너비의 띠로 얇게 펴 놓아요. 다음 띠는 앞 띠에 조금 겹쳐요. 회색과 흰색을 번갈아 놓고, 모기장이나 천을 한 장 더 덮어요. 다른 수건으로 꾹꾹 눌러 물을 빼고, 덮은 것을 살살 걷어 내요.',
        '모기장이나 천을 그대로 들어 마른 수건 위로 옮기고, 바람이 통하는 곳에서 다 마를 때까지 둬요. 하루이틀 걸리고, 종이가 두껍거나 날이 습하면 더 걸려요. 살살 떼어 내면 줄무늬 종이가 돼요. 접착제를 넣지 않았는데도 흩어지지 않아요. 한 조각을 다시 물에 담가 주무르면 반죽으로 돌아가요.'
      ],
      tip: [
        '진짜 말벌집은 찾으러 다니지 않고, 비어 보여도 건드리지 않아요. 겨울에도 벌이 살아 있을 수 있어요. 눈에 띄면 머리를 감싸고 20 m 이상 떨어진 곳으로 피한 뒤 어른과 119에 알려요. 쏘인 뒤 어지럽거나 숨쉬기 힘들면 바로 119에 전화해요.',
        '남은 반죽은 하수구를 막을 수 있어요. 헌 천에 걸러 꼭 짠 뒤 쓰레기통에 버려요.'
      ],
      guides: [
        { title: '벌집을 봤을 때(소방청, 정책브리핑)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148970257' }
      ]
    },
    think: '멀리서 사 온 재료 대신 둘레에 있는 것만으로 집을 지어야 한다면, 우리 동네에서는 무엇을 쓸 수 있을까요?'
  },
  /* ------------------------------------------------------------ 돌산호 */
  {
    id: 'stony-coral',
    status: 'ready',
    organism: '돌산호',
    sciName: 'Scleractinia',
    group: '바다 생물',
    functions: ['build'],
    way: { build: '바닷물에 녹아 있던 재료를 살 밑 좁은 틈에서 돌로 굳혀요' },
    kin: [
      { id: 'shipworm', why: '지나온 굴 벽에 석회를 발라 무른 몸을 지켜요' },
      { id: 'mussel', why: '바닷물 속에서 굳는 접착제로 바위에 붙어요' }
    ],
    level: 'process',
    question: '산호는 어떻게 바닷물로 돌을 만들까?',
    teaser: '살 밑의 아주 좁은 틈에서, 바닷물에 녹아 있던 재료를 불 없이 돌로 굳혀요.',
    summary: {
      problem: '산호는 몸이 무르고, 한번 자리를 잡으면 대개 옮겨 다니지 못해요. 무른 몸을 지켜 줄 단단한 집이 필요해요.',
      strategy: '살과 돌 사이의 좁은 틈으로 재료를 나르고, 틈 속의 물에서 신맛을 내는 성분을 퍼내요. 그러면 녹아 있던 재료가 옛 돌 위에 새 돌로 굳어요.',
      human: '세균으로 굳힌 바닥 타일(판매 중), 시멘트의 일부를 대신하는 가루(판매 중), 전기로 [[석회]]를 채우는 재료(연구)'
    },
    note: '산호의 돌에는 탄소가 들어 있어요. 그래서 산호가 돌을 지을수록 이산화탄소가 줄어들 것 같지만, 그렇게 간단하지 않아요. 바닷물에서 이 돌이 굳을 때에는 오히려 이산화탄소가 얼마쯤 나와요. 그래도 산호의 돌이 쌓여 생긴 산호초는 아주 소중해요. 수많은 바다 생물이 산호초에 살고, 산호초는 큰 파도를 막아 바닷가를 지켜 줘요.',
    noteMore: '바닷물에는 칼슘과, 탄소가 든 성분이 녹아 있어요. 돌이 굳을 때 이 탄소의 일부는 돌이 되고, 일부는 이산화탄소로 바뀌어 빠져나가요. 2019년에 발표한 논문을 보면, 눈에 보이지 않는 작은 알갱이로 셀 때 산호의 돌을 이루는 석회 10개가 생기면 이산화탄소 6개쯤이 나와요. 그래서 산호초는 이산화탄소를 거두기보다 내놓는 쪽이라고 알려져 있어요. 산호초를 지켜야 하는 까닭은 탄소가 아니라, 그곳에 기대어 사는 바다 생물과 사람이에요.',
    observe: {
      text: '분홍색 덤불처럼 보이지만 식물이 아니라 동물이에요. ‘폴립’이라는 아주 작은 동물 수백, 수천 마리가 얇은 살로 서로 이어져 살아요. 살 밑의 단단한 가지는 이 동물들이 지은 돌이에요. 이렇게 돌을 짓는 산호를 돌산호라고 해요. 돌의 재료는 어디에서 왔을까요? 둘레의 바닷물에는 칼슘처럼 돌의 재료가 되는 것이 녹아 있어요.',
      photo: {
        src: 'assets/img/stony-coral-colony-lizard-island.jpg',
        size: [1280, 1061],
        alt: '바닷속 바위에 자리 잡은 분홍색 산호. 굵고 짧은 가지가 사방으로 뻗어 둥근 덤불처럼 보여요',
        caption: '호주 리저드섬 바닷속에 사는 돌산호예요. 2015년 1월에 찍었어요. 학명은 스틸로포라 피스틸라타(Stylophora pistillata)이고, 이 페이지의 산호 사진은 모두 이 학명으로 불리는 산호예요.',
        credit: 'Ryan McMinds / Joe Pollock', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stylophopra_pistillata,_isla_Lizard.jpg',
        want: '바닷속에 살아 있는 돌산호 한 무리'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '구멍 하나의 지름 1 mm 이하',
        text: '살을 모두 없애면 이런 돌이 남아요. 하얀 석회로 된 돌이에요. 겉에 촘촘히 난 작은 구멍이 보이나요? 구멍 하나하나가 폴립 한 마리의 방이에요.',
        photo: {
          src: 'assets/img/stony-coral-skeleton.jpg',
          size: [1280, 960],
          alt: '하얀 산호 돌을 가까이에서 본 모습. 굵은 손가락 같은 가지마다 작은 구멍이 촘촘해요',
          caption: '돌산호(Stylophora pistillata)가 지은 돌이에요. 살은 남아 있지 않아요. 2020년 6월에 모나코 과학 센터의 연구자가 찍었어요.',
          credit: 'ALLEMAND D', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Squelette_corail.jpg',
          want: '살이 없는 같은 종의 하얀 돌'
        }
      },
      {
        label: '돋보기로',
        scale: '산호의 너비 약 2.7 cm',
        text: '이번에는 살이 있는 산호예요. 연구 팀이 유리판에서 키우고 위에서 내려다봤어요. 작은 꽃처럼 보이는 것 하나하나가 폴립이에요. 꽃잎 같은 것은 먹이를 잡는 작은 팔(촉수)이에요. 가장자리의 맑은 살은 유리 위로 얇게 퍼져 나가요. 새 돌은 바로 이 살 밑에서 생겨요.',
        photo: {
          src: 'assets/img/stony-coral-on-glass.jpg',
          size: [748, 508],
          alt: '검은 바탕 위에 둥글납작하게 퍼진 갈색 산호. 작은 꽃 같은 폴립이 수십 개 돋아 있고, 가장자리 살은 투명해요',
          caption: '유리판에서 자란 돌산호(Stylophora pistillata)를 현미경으로 찍었어요. 연구 팀은 이런 산호를 유리 밑에서도 들여다봤어요.',
          credit: 'Venn 외 4명 (2011), PLOS ONE 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0020013',
          want: '폴립이 하나하나 보이는 살아 있는 산호'
        }
      },
      {
        label: '전자현미경으로',
        scale: '방 하나의 지름 약 0.7 mm',
        text: '돌의 겉을 더 크게 본 모습이에요. 여섯 갈래로 파인 곳이 폴립이 들어앉던 방이에요. 방 안에는 칸막이 여섯 장이 바큇살처럼 서 있어요. 방과 방 사이에도 작은 돌기가 빽빽해요.',
        photo: {
          src: 'assets/img/stony-coral-cups-sem.jpg',
          size: [684, 480],
          alt: '회색 전자현미경 사진. 작은 돌기가 빽빽한 바닥에 여섯 갈래로 파인 방이 여러 개 있어요',
          caption: '홍해에서 모은 돌산호(Stylophora pistillata)의 돌이에요. 약품으로 살을 없애고, 잘 찍히도록 금을 얇게 입혔어요. 사진의 색은 바꾸지 않았어요.',
          credit: 'Conradi 외 3명 (2018), ZooKeys 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3897/zookeys.791.28775',
          want: '같은 종의 돌 겉면, 방과 칸막이가 보이는 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'coral',
      steps: [
        '산호의 살은 돌을 얇게 덮고 있어요. 살은 대개 돌에 닿아 있지만, 군데군데 떠서 좁은 틈이 생겨요. 사진처럼 유리판에서 키운 산호를 재 보니, 틈의 높이는 2~10 [[µm]]였어요. 10 µm는 머리카락 굵기의 7분의 1쯤이에요. 바닷물에 녹아 있던 돌의 재료가 살을 지나 이 틈으로 들어와요.',
        '바닷물에는 신맛을 내는 성분(수소 [[이온]])이 아주 조금 들어 있어요. 이 성분이 많으면 석회가 잘 굳지 못해요. 식초가 달걀 껍데기를 녹이는 것도 이 성분 때문이에요. 산호의 살은 신맛 성분을 틈 밖으로 퍼내요.',
        '그러면 틈 속의 물이 바뀌어요. 연구 팀이 사진 속 산호와 같은 종류의 산호에서, 틈에 아주 가는 센서를 넣어 그 물을 재 봤어요. 석회가 굳기 쉬운 정도가 바닷물의 네 배쯤이었어요. 녹아 있던 재료는 여기에서 새 돌로 굳어요. 살 속에서 먼저 뭉친 아주 작은 알갱이도 함께 달라붙는 것으로 보여요.',
        '새 돌은 옛 돌 위에, 살 바로 밑에 쌓여요. 폴립이 죽은 뒤에도 돌은 남아요. 그 위에 다른 폴립이 또 돌을 쌓아요. 이 일이 오래오래 되풀이되어 산호초가 생겨요.',
        '산호는 불을 쓰지 않아요. 실험실의 산호는 25 °C 바닷물에서 돌을 굳혔어요. 시멘트 공장은 석회암을 1,000 °C가 훨씬 넘게 달궈요. 이때 석회암과 연료에서 이산화탄소가 나와요. 그 양은 사람이 내보내는 이산화탄소 가운데 많게는 8%로 어림해요.'
      ]
    },
    principle: '물에 녹아 있는 재료를 좁은 곳으로 나르고 그곳의 물을 조금 바꾸면, 불을 때지 않고도 단단한 돌을 키울 수 있다.',
    human: [
      {
        name: '세균으로 굳힌 바닥 타일',
        text: '미국 회사 바이오메이슨(Biomason)은 산호가 돌을 짓는 법을 보고 배웠다고 밝혀요. 다만 산호의 살이 하는 일을 세균이 맡아요. 모래와 돌 알갱이에 세균을 섞고 먹이와 칼슘을 주면, 알갱이 사이에 석회가 굳어 서로 붙어요. 이 세균 시멘트는 가마를 쓰지 않아요. 덴마크 공장에서 만든 바닥 타일은 2026년 12월에도 팔고 있고, 런던의 사무실 바닥에도 깔렸어요. 2021년에는 미국 해군이 괌에서 이 회사의 방법으로 땅을 굳혀 시험용 헬리콥터 착륙장을 만들었어요.',
        photo: {
          src: 'assets/img/biocement-sand-sem.jpg',
          size: [880, 506],
          alt: '회색 전자현미경 사진. 크고 매끈한 모래알 두 개 사이에 모난 작은 알갱이가 빽빽하게 차 있어요. 오른쪽 아래에 50 µm 길이의 막대가 있어요',
          caption: '양옆의 크고 매끈한 것이 모래알이고, 그 사이를 메운 모난 알갱이가 세균으로 굳힌 석회예요. 사진 너비는 0.2 mm쯤이에요. 잘 찍히도록 금을 얇게 입혔어요. 중국 연구 팀이 2026년에 발표한 사진이고, 바이오메이슨의 제품은 아니에요.',
          credit: 'Zhang 외 8명 (2026), PLOS ONE 그림 9 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0348780',
          want: '모래알 사이를 메운 석회가 보이는 전자현미경 사진'
        }
      },
      {
        name: '시멘트의 일부를 대신하는 가루',
        text: '미국 회사 프로메테우스 머티리얼스(Prometheus Materials)는 조개껍데기와 산호초가 생기는 방법을 흉내 낸다고 밝혀요. 커다란 연못에서 기른 미세 조류가 석회를 만들어요. 미세 조류는 물속에서 햇빛으로 양분을 만드는 아주 작은 생물이에요. 이 석회를 햇볕에 말리고, 회사가 밝히지 않은 재료를 섞어, 시멘트의 일부를 대신할 가루를 만들어요. 콘크리트에는 시멘트도 여전히 들어가요. 회사는 2026년 12월 현재 미국에서 팔고 있고, 뉴욕 거버너스섬의 길에도 썼다고 밝혀요.'
      },
      {
        name: '전기로 석회를 채우는 재료',
        text: '미국 서던캘리포니아 대학교 연구 팀이 산호를 본떠 만든 재료예요. 2025년 「npj Advanced Manufacturing」에 발표했어요. 3D 프린터로 빈틈이 많은 플라스틱 뼈대를 만들고, 실험실의 전기 장치에서 물에 녹은 칼슘과 이산화탄소를 석회로 굳혀요. 이 석회가 뼈대의 빈틈에 차올라 단단해져요. 아직 연구예요. 연구 팀은 제품으로 만들 계획이라고 했지만, 2026년 12월까지 파는 제품은 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '산호는 바닷물 온도에서 돌을 굳혀요. 바닥 타일도 가마 없이 굳혀요. 그래도 재료를 만들고 나르는 데 드는 에너지까지 따져야 해요. 타일이 이산화탄소를 얼마나 줄이는지는 회사가 어림한 값만 있고, 독립된 기관의 확인은 2026년 11월에도 끝나지 않았어요.' },
        { id: 'cooperation', note: '산호초를 짓는 산호는 대부분 살 속에 미세 조류를 데리고 살아요. 산호는 미세 조류에게 안전한 집을 주고, 미세 조류는 햇빛으로 만든 양분을 나눠 줘요. 산호는 이 양분의 힘으로 돌을 지어요. 다른 돌산호(Porites)를 잰 연구 팀은, 바다가 뜨거워져 미세 조류가 많이 빠져나가면 돌 짓기가 거의 멈춘다고 보았어요.' }
      ],
      ethos: '사람은 산호를 보며, 불 없이 돌을 굳히는 길을 배우고 있어요. 모자란 점도 있어요. 세균에게 요소라는 먹이를 주면, 냄새가 아주 독한 암모니아도 함께 생겨서 잘 다루어야 해요. 타일을 굳히는 세균에게 무엇을 먹이는지는 회사 누리집에 나와 있지 않아요. 그리고 우리의 스승인 산호초는 뜨거워지는 바다에서 약해지고 있어요. 바다가 덜 뜨거워져야 산호도 이 돌 짓기를 이어 갈 수 있어요.'
    },
    papers: ['coral-gap-imaging', 'coral-gap-chemistry', 'coral-reef-carbon'],
    sourcesNote: '살 속에서 먼저 뭉치는 알갱이는 2020년 「미국국립과학원회보(PNAS)」, 미세 조류가 빠져나간 산호(2017년)와 석회에서 나오는 이산화탄소(2019년)는 「네이처 커뮤니케이션스」, 시멘트는 2019년 「Earth System Science Data」, 제주의 돌산호는 2022년 「PLOS ONE」의 논문에서 확인했어요. 산호와 미세 조류는 미국 해양대기청(NOAA), 암모니아는 미국 공군연구소, 달걀 껍데기는 과학관 익스플로라토리움, 소금 결정은 미국 항공우주국(NASA)의 자료를 봤어요. 만드는 곳의 이야기는 바이오메이슨, 타일을 파는 FRONT Materials, 프로메테우스 머티리얼스, 서던캘리포니아 대학교 누리집에서, 괌의 착륙장은 미군 누리집(DVIDS)에서 2026년 12월에 확인했어요.',
    people: [],
    outside: {
      title: '접시에서 소금 결정 키우기',
      steps: [
        '어른과 함께 해요. 실험에 쓴 소금은 먹지 않아요. 비가 이어지는 장마철에는 잘 마르지 않으니, 맑은 날이 이어질 때 해요. 소금 1작은술, 미지근한 물 2큰술, 바닥이 어두운 납작한 접시를 준비해요.',
        '물에 소금을 넣고 알갱이가 보이지 않을 때까지 저어요. 소금은 사라진 것이 아니라 물에 녹아 숨었어요. 산호가 쓰는 재료도 바닷물 속에 이렇게 숨어 있어요.',
        '소금물을 접시에 얇게 붓고, 어린 동생과 반려동물이 닿지 않는 곳에 뚜껑 없이 둬요. 하루나 이틀이 지나면 네모난 결정이 보이기 시작해요. 날마다 어디에서 먼저 굳는지 살펴봐요.',
        '휴대폰으로 결정을 가까이 찍고, 사진을 확대해 봐요. 녹아 있던 것이 다시 단단해졌어요. 다른 점도 있어요. 소금은 물이 말라서 굳었어요. 산호는 물을 말리지 않고, 물에서 신맛 성분을 퍼내어 돌을 굳혀요. 다 보면 소금을 물로 씻어 내요.'
      ],
      tip: [
        '제주 바다에도 거품돌산호라는 돌산호가 살아요. 바닷가에서 산호나 조개껍데기를 보면 그 자리에 그대로 둬요.'
      ]
    },
    think: '벽돌과 그릇, 시멘트처럼 뜨거운 불로 만드는 물건이 우리 둘레에 많아요. 그 가운데 산호처럼 물속에서 키우면 좋을 것은 무엇일까요?'
  },
  /* ------------------------------------------------------------ 흰 딱정벌레 */
  {
    id: 'white-beetle',
    status: 'ready',
    organism: '흰 딱정벌레',
    sciName: 'Cyphochilus',
    group: '곤충',
    functions: ['color', 'light'],
    way: {
      color: '투명한 실을 어지럽게 엮어, 흰 물감 없이 흰색을 내요',
      light: '얇은 비늘 속에서 빛을 이리저리 튕겨, 들어온 쪽으로 되돌려요'
    },
    kin: [
      { id: 'silver-ant', why: '은빛 털로 햇빛을 되비춰 뜨거운 한낮을 견뎌요' },
      { id: 'salvinia', why: '잎 윗면의 털 사이에 공기를 가둬 물에 젖지 않아요' }
    ],
    level: 'form',
    question: '흰 딱정벌레는 어떻게 흰 물감도 없이 이렇게 하얄까?',
    teaser: '투명한 실과 공기가 뒤엉킨 비늘이 모든 색의 빛을 되돌려 보내, 흰 물감 없이도 하얘요.',
    summary: {
      problem: '하얗게 보이려면 모든 색의 빛을 고르게 되돌려 보내야 해요. 그러려면 겉을 덮은 층이 대개 두꺼워야 해요. 그런데 날아다니는 곤충에게 두껍고 무거운 몸은 짐이 돼요.',
      strategy: '종이보다 훨씬 얇은 비늘 속에 투명한 실과 공기가 뒤엉켜 있어요. 빛은 그 사이에서 이리저리 튕기다가, 모든 색이 함께 되돌아 나와요.',
      human: '식물로 만든 흰 가루(화장품 회사에 먼저 공급), 공기 구멍으로 하얘진 플라스틱 막과 햇빛을 되비추는 도자기(연구)'
    },
    note: '이 딱정벌레는 흰 버섯 사이에 숨으려고 하얘졌을까요? 2007년 영국 엑서터 대학교의 발표에는 그렇게 여겨진다고 나와요. 하지만 아직은 짐작이에요. 버섯 곁에서 정말 눈에 덜 띄는지 시험한 연구는 찾지 못했어요. 2021년에 여러 연구를 정리한 논문도, 흰빛이 이 딱정벌레에게 어떤 도움이 되는지는 아직 분명하지 않다고 적었어요.',
    noteMore: '흰 비늘이 몸을 덜 뜨겁게 한다는 연구도 있어요. 다른 흰 딱정벌레인 골리앗꽃무지(Goliathus)의 이야기예요. 2019년에 발표한 실험에서 [[딱지날개]]에 밝은 전등을 비추자, 흰 비늘이 있을 때는 없을 때보다 많게는 7.8 °C쯤 덜 뜨거워졌어요. 하지만 골리앗꽃무지는 비늘 속 짜임이 달라요. 이 페이지의 흰 딱정벌레도 그런지는 아직 몰라요.',
    observe: {
      text: '키포킬루스(Cyphochilus)라는 무리의 딱정벌레예요. 풍뎅이의 친척이고, 인도와 중국 남부, 대만, 동남아시아에 살아요. 대만에 사는 한 종(C. insulanus)은 몸길이가 2.5~3 cm예요. 머리도 등도 다리도 하얘요. 눈은 검고, 앞으로 뻗은 갈색 더듬이가 커다래요. 몸 여기저기에 까만 점이 보이지요? 때가 묻은 것이 아니에요. 흰 비늘이 없는 자리에 까만 몸이 드러난 거예요.',
      photo: {
        src: 'assets/img/white-beetle-side.jpg',
        size: [1280, 719],
        alt: '온몸이 하얀 딱정벌레를 옆에서 찍은 사진. 검은 눈과 갈색 더듬이가 보이고, 흰 등에 까만 점이 흩어져 있어요',
        caption: '옆에서 본 흰 딱정벌레예요. 영국 셰필드 대학교 연구진이 비늘을 연구하며 찍었어요. 어느 종인지는 적혀 있지 않아요.',
        credit: 'Andy Parnell', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyphochilus_beetle_close_up.jpg',
        want: '온몸이 하얀 Cyphochilus 딱정벌레 사진'
      }
    },
    zoom: [
      {
        label: '얼굴을 가까이',
        scale: '사진 너비 약 1 cm',
        text: '얼굴과 앞다리를 가까이 봐요. 흰 칠을 한 것 같지만, 작고 길쭉한 조각이 지붕의 기와처럼 겹쳐 있어요. 이 조각이 비늘이에요. 다리에서는 비늘 사이로 까맣고 반들거리는 바탕이 보여요.',
        photo: {
          src: 'assets/img/white-beetle-face.jpg',
          size: [1280, 748],
          alt: '흰 딱정벌레의 얼굴과 앞다리. 검은 눈 아래로 갈색 더듬이가 뻗어 있고, 까만 다리가 흰 비늘로 덮여 있어요',
          caption: '같은 연구진이 찍은 얼굴 쪽 사진이에요. 갈색 방망이처럼 보이는 것은 더듬이의 끝이에요. 그 위의 검고 둥근 것이 눈이에요.',
          credit: 'Andy Parnell (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyphochilus_beetle.jpg',
          want: '흰 딱정벌레의 머리와 다리를 가까이 찍은 사진'
        }
      },
      {
        label: '돋보기로',
        scale: '비늘 길이 약 0.2 mm',
        text: '흰 비늘이 빽빽하게 누워 있어요. 비늘 하나는 길이가 0.2 mm 남짓이에요. 두께는 재는 방법에 따라 5~12 [[µm]]쯤으로, 종이 한 장의 10분의 1 안팎이에요. 이렇게 얇은 비늘이 까만 몸을 하얗게 가려요.',
        photo: {
          src: 'assets/img/white-beetle-scales.jpg',
          size: [1160, 730],
          alt: '길쭉한 흰 비늘 수백 개가 빽빽하게 누워 있고, 비늘이 없는 몇 군데는 까맣게 보여요',
          caption: '머리 바로 뒤, 앞가슴의 옆쪽이에요. 쌀알처럼 보이는 것 하나하나가 비늘이고, 비늘이 없는 자리는 까매요. 누런 비늘도 군데군데 섞여 있어요.',
          credit: 'Andy Parnell (일부)', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyphochilus_beetle.jpg',
          want: '흰 비늘 하나하나가 보이는 확대 사진'
        }
      },
      {
        label: '전자현미경으로',
        scale: '실 굵기 약 0.25 µm',
        text: '비늘을 잘라 속을 들여다봤어요. 흰 물감 같은 것은 보이지 않아요. 굵기 0.25 µm쯤인 가는 실이 제멋대로 뒤엉켜 서로 이어져 있어요. 그래도 비늘의 납작한 면과 나란히 누운 실이 많아요. 실은 [[키틴]]이라는 속이 비치는 물질이에요. 어두운 빈틈은 공기가 들어 있던 자리예요.',
        photo: {
          src: 'assets/img/white-beetle-network-sem.jpg',
          size: [1058, 714],
          alt: '굵기가 고르지 않은 실이 어지럽게 뒤엉켜 이어지고, 그 사이로 어두운 빈틈이 보이는 흑백 사진',
          caption: '비늘 하나를 자른 면을 [[주사전자현미경]]으로 찍어서 색이 없어요. 오른쪽 아래 막대가 2 µm예요. 비늘은 자를 때 속이 눌리고 뒤틀리기 쉬워서, 자르기 전에는 빈틈이 이보다 더 많았을 거예요.',
          credit: 'Burresi 외 7명 (2014), Scientific Reports 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/srep06075',
          want: '비늘을 자른 면의 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'whitebeetle',
      steps: [
        '햇빛에는 빨강부터 보라까지 여러 색이 섞여 있어요. 무언가가 그 색들을 모두 고르게 사방으로 되돌려 보내면, 우리 눈에는 하얗게 보여요. 흰 물감이 꼭 있어야 하는 것은 아니에요.',
        '비늘의 실은 속이 비치는 물질이에요. 그것으로 빈틈없는 판을 만들면 빛이 거의 그대로 지나가요. 뒤가 비쳐 보일 뿐, 하얗지 않아요. 비늘이 하얀 것은 실 사이사이에 공기가 있기 때문이에요.',
        '빛은 공기와 실이 만나는 곳마다 꺾이거나 튕겨요. 실이 제멋대로 뒤엉켜 있으니, 빛도 이리저리 여러 번 방향을 바꿔요. 그러다 많은 빛이 들어온 쪽으로 되돌아 나와요.',
        '모르포나비의 비늘에는 얇은 층이 선반처럼 가지런히 쌓여 있어서, 파란빛만 골라 세게 되돌려요. 이 딱정벌레의 뒤엉킨 실은 어느 한 색만 편들지 않아요. 빨강도 초록도 파랑도 함께 되돌아 나와요. 그래서 하얘요.',
        '구름과 눈, 거품이 하얀 까닭도 같아요. 투명한 물이나 얼음이 공기와 잘게 섞여 빛을 흩어요. 이 딱정벌레는 그 일을 아주 얇은 비늘로 해내요. 그런데도 빛 100 가운데 70 넘게 되돌려 보내요.'
      ]
    },
    principle: '속이 비치는 물질도 공기와 잘게 뒤엉키면 빛을 이리저리 튕겨 모든 색을 고르게 되돌려 보내고, 그래서 하얗게 보인다.',
    human: [
      {
        name: '식물로 만든 흰 가루',
        text: '세프리파이(Seprify)는 영국 케임브리지 대학교의 연구에서 나온 스위스 회사예요. 이 딱정벌레의 비늘에서 실마리를 얻었다고 밝혀요. 식물의 [[셀룰로스]]를 작은 알갱이로 만들어, 흰색을 내는 데 쓰는 [[이산화타이타늄]]을 대신하려고 해요. 유럽연합은 2022년에 이산화타이타늄을 식품 첨가물로 쓰지 못하게 했어요. 한국에서는 식빵과 면류, 김치처럼 정해진 식품에는 쓰지 못하고, 다른 식품에는 쓸 수 있어요. 회사는 2026년 2월, 유럽의 화장품 회사들에 자외선 차단을 돕는 가루를 공급하기 시작했다고 알렸어요. 식품과 페인트에 넣는 가루는 다른 회사들이 시험해 보도록 내놓았어요. 이 가루를 넣었다고 밝힌 상품은 2026년 12월까지 찾지 못했어요.',
        photo: {
          src: 'assets/img/cellulose-white-film.jpg',
          size: [496, 366],
          alt: '영어 글자가 네 줄 인쇄된 종이 한가운데에 놓인 둥글고 하얀 막. 막이 덮은 글자는 보이지 않아요',
          caption: '셀룰로스 알갱이를 모아 만든 흰 막이에요. 두께가 9 µm인데도 아래 글자를 가려요. 케임브리지 대학교 연구진이 시험 삼아 만든 막이고, 회사의 제품은 아니에요.',
          credit: 'Yang 외 3명 (2022), ACS Nano 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1021/acsnano.1c09198',
          want: '셀룰로스 알갱이로 만든 얇은 흰 막 사진'
        }
      },
      {
        name: '공기 구멍으로 하얘진 플라스틱 막',
        text: '독일 카를스루에 공과대학교(KIT) 연구진은 이 딱정벌레를 본떠, 투명한 플라스틱 막 속에 아주 작은 공기 구멍을 가득 냈어요. 2017년에 발표한 실험에서 막은 하얗게 바뀌었지만, 딱정벌레만큼 하얘지려면 20 µm쯤으로 더 두꺼워야 했어요. 2018년에는 케임브리지 대학교 연구진과 함께, 다른 방법으로 만든 두께 4 µm인 막이 빛 100 가운데 75쯤을 되돌려 보냈다고 발표했어요. 2019년에는 영국 셰필드 대학교가 이끈 연구진도, 두께는 비늘과 비슷하고 빛은 조금 더 많이 되비추는 막을 발표했어요. 모두 연구실에서 시험해 본 막이에요.',
        photo: {
          src: 'assets/img/white-beetle-plastic-film.jpg',
          size: [1100, 490],
          alt: '검은 바닥에 놓인 흰 딱정벌레와, 그 오른쪽에 핀셋으로 들고 있는 하얗고 네모난 판',
          caption: '왼쪽은 흰 딱정벌레(C. insulanus), 오른쪽은 2018년에 발표한 막이에요. 투명한 플라스틱 판에 4 µm 두께로 입혔는데도 하얗게 보여요.',
          credit: 'Syurik 외 4명 (2018), Advanced Functional Materials 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/adfm.201706901',
          want: '흰 딱정벌레와 구멍 난 흰 플라스틱 막을 나란히 놓은 사진'
        }
      },
      {
        name: '햇빛을 되비추는 흰 도자기',
        text: '흰색은 햇빛을 되비춰 건물을 덜 뜨겁게 하는 데도 쓸모가 있어요. 홍콩시립대학교와 홍콩이공대학교 연구진은 이 딱정벌레의 흰 비늘에서 실마리를 얻어, 속에 작은 구멍이 가득한 도자기를 구웠어요. 2023년 「사이언스」에 발표한 실험에서 이 도자기는 햇빛의 99.6%를 되비췄어요. 연구를 이끈 교수 한 사람이 함께 세운 회사가 누리집에 바닥용 도자기를 올렸어요. 하지만 이 연구의 도자기와 같은 것인지는 2026년 12월까지 적혀 있지 않았어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '같은 재료라도 빈틈없이 뭉치면 속이 비치고, 실로 뒤엉키면 하얘요. 흰색을 만든 것은 재료가 아니라 짜임이에요. 사람이 만든 막도 재료는 그대로 두고 공기 구멍만 내어 하얘졌어요.' },
        { id: 'limits', note: '곤충은 몸에서 만들 수 있는 몇 가지 재료만 써요. 날아야 하니 몸도 가벼워야 해요. 연구자들은 그 한계 안에서 얇고 가벼운 흰색이 다듬어졌다고 봐요.' }
      ],
      ethos: '딱정벌레는 보통의 온도와 압력에서 이 짜임을 지어요. 카를스루에 연구진은 막에 작은 구멍을 내려고, 처음에는 우리 둘레의 공기가 누르는 힘의 500배쯤 되는 압력을 걸었어요. 나중에는 플라스틱을 녹인 액체를 말려서 구멍을 내는 길도 찾았어요. 흰 물건을 바꿀 때는 무엇으로 만드는지와 함께, 어떻게 만드는지도 따져 봐야 해요.'
    },
    papers: ['white-beetle-2007', 'white-beetle-scattering', 'white-beetle-foam-film'],
    sourcesNote: '버섯 이야기는 영국 엑서터 대학교의 2007년 발표에, 사는 곳은 세계생물다양성정보기구(GBIF)의 기록에 있어요. 비늘의 길이와 12 µm 두께, 셰필드의 막은 Burg 외 25명(2019), 4 µm 막은 Syurik 외 4명(2018), 흰빛의 쓸모와 배추흰나비는 Jacucci 외 4명(2021)의 논문을 따랐어요. 골리앗꽃무지는 Xie 외 5명(2019)의 논문 요약, 도자기는 Lin 외 10명(2023)의 논문 요약과 두 대학교의 발표, 아이투쿨(i2Cool) 누리집을 따랐어요. 구름과 눈, 거품 이야기는 미국 항공우주국(NASA)과 미국물리학회, 「피직스 투데이」의 글에 있어요. 흰 가루는 세프리파이 누리집, 이산화타이타늄 규칙은 유럽연합 집행위원회의 글과 식품의약품안전처 고시에서 확인했어요.',
    people: [],
    outside: {
      title: '투명한 물과 공기로 흰색 만들기',
      steps: [
        '물이 든 둥근 병은 돋보기처럼 햇빛을 모아 불을 낼 수 있어요. 그래서 벽이 평평하고 뚜껑이 꼭 닫히는, 작고 네모난 투명 플라스틱 통을 써요. 물을 3분의 1쯤 담고, 투명한 주방 세제를 두세 방울 넣어요. 세제를 넣은 물은 마시지 않아요. 통 뒤에 손가락을 대 봐요. 물 너머로 손가락이 보여요.',
        '뚜껑을 꼭 닫고, 물이 새도 괜찮은 싱크대에서 30초쯤 세게 흔들어요. 물 위로 흰 거품이 가득 차올라요. 이번에는 거품 뒤에 손가락을 대 봐요. 손가락이 보이지 않아요. 흰 물감은 넣지 않았어요. 흔들 때 새로 섞여 들어간 것은 공기뿐이에요.',
        '거품을 가까이에서 봐요. 큰 방울 하나는 속이 비쳐요. 작은 방울이 많이 모인 곳은 하얘요. 빛이 방울의 얇은 막을 만날 때마다 꺾이거나 튕기기 때문이에요.',
        '통을 가만히 두고, 30분쯤 지날 때마다 다시 봐요. 작은 방울은 사라지고 큰 방울이 많아져요. 몇 시간이 걸리기도 해요. 큰 방울만 남은 곳은 더는 하얗지 않고 속이 비쳐요. 흰색은 물에도 세제에도 있지 않았어요. 물과 공기가 잘게 섞인 짜임에 있었어요. 다 보면 물을 버리고 통을 헹궈요.'
      ],
      tip: ['공원 산책길이나 학교 화단에서 배추흰나비를 만나면 잡지 말고 눈으로만 봐요. 배추흰나비의 날개가 하얀 것은, 비늘에 가득한 작은 알갱이가 빛을 흩기 때문이에요. 뒤엉킨 실과는 다른 방법으로 하얘진 거예요.'],
      guides: [
        { title: '햇빛이 모여 나는 불(한국화재보험협회)', url: 'https://www.kfpa.or.kr/webzine/202009/sub/disasters6.html' }
      ]
    },
    think: '눈이 녹아 투명한 물이 되면, 흰색은 어디로 갈까요?'
  },
  /* ------------------------------------------------------------ 물범 수염 */
  {
    id: 'seal-whisker',
    status: 'ready',
    organism: '물범 수염',
    sciName: 'Phoca vitulina',
    group: '바다 생물',
    functions: ['sense'],
    way: { sense: '앞서간 것이 물에 남긴 소용돌이를 수염으로 느끼며 따라가요' },
    kin: [
      { id: 'ant-trail', why: '앞선 개미가 길에 남긴 냄새를, 뒤따르는 개미가 따라가요' },
      { id: 'geese', why: '앞선 새가 남긴 공기의 흐름을, 뒤따르는 새가 받아 써요' }
    ],
    level: 'process',
    question: '눈을 가린 물범은 앞서간 것을 어떻게 뒤쫓을까?',
    teaser: '물속을 지나간 것은 작은 소용돌이를 남기고, 물범은 그 흔적을 수염으로 느껴요.',
    summary: {
      problem: '물범은 어둡고 흐린 물에서도 먹이를 찾아야 해요. 하지만 돌고래처럼 소리를 내보내 메아리로 찾는 능력은 없는 것으로 보여요.',
      strategy: '물고기가 헤엄치고 지나간 자리에는 작은 소용돌이가 남아요. 물범은 수염을 앞으로 펴서 그 흔적을 느끼고, 지나간 길을 따라가요.',
      human: '지나간 흔적을 느끼는 로봇의 수염(연구), 앞에 있는 물체를 알아맞히는 수염 막대(연구), 가장자리가 물결 모양인 터빈 날개(연구)'
    },
    note: '물범 수염은 굵기가 물결처럼 바뀌어서 헤엄쳐도 떨리지 않는다는 이야기가 널리 퍼져 있어요. 그런데 연구 결과는 서로 달라요. 2010년 연구에서는 물범 수염을 흔드는 힘이 바다사자의 매끈한 수염을 흔드는 힘보다 훨씬 작았어요. 2013년 연구에서는 물결 모양 수염도 매끈한 수염과 비슷하게 떨렸어요. 모양이 얼마나 도움이 되는지는 아직 논쟁 중이에요.',
    noteMore: '2013년 연구에서는 모양보다 방향이 중요했어요. 수염의 납작한 면으로 물살을 받으면, 얇은 모서리로 받을 때보다 떨리는 횟수는 줄었어요. 대신 한 번에 훨씬 크게 흔들려서, 움직이는 속도는 최대 60배가 됐어요. 2017년 연구에서는 물범 한 마리의 눈 위 수염에 센서를 달았어요. 흔적 없는 물을 헤엄칠 때도 1초에 100~200번 떨렸어요. 2026년 연구에서는 물범 수염이 더 작게 떨렸지만, 바다사자 수염과 하나씩만 견줬어요. 수염이 매끈한 바다사자도 눈을 가린 채 흔적을 따라갔지만, 흔적이 오래될수록 물범보다 서툴렀어요.',
    observe: {
      text: '입 양쪽으로 뻗은 희고 긴 수염이 먼저 눈에 띄어요. 몇몇 수염 끝에는 물방울이 맺혀 있어요. 사진 속 동물은 잔점박이물범이에요. 이름처럼 등에 까만 잔점이 많아요. 이 페이지에서 만날 물범 헨리도 같은 종이에요. 우리나라 바다에는 아주 비슷하게 생긴 점박이물범이 살아요.',
      photo: {
        src: 'assets/img/seal-whisker-face.jpg',
        size: [1280, 853],
        alt: '연한 청록색 물가에 가슴을 걸치고 이쪽을 보는 물범. 입 양쪽에서 희고 긴 수염이 여러 가닥 뻗어 있고, 회색 등에는 까만 잔점이 흩어져 있어요',
        caption: '물가에 가슴을 걸친 잔점박이물범이에요. 2016년 9월 캐나다 퀘벡주의 생펠리시앵 동물원에서 찍었어요.',
        credit: '0x010C (일부)', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:2016-09_zoo_sauvage_de_Saint-F%C3%A9licien_-_Phoca_vitulina_02.jpg',
        want: '수염이 또렷한 잔점박이물범의 얼굴'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '가장 긴 수염 약 9 cm',
        text: '위에서 내려다본 잔점박이물범이에요. 수염은 입 양쪽에만 있지 않아요. 눈 위에도 몇 가닥이 나 있어요. 한 마리에 하나씩 가장 긴 수염을 골라 재 보니, 잔점박이물범은 평균 8.7 cm였고 점박이물범은 9.1 cm였어요.',
        photo: {
          src: 'assets/img/seal-whisker-above.jpg',
          size: [1280, 960],
          alt: '잿빛 물에 떠 있는 물범의 머리를 위에서 본 모습. 콧구멍과 두 눈이 보이고, 입 둘레에는 희고 긴 수염이, 눈 위에는 흰 수염이 몇 가닥 있어요',
          caption: '프랑스 브레스트의 수족관 오세아노폴리스에서 2017년 9월에 찍은 잔점박이물범이에요.',
          credit: 'Gzen92', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Phoque_veau-marin_(Phoca_vitulina)_(2).jpg',
          want: '위에서 본 물범의 머리와 수염'
        }
      },
      {
        label: '물속에서',
        scale: '수염을 앞으로 편 순간',
        text: '물범은 수염을 앞으로 펼 수 있어요. 실험에서 물범은 흔적을 찾기 시작할 때 수염을 가장 앞으로 뻗고, 고개를 좌우로 조금씩 흔들었어요. 야생의 북방코끼리물범도 어두운 바닷속에서 먹이를 찾을 때 수염을 앞으로 폈어요. 볼에 단 작은 카메라에 그 모습이 찍혔어요.',
        photo: {
          src: 'assets/img/seal-whisker-underwater.jpg',
          size: [1076, 772],
          alt: '청록색 물속에서 헤엄치는 물범의 얼굴. 입 둘레에서 희고 긴 수염 수십 가닥이 사방으로 넓게 벌어져 있어요',
          caption: '헤엄치며 수염을 앞으로 편 잔점박이물범이에요. 연구진이 [[고속 카메라]]로 물속에서 찍은 영상의 한 장면이에요.',
          credit: 'Murphy 외 4명 (2013), PLOS ONE 그림 5 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0069872',
          want: '물속에서 수염을 앞으로 편 물범'
        }
      },
      {
        label: '돋보기로',
        scale: '굵은 곳 사이 약 3.3 mm',
        text: '위의 수염은 매끈해요. 아래의 물범 수염은 굵은 곳과 가는 곳이 번갈아 나와서 가장자리가 물결 같아요. 자른 면은 두 수염 모두 동그라미가 아니라 납작한 타원이에요. 점박이물범의 수염도 물결 모양이고, 굵은 곳 사이는 약 4 mm예요.',
        photo: {
          src: 'assets/img/seal-whisker-smooth-wavy.jpg',
          size: [1280, 774],
          alt: '확대한 수염 두 가닥. 위의 A는 가장자리가 곧고 매끈하고, 아래의 B는 굵은 곳과 가는 곳이 번갈아 나와요. 0에서 5 mm까지 표시한 자가 함께 있어요',
          caption: 'A는 캘리포니아바다사자, B는 잔점박이물범의 수염이에요. 자에 적힌 0부터 5까지가 5 mm예요.',
          credit: 'Murphy 외 4명 (2013), PLOS ONE 그림 1', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0069872',
          want: '매끈한 수염과 물결 모양 수염'
        }
      }
    ],
    how: {
      diagram: 'sealwhisker',
      steps: [
        '물고기가 헤엄치면 꼬리 뒤에 작은 소용돌이가 생겨요. 물고기가 지나간 뒤에도 이 흔적은 잠시 남아요. 2000년에 발표한 실험에서는 금붕어가 지나간 잔잔한 물을 재 보았어요. 30초가 지나도 소용돌이 모양이 또렷하게 남기도 했어요. 10 cm 길이의 금붕어 뒤에서는 3분이 지나도 물의 움직임이 남아 있었어요.',
        '물범이 이 흔적을 쓸 수 있을까요? 독일 연구 팀은 잔점박이물범 헨리의 눈을 가리고, 물고기 대신 작은 잠수함을 먼저 보냈어요. 잠수함이 멈춘 뒤에 헨리가 출발했어요. 2001년에 발표한 이 실험에서 헨리는 326번 가운데 256번 잠수함을 찾아냈어요.',
        '잠수함이 도중에 방향을 바꾸면 헨리는 지름길로 가지 않았어요. 잠수함이 꺾은 자리에서 똑같이 꺾었어요. 스타킹으로 만든 덮개로 수염을 가리자, 30번 가운데 한 번도 찾지 못했어요. 소리가 아니라 수염으로 흔적을 따라갔다는 뜻이에요. 물살에 수염이 움직이면, 거기에 이어진 신경이 그 움직임을 뇌로 전해요.',
        '흔적은 시간이 지나면 흐려져요. 2010년에 발표한 실험에서 헨리는 플라스틱 지느러미가 어느 쪽으로 지나갔는지 맞혔어요. 5초 뒤에는 94%, 35초 뒤에는 71%가 맞았어요. 40초 뒤부터는 그냥 찍는 것과 다르지 않았어요.',
        '물범이 헤엄치면 제 수염 뒤에도 소용돌이가 생겨요. 그 때문에 수염이 스스로 떨리면 남의 흔적을 느끼기 어려울 수 있어요. 2010년의 다른 연구에서는 물결 모양이 이 떨림을 줄인다고 보았어요. 살아 있는 물범에게 얼마나 도움이 되는지는 아직 몰라요.'
      ]
    },
    principle: '움직이는 것은 지나간 자리에 흐름의 흔적을 남기므로, 그 흔적을 느끼면 눈에 보이지 않는 것도 뒤쫓을 수 있다.',
    human: [
      {
        name: '지나간 흔적을 느끼는 로봇의 수염',
        text: '미국 스탠퍼드 대학과 중국의 두 대학이 2026년 8월에 공개한 연구예요. 물범 수염을 본떠 납작하고 물결 모양인 수염을 만들고, 작은 물속 로봇 앞에 하나 달았어요. 수영장에서 물고기 꼬리처럼 흔들리는 판이 먼저 지나가고, 몇 초 뒤에 로봇이 그 길로 들어섰어요. 로봇은 수염이 휘는 신호만으로 곧장 갈지 꺾을지를 정해, 20번 가운데 17번 맞는 길을 골랐어요. 갈림길 하나를 고른 것이고, 물범처럼 흔적을 계속 따라간 것은 아니에요. 다른 연구자들의 심사를 받기 전에 공개한 글이에요.'
      },
      {
        name: '앞에 있는 물체를 알아맞히는 수염 막대',
        text: '중국 톈진대학교 연구 팀이 2024년에 발표한 막대예요. 물범 수염의 모양을 30배로 키워 3D 프린터로 만들고, 물이 흐르는 수조에 매달았어요. 그 앞에 굵기와 모양이 다른 막대를 하나씩 세우면, 뒤로 흘러오는 소용돌이도 달라져요. 컴퓨터 프로그램은 수염 막대가 받는 힘만 보고 앞의 물체를 알아맞히는 법을 배웠어요. 처음 보는 신호로 시험하자, 아홉 가지 물체와 ‘아무것도 없음’을 84%쯤 맞게 가려냈어요. 서로 헷갈리는 물체도 있어서, 연구진은 더 다듬어야 한다고 적었어요.',
        photo: {
          src: 'assets/img/seal-whisker-rod-channel.jpg',
          size: [1280, 1100],
          alt: '벽이 투명한 실험 수조에 연한 회색 막대 두 개가 매달려 있어요. 왼쪽 막대는 곧고, 오른쪽 막대는 굵기가 물결처럼 바뀌어요',
          caption: '톈진대학교의 실험 수조예요. 왼쪽 곧은 막대가 알아맞힐 물체이고, 오른쪽 물결 모양 막대가 물범 수염을 본뜬 거예요. 그 위에 힘을 재는 센서가 있어요.',
          credit: 'Mao 외 6명 (2024), Sensors 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/s24165418',
          want: '물범 수염을 본뜬 막대를 시험하는 수조'
        }
      },
      {
        name: '가장자리가 물결 모양인 터빈 날개',
        text: '미국 항공우주국(NASA)과 동료 연구진은 엔진 속에서 뜨거운 바람을 받아 도는 터빈 날개의 앞쪽 가장자리를 물범 수염처럼 물결 모양으로 바꿔 봤어요. 2015년에 발표한 계산에서는 날개가 받는 [[공기 저항]]이 최대 절반까지 줄었어요. [[풍동]]에서 재 보니 날개 뒤의 공기도 조금 덜 흐트러졌어요. 흔적을 느끼려는 것이 아니라, 수염의 모양만 빌려 공기 저항을 줄이려는 시도예요. 실제 엔진에 쓰였다는 기록은 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '돌고래는 소리를 내보내 메아리로 먹이를 찾아요. 물범은 앞서간 것이 이미 남긴 물의 움직임을 느껴요. 이렇게 해서 힘을 얼마나 아끼는지는, 이 페이지에 나온 연구에서는 재지 않았어요.' },
        { id: 'limits', note: '잘 보이지 않는 물에서, 물범은 물의 움직임을 단서로 삼아요. 그 단서는 오래가지 않아요. 잔잔한 물에서도 헨리가 방향을 알아본 것은 35초까지였고, 따라간 흔적은 길이로 치면 40 m쯤까지였어요. 이 실험들은 작은 잠수함과 플라스틱 지느러미로 했고, 살아 있는 물고기를 쫓는 모습을 본 것은 아니에요. 물범이 180 m 앞의 청어도 찾는다는 글이 있지만, 방해하는 물살이 없고 흔적도 흐려지지 않는다고 치고 어림한 거리예요.' }
      ],
      ethos: '보이지 않는 것을 찾으려고 꼭 빛이나 소리를 내보낼 필요는 없어요. 이미 남아 있는 흔적을 조용히 느끼는 길도 있어요. 하지만 사람이 만든 수염은 아직 대부분 수영장과 실험 수조에서 시험하는 단계예요. 2026년 12월까지 물범 수염을 본떠 파는 제품은 찾지 못했어요. 우리나라 바다의 점박이물범은 천연기념물이자 해양보호생물이에요. 배울 것이 많은 이웃이니, 살 곳도 함께 지켜야 해요.'
    },
    papers: ['seal-trail-following', 'seal-fin-direction', 'whisker-angle-vibration'],
    sourcesNote: '2001년 실험은 미국과학진흥협회 보도자료와 워싱턴 대학교의 어린이용 글, 금붕어의 흔적은 Hanke 외 2명(2000), 바다사자는 Gläser 외 4명(2011)의 논문 요약에서 봤어요. 눈을 가린 바다사자와 40 m는 Miersch 외 8명(2011), 수염의 떨림은 Hanke 외 8명(2010), Murphy 외 4명(2017), Gupta 외 4명(2026), 크기는 Ginter 외 3명(2012), 북방코끼리물범은 Adachi 외 7명(2022), 180 m는 Kamat 외 5명(2023)의 논문에 나와요. 로봇은 Li 외 9명(2026), 터빈 날개는 Shyam 외 5명(2015), 점박이물범은 『한국민족문화대백과사전』과 서울대공원 소식(2021), 접시 실험은 일본기계학회의 글을 참고했어요.',
    people: [],
    outside: {
      title: '접시 위에 소용돌이 남기기',
      steps: [
        '우유 알레르기가 있으면 보기만 해요. 실험에 쓴 우유와 커피는 마시지 않아요. 넓은 접시에 흰 우유를 1 cm쯤 부어요. 작은 컵에 미지근한 물을 서너 숟가락 담고, 크림과 설탕이 들지 않은 블랙 인스턴트커피를 한 봉지만 타요. 너무 진하면 우유 밑으로 가라앉을 수 있어요.',
        '우유가 잔잔해지면, 커피를 뜬 숟가락 끝을 우유에 살짝 대고 한가운데에 조금 흘려 띄워요. 나무젓가락 하나를 접시 가장자리에 똑바로 세워 바닥에 가볍게 대요. 커피를 가로질러 반대쪽까지 천천히 그어요. 한 뼘을 가는 동안 셋을 세면 알맞아요. 끝까지 갔으면 젓가락을 살짝 들어 빼요.',
        '지나간 자리를 봐요. 커피가 동글게 말려 있어요. 젓가락은 없는데, 소용돌이는 잠깐 더 돌아요. 물범이 수염으로 느끼는 것이 이렇게 남은 물의 움직임이에요.',
        '이제 둘이 해 봐요. 우유를 저어 먼저 생긴 무늬를 지우고, 잔잔해지면 커피를 새로 띄워요. 한 사람이 돌아선 사이에, 다른 사람이 젓가락을 한 번 그어요. 다섯을 센 뒤 돌아보고, 젓가락이 어느 쪽으로 갔는지 맞혀 봐요. 커피가 끌려간 쪽을 보면 돼요.'
      ],
      tip: [
        '커피 무늬는 우유가 멈춘 뒤에도 남아요. 하지만 물범이 느끼는 것은 무늬가 아니라 물의 움직임이에요. 얕은 접시에서는 움직임이 곧 사라져요. 젓가락을 뺀 뒤 소용돌이가 멈출 때까지 몇을 셀 수 있는지 재 봐요.',
        '물범을 보고 싶으면 수족관이나 영상에서 만나요. 입가의 수염이 뒤로 누웠는지, 앞으로 펴졌는지 살펴봐요. 물범이 쉬는 바닷가나 바위로는 찾아가지 않아요. 바닷가에서 마주치면 절대 가까이 가지 말고, 어른이 119나 해양경찰에 알려요.'
      ],
      guides: [
        { title: '우유와 식용 색소로 보는 소용돌이(캐나다 과학관 인지니엄, 영어)', url: 'https://ingenium.ca/en/learn/teachers-zone/resources/a-viscous-vortex/' },
        { title: '접시 위의 소용돌이 줄(해양학자 미르얌 글레스머, 영어)', url: 'https://mirjamglessmer.com/2015/02/23/vortex-streets-on-a-plate/' },
        { title: '바닷가에서 물범을 봤을 때(해양환경정보포털)', url: 'https://www.meis.go.kr/mes/marineLife/protection/view4.do' }
      ]
    },
    think: '사람이 방 안을 지나가면 공기에도 흔적이 남을까요? 그런 흔적을 느끼는 센서가 있다면 어디에 쓰고 싶나요?'
  },
  /* ------------------------------------------------------------ 지렁이 */
  {
    id: 'earthworm',
    status: 'ready',
    organism: '지렁이',
    sciName: 'Lumbricus terrestris',
    group: '동물',
    functions: ['pass'],
    way: { pass: '굵어진 마디로 굴 벽을 눌러 버티고, 가늘어진 마디를 앞으로 뻗어요' },
    kin: [
      { id: 'elephant', why: '뼈 없는 코도 가늘어진 만큼 길어지고, 짧아진 만큼 굵어져요' },
      { id: 'gecko', why: '발가락 밑의 아주 가는 강모를 벽에 바짝 대어 붙어요' }
    ],
    level: 'process',
    question: '지렁이는 다리도 뼈도 없이 어떻게 흙 속을 나아갈까?',
    teaser: '물주머니 같은 마디가 굵어지면 굴 벽을 눌러 버티고, 가늘어지면 앞으로 뻗어요.',
    summary: {
      problem: '흙 속의 굴은 좁아서 다리나 바퀴가 움직일 틈이 없어요. 굴이 없는 곳은 흙이 꽉 막고 있어요. 그런데 지렁이에게는 흙을 밀어낼 단단한 뼈도 없어요.',
      strategy: '지렁이의 몸은 액체가 든 주머니 같은 마디가 한 줄로 이어져 있어요. 굵고 짧아진 마디는 굴 벽을 눌러 버티고, 가늘고 길어진 마디는 앞으로 뻗어요. 굵은 곳이 몸을 따라 물결처럼 지나가면 온몸이 나아가요.',
      human: '공장 배관 속을 기어가며 청소하는 로봇(빌려주는 중), 젤을 채운 칸 다섯 개로 기는 로봇(연구), 그물 몸통으로 기는 로봇(연구)'
    },
    note: '지렁이를 자르면 두 마리가 된다고 아는 사람이 많아요. 하지만 영국지렁이학회(Earthworm Society of Britain)는 잘려 나간 꼬리는 죽는다고 설명해요. 머리 쪽은 살아남아 꼬리가 다시 자라기도 해요. 뒤쪽에서 머리가 다시 자라는 일은 몇몇 종에서만 알려졌어요. 어느 쪽이든 큰 상처이니, 일부러 자르지 않아요.',
    noteMore: '비가 오면 지렁이가 땅 위로 나오는 까닭은 아직 다 밝혀지지 않았어요. 2008년에 발표한 대만 연구에서는 두 종의 지렁이가 서로 달랐어요. 물에 잠기면 오래 버티지 못하는 종은 큰비가 온 밤에 밖으로 나왔고, 더 오래 버티는 종은 나오지 않았어요. 영국지렁이학회에 따르면, 땅이 젖으면 옮겨 가기 쉬워서 나온다는 설명에 증거가 가장 많아요.',
    observe: {
      text: '땅 위로 나온 지렁이를 보면, 몸에 고리 같은 마디가 촘촘해요. 사진에서는 끝이 뾰족하고 주황빛 띠에 더 가까운 쪽이 머리예요. 이 지렁이는 몸을 짧고 굵게 움츠렸어요. 기어갈 때는 훨씬 길고 가늘어져요. 그리고 굵은 곳과 가는 곳이 몸을 따라 물결처럼 지나가요.',
      photo: {
        src: 'assets/img/earthworm-on-leaves.jpg', size: [1280, 840],
        alt: '젖은 갈색 낙엽 위에 놓인 짧고 굵은 적갈색 지렁이. 온몸에 고리 같은 마디가 촘촘하고, 몸 가운데쯤에 주황빛 띠가 있어요',
        caption: '2016년 4월 덴마크에서 찍은 지렁이(Lumbricus terrestris)예요. 유럽에 흔해서, 이 페이지에서는 ‘유럽 지렁이’라고 불러요. 다른 사진 속 지렁이도 모두 유럽 지렁이예요.',
        credit: 'Donald Hobern (일부)',
        license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lumbricus_terrestris_(26598731056).jpg',
        want: '마디와 주황빛 띠가 보이는 지렁이 온몸'
      }
    },
    zoom: [
      {
        label: '돋보기로', scale: '마디 여덟 개쯤',
        text: '마디 하나하나가 고리처럼 부풀어 있어요. 몸속에서는 근육으로 된 칸막이가 마디 사이를 막고 있어요. 아래쪽 가장자리에 아주 작은 가시처럼 돋은 것은 [[강모]]예요. 이 종은 첫 마디만 빼고 마디마다 여덟 개씩 있어요. 우리나라 밭에 흔한 왕지렁이 무리에는 한 마디에 강모가 백 개 넘게 난 종도 있어요.',
        photo: {
          src: 'assets/img/earthworm-segments.jpg', size: [1100, 732],
          alt: '가까이서 본 지렁이 몸의 일부. 분홍빛 갈색 마디가 부푼 고리처럼 줄지어 있고, 아래쪽 가장자리에 짧은 금빛 가시가 드문드문 돋아 있어요',
          caption: '2021년 1월 네덜란드에서, 눈이 녹는 길 위를 기어가던 지렁이예요. 나무판 위에서 찍은 뒤, 발견한 자리에 놓아줬어요.',
          credit: 'Rhetos (일부)',
          license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Winterregenwurmsegmente.jpg',
          want: '강모가 보이는 마디'
        }
      },
      {
        label: '현미경으로', scale: '몸을 가로로 자른 면',
        text: '몸을 가로로 얇게 자른 모습이에요. 살갗 바로 안쪽의 얇은 띠는 몸을 빙 두른 근육이에요. 그 안쪽의 두꺼운 빗살무늬 띠는 머리에서 꼬리 쪽으로 뻗은 근육이에요. 이 두 근육이 마디의 모양을 바꿔요. 안쪽의 빈 곳은 살아 있을 때 액체로 차 있어요. 한가운데에 있는 것은 창자예요.',
        photo: {
          src: 'assets/img/earthworm-section.jpg', size: [1280, 733],
          alt: '분홍빛과 보랏빛으로 물든 타원 모양 단면. 가장자리의 얇은 띠 안쪽에 두꺼운 빗살무늬 띠가 있고, 넓은 빈 곳 한가운데에 주름진 창자가 있어요',
          caption: '얇게 자른 조각에 색을 들여 찍은 현미경 사진이에요. 살아 있는 지렁이의 속은 이런 색이 아니에요.',
          credit: 'Josef Reischig (일부)',
          license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Common_earthworm_(26_2_18)_Cross-section.jpg',
          want: '두 겹의 근육이 보이는 단면'
        }
      },
      {
        label: '전자현미경으로', scale: '강모 한 개',
        text: '뿔처럼 솟은 것이 강모 한 개예요. 지렁이는 강모를 내밀었다가 다시 집어넣을 수 있어요. 마디가 굵어질 때 강모를 내밀어 벽을 붙잡아요. 그래서 몸이 뒤로 미끄러지지 않아요.',
        photo: {
          src: 'assets/img/earthworm-bristle-sem.jpg', size: [1280, 948],
          alt: '흑백 전자현미경 사진. 주름진 살갗이 언덕처럼 솟은 곳에 끝이 뭉툭한 뿔 같은 강모가 서 있고, 그 뒤에 또 하나가 흐릿하게 보여요',
          caption: '옆에서 본 강모예요. 뒤쪽에 또 하나가 흐릿하게 보여요. 전자현미경 사진이라 색이 없어요.',
          credit: 'G Lens Microscopist (Claire Hildebrand, Audrey Chrisman)',
          license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Earthworm_setae.jpg',
          want: '크게 본 강모'
        }
      }
    ],
    how: {
      diagram: 'earthworm',
      steps: [
        '마디는 물을 채운 풍선과 비슷해요. 속에 든 액체는 눌러도 줄어들지 않고, 칸막이가 있어 옆 마디로 흘러가지도 않아요. 그래서 허리를 조이면 길어지고, 앞뒤로 누르면 굵어져요. 부피는 그대로이고 모양만 바뀌어요.',
        '모양은 두 가지 근육이 바꿔요. 몸을 빙 두른 근육이 줄어들면, 마디가 가늘고 길어져 앞으로 뻗어요. 머리에서 꼬리 쪽으로 뻗은 근육이 줄어들면, 마디가 굵고 짧아져 벽을 눌러요. 이때 강모도 나와서 벽을 붙잡아요.',
        '굵은 마디는 제자리에서 버텨요. 그 앞의 마디는 가늘고 길어지며 머리를 앞으로 밀고, 그 뒤의 마디는 굵고 짧아지며 꼬리를 앞으로 당겨요. 이렇게 버티는 자리가 머리에서 꼬리 쪽으로 옮겨 가는 동안, 몸은 반대로 앞으로 가요.',
        '굴이 없는 흙에서는 틈을 벌려 길을 내요. 가는 머리를 흙 틈에 밀어 넣고, 그 자리에서 몸을 굵게 부풀려요. 실험 장치로 재어 보니, 틈을 벌리는 힘은 굴속을 기며 버티는 힘보다 훨씬 컸어요. 흙을 삼키며 나아가기도 해요.',
        '제 몸무게에 견주면 작은 지렁이가 더 세요. 유럽 지렁이를 재어 보니, 갓 깨어난 새끼는 제 몸무게의 500배를 밀었지만 다 자란 큰 지렁이는 10배쯤이었어요. 그래도 미는 힘 자체는 큰 지렁이가 더 세요.'
      ]
    },
    principle: '모양을 바꾸는 말랑한 칸을 한 줄로 잇고, 굵어진 칸으로 벽을 눌러 버티는 동안 가늘어진 칸을 앞으로 뻗으면, 다리나 바퀴 없이도 좁은 곳을 지나갈 수 있다.',
    human: [
      {
        name: '배관을 청소하는 로봇 소하',
        text: '소하(Sooha)는 사람이 들어갈 수 없는 좁은 공장 배관 속을 기어가는 로봇이에요. 카메라로 속을 살피고, 솔로 때를 긁어내요. 일본 주오대학교의 나카무라 다로(中村太郎) 교수가 좁은 관에는 지렁이가 알맞겠다고 생각한 데서 시작했어요. 몸은 고무로 만든 칸 일곱 개예요. 공기를 넣은 칸은 굵고 짧아져 배관 벽을 누르고, 공기를 뺀 칸은 가늘고 길어져요. 나카무라 교수가 함께 세운 회사 솔라리스(SoLARIS)는 2025년부터 공장에 소하를 빌려줘요. 2026년 2월부터는 일본의 큰 반도체 회사도 쓴다고 밝혔어요.'
      },
      {
        name: '젤을 채운 칸으로 기는 로봇',
        text: '칸 다섯 개를 이어 지렁이처럼 기어가는 [[소프트 로봇]]이에요. 이탈리아 기술연구소(IIT)의 리디 다스(Riddhi Das)와 바르바라 마촐라이(Barbara Mazzolai) 등이 2023년에 발표했어요. 칸마다 든 [[젤]]은 지렁이 마디 속의 액체처럼 부피가 거의 변하지 않아요. 소하와 거꾸로, 칸 가운데의 [[주름관]]에 공기를 넣으면 칸이 가늘고 길어지고, 공기를 빼면 굵고 짧아져요. 배에는 강모 대신 뒤로 잘 밀리지 않는 조각을 붙였어요. 바닥과 관, 플라스틱 알갱이 속을 기어갔지만, 관 속에서는 1초에 1 mm도 못 갔어요. 진짜 흙 속 시험은 다음 과제로 남겼어요.',
        photo: {
          src: 'assets/img/earthworm-robot-in-pipe.jpg', size: [566, 642],
          alt: '투명한 관 속의 로봇을 세 번 찍어 위아래로 놓은 사진. 검은 머리 뒤로 회색 공 모양 칸 다섯 개가 이어지고, 아래 사진으로 갈수록 머리가 빨간 점선에서 멀어져요',
          caption: '투명한 관 속을 지나가는 로봇을 처음과 35초 뒤, 70초 뒤에 찍었어요. 빨간 점선은 처음에 머리가 있던 자리예요. 회색 줄은 공기를 넣고 빼는 호스예요.',
          credit: 'Das 외 4명 (2023), Scientific Reports 그림 3 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s41598-023-28873-w',
          want: '관 속을 기어가는 로봇'
        }
      },
      {
        name: '밟혀도 기어가는 그물 로봇 메시웜',
        text: '메시웜(Meshworm)은 말랑한 그물 몸통으로 기어가는 로봇이에요. 몸통에는 전기로 데우면 줄어드는 금속 철사를 감았어요. 철사가 몸통을 차례로 조이면 지렁이처럼 기어가요. 미국 MIT의 김상배 교수 연구 팀이 2012년에 발표했어요. 논문의 첫 지은이는 그때 대학원생이던 석상옥이고, 하버드 대학 연구자와 서울대학교의 조규진 교수도 함께 썼어요. 발로 밟거나 망치로 때려도 멀쩡히 기어갔어요. 제품으로 나왔다는 소식은 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'recycle', note: '밭에서는 지렁이가 먹고 배설한 흙에서 식물이 잘 자라고, 지렁이가 판 굴로 공기가 드나들어요. 지나간 자리가 더 좋아지는 거예요. 다만 국제자연보전연맹(IUCN)에 따르면, 지렁이가 없던 북아메리카 숲에서는 유럽 지렁이가 낙엽을 먹어 치워 숲을 바꿔 놓았어요. 위의 세 로봇 가운데 지나간 자리를 낫게 하는 것은 배관을 청소하는 소하뿐이에요.' },
        { id: 'limits', note: '좁은 곳은 다리와 바퀴에는 걸림돌이지만, 지렁이에게는 버틸 벽이 가까운 곳이에요. 굴이 넓으면 몸을 옆으로 굽혀 벽에 대고 버티기도 해요. 하지만 버틸 데가 없으면 잘 나아가지 못해요. 젤을 채운 로봇도 배에 붙인 조각을 떼면 평평한 바닥에서 훨씬 느렸어요.' }
      ],
      ethos: '지렁이를 본뜬 로봇은 대부분 바닥이나 이미 뚫린 배관을 지나가요. 흙을 벌려 없던 길을 내는 일은 훨씬 어려운 숙제예요. 미국 제너럴일렉트릭(GE)은 2021년에 흙 속으로 굴을 파는 지렁이 로봇을 선보였어요. 여기서 갈라져 나온 GE 버노바는 2025년에 지렁이와 나무뿌리를 본떠 전선을 묻는 로봇을 시험하겠다고 밝혔지만, 2026년 12월까지 실제로 쓰인다는 소식은 찾지 못했어요. 지렁이는 뼈도 없는 말랑한 몸으로, 버티고 뻗기를 되풀이해 길을 내요.'
    },
    papers: ['dorgan-burrowing-2023', 'quillin-earthworm-force-2000', 'das-earthworm-robot-2023'],
    sourcesNote: '이 페이지에서 힘을 잰 이야기는 퀼린(Quillin)의 2000년 논문 요약에서 봤어요. 강모 수, 잘린 지렁이, 비 이야기는 영국지렁이학회 누리집, 대만 연구는 2008년 「Invertebrate Biology」의 논문 요약, 강모가 나오는 때와 몸을 굽혀 버티는 모습은 2022년 「Bioinspiration & Biomimetics」의 논문을 따랐어요. 우리나라 지렁이는 홍용과 김태흥의 2007년, 블레이크모어(Blakemore) 등의 2013년 논문, 다시 자라는 힘은 충북대학교 연구진의 2020년 논문, 굴과 흙은 농촌진흥청 누리집을 봤어요. 소하는 솔라리스의 2026년 발표와 인터뷰, 메시웜은 MIT의 2012년 소식, 흙을 파는 로봇은 GE의 2021년과 GE 버노바의 2025년 소식을 따랐어요.',
    people: ['mazzolai', 'cho-kyujin'],
    outside: {
      title: '고무찰흙 지렁이 기어가게 하기',
      steps: [
        '말랑한 고무찰흙을 굴려, 굵기 2 cm, 길이 5 cm쯤 되는 짧고 통통한 지렁이를 만들어요. 양 끝을 천천히 밀면, 짧아지면서 굵어져요. 이번에는 손으로 감싸 고르게 조여 봐요. 가늘어지면서 길어져요. 찰흙의 양은 그대로이고 모양만 바뀌어요.',
        '이제 기어가게 해 봐요. 찰흙을 다시 통통하게 빚고, 한쪽 끝을 머리로 정해 종이에 그은 줄에 맞춰요. 꼬리 쪽을 눌러 버티게 하고, 앞쪽을 살짝 조여 앞으로 늘여요. 다음에는 머리 쪽을 눌러 버티게 하고, 꼬리를 앞으로 밀어 모아요. 몸이 휘면 손가락으로 옆을 받쳐요. 머리가 줄을 넘어 조금 앞으로 나아갔어요.',
        '이번에는 아무 데도 누르지 않고 가운데만 조여 봐요. 앞뒤로 함께 길어질 뿐, 몸 전체가 앞으로 나아가지는 않아요. 그래서 버티는 곳이 있어야 해요.'
      ],
      tip: ['진짜 지렁이는 비가 그친 뒤 어른과 함께 공원 산책길에서 찾아봐요. 비가 많이 온 날에도, 그 뒤 물이 불어 있는 동안에도 물가에 가지 않아요. 지렁이를 만나면 눈으로만 살펴봐요. 굵은 곳은 어느 쪽으로 옮겨 가나요? 마른 길 위에 있으면 젖은 나뭇잎으로 살짝 떠서 길옆의 그늘진 흙에 놓아줘요. 풀숲에는 들어가지 않고, 돌아와서 손을 씻어요.'],
      guides: [
        { title: '호우 행동요령(행정안전부)', url: 'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=heavyRain&menuSn=4' },
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' }
      ]
    },
    think: '굵어졌다 가늘어졌다 하며 기어가는 기계를 만든다면, 다리도 바퀴도 움직일 틈이 없는 곳 가운데 어디로 보내고 싶나요?'
  },
  /* ------------------------------------------------------------ 단풍나무 씨앗 */
  {
    id: 'maple-seed',
    status: 'ready',
    organism: '단풍나무 씨앗',
    sciName: 'Acer palmatum',
    group: '식물',
    functions: ['fly'],
    way: { fly: '떨어지기만 해도 날개가 저절로 돌아, 천천히 내려오며 바람을 타요' },
    kin: [
      { id: 'pinecone', why: '마르면 저절로 벌어져, 날개 달린 씨앗을 바람에 실어 보내요' },
      { id: 'humpback', why: '지느러미 앞쪽의 혹이 작은 소용돌이를 만들어, 물 흐름을 붙잡는다고 봐요' }
    ],
    level: 'form',
    question: '단풍나무 씨앗은 엔진도 없이 어떻게 빙글빙글 돌까?',
    teaser: '한쪽 끝은 무겁고 나머지는 얇은 날개라서, 떨어질 때 저절로 돌며 천천히 내려와요.',
    summary: {
      problem: '어미나무 바로 아래는 그늘이에요. 단풍나무는 커 가면서 햇빛이 많이 필요하니, 씨앗이 멀리 가는 편이 좋아요. 그런데 이 씨앗은 민들레 씨앗보다 훨씬 무거워서, 그냥 떨어지면 금세 땅에 닿아요.',
      strategy: '한쪽 끝은 씨앗이 들어 무겁고, 나머지는 얇은 날개예요. 떨어지면 저절로 빙글빙글 돌고, 날개 앞쪽에 생긴 공기 소용돌이가 떠받치는 힘을 키워 줘요. 천천히 내려오는 동안 바람이 멀리 실어 가요.',
      human: '날개 하나짜리 헬리콥터(1915년에 시험, 실패), 날개 하나짜리 천장 선풍기(제품으로 나옴), 씨앗처럼 도는 드론과 돛단배 로봇(시제품)'
    },
    note: '‘헬리콥터는 단풍나무 씨앗을 보고 만들었다’는 이야기가 있지만, 그런 기록은 찾지 못했어요. 헬리콥터처럼 돌면서 떠오르는 장난감은 1784년에 이미 프랑스 파리에서 선보였어요. 비행기를 궁리하던 영국의 조지 케일리(George Cayley)가 단풍나무 씨앗이 나는 법을 적은 것은 그 뒤인 1808년이에요. 정말로 씨앗을 본뜬 헬리콥터는 따로 있어요. 날개가 하나뿐이었고, 떠오르지 못했어요.',
    noteMore: '헬리콥터와 씨앗은 도는 까닭부터 달라요. 헬리콥터는 엔진이 날개를 돌려서 떠올라요. 씨앗은 떨어지면서 스쳐 가는 공기가 날개를 돌려 줘요. 그런데 하늘에서 엔진이 꺼지면, 헬리콥터도 씨앗처럼 아래에서 올라오는 공기로 날개를 돌리며 내려와요. 조종사들은 이렇게 내려앉는 법을 연습해요.',
    observe: {
      text: '단풍나무 잎 사이에 날개 달린 열매가 둘씩 짝을 지어 매달려 있어요. 볼록한 쪽에 씨앗이 들어 있고, 날개는 열매껍질이 얇게 자란 거예요. 익으면 둘로 갈라져, 날개를 하나씩 달고 떨어져요. 흔히 날개 달린 이 한쪽을 통째로 단풍나무 씨앗이라고 해서, 이 페이지에서도 ‘씨앗’이라고 불러요.',
      photo: {
        src: 'assets/img/maple-seed-pairs.jpg',
        size: [1280, 853],
        alt: '초록색과 붉은색이 섞인 단풍잎 앞에 매달린 새빨간 열매 여러 개. 열매마다 볼록한 알맹이 두 개가 맞붙어 있고, 양쪽으로 얇은 날개가 하나씩 뻗어 있어요',
        caption: '정원에 심는 단풍나무(Acer palmatum) 품종 ‘오사카즈키’예요. 2008년 9월 벨기에의 한 수목원에서 찍었어요.',
        credit: 'Jean-Pol GRANDMONT', license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Acer_palmatum_%27Osakazuki%27_JPG3.jpg',
        want: '나뭇가지에 둘씩 매달린 단풍나무 열매'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '길이 1~2.5 cm',
        text: '우리나라 산에서도 자라고, 공원에도 많이 심는 단풍나무의 씨앗이에요. 가을에 갈색으로 말랐어요. 짙은 갈색이고 볼록한 곳이 씨앗이 든 무거운 끝이에요. 나머지는 모두 얇고 가벼운 날개예요.',
        photo: {
          src: 'assets/img/maple-seed-many.jpg',
          size: [1252, 1282],
          alt: '흰 바탕에 흩어 놓은 갈색 씨앗 스무 개쯤과 붉은 단풍잎. 씨앗은 대부분 한쪽 끝이 짙고 볼록하며, 반대쪽은 옅은 갈색 날개예요',
          caption: '단풍나무(Acer palmatum)의 씨앗과 잎이에요.',
          credit: 'Tomomarusan', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Acer_seed.jpg',
          want: '흰 바탕에 놓인 단풍나무 씨앗 여러 개'
        }
      },
      {
        label: '돋보기로',
        scale: '두꺼운 쪽과 얇은 쪽',
        text: '무거운 끝에서 굵은 줄이 여러 가닥 뻗어 나와, 날개의 한쪽 가장자리에 빽빽하게 모여 있어요. 그래서 이쪽은 두껍고 반대쪽은 아주 얇아요. 빙글빙글 돌 때는 두꺼운 가장자리가 앞장서서 공기를 갈라요.',
        photo: {
          src: 'assets/img/maple-seed-veins.jpg',
          size: [1200, 800],
          alt: '흰 종이 위에 놓인 갈색 씨앗 하나. 왼쪽 끝은 짙고 둥글게 볼록하고, 오른쪽으로 뻗은 날개에는 위쪽 가장자리를 따라 굵은 줄이 모였다가 아래로 휘어 퍼져요',
          caption: '단풍나무 무리의 씨앗이에요. 어느 종인지는 사진 기록에 없어요. 위쪽이 두꺼운 가장자리예요.',
          credit: 'Peter van der Sluijs (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:This_seed_of_a_maple_seed_runs_as_a_helicopter.jpg',
          want: '무거운 끝과 날개의 줄이 또렷한 씨앗 하나'
        }
      },
      {
        label: '고속 카메라로',
        scale: '1초를 2,000장으로 나눠 찍음',
        text: '아래에서 바람을 불어 올려 씨앗을 공중에 띄워 놓고 찍었어요. 한 바퀴 도는 동안의 여섯 장면이에요. 검게 보이는 무거운 끝은 가운데에서 조금만 움직이고, 날개가 그 둘레를 크게 돌아요. 날개 끝은 무거운 끝보다 조금 높이 들려 있어요.',
        photo: {
          src: 'assets/img/maple-seed-spin.jpg',
          size: [1280, 768],
          alt: '잿빛 배경에 뜬 씨앗 하나를 찍은 여섯 장면. 장면마다 검고 볼록한 끝은 가운데 가까이에 있고, 회색 날개는 왼쪽에서 오른쪽으로, 다시 왼쪽으로 방향을 바꿔요',
          caption: '[[풍동]] 속에 뜬 중국단풍(Acer buergerianum) 씨앗이에요. 논문에 딸린 [[고속 카메라]] 영상에서 뽑았고, 왼쪽 위부터 차례로 보면 돼요.',
          credit: 'Schaeffer 외 3명 (2024), Communications Biology 보충 영상 3의 여섯 장면 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s42003-024-05913-3',
          want: '한 바퀴 도는 단풍나무 씨앗'
        }
      }
    ],
    how: {
      diagram: 'mapleseed',
      steps: [
        '씨앗이 떨어지면 공기가 아래에서 위로 스쳐 가요. 무게는 한쪽 끝에 몰려 있는데, 공기를 넓게 받는 곳은 날개예요. 그래서 씨앗은 뚝 떨어지지 않고, 무거운 끝을 가운데 두고 돌기 시작해요. 두꺼운 가장자리 쪽이 더 무거운 것도 고르게 도는 데 중요해요. 포항공과대학교와 청주대학교 연구 팀에 따르면, 단풍나무 씨앗은 50 cm쯤만 떨어져도 고르게 돌아요.',
        '고르게 도는 씨앗은 얼마나 빨리 내려올까요? 2016년에 발표한 청주대학교 연구에서 단풍나무(Acer palmatum) 씨앗은 1초에 21바퀴쯤 돌면서 1.3 m쯤 내려왔어요. 사람이 걷는 빠르기와 비슷해요.',
        '도는 날개는 앞쪽에 작은 공기 소용돌이를 달고 다녀요. 공기가 두꺼운 가장자리를 넘어가며 말려서 생긴 거예요. 소용돌이는 떨어져 나가지 않고 날개 위에 머물러요. 그러면 날개 위쪽의 공기 압력이 더 낮아져서, 날개를 떠받치는 힘([[양력]])이 커져요. 떠오르지는 않지만, 그만큼 천천히 내려와요. 네덜란드와 미국 연구 팀이 2009년에 발표했어요.',
        '이 소용돌이를 어떻게 봤을까요? 연구 팀은 크게 만든 모형 씨앗을 기름 속에서 돌리며 흐름을 쟀어요. 유럽 단풍나무(Acer pseudoplatanus)의 진짜 씨앗도 연기가 흐르는 바람 속에 띄워, 같은 소용돌이가 생기는 것을 확인했어요. 한자리에 떠 있는 곤충과 박쥐도 날개 앞쪽에 이런 소용돌이를 만들어요. 식물과 동물이 같은 방법에 이른 거예요.',
        '천천히 내려오면 바람을 탈 시간이 생겨요. 이탈리아 연구 팀은 유럽의 다른 단풍나무(Acer campestre) 씨앗을 3.5 m 높이에서 놓아 봤어요. 바람이 없을 때는 거의 바로 아래에 내려앉았고, 약한 바람이 불 때는 옆으로 3.6 m쯤 날아갔어요. 민들레 씨앗이 낙하산으로 하는 일을, 단풍나무 씨앗은 도는 날개로 해요.'
      ]
    },
    principle: '한쪽 끝이 무겁고 균형이 맞는 얇은 날개는 떨어지기만 해도 저절로 돌고, 돌면 공기가 날개를 떠받쳐 천천히 내려온다.',
    human: [
      {
        name: '날개 하나짜리 헬리콥터 ‘지롭테르’',
        text: '프랑스의 알퐁스 파팽(Alphonse Papin)과 디디에 루이(Didier Rouilly)는 떨어지는 단풍나무 씨앗을 보고, 사람이 타는 날개 하나짜리 헬리콥터 ‘지롭테르(Gyroptère)’를 생각해 냈어요. 1915년에 받은 미국 특허에도 이 씨앗이 본보기로 나와요. 한쪽 끝에 단 무거운 엔진이 속이 빈 날개로 바람을 보내고, 날개 끝에서 뿜어져 나온 바람이 기계를 돌려요. 1915년 3월에 저수지에서 시험했지만, 물 위를 미끄러지며 1분에 47바퀴를 도는 데 그쳤어요. 떠오르려면 60바퀴는 돌아야 했는데, 엔진의 힘이 모자랐어요.',
        photo: {
          src: 'assets/img/maple-seed-gyroptere.jpg',
          size: [1002, 556],
          alt: '낮은 언덕이 보이는 저수지에 뜬 기계를 찍은 옛 엽서. 한쪽 끝에 둥근 엔진이 있고, 그 옆에 모자를 쓴 사람이 앉아 있으며, 반대쪽으로 길고 하얀 날개가 하나 뻗어 있어요',
          caption: '시험을 앞두고 저수지에 띄운 지롭테르예요. 왼쪽의 둥근 곳에 엔진이 들어 있고, 오른쪽으로 하얀 날개가 하나 뻗어 있어요. 옛 프랑스 엽서이고, 찍은 사람은 적혀 있지 않아요.',
          credit: 'Unknown author (Archives Rouilly, Xavier Rouilly)', license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gyropt%C3%A8re_sur_l%27eau_(carte_postale).jpg',
          want: '저수지에 뜬 날개 하나짜리 헬리콥터'
        }
      },
      {
        name: '날개 하나짜리 천장 선풍기',
        text: '‘시커모어 팬(Sycamore Fan)’은 호주에서 나온, 날개가 하나뿐인 천장 선풍기예요. 2005년에 호주 디자인상을 받았어요. 시커모어는 앞에 나온 유럽 단풍나무를 영국에서 부르는 이름이에요. 만든 이들은 이 나무의 씨앗이 떨어지는 아름다운 모습에서 영감을 얻었고, 날개 모양도 그 씨앗에서 가져왔다고 적었어요. 2026년 12월에도 호주의 선풍기 가게 누리집에 상품으로 올라 있었어요. 다만 날개 앞쪽의 소용돌이까지 씨앗처럼 쓰는지 시험한 연구는 찾지 못했어요.'
      },
      {
        name: '씨앗처럼 도는 드론과 돛단배 로봇',
        text: '싱가포르 기술디자인 대학교(SUTD) 연구 팀은 2021년에 날개 하나짜리 드론 ‘F-SAM’을 발표했어요. 단풍나무 씨앗이 나는 모습에서 큰 영감을 받았다고 논문에 적었어요. 무거운 끝에는 전지와 부품이 있고, 나머지는 얇은 날개예요. 작은 프로펠러 하나로 온몸을 돌려, 16분 동안 떠 있었어요. 높이 2 m쯤에서 모터를 끄자, 씨앗처럼 저절로 돌며 내려왔어요. 같은 연구 팀은 2026년 9월에 로봇 ‘앨버트로스(ALBATROSS)’도 발표했어요. 하늘에서 떨어뜨리면 씨앗처럼 저절로 돌아, 떨어지는 빠르기를 줄여요. 물에 내린 뒤에는 날개를 돛으로 써서 배처럼 가요. 둘 다 아직 시제품이고, 앨버트로스는 잔잔한 저수지에서만 시험했어요.',
        photo: {
          src: 'assets/img/maple-seed-drone.jpg',
          size: [960, 500],
          alt: '흐린 하늘색 배경에 떠 있는 날개 하나짜리 드론. 왼쪽 끝에 검은 전지와 부품이 뭉쳐 있고, 오른쪽으로 갈수록 넓어지는 나무 날개 위에서 작은 보라색 프로펠러가 흐릿하게 돌아요',
          caption: '실험 중에 공중에 떠 있는 F-SAM이에요. 왼쪽이 무거운 끝이에요. 날개에 붙은 흐릿한 보라색은 도는 프로펠러예요.',
          credit: 'Win 외 3명 (2021), Bioinspiration & Biomimetics 그림 1 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1088/1748-3190/ac253a',
          want: '공중에 뜬 날개 하나짜리 드론'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '씨앗에는 엔진도 근육도 없어요. 그 대신 떨어지는 힘을 도는 힘으로 바꿔요. 하지만 위로 올라가지는 못해요. 떠오르려는 기계는 엔진이나 모터로 힘을 따로 내야 해요. 무거운 지롭테르는 그 힘이 모자라 실패했고, 가벼운 드론은 떠올랐어요.' },
        { id: 'form', note: '씨앗은 움직이는 부품 하나 없이, 무게를 한쪽에 몰아 둔 모양만으로 돌고 균형도 잡아요. 다만 천장 선풍기는 이 모양만 빌렸고, 모터로 돌아요.' },
        { id: 'recycle', note: '이탈리아 기술연구소의 바르바라 마촐라이(Barbara Mazzolai) 연구 팀은 단풍나무 씨앗을 본뜬 로봇을 만들었어요. 빙글빙글 돌며 내려앉아, 땅의 온도를 빛으로 알려 줘요. 3D 프린터로 찍은 몸은 흙에서 아주 천천히 썩어서, 연구 팀은 로봇이 적어도 4년은 제 일을 한다고 봐요. 빛을 내는 가루는 썩지 않아요. 그래서 뿌린 뒤에 어떻게 할지도 미리 생각해 둬야 해요.' }
      ],
      ethos: '씨앗은 떨어지는 것을 막으려고 애쓰지 않아요. 떨어지는 힘을 빌려 돌고, 그 덕분에 천천히 내려오며 멀리 가요. 우리도 엔진부터 달지 말고, 이미 움직이는 것의 힘을 빌릴 수 있는지 먼저 살펴보면 좋겠어요. 이 페이지의 드론과 돛단배 로봇은 아직 시제품이에요.'
    },
    papers: ['maple-seed-vortex', 'maple-seed-korea', 'maple-seed-damage'],
    sourcesNote: '소용돌이 이야기는 2009년 논문의 요약과 보충 자료, 대학 보도자료에서 봤어요. 도는 까닭은 미국 항공우주국(NASA) 자료, 돌기까지의 거리는 「한국풍공학회지」 논문(2014) 요약, 바람 속 시험과 씨앗 로봇은 「Science Advances」 논문(2023), 나무와 열매는 『한국민족문화대백과사전』과 표준국어대사전, 1784년 장난감은 미국 비행 100주년 위원회, 케일리의 메모는 수직비행학회 누리집, 지롭테르는 미국 특허 1133660호와 「푸르 라 시앙스」(2010), 선풍기는 미국 특허 8235660호, 회사와 가게 누리집, 「Architecture & Design」(2010), 드론과 돛단배 로봇은 SUTD 논문(2021)과 글(2026), 엔진이 꺼진 헬리콥터는 미국 연방항공청 교본이에요.',
    people: ['cayley', 'mazzolai'],
    outside: {
      title: '한쪽 끝이 무거운 종이 씨앗',
      steps: [
        '가위질은 어른과 함께 해요. 도화지처럼 조금 빳빳한 종이를 너비 2.5 cm, 길이 7 cm로 잘라요. 한쪽 끝은 둥글게, 반대쪽 끝은 클립 너비의 두 배쯤으로 좁게 다듬어요. 좁은 끝에 클립 하나를 종이의 긴 쪽을 따라 끼워요. 여기가 무거운 끝이고, 나머지는 날개예요.',
        '날개를 손가락으로 둥글려, 긴 두 변이 조금 말리게 해요. 의자에 올라가지 말고 방바닥에 서서, 클립 쪽을 잡고 머리 위로 들어요. 긴 변 하나가 바닥을 향하게 날개를 세우고, 던지지 말고 가만히 놓아요. 종이 씨앗은 날개를 잡고 클립을 늘어뜨리면, 돌지 않고 뚝 떨어지기 쉬워요. 잘 돌지 않으면 좁은 끝의 클립을 한쪽 긴 변 쪽으로 옮겨 끼우고, 그 변이 위로 가게 들어 다시 놓아요.',
        '잘 돌면 똑같은 종이 씨앗을 하나 더 만들어, 양손에 들고 함께 놓아 봐요. 그다음에는 한쪽만 바꿔요. 클립을 하나 더 끼우면 어느 쪽이 먼저 내려오나요? 날개를 조금 짧게 자르면요? 마지막에는 클립을 빼고 놓아 봐요. 무거운 끝이 없으면 씨앗처럼 맴돌지 않고, 연필이 구르듯 돌며 옆으로 미끄러지기 쉬워요.'
      ],
      tip: [
        '가을의 마른 날, 어른과 함께 공원 산책길이나 학교 뜰에서 땅에 떨어진 단풍나무 씨앗을 찾아봐요. 발목보다 높은 풀숲에는 들어가지 않아요. 찾은 씨앗은 볼록한 쪽을 잡고 머리 위에서 놓아요. 그다음에는 날개의 얇은 쪽을 손으로 조금 찢고 다시 놓아요. 2024년에 발표한 연구에서는 얇은 쪽이 조금 없어지면 더 빨리 내려왔지만, 계속 돌았어요. 나무에 달린 열매는 따지 않아요.'
      ],
      guides: [
        { title: '오려서 만드는 종이 단풍나무 씨앗(미국 항공우주국 NASA, 영어)', url: 'https://www.grc.nasa.gov/www/k-12/TRC/Aeronautics/Maple_Seed.html' },
        { title: '쯔쯔가무시증 예방 수칙(질병관리청)', url: 'https://www.kdca.go.kr/bbs/kdca/41/312337/artclView.do' }
      ]
    },
    think: '우리 둘레에서 엔진도 전지도 없이 저절로 돌아가는 것에는 무엇이 있을까요? 그것을 돌리는 힘은 어디에서 올까요?'
  },
  /* ------------------------------------------------------------ 딱따구리 */
  {
    id: 'woodpecker',
    status: 'ready',
    organism: '딱따구리',
    sciName: 'Picidae',
    group: '동물',
    functions: ['tough'],
    way: { tough: '머리는 망치처럼 단단하고, 뇌는 작아서 갑자기 멈춰도 덜 눌려요' },
    kin: [
      { id: 'bird-bone', why: '새의 날개와 다리 뼈는 속을 비운 굵은 관이라 잘 휘지 않아요' },
      { id: 'shipworm', why: '나무를 부리로 쪼는 대신, 작은 껍데기로 조금씩 갈아 파요' }
    ],
    level: 'process',
    question: '딱따구리의 뇌는 나무를 쪼는 충격을 어떻게 견딜까?',
    teaser: '딱따구리의 머리는 쿠션이 아니라 단단한 망치이고, 뇌는 작아서 덜 눌려요.',
    summary: {
      problem: '딱따구리는 부리로 나무를 쪼아 먹이를 찾고 둥지 구멍을 파요. 부리가 나무에 닿을 때마다 머리는 아주 갑자기 멈춰요.',
      strategy: '머리를 단단한 망치처럼 써서 때리는 힘을 잃지 않아요. 뇌는 앞뒤가 짧아서, 갑자기 멈춰도 덜 눌려요.',
      human: '작은 전자 부품을 지키는 충격 흡수 장치(연구), 딱따구리처럼 휘두르는 가벼운 망치(설계), 약재 뿌리의 흙을 터는 기계(시제품)'
    },
    note: '딱따구리의 머리뼈가 스펀지처럼 충격을 빨아들인다는 말은 방송에도, 동물원 안내판에도 나와요. 머리가 쿠션이라면, 나무에 부딪힌 부리보다 그 뒤의 눈이 더 천천히 멈춰야 해요. 그런데 딱따구리 세 종을 [[고속 카메라]]로 찍어 재 보니, 눈도 부리 못지않게 갑자기 멈췄어요. 부리와 눈 사이에 쿠션은 없었던 셈이에요.',
    noteMore: '딱따구리의 머리뼈에는 구멍 많은 뼈가 정말 있어요. 머리를 쿠션으로 보고 만든 충격 흡수 장치도 나왔고, 딱따구리를 본떴다는 자전거 헬멧도 팔렸어요. 일찍부터 의심한 사람도 있었어요. 1976년 의학 학술지 「랜싯」에 실린 글은, 부리가 충격을 많이 빨아들이면 새가 더 세게 쪼아야 할 것이라고 했어요.',
    observe: {
      text: '오색딱따구리가 나무줄기에 붙어 있어요. 발톱으로 껍질을 움켜쥐고, 빳빳한 꽁지깃으로 몸을 받쳐요. 이 자세에서 곧고 뾰족한 부리로 나무를 세게 쪼아요. 나무를 “드르륵” 두드려 신호도 보내요. 2014년 강원도 원주에서 녹음한 오색딱따구리 한 마리는 0.7초 동안 열다섯 번쯤 두드렸어요.',
      photo: {
        src: 'assets/img/woodpecker-trunk.jpg',
        size: [1280, 1280],
        alt: '이끼 낀 나무줄기에 발톱으로 매달린 오색딱따구리. 검은 등에 흰 무늬가 있고 뒤통수와 꼬리 밑이 붉으며, 곧고 뾰족한 부리가 옆으로 보여요',
        caption: '영국 스코틀랜드의 자연보호구역에서 찍은 오색딱따구리예요. 우리나라 공원과 숲에서도 한 해 내내 볼 수 있어요.',
        credit: 'Gerry Zambonini (일부)',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Greater_Spotted_Woodpecker_(41554059345).jpg',
        want: '부리가 또렷한 오색딱따구리가 나무줄기에 붙은 모습',
        focus: 'center 8%'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '부리 끝에서 뒤통수까지 약 7 cm',
        text: '부리와 눈을 눈여겨보세요. 벨기에 안트베르펜 대학교가 이끈 연구진은 나무를 쪼는 영상에서 이 두 곳을 따라가며, 저마다 얼마나 갑자기 멈추는지 쟀어요. 부리 끝에서 눈까지는 겨우 몇 cm예요. 머리에 쿠션이 있다면 이 짧은 사이에서 충격을 빨아들여야 해요.',
        photo: {
          src: 'assets/img/woodpecker-head.jpg',
          size: [1280, 853],
          alt: '껍질이 거친 나무줄기 옆에 있는 오색딱따구리의 머리. 곧은 잿빛 부리와 붉은 눈이 보이고, 뺨은 희고 정수리는 검고 뒤통수는 붉어요',
          caption: '2026년 4월 영국 스코틀랜드에서 찍은 오색딱따구리예요. 연구진이 영상을 찍은 세 종 가운데 하나예요.',
          credit: 'cazalegg (일부)',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Spotted_Woodpecker_-_Dendrocopos_major_-_Male3.jpg',
          want: '오색딱따구리의 머리를 가까이에서 본 모습'
        }
      },
      {
        label: '머리뼈',
        scale: '자의 한 칸이 1 cm',
        text: '살을 걷어 낸 머리뼈예요. 부리의 뼈가 둥근 머리뼈로 이어져 있어요. 뇌는 눈이 있던 큰 구멍의 위와 뒤, 둥근 머리뼈 속에 들어 있었어요. 아래에 놓인 자와 견주어 보세요. 뇌가 들어갈 자리가 아주 작아요. 이 작은 크기가 뇌를 지키는 열쇠 가운데 하나예요.',
        photo: {
          src: 'assets/img/woodpecker-skull.jpg',
          size: [1280, 853],
          alt: '밝은 바탕에 옆으로 놓인 옅은 색 머리뼈. 둥근 뒤통수와 눈이 있던 큰 구멍, 뾰족한 위쪽 부리가 보이고, 아래에 5 cm까지 적힌 검고 흰 자가 있어요',
          caption: '브라질 상파울루 대학교 수의해부학 박물관에 있는 딱따구리의 머리뼈예요. 아래쪽 부리는 없고, 어느 종인지는 적혀 있지 않아요.',
          credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva',
          license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Woodpecker_skull_%E2%80%9CPicidae_sp.%E2%80%9D_at_MAV-USP.jpg',
          want: '크기를 알 수 있는 딱따구리의 머리뼈'
        }
      },
      {
        label: '전자현미경으로',
        scale: '흰 막대가 500 µm(0.5 mm)',
        text: '뒤통수 쪽 머리뼈를 잘라 옆에서 본 모습이에요. 얇은 뼈판 사이에 구멍이 숭숭 나 있어요. 부리와 뇌 사이에도 이런 뼈가 있어요. 스펀지를 닮아서 충격을 빨아들이는 쿠션으로 여겨졌어요. 하지만 폭신한 스펀지가 아니라 뼈예요. 2022년에 발표한 연구는 이 뼈가 센 힘에도 부서지지 않게 버티는 일을 할 것이라고 봐요.',
        photo: {
          src: 'assets/img/woodpecker-bone-sem.jpg',
          size: [613, 331],
          alt: '회색 전자현미경 사진. 얇은 뼈판 사이에 크고 작은 구멍이 여러 층으로 나 있어요',
          caption: '오색딱따구리의 머리뼈예요. 사진 위쪽의 휜 띠가 뼈이고, 그 아래 납작한 층은 받침으로 보여요. 전자현미경으로 보려고 금을 아주 얇게 입혔어요. 이 사진이 실린 2011년 논문은 머리가 충격을 흡수한다고 보았어요.',
          credit: 'Wang 외 5명 (2011), PLOS ONE 그림 2 일부',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0026490',
          want: '딱따구리 머리뼈 속의 구멍을 찍은 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'woodpecker',
      steps: [
        '2022년에 발표한 연구에서는 까막딱따구리, 도가머리딱따구리, 오색딱따구리가 나무를 쪼는 모습을 1초에 1,600~4,000장씩 찍었어요. 가장 갑자기 멈출 때는 머리 무게의 400배쯤 되는 힘이 머리에 걸렸어요. 사람은 135배쯤이면 [[뇌진탕]]을 입을 수 있다고 어림했어요. 더 약한 충격에도 다칠 수 있어요.',
        '부리와 눈 사이에 쿠션이 있다면, 부리가 멈춘 뒤에도 눈은 조금 더 나아가며 천천히 멈춰야 해요. 하지만 눈이 뚜렷하게 더 천천히 멈춘 새는 없었어요. 여섯 마리 가운데 세 마리는 눈이 오히려 더 갑자기 멈췄어요. 머리 전체가 망치처럼 한 덩어리로 때리고 멈춰요.',
        '망치가 푹신하면 못을 박기 어려워요. 딱따구리도 마찬가지예요. 컴퓨터로 계산해 보니, 충격을 빨아들이는 머리는 단단한 머리보다 나무를 얕게 팠어요. 같은 깊이로 파려면 더 세게 쪼아야 해서, 뇌를 지키는 데도 보탬이 되지 않았어요.',
        '뇌를 지키는 데는 작은 크기가 큰 몫을 해요. 버스가 갑자기 멈추면 사람들이 앞으로 쏠려 앞사람을 밀어요. 줄이 길수록 맨 앞사람이 세게 눌려요. 머리가 멈출 때도 뇌의 뒤쪽이 앞쪽을 밀어요. 앞뒤가 짧은 뇌는 앞쪽이 덜 눌려요. 부딪히는 시간이 짧은 것과 뇌가 놓인 방향도 도움이 된다고 봐요.',
        '딱따구리의 뇌는 앞뒤 길이가 사람 뇌의 7분의 1쯤이에요. 그래서 사람이 뇌진탕을 입을 때보다 세 배쯤 더 갑자기 멈춰도, 뇌가 눌리는 힘은 그때의 절반쯤이라고 계산했어요. 연구진은 아주 커다란 딱따구리가 없는 까닭도 이것으로 설명할 수 있다고 봐요. 몸이 크면 뇌도 길어지니까요.'
      ]
    },
    principle: '때리는 것은 단단해야 힘을 잃지 않고, 앞뒤가 짧은 것은 갑자기 멈춰도 속이 덜 눌린다.',
    human: [
      {
        name: '작은 전자 부품을 지키는 충격 흡수 장치',
        text: '작은 전자 부품을 센 충격에서 지키는 통이에요. 미국 캘리포니아 대학교 버클리의 윤상희와 박성민은 딱따구리의 머리를 여러 겹으로 된 쿠션이라고 보고, 금속 통 두 겹, 말랑한 층, 빽빽하게 채운 작은 유리구슬로 본떴어요. 2011년에 발표한 시험에서는 통에 전자 부품을 넣어 공기총으로 쏘았어요. 망가진 부품은 0.7%였고, 단단한 플라스틱으로 감쌌을 때는 26.4%였어요. 새의 머리가 쿠션이 아니어도, 연구용으로 만든 이 통은 제 일을 했어요.'
      },
      {
        name: '딱따구리처럼 휘두르는 가벼운 망치',
        text: '망치는 대개 무거워야 세게 때려요. 그런데 새는 날아야 해서 가벼워요. 영국의 생체모방 연구자 줄리언 빈센트(Julian Vincent)는 가벼운 딱따구리가 어떻게 세게 때리는지 물었어요. 답은 빠르기였어요. 딱따구리는 다리로 몸을 먼저 당기고, 머리는 채찍처럼 뒤따라 빨라져요. 빈센트와 바스 대학교 동료들은 2007년에 발표한 논문에서, 이렇게 휘두르는 가벼운 망치를 설계했어요. 빈센트는 2022년 글에 “시제품을 만들면 알려 주세요!”라고 적었어요.'
      },
      {
        name: '약재 뿌리의 흙을 터는 기계',
        text: '약재로 쓰는 용담은 여러 포기의 뿌리가 뒤엉켜, 캐내도 흙이 잘 떨어지지 않아요. 중국 선양농업대학교 연구진은 딱따구리가 나무를 쪼는 사진 50장에서 몸의 비율을 쟀어요. 그 비율대로 망치 팔을 만들고, 용수철과 캠(돌면서 망치를 들었다 놓는 부품)으로 뿌리를 두드리게 했어요. 2024년에 발표한 시험에서는 가장 좋은 조건일 때 흙이 평균 89% 떨어졌어요. 머리뼈가 아니라 두드리는 움직임을 본뜬 시제품이에요.',
        photo: {
          src: 'assets/img/woodpecker-root-hammer.jpg',
          size: [1280, 853],
          alt: '구멍이 촘촘한 금속판 위에 흰 망치가 달린 팔 네 개가 나란히 놓인 기계. 망치 하나 밑에 뿌리와 흙이 엉킨 덩어리가 있고, 뒤쪽에 회전축이 지나가요',
          caption: '시험 기계의 모습이에요. 뒤쪽 막대가 돌면 흰 부품이 팔을 밀었다 놓고, 망치가 뿌리를 두드려요. 검은 줄은 논문에서 부품을 가리킨 표시예요.',
          credit: 'Cui 외 8명 (2024), Biomimetics 그림 8 일부',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/biomimetics9080479',
          want: '뿌리의 흙을 터는 시제품 기계'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '때리는 일에는 단단한 머리가 맞아요. 구멍 난 뼈만 보면 쿠션 같지만, 재 보니 쿠션 노릇은 하지 않았어요. 생김새를 본뜨기 전에 그 생김새가 정말 무슨 일을 하는지 재 봐야 해요.' },
        { id: 'limits', note: '몸이 작다는 한계가 뇌를 지켜 줘요. 하지만 커지면 통하지 않는 방법이에요. 사람의 뇌는 훨씬 길어서, 자전거를 탈 때는 머리를 천천히 멈춰 주는 헬멧을 꼭 써야 해요.' }
      ],
      ethos: '쿠션 이야기는 그럴듯해서 많은 사람이 믿었고, 그 이야기를 따라 만든 장치 가운데는 시험을 잘 통과한 것도 있어요. 같은 새를 보고 쿠션이 아니라 망치를 떠올린 사람들도 있었어요. 아직 모르는 것도 있어요. 연구자들은 작은 크기 말고도 뇌를 지키는 방법이 더 있는지 살피고 있어요. 2018년에 발표한 연구는 박물관에 보존된 딱따구리 뇌 열 개 가운데 여덟 개에서, 머리를 자주 다친 사람의 뇌에서 보이는 것과 닮은 자국을 찾았어요. 이 자국이 새에게 해로운지는 아직 몰라요.'
    },
    papers: ['woodpecker-hammer-head', 'woodpecker-small-brain', 'woodpecker-brain-marks'],
    sourcesNote: '이 페이지에서 두드리는 횟수는 기경석 연구진의 2014년 「한국환경생태학회지」 논문, 남산에서 새를 센 기록은 서울시 중부공원녹지사업소의 2021년 소식지에서 봤어요. 크낙새는 『한국민족문화대백과사전』, 약한 충격에도 다칠 수 있다는 말은 2024년 「영국스포츠의학저널」 글을 따랐어요. 충격 흡수 장치는 2011년 논문 요약과 2016년 「소음진동」 글, 망치는 2008년 「가디언」 칼럼과 빈센트의 2022년 영국 기계공학회(IMechE) 글, 흙을 터는 기계는 추이(Cui) 연구진의 2024년 논문에서 봤어요. 헬멧은 2012년 「코어77」 기사와 미국 자전거 헬멧 안전 연구소(BHSI) 누리집, 뇌를 지키는 방법이 다 밝혀지지 않았다는 말은 코추르(Koczur) 연구진의 2026년 논문 요약에서 봤어요.',
    people: [],
    outside: {
      title: '책을 쌓아 뇌가 눌리는 힘 견주기',
      steps: [
        '내 머리를 흔들거나 부딪쳐 보는 일은 하지 않아요. 오늘은 고무찰흙 공이 뇌의 맨 앞쪽을 대신해요. 고무찰흙을 말랑해질 때까지 주물러, 엄지손톱만 한 공을 똑같은 크기로 여덟 개 빚어요. 표지가 딱딱하고 크기와 무게가 비슷한 책도 일곱 권 모아요.',
        '앞쪽이 바닥에 닿게 뇌를 세웠다고 생각해요. 공 위에 쌓을 책은 뒤에서 앞쪽을 미는 나머지 뇌예요. 바닥에 종이를 깔고, 책의 네 귀퉁이가 올 자리에 공을 하나씩 놓아요. 종이를 덮고 책 일곱 권을 살살 쌓아요. 일곱 권은 사람 뇌의 앞뒤 길이를 나타내요.',
        '열까지 센 뒤 책을 내리고, 눌린 공은 섞이지 않게 따로 둬요. 딱따구리의 뇌는 길이가 사람 뇌의 7분의 1쯤이니 한 권이에요. 하지만 사람이 뇌진탕을 입을 때보다 세 배쯤 더 갑자기 멈추니, 미는 힘도 세 배예요. 그래서 세 권으로 늘려요. 남은 공 네 개에 똑같이 쌓고 열까지 세요.',
        '눌린 공을 나란히 놓고 옆에서도, 위에서도 봐요. 일곱 권 밑에 있던 공이 더 납작하고, 눌린 자리도 더 넓어요. 세 권 밑에 있던 공은 절반쯤 되는 힘만 받았어요. 더 갑자기 멈춰도, 앞뒤가 짧은 뇌는 앞쪽이 덜 눌려요.'
      ],
      tip: [
        '딱따구리를 만나고 싶다면 3월에 어른과 함께 나무가 많은 공원 산책길로 가 보세요. 서울 남산의 기록에서, 오색딱따구리는 3월에 가장 많이 보였어요. “드르륵” 소리가 나면 멈춰 서서 들어요. 길을 벗어나지 않고, 새소리를 틀지 않고, 둥지 구멍에도 다가가지 않아요.',
        '우리나라에는 크낙새라는 큰 딱따구리도 살았어요. 1968년에 천연기념물이 되었지만, 1993년 뒤로는 광릉숲에서 확인되지 않았어요.'
      ],
      guides: [
        { title: '뇌진탕(서울대학교병원)', url: 'https://www.snuh.org/health/nMedInfo/nView.do?medid=AA000144' }
      ]
    },
    think: '‘자연을 본떴다’는 물건을 하나 떠올려 보세요. 그 생물이 정말 그렇게 하는지, 무엇을 재 보면 알 수 있을까요?'
  },
  /* ------------------------------------------------------------ 만타가오리 */
  {
    id: 'manta-ray',
    status: 'ready',
    organism: '만타가오리',
    sciName: 'Mobula birostris',
    group: '바다 생물',
    functions: ['no-stick'],
    way: { 'no-stick': '입속 거름망의 비스듬한 빗살이 먹이를 물살로 튕겨 보내, 틈이 잘 막히지 않아요' },
    kin: [
      { id: 'electric-ray', why: '같은 가오리 무리인데, 큰 종은 전기로 물고기를 기절시켜 잡아요' },
      { id: 'shark', why: '피부 비늘의 가는 홈이 물의 소용돌이를 다스린다고 알려져 있어요' }
    ],
    level: 'form',
    question: '만타가오리의 입속 거름망은 왜 잘 막히지 않을까?',
    teaser: '먹이는 입속 거름망의 비스듬한 빗살에 튕겨 물살로 돌아가고, 물은 틈으로 빠져나가요.',
    summary: {
      problem: '만타가오리는 아주 작은 먹이를 바닷물째 입으로 받아요. 물은 내보내고 먹이만 남겨야 해요. 그런데 보통 거름망은 걸린 것에 막히기 쉽고, 만타가오리에게는 그것을 훑어 낼 만한 혀도 없어요.',
      strategy: '거름망에는 납작한 판이 빗의 살처럼 나란히, 비스듬하게 서 있어요. 이 판을 ‘빗살’이라고 할게요. 물이 그 위를 빠르게 스치면, 먹이는 빗살에 튕겨 물살로 돌아가요. 물은 틈으로 빠지고, 먹이는 목구멍 쪽으로 모여요.',
      human: '세탁기에 다는 필터(판매 중), 플라스틱 실을 튕겨 보내는 통로(연구), 물고기 입을 본뜬 깔때기 필터(시제품)'
    },
    note: '만타가오리는 부엌에서 쓰는 체처럼 먹이를 거른다고들 해요. 하지만 체는 구멍보다 작은 것을 놓치고, 걸린 것에 구멍이 막혀요. 만타가오리의 거름망은 달라요. 2018년에 발표한 실험에서, 이 거름망을 본뜬 모형은 틈보다 작은 알갱이도 다섯 개 가운데 한 개에서 세 개쯤 걸러 냈고, 막힌 곳도 보이지 않았어요.',
    noteMore: '모형의 틈은 0.34 mm였어요. 먹이 대신 틈보다 작은, 0.28 mm쯤 되는 브라인슈림프(새우를 닮은 작은 동물) 알을 2분씩 흘렸어요. 모형은 틈으로 빠지는 물에 든 알을 다섯 개에 하나쯤, 또는 셋쯤 걸러 냈어요. 빗살이 물을 맞는 방향에 따라 달랐어요. 계산으로는 알갱이가 0.2 mm보다 작으면 훨씬 덜 걸러졌어요. 쥐가오리 무리가 기침하듯 입속의 알갱이를 내뱉는 모습도 관찰됐어요. 살아 있는 만타가오리의 입속에서 물이 정확히 어떻게 흐르는지는 아직 분명하지 않아요.',
    observe: {
      text: '입을 크게 벌리고 먹이를 먹는 만타가오리예요. 만타가오리는 쥐가오리 무리 가운데 가장 큰 종류로, 지느러미를 펼친 너비가 7 m를 넘기도 해요. 그런데 먹이는 주로 새우를 닮은 아주 작은 동물들이에요. 머리 앞에 달린 지느러미로 물을 입 쪽으로 모으면서, 입을 벌린 채 헤엄쳐요.',
      photo: {
        src: 'assets/img/manta-ray-feeding.jpg', size: [1280, 848],
        alt: '파란 바닷속에서 정면으로 다가오는 가오리. 커다랗게 벌린 입속이 희끄무레하고, 입 양옆에서 넓적한 지느러미 두 장이 앞으로 모여요. 날개 같은 지느러미의 끝은 위로 휘었고, 아래에는 산호초가 있어요',
        caption: '2012년 인도네시아 라자암팟 제도의 바다에서 찍었어요. 입속이 하얘서, 몸집이 더 작은 만타가오리 종(Mobula alfredi)일 수도 있어요. 거름망은 입의 더 안쪽 벽에 있어서 보이지 않아요.',
        credit: 'Arturo de Frias Marques',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Giant_Manta_AdF.jpg',
        want: '입을 크게 벌리고 먹이를 먹는 만타가오리'
      }
    },
    zoom: [
      {
        label: '맨눈으로', scale: '아가미구멍 다섯 쌍',
        text: '배 쪽에서 본 모습이에요. 머리 뒤에 금을 그은 듯한 줄이 아가미구멍이에요. 양쪽에 다섯 줄씩 있어요. 입으로 들어온 물은 거름망과 아가미를 지나 이 구멍으로 빠져나가요.',
        photo: {
          src: 'assets/img/manta-ray-belly.jpg', size: [1280, 853],
          alt: '온통 푸른 바닷속에서 배를 보이며 헤엄치는 만타가오리. 머리 뒤 양쪽에 비스듬한 금이 다섯 줄씩 있어요. 머리 앞에는 납작한 지느러미 두 장이 뻗었고, 배 곁에 다른 물고기 한 마리가 있어요',
          caption: '2024년 12월 멕시코 바다에서 찍은 만타가오리(Mobula birostris)예요. 사진이 온통 푸른빛이라 흰 배도 푸르게 보여요. 맨 뒤 다섯째 줄은 양쪽 모두 검은 무늬와 맞닿아 있어요.',
          credit: 'Alicia Christman (일부)',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mobula_birostris_459064540.jpg',
          want: '배 쪽에서 본 아가미구멍'
        }
      },
      {
        label: '가까이서', scale: '벌린 입속',
        text: '깜깜한 물속에서 먹이를 먹는 만타가오리의 입속이에요. 흰 줄과 검은 띠가 번갈아 늘어서 있어요. 흰 줄은 아가미를 받치는 뼈대이고, 그 사이 검은 곳에 거름망이 줄지어 있는 것으로 보여요. 먹이가 섞인 물은 거름망 위를 스치며 흐른다고 봐요.',
        photo: {
          src: 'assets/img/manta-ray-mouth.jpg', size: [1280, 853],
          alt: '깜깜한 물속에서 입을 크게 벌린 가오리의 옆모습. 입속에 흰 줄과 검은 띠가 V자 모양으로 겹겹이 놓여 있어요. 눈과 앞으로 뻗은 지느러미가 보이고, 둘레에 흰 점이 가득해요',
          caption: '2008년 하와이섬 앞바다에서 찍었어요. 그 바다에 눌러사는, 몸집이 더 작은 종의 만타가오리일 수 있어요. 둘레의 흰 점은 불빛을 받은 작은 알갱이예요.',
          credit: 'Lukas from Munich, Germany (일부)',
          license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Manta_birostris_feeding.jpg',
          want: '벌린 입속의 거름망'
        }
      },
      {
        label: '돋보기로', scale: '사진 가로 약 9 cm',
        text: '거름망을 꺼내 찍었어요. 납작한 빗살이 땋은 머리처럼 둘씩 짝을 지어 빽빽하게 늘어서 있어요. 빗살과 빗살 사이가 물이 빠지는 틈이에요. 둘레의 가는 주름은 숨을 쉬는 아가미예요. 틈으로 빠진 물은 바로 이 아가미를 지나요.',
        photo: {
          src: 'assets/img/manta-ray-filter.jpg', size: [812, 656],
          alt: '검은 바탕에 놓인 거름망. 누런색과 잿빛의 작은 빗살이 땋은 머리처럼 줄지어 빽빽하고, 둘레에는 가는 주름이 겹겹이 있어요. EF, CF, GT라는 글자와 1 cm 자가 있어요',
          caption: '가까운 친척 종(Mobula tarapacana)의 거름망이에요. EF와 CF가 거름망, GT가 아가미예요. 이 종은 만타가오리보다 틈이 넓어요. 회색 네모는 논문에서 더 크게 보여 준 곳이에요.',
          credit: 'Kahane-Rapport 외 4명 (2025), Proceedings of the Royal Society B 그림 1b 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1098/rspb.2024.2037',
          want: '거름망의 빗살과 아가미'
        }
      }
    ],
    how: {
      diagram: 'mantaray',
      steps: [
        '만타가오리가 입을 벌리고 헤엄치면, 바닷물이 먹이와 함께 밀려 들어와요. 거름망은 물길 옆 벽에 늘어서 있어요. 그래서 물은 거름망에 정면으로 부딪치지 않고, 그 위를 스치며 빠르게 흐른다고 봐요.',
        '거름망의 빗살은 모두 비스듬히 기울어 있어요. 모형과 계산으로 알아보니, 틈마다 작은 소용돌이가 갇혀 돌고, 빗살을 스친 물은 이 소용돌이를 타고 넘어 틈으로 꺾여 들어갔어요. 빠져나간 물은 아가미를 지나 몸 밖으로 나가요.',
        '먹이도 물에 실려 틈 쪽으로 끌려가요. 그런데 물은 빗살 끝에 바짝 붙어 꺾여요. 먹이는 작아도 덩치가 있어서 그 길을 따라가지 못하고, 빗살 끝에 부딪혀 튕겨요. 비스듬히 던진 공이 바닥에서 튀어 앞으로 나아가듯, 먹이는 더 빠른 물살로 돌아가요.',
        '다음 빗살에서도 같은 일이 되풀이돼요. 먹이는 틈에 끼지 않고 목구멍 쪽으로 가면서, 남은 물속에 점점 빽빽하게 모여요. 체처럼 구멍 위에 쌓이지 않으니 거름망이 잘 막히지 않아요.',
        '틈으로 빠지는 물은 너무 적어도, 너무 많아도 곤란해요. 적으면 아가미로 가는 물이 모자라 숨쉬기 어려워요. 많으면 작은 먹이까지 새어 나가요. 2024년에 발표한 계산에서, 만타가오리와 친척들의 거름망은 빠지는 물이 너무 적지도 많지도 않은 알맞은 범위에 들었어요.'
      ]
    },
    principle: '비스듬한 판을 빗살처럼 나란히 세우고 그 위로 물을 빠르게 흘리면, 알갱이가 판에 튕겨 물살로 돌아가므로 틈이 잘 막히지 않고, 틈보다 작은 것도 일부는 걸러진다.',
    human: [
      {
        name: '세탁기에 다는 필터',
        text: '세탁기의 물 빠지는 호스에 달아, 옷에서 떨어진 실을 모으는 필터예요. 폴리에스터 같은 플라스틱으로 만든 옷을 빨면 아주 가는 실이 나와, 일부는 바다까지 흘러가요. 미국 회사 클리너(CLEANR)의 제품으로, 2026년 12월에 누리집에서 팔고 있었어요. 회사는 만타가오리와 돌묵상어가 먹이를 거르는 방식에서 떠올렸다고 해요. 회사 설명으로는 나선 통로에서 물을 돌려 실을 가운데로 모아요. 빗살에 튕기는 방식과는 달라요. 실을 90% 넘게 모은다는 수치도 회사가 밝힌, 시험용 실로 잰 값이에요.'
      },
      {
        name: '플라스틱 실을 튕겨 보내는 통로',
        text: '가전 회사 베코(Beko)의 세탁기 필터 시제품은 만타가오리의 방식에서 나왔다고 해요. 베코가 연구비를 보탠 옥스퍼드 대학교 수학자들의 2026년 논문에 나오는 이야기예요. 촘촘한 필터 앞에 틈이 줄지은 통로를 두어, 물의 일부는 틈으로 미리 덜어 내고, 실은 튕겨서 촘촘한 필터로 보내려는 거예요. 촘촘한 필터로 가는 물이 줄면 그 필터를 더 오래 쓸 수 있다고 봐요. 논문은 물과 둥근 알갱이가 얼마나 빠지는지 계산했고, 실험과 견주는 일은 아직 남아 있어요.'
      },
      {
        name: '물고기 입을 본뜬 깔때기 필터',
        text: '독일 본 대학과 프라운호퍼 연구소가 2025년에 발표한 시제품이에요. 본보기는 만타가오리가 아니라, 역시 입을 벌리고 헤엄치며 먹는 고등어, 정어리, 멸치 무리예요. 물은 깔때기 벽의 망으로 빠져요. 플라스틱 실은 벽을 따라 좁은 끝에 모이고, 그 끝을 잠깐씩 열어 씻어 내요. 가장 잘된 시험에서는 물에 섞은 2 mm 길이의 시험용 실을 99.6% 걸렀고, 그 가운데 85%쯤이 필터에 남지 않고 따로 모였어요. 세탁기에 맞춰 바꿔 본 시험에서는 35%만 따로 모이기도 했어요. 연구 팀은 특허를 신청했고, 세탁기 회사가 써 주기를 바라고 있어요.',
        photo: {
          src: 'assets/img/manta-ray-funnel-filter.jpg', size: [712, 377],
          alt: '투명한 통에 든 깔때기 모양 필터를 찍은 사진 석 장. 첫 장은 희끄무레하고, 둘째 장은 안쪽이 초록으로 물들었고, 셋째 장은 초록이 거의 사라졌어요',
          caption: '작은 크기로 만든 시험용 필터예요. 초록색은 시험용 플라스틱 실이에요. 차례로 시작할 때(start), 씻어 내기 전(before cleaning), 좁은 끝을 열어 씻어 낸 뒤(after cleaning)의 모습이에요.',
          credit: 'Hamann 외 5명 (2025), npj Emerging Contaminants 그림 3D 일부',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1038/s44454-025-00020-2',
          want: '시험용 실이 든 깔때기 필터'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '구멍을 더 촘촘하게 만드는 대신, 빗살의 모양과 방향으로 걸러요. 가까운 친척 종의 거름망을 계산한 연구에서는, 얼마나 작은 알갱이까지 걸리는지가 틈의 너비보다 빗살이 선 방향에 더 크게 달려 있었어요. 틈의 너비도 중요하다는 다른 계산이 있어서, 더 살펴봐야 해요.' },
        { id: 'energy', note: '헤엄치는 힘으로 물을 들여보내고, 그 물로 먹이도 얻고 숨도 쉬어요. 2018년에 발표한 계산에서 거름망은 물을 거의 막아서지 않았어요. 연구 팀은 이것이 힘을 아끼는 데 도움이 될 수 있다고 봐요.' },
        { id: 'limits', note: '틈을 마냥 좁히면 숨 쉴 물이 모자라요. 만타가오리는 틈을 좁히는 대신 빠른 물살을 써요. 하지만 이 방법은 물이 느리면 잘 통하지 않아요. 2018년에 발표한 계산에서, 물을 천천히 흘리자 작은 알갱이가 훨씬 덜 걸러졌어요.' }
      ],
      ethos: '이 거름망은 알갱이를 붙잡지 않고 모으기만 해요. 만타가오리는 모인 먹이를 삼키면 되지만, 세탁기에는 모인 실을 건질 필터가 하나 더 있어야 해요. 실이 덜 떨어지는 옷감도 함께 만들어야 해요. 만타가오리는 바로 이 거름망 때문에 많이 잡혔어요. 거름망을 사고파는 시장이 커지면서 태평양과 인도양 여러 곳에서 수가 크게 줄었어요. 2026년 3월부터는 야생 동식물 거래를 다루는 국제 협약(CITES)이 만타가오리를 비롯한 쥐가오리 무리를 나라 사이에 사고파는 일을 막고 있어요.'
    },
    papers: ['manta-ricochet', 'mobula-balance', 'mobula-filters-2025'],
    sourcesNote: '이 페이지에서 만타가오리의 몸 크기와 먹는 모습, 고기잡이 이야기는 미국 해양대기청(NOAA)의 만타가오리 안내에서, 거래 금지는 외교부 등의 2025년 12월 보도자료와 미국 어류야생동물관리국의 2026년 1월 알림에서 봤어요. 빗살의 방향과 틈의 너비를 견준 계산은 돋보기 사진을 실은 2025년 논문에 있어요. 사진 속 종은 마셜(Marshall) 등의 2009년, 휘트니(Whitney) 등의 2023년 논문과 견줬어요. 필터 이야기는 클리너 누리집, 패스트네지(Fastnedge) 등의 2026년 「Journal of Fluid Mechanics」 논문, 하만(Hamann) 등의 2025년 논문과 본 대학 보도자료에서, 비스듬한 철사 거름망 이야기는 미국 간척국의 2000년과 2013년 논문에서 봤어요.',
    people: [],
    outside: {
      title: '김발 위로 콩 굴리기',
      steps: [
        '마른 콩은 목에 걸릴 수 있으니 입에 넣지 않고, 어린 동생 손이 닿지 않는 곳에서 해요. 싱크대 안에 대나무 김발보다 조금 작은 그릇을 놓고, 컵에 메주콩처럼 둥근 마른 콩 한 줌과 물을 담아요. 먼저 김발을 들여다보세요. 가는 대나무 살이 나란하고, 그 사이마다 틈이 있어요. 바닥에 떨어진 물과 콩은 바로 치워요.',
        '김발을 그릇 위에 평평하게 걸치고, 컵을 흔들어 콩과 물을 함께 부어요. 물은 틈으로 빠지고, 콩은 거의 다 김발 위에 남아요. 체에서는 이렇게 남은 것이 쌓여 구멍을 막아요.',
        '콩을 다시 컵에 담고 물을 채워, 이번에는 둘이서 해 봐요. 한 사람이 두 손으로 김발의 양 끝을 잡아, 아래 끝은 그릇 위에 조금 걸치고, 위 끝은 그릇 바깥에서 한 뼘쯤 높이 들어요. 대나무 살이 계단처럼 가로로 놓이게 하고 팽팽하게 당겨요. 다른 사람이 위쪽에 콩과 물을 부으면, 콩은 살을 타 넘어 그릇으로 굴러 내려가고, 물은 내려가는 동안 틈으로 빠져요.',
        '콩이 머물지 않으니 틈이 그대로 열려 있어요. 여기서는 비탈이 콩을 굴렸고, 만타가오리의 입속에서는 빠른 물살이 먹이를 날라요. 틈보다 작은 것까지 튕겨 내는 일은 물살이 빨라야 일어나서, 김발로는 볼 수 없어요.'
      ],
      tip: [
        '미국에는 농사에 쓸 물에서 찌꺼기와 물고기를 비스듬한 거름망으로 가려내는 곳이 있어요. 가는 철사를 비탈에 가로로 촘촘히 늘어놓은 거름망이에요. 물은 틈으로 빠지고, 찌꺼기는 물살에 쓸려 내려가요. 미국 정부 연구자들은 이 거름망이 거의 저절로 깨끗해진다고 설명해요.'
      ],
      guides: [
        { title: '콩과 견과류가 목에 걸리는 사고 주의(식품의약품안전처)', url: 'https://impfood.mfds.go.kr/CFCAA01F02/getCntntsDetail?cntntsSn=358822' }
      ]
    },
    think: '집이나 학교에서 자주 막히는 거름망을 하나 찾아보세요. 걸린 것을 치우는 대신 그냥 흘러가게 하려면, 거름망의 모양이나 물이 흐르는 방향을 어떻게 바꾸면 좋을까요?'
  },
  /* ------------------------------------------------------------ 소똥구리 */
  {
    id: 'dung-beetle',
    status: 'ready',
    organism: '소똥구리',
    sciName: 'Scarabaeus satyrus',
    group: '곤충',
    functions: ['find-way'],
    way: { 'find-way': '아주 멀리 있는 빛을 늘 같은 쪽에 두고, 흔적이 없어도 똑바로 가요' },
    kin: [
      { id: 'namib-beetle', why: '물구나무서듯 등을 세워, 등에 맺힌 안개 물을 마셔요' },
      { id: 'bat', why: '깜깜한 밤에 빛 대신 메아리로 벌레를 찾아요' }
    ],
    level: 'process',
    question: '소똥구리는 어떻게 깜깜한 밤에도 똑바로 갈까?',
    teaser: '아주 멀리 있는 은하수를 늘 같은 쪽에 두고, 똥 공을 굴리며 똑바로 가요.',
    summary: {
      problem: '소똥구리는 똥을 떼어 공으로 빚은 뒤 굴려 가요. 똥 무더기에는 남의 공을 빼앗으려는 소똥구리도 있어요. 그래서 깜깜한 밤에도 곧장 멀어져야 해요.',
      strategy: '아프리카에 살며 밤에 일하는 소똥구리 한 종은 [[은하수]]를 늘 같은 쪽에 두고 공을 굴려요. 은하수는 아주 멀어서, 조금 걸어도 보이는 쪽이 바뀌지 않아요. 그래서 땅에 아무 흔적이 없어도 똑바로 가요.',
      human: '은하수로 방향을 재는 카메라, 전등을 보고 곧장 가는 로봇, 공을 굴리며 걷는 로봇(모두 연구)'
    },
    note: '소똥구리가 은하수를 보고 집으로 간다고 적은 글도 있어요. 하지만 은하수를 보는 소똥구리는 똥 무더기에서 곧장 멀어질 뿐, 찾아갈 집이 따로 없어요. 은하수를 쓴다고 실험으로 밝혀진 소똥구리는 아프리카에 살며 밤에 일하는 한 종이에요. 우리나라 소똥구리는 다른 종이고, 은하수를 쓰는지 시험한 연구는 찾지 못했어요.',
    observe: {
      text: '코끼리 똥으로 빚은 공을 미는 소똥구리예요. 앞다리로 땅을 짚고 거꾸로 서서, 가운뎃다리와 뒷다리로 공을 밀며 뒤로 걸어요. 얼굴은 땅을 향하고, 꽁무니 쪽으로 나아가요. 그런데도 거의 똑바로 가요. 사진 속 종은 낮에 일하지만, 이 페이지에서 주로 만날 종은 밤에 일해요.',
      photo: {
        src: 'assets/img/dung-beetle-pushing.jpg',
        size: [1280, 1060],
        alt: '검은 소똥구리가 머리를 땅에 대고 거꾸로 서서, 제 몸보다 훨씬 큰 똥 덩어리에 다리를 뻗어 대고 있어요. 덩어리는 잔돌투성이예요',
        caption: 'Kheper nigroaeneus라는 종이에요. 2023년 10월 남아프리카공화국 크루거 국립공원에서 찍었어요.',
        credit: 'Bernard DUPONT (일부)', license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Day_23_Copper_Dung_Beetle_(Kheper_nigroaeneus)_pushing_an_elephant_dung_ball_..._(53469762814).jpg',
        want: '거꾸로 서서 똥 공을 미는 소똥구리'
      }
    },
    zoom: [
      {
        label: '공 위에서',
        scale: '몸길이 약 2.5~3 cm',
        text: '공을 빚은 소똥구리는 흔히 공 위로 올라가 몸을 빙 돌려요. 연구자들은 이 몸짓을 ‘춤’이라고 불러요. 춤추는 동안 하늘의 모습을 사진처럼 기억해 두는 것으로 보여요. 굴리다가 넘어지거나 공을 놓치면 다시 올라가 춤을 추기도 해요. 가려던 쪽을 향하면 춤을 멈추고 바로 공을 굴려요.',
        photo: {
          src: 'assets/img/dung-beetle-on-ball.jpg',
          size: [1280, 960],
          alt: '모래알이 붙은 둥근 똥 공의 꼭대기 가까이에 검은 소똥구리가 올라서 있어요. 머리는 공 밖을 향해 있어요',
          caption: '공 위에 올라선 소똥구리(Kheper nigroaeneus)예요. 2013년 12월 남아프리카공화국 크루거 국립공원에서 찍었어요.',
          credit: 'Bernard DUPONT (일부)', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Large_Copper_Dung_Beetle_(Kheper_nigroaeneus)_on_top_of_its_dung_ball_(12615241475).jpg',
          want: '공 위에 올라선 소똥구리'
        }
      },
      {
        label: '돋보기로',
        scale: '몸길이 약 2.5 cm',
        text: '은하수 실험에 나온, 밤에 일하는 소똥구리(Scarabaeus satyrus)예요. 해가 지면 초원을 날아다니며 똥을 찾아요. 몸집에 견주어도 낮에 일하는 친척보다 눈이 커요. 그래도 별을 하나하나 알아보기는 어려울 거라고 연구자들은 말해요.',
        photo: {
          src: 'assets/img/dung-beetle-satyrus.jpg',
          size: [1280, 986],
          alt: '위에서 내려다본 검고 반들반들한 소똥구리 표본. 몸은 넓적한 타원이고, 머리 앞쪽과 앞다리에 톱니 같은 돌기가 있어요',
          caption: '나미비아의 오마루루에서 채집한 표본을 위에서 찍었어요. 눈은 머리 양옆에 조금만 보여요.',
          credit: 'Udo Schmidt', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scarabaeus_satyrus_(Boheman,_1860)_(3847992837)_(2).jpg',
          want: '위에서 본, 밤에 일하는 소똥구리'
        }
      },
      {
        label: '전자현미경으로',
        scale: '흰 눈금 전체가 1 mm',
        text: '은하수를 보는 종의 [[겹눈]]이에요. 오톨도톨한 칸막이를 사이에 두고 위아래로 나뉘어 있어요. 위쪽 눈은 하늘을, 아래쪽 눈은 땅을 향해요. 길잡이 빛은 위쪽 눈으로 봐요. 낮에 일하는 다른 종의 위쪽 눈을 검은 모자로 가리자, 똑바로 가지 못했어요.',
        photo: {
          src: 'assets/img/dung-beetle-eye-sem.jpg',
          size: [458, 352],
          alt: '흑백 전자현미경 사진. 매끈하고 둥근 눈이 위아래로 하나씩 있고, 그 사이로 오톨도톨하고 가장자리에 긴 털이 난 칸막이가 왼쪽에서 뻗어 있어요',
          caption: '둥글고 매끈한 두 곳이 눈이에요. 잘 찍히도록 금을 얇게 입혔어요. 사진이 실린 논문은 이 종을 Escarabaeus satyrus라고 적었어요.',
          credit: 'Tocco 외 2명 (2021), Ecology and Evolution 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/ece3.8264',
          want: '위아래로 나뉜 소똥구리의 눈'
        }
      }
    ],
    how: {
      diagram: 'dungbeetle',
      steps: [
        '소똥구리는 어느 쪽으로 가든 괜찮아요. 똥 무더기에서 얼른 멀어지기만 하면 돼요. 그런데 가다가 빙 돌면, 남의 공을 노리는 소똥구리들에게 되돌아오게 돼요. 그래서 처음 정한 방향을 끝까지 지켜야 해요.',
        '무엇을 보고 똑바로 갈까요? 연구 팀은 소똥구리에게 작은 종이 모자를 씌워 하늘을 가렸어요. 그러자 빙빙 도는 일이 많아졌어요. 이번에는 둥근 천장에 별을 비추는 천체 투영관으로 데려갔어요. 은하수만 비춰도 똑바로 갔어요. 가장 밝은 별들만 비추자 똑바로 가지 못했어요. 2013년에 발표한 실험이에요.',
        '은하수가 좋은 길잡이인 까닭은 아주 멀리 있기 때문이에요. 밤길을 걸으면 가까운 가로등은 금세 뒤로 가지만, 달은 우리를 따라오는 것 같아요. 너무 멀어서, 조금 걸어도 보이는 쪽이 바뀌지 않는 거예요. 그런 빛을 늘 같은 쪽에 두고 가면 똑바로 가게 돼요. 밤하늘은 천천히 돌지만, 공을 굴리는 몇 분 동안은 거의 그대로예요.',
        '별을 하나하나 알아볼 필요는 없어요. 은하수의 띠는 한쪽이 더 밝아요. 소똥구리는 이 밝기 차이로 방향을 알아요. 작은 전등으로 만든 가짜 은하수에서도 양쪽 밝기가 다를 때만 똑바로 갔어요.',
        '은하수가 늘 보이지는 않아요. 구름이 하늘을 가리면 똑바로 가지 못해요. 달밤에는 달빛이 하늘에 만드는 [[편광]] 무늬를 보고 가요. 낮에 일하는 종은 해를 보고 가요. 불빛이 많은 도시에서는 은하수가 거의 보이지 않아요. 남아프리카공화국 요하네스버그에서 시험하자, 소똥구리들은 불이 환한 건물을 보고 모두 그쪽으로 갔어요. 그 불빛마저 가리자 방향을 잃었어요.'
      ]
    },
    principle: '아주 멀리 있는 큰 빛을 늘 같은 쪽에 두고 움직이면, 지도나 흔적이 없어도 방향을 지킬 수 있다.',
    human: [
      {
        name: '은하수로 방향을 재는 카메라',
        text: '자동차 지붕의 카메라로 은하수를 찍어, 차가 얼마나 돌았는지 재는 방법이에요. 남호주 대학교와 스웨덴 룬드 대학교 등의 연구 팀이 소똥구리를 보고 실마리를 얻어 2024년에 발표했어요. 불빛이 드문 시골의 비포장길을 세 시간쯤 달리며 시험했어요. 차가 흔들리면 별은 번져도, 커다란 은하수는 알아볼 수 있었어요. 곧은길에서는 [[GPS]]와 잘 맞았고, 모퉁이에서는 5~10° 어긋나기도 했어요. 달빛도 방해가 됐고, 구름이 덮이면 쓸 수 없어요. 2026년 4월에는 같은 연구자들이 나방의 길 찾기를 본뜬 밤하늘 나침반을 드론에 실어 날린 시험도 발표했어요. 차도 드론도 이런 장치로 몰지는 않고, 방향만 쟀어요.',
        photo: {
          src: 'assets/img/dung-beetle-star-camera-car.jpg',
          size: [1280, 1200],
          alt: '별이 가득한 밤하늘 아래 서 있는 자동차. 지붕 위에 작고 검은 원통과 네모난 노란 판이 서 있고, 하늘에는 희미한 은하수와 비스듬한 붉은 선 세 줄이 보여요',
          caption: '호주 남부에서 시험한 자동차예요. 지붕 위의 작고 검은 원통이 하늘을 찍는 카메라인 듯해요. 위쪽 하늘에 은하수가 희미하게 보여요. 비스듬한 붉은 선이 무엇인지는 논문에 나오지 않아요.',
          credit: 'Tao 외 7명 (2024), Biomimetics 그림 6 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.3390/biomimetics9100620',
          want: '지붕에 카메라를 단 자동차와 은하수'
        }
      },
      {
        name: '전등을 보고 곧장 가는 비틀봇',
        text: '비틀봇(BeetleBot, ‘딱정벌레 로봇’이라는 뜻)은 곤충의 뇌가 방향을 지키는 방법을 흉내 낸, 바퀴 달린 로봇이에요. 영국 에든버러 대학교와 룬드 대학교 연구진은 이 로봇에게 소똥구리와 똑같은 시험을 치르게 했어요. 로봇은 춤추듯 제자리에서 한 바퀴 돈 뒤, 전등으로 만든 ‘해’를 보며 곧장 갔어요. 전등을 켠 채 바람도 함께 불어 주자, 나중에는 ‘해’가 사라져도 바람만으로 처음 방향을 대체로 지켰어요. 2026년 6월에 공개한 글이고, 다른 연구자들의 심사를 받기 전이에요.',
        photo: {
          src: 'assets/img/dung-beetle-beetlebot.jpg',
          size: [710, 578],
          alt: '초록 불빛이 비치는 어두운 천막 안. 각도 눈금이 그려진 둥근 판 위에 작은 로봇이 있고, 위쪽에 밝은 전등이 켜져 있어요. 영어 이름표가 붙어 있어요',
          caption: '실험 중인 비틀봇이에요. LED ‘sun’은 해를 대신하는 전등, wind generator는 바람을 만드는 선풍기, arena는 로봇이 움직이는 지름 1 m의 둥근 판이에요.',
          credit: 'Mitchell 외 2명 (2026), bioRxiv 그림 3 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.64898/2026.06.25.734539',
          want: '전등을 보고 움직이는 로봇'
        }
      },
      {
        name: '공을 굴리며 걷는 로봇 알파',
        text: '로봇 알파(ALPHA)는 소똥구리처럼 앞다리로 땅을 짚고, 가운뎃다리와 뒷다리로 공을 밀어요. 태국의 과학기술원 비스텍(VISTEC)과 독일 킬 대학교 등의 연구진이 2024년에 발표했어요. 지름 60 cm인 공을 3 m 이상 굴렸고, 울퉁불퉁한 흙에서는 옆으로 넘어지기도 했어요. 이 로봇은 방향을 잡는 법이 아니라 다리를 쓰는 법을 본떴어요.',
        photo: {
          src: 'assets/img/dung-beetle-alpha.jpg',
          size: [640, 268],
          alt: '물가 흙바닥에서 검은 로봇이 앞다리 두 개로 땅을 짚고, 제 키만 한 파란 공에 다른 다리를 올려 밀고 있어요',
          caption: '모래가 섞인 단단한 흙에서 공을 굴리는 알파예요.',
          credit: 'Leung 외 2명 (2024), Advanced Science 보충 영상의 한 장면 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1002/advs.202408080',
          want: '앞다리로 서서 공을 굴리는 로봇'
        }
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '별을 하나하나 보기 어려운 작은 눈으로도, 희뿌연 띠 하나면 방향을 지키기에 넉넉해요. 다만 방향만 알 뿐, 지금 있는 곳은 알 수 없어요. 지도가 아니라 나침반이에요.' },
        { id: 'local', note: '은하수를 보는 소똥구리는 나무가 드물고 평평한 곳에 살아서 하늘이 넓게 보여요. 사람의 길에서는 하늘을 가로지르는 전깃줄과 자동차 불빛이, 같은 방법을 쓰는 카메라를 방해했어요.' },
        { id: 'recycle', note: '코끼리가 남긴 똥이 소똥구리에게는 먹이예요. 공을 굴려 가서 땅에 묻고 먹어요. 하지만 이 페이지의 카메라와 로봇은 이 점을 본뜨지 않았어요.' }
      ],
      ethos: '밤이 너무 밝아지면 소똥구리도 우리도 은하수를 잃어요. 길잡이를 지키려면 밤하늘의 어둠도 지켜야 해요. 이 페이지의 카메라와 로봇은 모두 아직 연구예요. 2026년 12월까지 소똥구리의 나침반을 본떠 파는 제품은 찾지 못했어요.'
    },
    papers: ['dung-beetle-milky-way', 'dung-beetle-dance', 'milky-way-camera'],
    sourcesNote: '별 시험, 은하수 밝기, 도시 불빛은 Foster 연구진의 논문 요약(2017, 2021)과 Foster의 「더 컨버세이션」 글, 종이 모자는 NBC 뉴스(2013), 춤은 el Jundi 외 5명(2016)과 Dirlik 외 6명(2026), 해와 달빛은 Dacke 외 4명(2021), 사람 걸음은 Souman 외 3명(2009), 드론은 McIntyre 외 6명(2026)의 요약에 나와요. 눈은 Tocco 외 2명(2019, 2021)과 Khaldy의 박사 논문(2021), 별 보기와 구름은 Tao 외 5명(2024), 로봇은 사진에 적은 두 논문, 우리 소똥구리는 국립생태원(2023, 2026)과 『한국민족문화대백과사전』에 나와요. 2013년 논문은 바로잡은 글(2025)을 읽지 못해 숫자를 뺐어요.',
    people: [],
    outside: {
      title: '팔로 나침반 만들기',
      steps: [
        '차가 다니지 않는 넓고 평평한 운동장이나 잔디밭에서 둘이 해요. 해가 낮게 뜬 아침과 저녁, 그리고 한여름의 가장 더운 시간은 피해요. 먼저 함께 걸으며 발에 걸릴 것이 없는지 살펴요. 스무 걸음 앞에 모자를 내려놓아요.',
        '눈을 감고 모자 쪽으로 스무 걸음 걸어요. 짝은 바로 옆에서 함께 걷다가, 부딪힐 것 같으면 ‘멈춰’라고 말해요. 방향은 알려 주지 않아요. 눈을 뜨고, 모자에서 몇 걸음 벗어났는지 세어요. 번갈아 세 번씩 해 봐요.',
        '이제 눈을 떠요. 해를 보면 눈을 다칠 수 있으니 등지고 서요. 한 팔을 옆으로 곧게 뻗어 아주 멀리 있는 산이나 높은 건물 하나를 가리켜요. 손끝이 늘 그곳을 가리키게 하며 스무 걸음 걸어요. 손끝이 벗어나면 팔을 움직이지 말고 몸을 돌려 맞춰요. 짝은 출발한 곳에 서서 지켜보다가, 부딪힐 것 같으면 ‘멈춰’라고 외쳐요. 짝이 뒤에서 보면 거의 곧게 가요.',
        '이번에는 세 걸음 옆에 가만히 선 짝을 가리키고 똑같이 걸어요. 그러면 짝 둘레를 빙 돌게 돼요. 가까운 것은 걸을 때마다 보이는 쪽이 바뀌기 때문이에요. 그래서 길잡이는 멀리 있을수록 좋아요. 소똥구리에게는 은하수가 그 먼 산이에요.'
      ],
      tip: [
        '사람도 먼 길잡이가 없으면 빙 돌기 쉬워요. 2009년에 발표한 실험에서 숲과 사하라 사막을 걷던 사람들은, 해가 보이지 않으면 거듭 빙빙 돌았어요. 눈을 가리면 지름 20 m도 안 되는 작은 원을 돌기도 했어요.',
        '은하수를 직접 보고 싶으면, 하늘이 어두운 곳에 있는 천문대를 어른과 함께 찾아가요. 경북 영양의 반딧불이천문대 둘레는 달이 없는 맑은 여름밤이나 가을밤이면 맨눈으로도 은하수를 볼 수 있는 곳이에요. 쉬는 날이 있으니 먼저 확인해요.',
        '우리나라 소똥구리는 1970년대 이후 자취를 감췄어요. 국립생태원은 몽골에서 들여온 소똥구리를 길러, 2023년 9월 충남 태안 신두리에 200마리를 풀어 줬어요. 그 뒤 소식은 찾지 못했고, 2026년 10월에 국립생태원 연구진이 공개한 글에도 우리나라에서는 사라진 종이라고 적혀 있어요. 멸종위기 야생생물 Ⅱ급이니, 혹시 만나도 잡지 말고 눈으로만 봐요.'
      ],
      guides: [
        { title: '해를 볼 때의 안전(미국 항공우주국 NASA, 영어)', url: 'https://science.nasa.gov/eclipses/safety/' },
        { title: '반딧불이천문대 이용 안내(영양군 생태공원사업소)', url: 'https://www.yyg.go.kr/np/observatory/use_guide' }
      ]
    },
    think: '구름이 하늘을 모두 덮은 밤에 똑바로 가야 한다면, 무엇을 길잡이로 삼을 수 있을까요?'
  },
  /* ------------------------------------------------------------ 호리병벌 */
  {
    id: 'potter-wasp',
    status: 'ready',
    organism: '호리병벌',
    sciName: 'Eumeninae',
    group: '곤충',
    functions: ['build'],
    way: { build: '어미 혼자 젖은 흙을 한 줄씩 올려, 불 없이 항아리 집을 빚어요' },
    kin: [
      { id: 'ant-trail', why: '대장도 지도도 없이, 앞선 개미가 남긴 냄새를 따라 길을 정해요' },
      { id: 'shipworm', why: '나무 속에 굴을 파며, 지나온 자리에 석회를 발라 벽을 만들어요' }
    ],
    level: 'process',
    question: '호리병벌은 설계도 없이 어떻게 항아리를 빚을까?',
    teaser: '젖은 흙을 얇게 한 줄씩 올리고, 지금 있는 모양을 더듬이로 살피며 다음 일을 해요.',
    summary: {
      problem: '새끼를 키울 튼튼한 방이 필요해요. 그런데 어미 호리병벌은 혼자 지어요. 흙을 부을 틀도, 흙을 구울 가마도 없어요.',
      strategy: '젖은 흙을 공으로 뭉쳐 와서, 벽 가장자리에 얇은 띠로 올려요. 띠는 공기에 말라 굳어요. 그다음에는 지금 있는 모양을 더듬이로 살피며 다음 일을 해요.',
      human: '흙을 띠로 짜서 쌓는 큰 3D 프린터(프린터는 판매 중, 흙집은 예약을 받으며 시험 중), 진흙 집을 짓는 다른 벌에게 배우는 흙벽(연구)'
    },
    note: '아메리카 원주민이 호리병벌의 집을 보고 항아리 모양을 배웠다는 말이 있어요. 그 가운데 체로키 사람들에게는 진흙 집을 짓는 벌이 한 소녀에게 그릇 빚는 법을 가르쳐 줬다는 옛이야기가 전해져요. 다만 이 벌은 호리병벌이 아니라 갈래가 다른 벌이에요. 미국 학자 홈스(William H. Holmes)의 1886년 글은 그릇 모양의 본보기로 박과 조개껍데기, 바구니를 꼽았고, 벌은 나오지 않아요.',
    noteMore: '호리병벌 이야기의 출처로는 벌의 춤을 밝힌 카를 폰 프리슈(Karl von Frisch)의 1974년 책 『Animal Architecture』가 꼽히곤 해요. 검색으로 찾아본 대목에는 그런 생각이 나온 적이 있다고만 적혀 있었어요. 호리병벌은 사람이 나타나기 훨씬 전부터 항아리를 빚었어요. 2026년 1월에 실린 논문에 따르면, 약 9,900만 년 전의 나뭇진이 돌처럼 굳은 것(호박) 속에서, 병처럼 생긴 호리병벌의 진흙 집과 알이 나왔어요.',
    observe: {
      text: '돌벽에 붙은 흙 항아리 입구에 벌이 매달려 있어요. 허리가 실처럼 가늘어요. 고개를 숙이고 더듬이를 항아리 속에 넣었어요. 항아리 겉에는 줄이 겹겹이 나 있어요. 벌이 물고 온 흙을 한 줄씩 펴 붙인 자국이에요. 입구 둘레는 색이 더 짙어요. 방금 붙여 아직 젖은 흙으로 보여요. 이 항아리 하나가 새끼 한 마리의 방이에요.',
      photo: {
        src: 'assets/img/potter-wasp-at-pot.jpg',
        size: [1280, 857],
        alt: '돌벽에 붙은 둥근 흙 항아리의 입구에 벌이 매달려 있어요. 벌은 허리가 실처럼 가늘고 배에 노란 띠가 있으며, 더듬이를 항아리 속에 넣고 있어요',
        caption: '2012년 8월 프랑스에서 찍었어요. 사진은 Delta unguiculatum이라는 호리병벌로 분류되어 있어요. 우리나라에는 큰호리병벌, 민호리병벌, 북방호리병벌 등이 살아요.',
        credit: 'Ian Alexander', license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Potter_Wasp_building_mud_nest_near_completion.JPG',
        want: '항아리 입구에서 일하는 호리병벌'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '벌 한 마리와 흙 띠 한 줄',
        text: '항아리는 이렇게 시작해요. 돌 위에 흙 띠가 둥글게 휘어, 위쪽만 조금 트인 고리가 되었어요. 벌은 고리 아래쪽에서 머리를 안으로 들이밀고 있어요. 인도에서 지켜본 호리병벌은 첫 흙 공을 흔히 한 줄로 놓았고, 때로는 둘로 나눠 마주 보는 두 자리에 놓았어요. 그 뒤에는 흙을 양쪽에 번갈아 붙여 둥근 벽으로 이었어요.',
        photo: {
          src: 'assets/img/potter-wasp-first-ridge.jpg',
          size: [1280, 858],
          alt: '잿빛 돌 위에 밝은 갈색 흙 띠가 거의 고리 모양으로 붙어 있어요. 허리가 가는 검고 노란 벌이 고리 아래쪽에서 머리를 안으로 넣고 있어요',
          caption: '2010년 9월 독일 피르나에서 집을 짓는 호리병벌(Eumenes 속)이에요. 어느 종인지는 적혀 있지 않아요.',
          credit: 'VSchagow', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lehmwespe_beim_Nestbau.jpg',
          want: '첫 흙 띠를 놓는 호리병벌'
        }
      },
      {
        label: '돋보기로',
        scale: '방 하나의 너비 14~18 mm',
        text: '아래는 다 지어 막아 놓은 방이고, 위는 짓고 있는 방이에요. 열린 방의 가장자리를 보세요. 갓 올린 젖은 흙은 색이 짙고 매끈해요. 먼저 올린 흙은 말라서 색이 옅고 까슬까슬해요.',
        photo: {
          src: 'assets/img/potter-wasp-wet-rim.jpg',
          size: [800, 558],
          alt: '파란 판에 붙은 갈색 흙 방 두 개. 아래 방은 막혀 있고, 위 방은 크게 열려 있으며 둥근 가장자리 쪽이 젖어서 색이 짙어요',
          caption: '2008년 5월 브라질에서 호리병벌(Zeta argillaceum)이 집 짓는 모습을 차례로 찍은 사진 가운데 하나예요.',
          credit: 'Alex Popovkin', license: 'CC BY 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zeta_argillaceum%27s_nest_construction_process_-_Flickr_-_Alex_Popovkin,_Bahia,_Brazil_(18).jpg',
          want: '젖은 띠와 마른 벽의 색이 다른, 짓고 있는 항아리'
        }
      },
      {
        label: '속을 열면',
        scale: '옆벽 두께 약 1~2 mm',
        text: '방 하나를 열어 놓은 모습이에요. 겉은 울퉁불퉁하고 속은 더 매끈해요. 어미는 빈방에 알을 하나 매달고, 침을 쏘아 움직이지 못하게 한 나방 애벌레를 채운 뒤 흙으로 막아요. 새끼는 그 애벌레를 먹고 자라요. 인도에서 집 하나를 재어 보니, 옆벽은 두께가 1~2 mm쯤이었고 지붕 쪽은 더 두꺼웠어요.',
        photo: {
          src: 'assets/img/potter-wasp-opened-cell.jpg',
          size: [1280, 960],
          alt: '앞쪽 벽이 떨어져 나간 둥근 흙 방 하나. 얇은 흙벽의 두께가 보이고, 안에는 검고 노란 벌 한 마리와 갈색 찌꺼기가 있어요',
          caption: '프랑스 노르망디의 한 집 덧창 뒤에 있던 흙집이에요. 2008년 7월에 찍었어요. 방 안에 죽은 북방호리병벌(Eumenes pedunculatus) 한 마리와 애벌레 찌꺼기가 있어요. 우리나라에도 사는 벌이에요.',
          credit: 'Hamon jp (일부)', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Eumenes_pedunculatus_02.JPG',
          want: '벽의 두께와 속이 보이는, 열린 항아리'
        }
      }
    ],
    how: {
      diagram: 'potterwasp',
      steps: [
        '어미는 물을 마셔 두었다가 마른 흙에 뱉고, 턱으로 뭉쳐 젖은 흙 공을 만들어요. 이스라엘 사막에서 호리병벌(Delta dimidiatipenne)을 지켜보니, 방 하나를 지으려고 물은 네 번쯤, 흙은 열두 번쯤 날랐어요. 항아리를 빚어 알을 낳기까지 평균 34분쯤 걸렸어요.',
        '흙 공은 벽 가장자리에 대고 얇은 띠로 펴 붙여요. 얇은 띠는 금세 말라 굳고, 다음 띠를 받쳐 줘요. 그래서 틀도, 굽는 불도 없이 쌓을 수 있어요. 벽이 어느 만큼 올라가면 안쪽으로 기울여 둥근 지붕을 만들고, 마지막 흙으로 입구에 테를 둘러요.',
        '무엇을 보고 다음 할 일을 정할까요? 힝스턴(Richard Hingston)은 인도에서 호리병벌로 한 시험을 1926년에 발표했어요. 벌이 없는 사이에, 거의 다 지은 방의 둥근 입구를 길쭉하게 바꿔 놓았어요. 돌아온 벌은 더듬이로 입구를 더듬더니, 물고 온 흙을 둘로 나눠 길쭉한 양 끝에 붙였어요. 입구는 다시 둥글어졌어요. 힝스턴은 벌이 둥근 모양을 안다고 보았어요.',
        '머릿속에 완성된 집의 그림이 있는 걸까요? 항아리를 짓는 벌로 이것을 따져 본 실험은 찾지 못했어요. 대신 스미스(Andrew Smith)가 1978년에, 한 갈래인 호주 벌(Paralastor)로 한 실험을 발표했어요. 이 벌은 땅굴 위에 목이 긴 흙 깔때기를 지어요. 목에 구멍을 내자, 벌은 몸이 닿는 구멍은 메웠어요. 닿지 않는 구멍 위에는 네 마리 모두 깔때기를 하나 더 지었어요.',
        '완성된 그림을 따랐다면 깔때기 위에 깔때기를 얹지 않았을 거예요. 스미스는 그 구멍이 맨 처음의 땅굴 입구와 닮아서, 벌이 첫 단계를 다시 시작했다고 풀이했어요. 한 단계가 끝난 모양이 다음 단계의 신호가 된다는 거예요. 항아리를 짓는 벌도 똑같은지는 더 살펴봐야 해요.'
      ]
    },
    principle: '전체 그림이 없어도, 얇게 한 줄 올려 말리고 지금 있는 모양에 맞는 일을 이어 가면, 틀도 불도 없이 둥근 집을 지을 수 있다.',
    human: [
      {
        name: '흙집을 찍는 큰 3D 프린터',
        text: '이탈리아 회사 와스프(WASP)는 이름이 영어로 ‘말벌’이지만, 본보기로 꼽는 벌은 호리병벌이에요. 큰 프린터가 젖은 흙을 띠처럼 짜서 한 층씩 올려요. 2021년에 다 찍었다고 알린 시제품 흙집 테클라(TECLA)는 12 mm 층이 350개라고 해요. 벌은 더듬이로 살피며 짓지만, 프린터는 완성된 모양이 담긴 파일을 그대로 따라가요. 2025년에는 일본의 집 짓는 회사 리브워크(Lib Work)가 와스프의 프린터로 시멘트 없는 흙벽 집을 지었어요. 집의 무게는 나무 뼈대가 받쳐요. 2026년 12월에 와스프는 누리집에서 프린터를 팔고, 리브워크는 흙집의 판매 예약을 받고 있었어요. 리브워크는 2027년에 집을 또 지어, 얼마나 오래가는지 시험할 계획이에요.',
        photo: {
          src: 'assets/img/wasp-nest-tecla-domes.jpg',
          size: [1280, 988],
          alt: '둥근 지붕 두 개가 붙은 흙집. 벽에 가는 가로줄이 촘촘하고, 위로 하얀 프린터 뼈대가 지나가요. 노란 안전모를 쓴 사람이 두 명 보여요',
          caption: '이탈리아 마사롬바르다에서 찍은 테클라예요. 가로줄 하나가 프린터가 한 번 짜 놓은 흙 띠예요.',
          credit: 'Alfredo Milano, Italdron, 3D WASP (영상의 한 장면, 일부)', license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://web.archive.org/web/20220605095607/https://www.youtube.com/watch?v=w9sXqxccRPM',
          want: '흙을 한 층씩 쌓아 찍은 진짜 집'
        }
      },
      {
        name: '진흙 집을 짓는 다른 벌에게 배우는 흙벽 연구',
        text: '미국 루이지애나 주립 대학교의 린(Hai Lin) 교수는 새로 산 집에 벌이 진흙 집을 짓는 것을 보고 이 연구를 떠올렸어요. 연구 팀이 살핀 벌은 노랑점나나니 무리로, 호리병벌과는 갈래가 달라요. 이 벌이 어떤 흙을 쓰고 어떻게 다져 말리는지 알아보고, 흙에 곰팡이 실을 섞어 시멘트 없이도 튼튼한 벽을 찍으려고 해요. 린 교수는 2024년 9월에 아직 첫 단계라고 했어요. 한 층짜리 집을 2029년이나 2030년까지 찍는 것이 목표예요. 2026년 12월까지 지었다는 집은 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '벌이 한 번에 나르는 흙은 작은 공 하나뿐이에요. 그래서 조금씩 올리는데, 띠가 얇아서 금세 말라요. 다만 물에는 약해 보여요. 영국에서는 폭풍과 비가 잦던 겨울에 항아리가 많이 사라졌어요. 이스라엘과 미국 플로리다에서는 다리 밑이나 쉼터의 지붕 밑처럼 비를 피할 수 있는 곳에서 집이 많이 나왔어요.' },
        { id: 'local', note: '가까운 흙을 쓰지만 아무 흙이나 쓰지는 않아요. 인도에서 모은 호리병벌 집의 흙은 둘레의 흙보다 알갱이가 훨씬 고왔어요. 프린터의 흙도 골라야 해요. 리브워크는 벽에 쓸 흙을 다른 지방의 섬에서 가져왔어요. 와스프가 2026년에 벽을 다 찍었다고 알린 집 이타카(Itaca)는 흙 대신 석회(돌을 구워 만든 흰 가루) 반죽을 썼어요.' },
        { id: 'recycle', note: '빈 항아리도 버려지지 않아요. 미국 플로리다에서 오래된 방 62개를 열어 보니, 52개를 다른 벌과 거미, 딱정벌레 같은 작은 동물이 다시 쓰고 있었어요. 리브워크에 따르면, 시멘트를 넣지 않은 흙벽은 집을 헐 때 흙으로 돌려보낼 수 있어요.' }
      ],
      ethos: '항아리의 모양보다 일하는 차례가 더 배울 만해요. 와스프의 흙 프린터는 한 줄씩 올리는 것은 닮았지만, 지금 모양을 살피는 일은 사람이 맡아요. 쌓은 모양을 스스로 재며 맞추는 프린터를 만들려는 연구도 있어요. 우리도 계획과 다르게 된 것을 버리는 대신, 거기에서 다음 할 일을 찾을 수 있어요.'
    },
    papers: ['smith-mud-wasp', 'hingston-mason-wasp', 'segoli-potter-wasp'],
    sourcesNote: '집 짓는 차례는 자야카르(Jayakar)와 스퍼웨이(Spurway)의 글(1965, 1968), 벽 두께와 흙 알갱이는 인도과학원(Shweta Mukundan)의 글(2025), 방 크기와 빈방은 「Florida Entomologist」(2004), 사라진 항아리는 월터스(John Walters) 누리집, 호박 속 집은 「Current Biology」(2026) 요약, 우리나라 종은 국가생물종목록, 체로키 옛이야기는 램 박물관(Lam Museum) 누리집에서 봤어요. 흙집은 와스프와 리브워크 누리집, 「designboom」과 「MONOist」(2025, 2026), 스스로 재는 프린터는 델프트 공과대학교(2025) 요약, 벽 연구는 루이지애나 주립 대학교와 「Pro Builder」(2024)에서 봤어요.',
    people: [],
    outside: {
      title: '설계도 없이, 규칙 세 장으로 항아리 짓기',
      steps: [
        '둘이서 해요. 고무찰흙을 귤 두 개만큼 준비해요. 연필 굵기로 길게 굴리고, 너비가 귤만 한, 둥글고 납작한 밑판도 하나 만들어요. 종이쪽 세 장에 규칙을 하나씩 적어요. “벽이 엄지 한 마디보다 낮으면, 같은 크기로 한 줄 더.” “벽이 엄지 한 마디 이상이고 구멍이 엄지보다 크면, 조금 좁혀서 한 줄 더.” “구멍이 엄지만 하거나 더 작으면, 테를 두르고 끝.”',
        '짓는 사람은 엄지를 대어 보고, 맞는 규칙 하나만 따라요. 첫 줄은 밑판 가장자리에 둥글게 올려요. 한 줄 올릴 때마다 다시 대어 봐요. 벽의 높이는 늘 항아리 바깥의 바닥에서부터 재요. 완성된 모습은 미리 그리지 않아요.',
        '세 줄을 올리면 짓는 사람은 눈을 감아요. 짝은 항아리 둘레에 고무찰흙을 두 줄 높이로 두툼하게 깔아 바닥을 높여요. 그러고는 무엇을 했는지 말하지 않아요.',
        '눈을 뜨고 다시 규칙만 따라요. 바닥이 높아져 벽이 낮아졌으니, 줄을 더 올리게 돼요. 아무도 시키지 않았는데 항아리의 키가 커져요. 스미스가 벌의 깔때기 둘레에 진흙을 깔았을 때도 그랬어요. 네 마리 모두 깔때기를 그만큼 더 높이 지었어요.'
      ],
      tip: [
        '고무찰흙 대신 찰흙으로 지었다면 그늘에서 말려 보세요. 불에 굽지 않아도 단단해져요. 굳히는 재료를 섞지 않은 찰흙은, 다 마른 조각을 물에 담그면 다시 허물어져요.',
        '겨울에는 담이나 벽에서 호리병벌의 흙집을 볼 수도 있어요. 보기만 하고 건드리지 않아요. 안에서 새끼가 봄을 기다리고 있을 수 있어요. 흙이 아니라 종이로 지은 것처럼 보이는 벌집이면 가까이 가지 말고, 물러난 뒤 어른과 119에 알려요.'
      ],
      guides: [
        { title: '벌집을 봤을 때(소방청, 정책브리핑)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148970257' }
      ]
    },
    think: '그림을 먼저 그려 놓고 만드는 것과, 지금 모양을 보며 다음을 정하는 것. 어떤 일에 어느 쪽이 더 잘 맞을까요?'
  },
  /* ------------------------------------------------------------ 물고기의 옆줄 */
  {
    id: 'lateral-line',
    status: 'ready',
    organism: '물고기의 옆줄',
    sciName: '',
    group: '동물',
    functions: ['sense'],
    way: { sense: '말랑한 젤에 싸인 가는 털을 옆구리에 줄지어 두고, 곁의 물살을 느껴요' },
    kin: [
      { id: 'geese', why: '앞 새의 날개 끝 바깥에서 올라가는 공기를 타고, 함께 날아요' },
      { id: 'moon-jellyfish', why: '한 번 오므리고 쉬는 동안, 몸 밑에서 도는 물이 한 번 더 밀어 줘요' }
    ],
    level: 'form',
    question: '물고기 옆구리에 난 줄은 무슨 일을 할까?',
    teaser: '줄을 따라 늘어선 가는 털로 곁의 물살을 느껴, 닿지 않은 것도 만지듯 알아채요.',
    summary: {
      problem: '어둡거나 흐린 물에서는 눈만으로 곁에 무엇이 있는지 알기 어려워요. 그래도 먹이를 찾고, 무리를 따라가야 해요.',
      strategy: '물속에서 움직이는 것은 둘레의 물을 밀어요. 밀린 물이 피부 위의 말랑한 [[젤]] 모자에 닿으면, 그 속의 가는 털이 함께 휘어요. 물고기는 줄지어 선 털이 휘는 것을 느껴, 곁에서 무엇이 움직이는지 알아채요.',
      human: '바다 밑의 물살을 재는 막대 하이드로매스트(연구용으로 바다와 항구에서 쓰임), 물고기가 오르내리는 물길을 재는 물고기 모양 장치(연구), 제 속도를 느끼는 물속 로봇(연구)'
    },
    note: '옆줄은 오랫동안 소리를 듣는 곳으로 여겨졌어요. 하지만 물고기의 귀는 머리 안에 따로 있어요. 옆줄은 몸 가까이에서 움직이는 물을 느껴요. 듣기보다 만지기에 가까운 감각이에요. 다만 털이 난 세포는 귀에도 있고, 낮은 소리의 떨림은 두 곳이 모두 느낄 수 있어요.',
    noteMore: '얼마나 가까워야 할까요? 여러 연구를 정리한 2024년 논문은 몸길이의 한두 배 안이라고 해요. 더 짧을 때도 있어요. 몸길이 28 cm인 두꺼비고기(oyster toadfish)의 옆줄 신경은, 먹이 물고기가 8~12 cm까지 다가왔을 때 신호를 냈어요. 앞을 못 보는 동굴물고기는 제 몸이 민 물이 벽 앞에서 달라지는 것을 느껴요. 벽을 피하기 시작한 곳은 평균 4 mm 앞이었어요.',
    observe: {
      text: '물고기의 옆구리를 보세요. 아가미 뒤에서 꼬리까지 하얀 줄이 하나 나 있어요. 붓으로 가늘게 그은 무늬 같아요. 하지만 이 줄에는 곁의 물살을 느끼는 자리가 늘어서 있어요. 이름은 옆줄이에요. 사진의 물고기는 대구와 친척인 세이스(saithe)예요. 검정대구나 북대서양대구라고 적기도 해요.',
      photo: {
        src: 'assets/img/lateral-line-saithe.jpg',
        size: [1280, 846],
        alt: '푸른 물속을 왼쪽으로 헤엄치는 물고기 한 마리. 등은 보랏빛이 도는 회색, 배는 누런 초록빛이고, 아가미 뒤에서 꼬리까지 가늘고 하얀 줄이 이어져 있어요',
        caption: '독일 슈트랄준트의 수족관에서 2009년에 찍은 세이스(Pollachius virens)예요.',
        credit: 'Tino Strauss', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pollachius_virens_01.jpg',
        want: '아가미 뒤에서 꼬리까지 하얀 옆줄이 또렷한 물고기의 옆모습'
      }
    },
    zoom: [
      {
        label: '가까이서',
        scale: '가운데 줄 비늘마다 구멍 하나',
        text: '금붕어의 옆구리예요. 비늘을 위에서 아래로 살펴봐요. 가운데 한 줄의 비늘에만 까만 구멍이 하나씩 나 있어요. 이 구멍들이 이어져 옆줄이 돼요. 구멍 아래에는 물이 찬 가는 관이 있어요. 바깥의 물이 움직이면 관 속의 물도 움직여요.',
        photo: {
          src: 'assets/img/lateral-line-goldfish-scales.jpg',
          size: [1280, 868],
          alt: '주황색 금붕어의 아가미덮개 뒤로 비늘이 겹겹이 덮여 있고, 가운데 한 줄의 비늘에만 작고 까만 구멍이 하나씩 나란히 나 있어요',
          caption: '금붕어의 아가미덮개 바로 뒤를 가까이에서 찍은 사진이에요.',
          credit: 'Art of Pogrebnoj-Alexandroff', license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lateral_line_02.JPG',
          want: '옆줄을 이루는 구멍이 비늘마다 하나씩 보이는 사진'
        }
      },
      {
        label: '물들이면',
        scale: '몸길이 약 3 cm',
        text: '작은 물고기 체리바브를 형광 물감으로 물들였어요. 밝은 점 하나하나가 물살을 느끼는 자리예요. 점은 옆구리의 한 줄에만 있지 않아요. 얼굴에도, 등과 배 쪽에도 바늘땀처럼 점점이 줄지어 있어요. 이런 자리가 온몸에 수천 개나 있는 물고기도 있어요.',
        photo: {
          src: 'assets/img/lateral-line-glowing-spots.jpg',
          size: [600, 314],
          alt: '어두운 바탕에 붉은 갈색으로 보이는 작은 물고기의 머리와 몸통. 밝은 노란 점이 눈 둘레와 뺨, 몸통에 짧은 줄을 이루고, 빨간색, 흰색, 파란색 화살표가 몇 개 있어요',
          caption: '체리바브(Rohanella titteya)를 물감에 15분 담갔어요. 어두운 곳에서 30초에서 2분 동안 빛을 모아 찍고, 여러 장을 이어 붙였어요. 화살표는 연구 팀이 넣었어요. 흰색은 관 속, 파란색은 피부 위의 자리이고, 빨간색은 코예요.',
          credit: 'Jones 외 2명 (2026), Integrative Organismal Biology 그림 4 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1093/iob/obag062',
          want: '물살을 느끼는 자리가 온몸에서 점으로 빛나는 물고기'
        }
      },
      {
        label: '전자현미경으로',
        scale: '흰 막대 2 µm',
        text: '물살을 느끼는 자리 하나를 아주 크게 본 모습이에요. 이번에는 제브라피시(zebrafish) 새끼의 꼬리예요. 피부 위로 가는 털이 다발로 솟아 있어요. 살아 있을 때는 투명한 젤 모자가 이 다발을 감싸요. 사진을 찍으려고 말리는 동안 모자는 사라지고 털만 남았어요.',
        photo: {
          src: 'assets/img/lateral-line-hair-bundle.jpg',
          size: [622, 604],
          alt: '미로 같은 피부 무늬 앞에서, 밝은 회색의 가늘고 긴 털이 한 다발로 솟아 한쪽으로 휘어 있는 전자현미경 사진',
          caption: '제브라피시 새끼의 꼬리를 말려서, 백금을 얇게 입힌 뒤 찍었어요.',
          credit: 'Holmgren 외 7명 (2021), eLife 그림 9 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.7554/eLife.69264',
          want: '젤 모자 속에 들어 있던 털 다발의 전자현미경 사진'
        }
      }
    ],
    how: {
      diagram: 'lateralline',
      steps: [
        '대야의 물을 손으로 저으면, 손이 닿지 않은 곁의 물도 출렁여요. 헤엄치는 친구와 달아나는 먹이도 이렇게 곁의 물을 밀어요. 그래서 친구나 먹이가 몸에 닿기 전에, 밀린 물이 먼저 닿아요.',
        '피부 위에는 젤 모자가 서 있고, 그 속에 가는 털 다발이 들어 있어요. 물이 모자를 밀면 모자와 털이 함께 휘어요. 털이 난 세포는 이 휨을 신경으로 알려요. 과학자들은 이 감각을 ‘떨어져서 만지기’라고도 불러요.',
        '어느 쪽에서 미는지도 알아요. 제브라피시를 살펴보니, 한 모자 밑의 세포들은 절반씩 서로 반대쪽을 보고 있었어요. 물이 한쪽으로 밀면 그쪽을 보는 세포는 깨어나고, 반대쪽을 보는 세포는 조용해져요.',
        '이런 모자가 머리에서 꼬리까지 늘어서 있어요. 움직이는 것과 가까운 모자는 물에 세게 밀리고, 먼 모자는 약하게 밀려요. 물고기는 이 차이로 무엇이 어디쯤 있는지 알아채요. 옆줄 구멍 아래의 관 속에도 모자가 있어요. 이 모자는 구멍과 구멍 사이의 압력 차이를 느껴요.',
        '1976년에 발표한 실험이 있어요. 눈을 가린 세이스 다섯 마리는 스물다섯 마리 무리에 들어가 함께 헤엄쳤어요. 눈을 가리고 옆줄까지 끊은 다섯 마리는 그러지 못했어요. 다만 수조에서 본 일이에요. 연구 팀은 눈먼 세이스가 바다에서도 무리를 짓기는 어려울 거라고 했어요.'
      ]
    },
    principle: '흐르는 물에 잘 휘는 것을 세워 두면 그 휨으로 물살의 세기와 방향을 알 수 있고, 여러 개를 줄지어 세우면 어디에서 온 물살인지도 알 수 있다.',
    human: [
      {
        name: '바다 밑의 물살을 재는 막대',
        text: '에스토니아 탈린 공과대학교는 옆줄에서 물살을 느끼는 자리 하나를 본떠 크게 만들었어요. 이름은 하이드로매스트(Hydromast)예요. 바다 밑에 세운 막대가 물살에 밀려 기울면, 밑동의 센서가 어느 쪽으로 얼마나 기울었는지 읽어요. 2025년 2월부터 5월까지 불가리아 바르나 항구의 물길 세 곳에서 물살을 쟀어요. 10분 사이에 물살이 초속 0.8 m만큼 바뀐 때도 있었어요. 배를 몰기에 위험할 수 있는 변화예요. 연구 팀은 배를 안내하는 도선사에게 이런 물살을 미리 알려 주려고 해요. 가게에서 파는 물건은 아니고, 쓰려면 대학에 문의해야 해요.',
        photo: {
          src: 'assets/img/lateral-line-hydromast.jpg',
          size: [889, 793],
          alt: '모래 위에 놓인 검은 금속판 가운데에, 초록 띠를 두른 검은 원통이 서 있고 그 위로 구리색 막대가 곧게 솟아 있어요. 곁에 주황색 부표와 사람의 신발이 보여요',
          caption: '2022년 라트비아 앞바다에서 물살을 잴 때 쓴 하이드로매스트예요. 가운데 초록 띠를 두른 원통 위의 구리색 막대가 물살에 밀려 기울어요. 왼쪽의 은색 세 갈래와 오른쪽에 누운 검은 통은 함께 단, 물살을 재는 다른 기계예요. 곁의 신발과 크기를 견주어 봐요.',
          credit: '탈린 공과대학교 바이오로보틱스 센터(Eelsalu 외 11명, 2025), Soomere 외 3명 (2026), Oceanologia 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.5697/eqpl2437',
          want: '바닷속에 세우는 하이드로매스트의 실물'
        }
      },
      {
        name: '물고기 모양의 측정 장치',
        text: '강을 막은 곳에는 물고기가 오르내리도록 물길을 따로 내기도 해요. 이 길을 어도라고 해요. 탈린 공과대학교 등의 연구 팀은 물고기가 어도에서 어떤 물살을 겪는지 재려고 물고기 모양의 장치를 만들었어요. 옆줄처럼 몸을 따라 압력 센서 11개를 달았어요. 실제 어도에서 252번 쟀어요. 몸 곳곳에서 압력이 떨리는 모양을 견주어, 물살이 서로 다른 곳을 가려냈어요. 2018년에 발표한 연구예요.'
      },
      {
        name: '제 속도를 느끼는 물속 로봇',
        text: '흐린 물에서는 카메라로 제 속도를 알기 어려워요. 중국과학원 연구 팀은 피부 위의 젤 모자를 본떠, 물살에 밀리면 기우는 작은 센서를 물속 로봇의 밑면에 달았어요. 몸의 기울기를 재는 센서도 함께 썼어요. 수조에서 초속 0.4 m까지 움직여 보니, 잰 속도는 실제와 평균 초속 5 cm쯤 달랐어요. 2026년에 발표한 연구예요. 강이나 바다 같은 자연의 물에서 하는 시험은 다음 일로 남겼어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '옆줄은 빛도 소리도 내보내지 않고, 밀려온 물을 느끼기만 해요. 하이드로매스트도 소리를 내보내지 않고, 막대가 기우는 것을 읽어요. 2022년 라트비아 바다에 둔 아홉 대는 저마다 건전지 묶음 하나로 한 달 넘게 쟀어요.' },
        { id: 'limits', note: '눈을 가로막는 흐린 물이, 옆줄에는 오히려 소식을 전해 줘요. 그래도 옆줄만 믿지는 않아요. 눈도 함께 써요. 2018년에 발표한 실험에서, 자이언트다니오(giant danio)는 옆줄의 털이 난 세포를 약으로 없앤 직후에도 무리에서 제자리를 지켰어요. 하지만 옆줄이 있으면 더 빨라요. 2026년에 발표한 연구는 러미노즈테트라(rummy-nose tetra)를 살폈어요. 옆줄이 멀쩡하면, 친구가 속도를 낼 때 옆줄을 잃은 쪽보다 3분의 1쯤 더 빨리 따라갔어요.' }
      ],
      ethos: '옆줄이 하는 일은 물고기의 눈을 가리고 줄을 끊은 실험으로도 알아냈어요. 그렇게 배운 것을 물고기가 오르내릴 길을 살피는 데 쓴다면, 조금은 돌려주는 일이에요.'
    },
    papers: ['blind-saithe-school', 'fish-school-flow', 'varna-hydromast'],
    sourcesNote: '물고기 귀는 Veith 외 6명(2024), 몸길이 한두 배는 Larsson(2024), 어디쯤인지는 Yang 외 8명(2006), 두꺼비고기는 Palmer 외 2명(2005), 동굴물고기는 Windsor 외 2명(2008), 젤 모자는 Yoshizawa 외 3명(2014), 세포 방향은 Chou 외 10명(2017), 물살을 느끼는 자리의 수는 Mogdans(2019), 약 실험은 Mekdara 외 3명(2018)과 Peterson 외 3명(2026), 하이드로매스트는 탈린 공과대학교 누리집과 Eelsalu 외 11명(2025), 어도의 장치는 Tuhtan 외 6명(2018), 로봇은 Wang 외 8명(2026)을 봤어요. 1976년, 2005년, 2008년, 2018년, 2019년 글은 요약만 읽었어요.',
    people: ['dabiri'],
    outside: {
      title: '실 여섯 가닥으로 옆줄 만들기',
      steps: [
        '어린 동생에게는 얕은 물도 위험해요. 어른과 함께 하고, 끝나면 물을 바로 버려요. 설거지통처럼 30 cm 자를 걸칠 수 있는 네모난 통을 준비해요. 진한 색 면실 여섯 가닥을 통의 깊이보다 조금 짧게 잘라요. 자의 한쪽 가장자리에, 7 cm 눈금부터 22 cm 눈금까지 3 cm마다 한 가닥씩 테이프로 붙여요.',
        '통에 물을 반쯤 담아요. 실이 달린 쪽이 내 앞에 오게, 자를 통 가운데에 걸쳐요. 실 끝은 물에 잠겨야 해요. 실이 물에 뜨면 손가락으로 주물러 적셔요. 실이 모두 아래로 늘어져 멈출 때까지 기다려요.',
        '맨 끝 실과 통 벽 사이, 자 바로 앞에 숟가락을 깊이 세워 넣어요. 실에 닿지 않게, 넓은 쪽으로 물을 밀며 앞뒤로 천천히 움직여요. 엄지 한 마디만큼만, 한두 번만 움직이고 멈춰요. 휘젓지는 않아요. 바로 실을 봐요. 어느 실이 먼저, 가장 크게 흔들리나요? 실이 모두 다시 멈추면 반대쪽 끝에서도 해 봐요.',
        '가까운 실이 먼저, 가장 크게 흔들리고, 먼 실은 거의 그대로예요. 실만 봐도 숟가락이 어디에서 움직였는지 알 수 있어요. 오래 저으면 통의 물이 다 함께 돌아 먼 실도 흔들려요. 물고기는 이 일을 보지 않고 옆구리로 느껴서 해요.'
      ],
      tip: [
        '밥상이나 생선 가게에서도 눈으로 옆줄을 찾아봐요. 아가미 뒤에서 꼬리까지 이어진 가는 줄이에요. 또렷한 생선도 있고 흐릿한 생선도 있어요. 청어나 전어처럼 몸통에 옆줄이 없는 생선도 있어요.'
      ],
      guides: [
        { title: '가정에서의 안전(대구소방안전본부)', url: 'https://www.daegu.go.kr/119/index.do?menu_id=00001580' }
      ]
    },
    think: '흔들리는 것을 보고 바람이나 물살을 알아챈 적이 있나요? 그때 무엇이 흔들리고 있었나요?'
  },
  /* ------------------------------------------------------------ 꿀벌의 비행 */
  {
    id: 'bee-flight',
    status: 'ready',
    organism: '꿀벌의 비행',
    sciName: 'Apis mellifera',
    group: '곤충',
    functions: ['fly'],
    way: { fly: '눈앞을 흘러가는 풍경을 보고, 좁은 곳에서는 느려지고 넓은 곳에서는 빨라져요' },
    kin: [
      { id: 'dung-beetle', why: '아주 멀어서 걸어가도 제자리에 보이는 빛을, 길잡이로 삼아요' },
      { id: 'honeycomb', why: '꿀벌이 몸에서 낸 밀랍으로, 벽을 함께 쓰는 육각형 방을 지어요' }
    ],
    level: 'process',
    question: '꿀벌은 왜 좁은 곳에서 천천히 날까?',
    teaser: '벽이 눈앞을 흘러가는 빠르기를 늘 비슷하게 지키려고, 좁은 곳에서는 천천히 날아요.',
    summary: {
      problem: '꿀벌은 잎과 가지 사이를 지나 작은 꽃에 내려앉아요. 얼마나 빨리 나는지, 나뭇가지까지 몇 cm인지 알려 주는 계기판은 없어요. 그래도 부딪히지 않아야 해요.',
      strategy: '날아가면 풍경이 눈앞을 흘러가요. 가까운 것은 빨리, 먼 것은 천천히 흘러가요. 꿀벌은 풍경이 흘러가는 빠르기가 늘 비슷하도록 제 빠르기를 바꿔요. 그래서 좁은 곳에서는 느려지고, 꽃에 다가갈 때도 점점 느려져요.',
      human: '꿀벌처럼 높이와 빠르기를 맞추는 로봇(연구용 시제품), 벌처럼 내려앉는 드론(실내 실험), 곤충의 뇌에서 배웠다는 로봇 프로그램(시험용 주문을 받음)'
    },
    note: '‘항공 법칙으로는 벌이 날 수 없다’는 말이 있어요. 모자랐던 것은 벌이 아니라 계산이에요. 1934년 프랑스의 앙투안 마냥(Antoine Magnan)은 비행기에 쓰는 계산으로는 곤충이 날 수 없다는 답이 나왔다고 책에 썼어요. 그런데 곤충은 실제로 날고 있으니, 날개를 아직 모르는 탓이라고 덧붙였어요. 2005년 논문은 꿀벌을 [[고속 카메라]]로 찍어, 어떻게 뜨는지 보여 줬어요.',
    noteMore: '이 이야기의 주인공은 흔히 통통한 뒤영벌이지만, 책에는 그냥 곤충이라고 나와요. 비행기 날개는 가만히 뻗어 있어요. 꿀벌은 날개를 90도쯤만 짧게 휘두르는 대신, 1초에 230번쯤 쳐요. 끝까지 간 날개는 재빨리 뒤집어 되돌리는데, 이때도 뜨는 힘이 크게 생겨요. 캘리포니아 공과대학교 등의 연구 팀이 한자리에 떠 있는 꿀벌을 찍고, 커다란 로봇 날개로도 재 봤어요.',
    observe: {
      text: '꽃밭에서 조금 떨어져 서서, 꿀벌 한 마리를 눈으로만 따라가 봐요. 벌을 건드리거나 팔을 크게 휘두르지 않아요. 꿀벌은 줄기 사이를 요리조리 지나고, 꽃에 다가갈수록 느려지다가 살짝 내려앉아요. 바쁜 꿀벌은 한 시간에 많으면 천 번까지 내려앉는다는 기록도 있어요(1949년 발표).',
      photo: {
        src: 'assets/img/bee-flight-lavender.jpg',
        size: [1280, 853],
        alt: '흐릿한 초록 배경 앞에 떠 있는 꿀벌 한 마리. 다리를 아래로 늘어뜨리고 왼쪽을 향해 날고, 오른쪽에는 보라색 라벤더 꽃이 피어 있어요',
        caption: '라벤더 곁을 나는 양봉꿀벌(Apis mellifera)이에요. 2015년 7월 네덜란드에서 찍었어요.',
        credit: 'Paul van de Velde', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apis_mellifera_(20981399479).jpg',
        want: '공중에 뜬 꿀벌 한 마리와 꽃'
      }
    },
    zoom: [
      {
        label: '맨눈으로',
        scale: '일벌 몸길이 12~15 mm',
        text: '뒷다리에 노란 꽃가루 뭉치를 단 일벌이에요. 종 이름은 양봉꿀벌이고, 우리나라 양봉 농가에서도 길러요. 아래에 나오는 줄무늬 터널, 거울 바닥, 착륙 실험도 이 종으로 했어요. 흔히 토종벌이라고 부르는 재래꿀벌은 다른 종이에요.',
        photo: {
          src: 'assets/img/bee-flight-pollen.jpg',
          size: [1280, 960],
          alt: '초록 배경 앞을 나는 꿀벌을 옆에서 가까이 본 모습. 배에 검은 띠와 주황 띠가 있고, 뒷다리에 연노란 꽃가루 뭉치가 달려 있으며, 오른쪽에 잎 하나가 보여요',
          caption: '꽃가루를 나르는 양봉꿀벌이에요. 2010년 6월 벨기에에서 찍었어요.',
          credit: 'Hans Hillewaert', license: 'CC BY-SA 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apis_mellifera_(in_flight).jpg',
          want: '꽃가루를 달고 나는 꿀벌'
        }
      },
      {
        label: '돋보기로',
        scale: '머리 너비 약 4 mm',
        text: '얼굴 양옆에 길쭉하고 검게 자리 잡은 것이 [[겹눈]]이에요. 눈이 머리 옆면을 넓게 덮고 있어서, 앞뿐 아니라 옆과 위, 아래에서 흘러가는 풍경까지 함께 봐요. 얼굴 가운데에서 뻗어 나와 꺾인 것은 더듬이예요.',
        photo: {
          src: 'assets/img/bee-flight-face.jpg',
          size: [1280, 848],
          alt: '앞에서 크게 찍은 꿀벌의 얼굴. 까맣고 꺾인 더듬이 두 개가 가운데에서 뻗어 있고, 머리 양옆에 검고 길쭉한 눈이 있으며, 얼굴은 갈색 털로 덮여 있어요',
          caption: '양봉꿀벌의 얼굴이에요. 초점을 조금씩 옮겨 찍은 사진 18장을 한 장으로 합쳤어요.',
          credit: 'Gilles San Martin', license: 'CC BY-SA 2.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Honey_bee_portrait_(5454333517).jpg',
          want: '커다란 겹눈이 보이는 꿀벌의 얼굴'
        }
      },
      {
        label: '전자현미경으로',
        scale: '큰 낱눈 하나 약 25 µm',
        text: '겹눈에는 육각형 [[낱눈]]이 타일처럼 빽빽해요. 연구자들이 세어 보니, 양봉꿀벌 일벌은 한쪽 눈에 낱눈이 5,400개쯤 있었어요(네 마리 평균). 낱눈마다 바라보는 쪽이 조금씩 달라요. 그래서 꽃 하나가 눈앞을 지나가면, 그 모습이 낱눈에서 이웃 낱눈으로 차례차례 옮겨 가요.',
        photo: {
          src: 'assets/img/bee-flight-eye.jpg',
          size: [720, 480],
          alt: '흑백으로 크게 찍은 꿀벌의 눈. 둥글게 솟은 면에 작은 육각형이 촘촘히 늘어서 있고, 그 사이로 긴 털이 빳빳하게 나 있어요. 왼쪽은 검은 바탕이고, 오른쪽에는 얼굴의 털과 더듬이 일부가 보여요',
          caption: '양봉꿀벌의 한쪽 겹눈을 크게 본 일부예요. 낱눈 사이사이에 긴 털이 나 있어요. 사진 네 장을 이어 붙이고 바탕을 검게 바꾼 전자현미경 사진이에요.',
          credit: 'Lukas Herold (일부)', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Head_of_the_western_honey_bee_(Apis_mellifera).jpg',
          want: '육각형 낱눈이 보이는 꿀벌의 겹눈'
        }
      }
    ],
    how: {
      diagram: 'beeflight',
      photo: {
        src: 'assets/img/bee-flight-tunnel.jpg',
        size: [604, 403],
        alt: '빨간 줄과 흰 줄이 번갈아 칠해진 네모난 터널 속. 오른쪽 벽이 안으로 비스듬히 들어와 길이 좁아지고, 왼쪽 벽 앞에 작은 꿀벌 한 마리가 날고 있어요',
        caption: '2번에 나온 줄무늬 터널을 입구에서 찍은 사진이에요. 왼쪽 벽 앞에 꿀벌 한 마리가 날고 있어요. 꿀벌의 눈은 빨간빛을 느끼지 못해서, 꿀벌에게는 빨간 줄이 회색으로 보여요.',
        credit: 'François Vrignaud, Portelli 외 3명 (2011), PLOS ONE 보충 그림 S1', license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        sourceUrl: 'https://doi.org/10.1371/journal.pone.0019486',
        want: '꿀벌이 날고 있는 줄무늬 터널의 실제 모습'
      },
      steps: [
        '달리는 차의 창밖을 떠올려 봐요. 길가 나무는 휙휙 지나가는데, 먼 산은 천천히 지나가요. 차의 빠르기는 하나인데도, 가까운 것일수록 눈앞을 빨리 흘러가요. 날아가는 꿀벌의 눈에도 풍경이 이렇게 흘러가요. 과학자들은 이것을 ‘광학 흐름(optic flow)’이라고 불러요.',
        '프랑스 마르세유의 니콜라 프란체스키니(Nicolas Franceschini) 연구 팀은 길이 2.2 m의 줄무늬 터널에 꿀벌 21마리를 날려 봤어요(2011년 발표). 터널이 좁아지면 꿀벌은 느려졌고, 넓어지면 다시 빨라졌어요. 그래서 벽이 흘러가는 빠르기는 거의 비슷하게 지켜졌어요. 느려지지 않았다면 평균 1.8배쯤 빨리 흘러갔을 거라고 계산했어요.',
        '높이도 이렇게 맞춰요. 빠르기가 같으면, 낮게 날수록 땅이 빨리 흘러가요. 같은 연구 팀은 터널 바닥을 꿀벌이 가는 쪽으로 함께 움직여 봤어요(2010년 발표). 그러면 바닥이 눈앞을 천천히 흘러가요. 꿀벌은 더 빨리 날지 않았어요. 대신 낮게 내려가서, 바닥이 전과 비슷한 빠르기로 흘러가게 했어요.',
        '눈을 속이면 어떻게 될까요? 바닥에 거울을 깔면, 바닥이 훨씬 아래에 있는 것처럼 보여요. 꿀벌은 점점 낮게 날다가 거울에 부딪혔어요(2022년 발표). 거울처럼 잔잔한 물 위에서는 많은 꿀벌이 물에 빠졌고, 물결이 일 때는 그런 일이 보이지 않았어요(1963년 발표). 바닥이 흘러가는 것을 봐야 높이를 지킬 수 있는 거예요.',
        '내려앉을 때는 앞에 있는 꽃이 점점 크게 보여요. 빠를수록, 가까울수록 더 빨리 커져요. 세워 놓은 판에 꿀벌이 내려앉는 모습을 309번 살펴보니, 227번에서는 판이 커지는 빠르기를 잠깐씩 일정하게 지켰어요(2023년 발표). 그 가운데 100번은 이 빠르기를 계단처럼 조금 바꿔 또 지켰어요. 이렇게 지키는 동안, 꿀벌은 가까워질수록 저절로 느려져요.'
      ]
    },
    principle: '거리와 빠르기를 따로 재지 않아도, 눈앞의 풍경이 흘러가는 빠르기를 비슷하게 지키면 좁은 곳에서는 느려지고 높이도 맞출 수 있다.',
    human: [
      {
        name: '땅이 흘러가는 빠르기를 보는 비행 로봇 ‘비로터’',
        text: '앞의 터널 실험을 한 마르세유 연구실에서 나온 80 g짜리 비행 로봇 비로터(BeeRotor)예요. 파비앵 엑스페르(Fabien Expert)와 프랑크 뤼피에(Franck Ruffier)가 2015년에 발표했어요. 빠르기를 맞추는 규칙은 꿀벌에게서, 높이를 맞추는 규칙은 꿀벌과 나방, 모기, 메뚜기에게서 가져왔다고 논문에 적혀 있어요. 비로터는 바닥과 천장이 흘러가는 빠르기를 보며 비탈을 넘고, 움직이는 바닥 위도 지났어요. 앞으로 가는 빠르기를 줄이면 저절로 낮아져서 내려앉았어요. 로봇은 제 높이가 몇 cm인지 모른 채 날았어요. 다만 긴 팔에 묶인 채 둥근 터널을 도는 연구용 시제품이에요.',
        photo: {
          src: 'assets/img/bee-flight-beerotor.jpg',
          size: [780, 606],
          alt: '흐린 배경 앞에 뜬 작은 비행 로봇. 회로판에서 비스듬히 뻗은 막대 두 개 끝에서 프로펠러가 흐릿하게 돌아요. 왼쪽으로 뻗은 또 다른 막대 끝에는 둥근 눈이 달려 있고, 오른쪽에는 로봇을 붙잡은 검은 팔이 보여요',
          caption: '비로터 1호예요. 왼쪽 끝의 둥근 것이 곤충의 겹눈처럼 둥글게 휜 인공 눈 커브에이스(CurvACE)이고, 오른쪽의 검은 막대가 로봇을 묶은 팔이에요. 내려앉는 실험은 눈이 다른 2호로 했어요. 왼쪽 아래의 검은 줄이 1 cm예요.',
          credit: 'Expert와 Ruffier (2015), Bioinspiration & Biomimetics 그림 2 일부', license: 'CC BY 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl: 'https://doi.org/10.1088/1748-3182/10/2/026003',
          want: '날고 있는 비로터 로봇'
        }
      },
      {
        name: '벌처럼 내려앉는 드론',
        text: '네덜란드 델프트 공과대학교 연구 팀은 꿀벌의 착륙을 드론에 옮겨 왔어요. 처음에는 땅의 무늬가 커지는 빠르기를 한 가지로 지키게 했더니, 드론이 땅 바로 위에서 위아래로 출렁거리기만 했다고 해요. 2025년에 바헤닝언 대학교와 함께 발표한 실험에서는 꿀벌과 그 친척 뒤영벌에게서 찾은 방법을 썼어요. 한 변이 60 cm인 주황색 상자를 벌통 삼아, 열여덟 곳에서 한 번씩 출발시켰어요. 드론은 상자가 커지는 빠르기를 잠깐씩 지키다가 계단처럼 조금씩 올리며 다가갔어요. 상자에 가까워질수록 조종도 더 살살 했어요. 그래야 출렁거리지 않아요. 열여덟 번 모두 상자 안에 내려앉았어요. 실내에서 한 실험이에요.',
        photo: {
          src: 'assets/img/bee-flight-drone.jpg',
          size: [518, 278],
          alt: '검은 커튼을 친 실내에서 초록 인조 잔디 위를 나는 빨간 드론. 오른쪽에는 앞이 네모나게 뚫린 주황색 상자가 다리 넷 달린 받침 위에 놓여 있어요',
          caption: '벌통을 흉내 낸 주황색 상자로 날아가는 드론이에요. 앞쪽에 뚫린 창으로 들어가 내려앉아요.',
          credit: 'Hazelaar 외 5명 (2025), Bioinspiration & Biomimetics 그림 2 일부', license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1088/1748-3190/adcdde',
          want: '주황색 상자로 날아가는 드론'
        }
      },
      {
        name: '곤충의 뇌에서 배웠다는 로봇 프로그램',
        text: '영국 셰필드 대학교에서 나온 회사 옵테란(Opteran)은 벌이 어떻게 건물에 부딪히지 않고 나는지 알아내려고 곤충의 뇌를 살폈다고 해요. 회사가 찾은 중요한 열쇠 하나가 흘러가는 풍경이었어요. 2024년에는 독일의 창고 로봇 회사 세이프로그(SAFELOG)와 계약했어요. 세이프로그는 2025년부터 옵테란의 프로그램을 로봇에 넣겠다고 했어요. 하지만 실제로 쓰인다는 소식은 2026년 12월까지 찾지 못했고, 옵테란은 로봇에 넣어 볼 시험용 꾸러미를 주문받고 있었어요. 다만 제품 소개에는 동물의 뇌에서 배웠다고만 적혀 있고, 꿀벌의 어떤 방법을 쓰는지는 나와 있지 않아요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'limits', note: '풍경이 흘러가는 빠르기만 봐서는 가까이에서 천천히 나는지, 멀리서 빨리 나는지 알 수 없어요. 꿀벌은 그래도 이 하나를 지켜서 좁은 길을 지나가요. 하지만 똑바로 앞에 있는 것은 거의 흘러가지 않고, 가까워지기 전에는 아주 조금씩만 커져요. 그래서 이 방법만 쓰는 드론은 정면에 있는 나무를 알아채기가 가장 어려워요.' },
        { id: 'curbs', note: '꿀벌이 너무 빨라지면 풍경이 휙휙 지나가고, 그러면 꿀벌은 다시 느려져요. 지나친 것을 스스로 바로잡는 거예요. 그래서 비로터도 터널의 모양을 미리 알려 주지 않았는데 날 수 있었어요.' }
      ],
      ethos: '우리는 더 많이 재고 더 많이 계산해야 잘할 수 있다고 여기기 쉬워요. 꿀벌은 눈에 보이는 것 하나를 고르게 지켜요. 다만 거울 바닥 위에서처럼 그 하나에 속을 때도 있어요. 그래서 기계에 옮길 때는, 틀린 것을 알아챌 다른 눈도 함께 달아야 해요.'
    },
    papers: ['bee-tunnel-speed', 'bee-landing-steps', 'bee-robot-beerotor'],
    sourcesNote: '몸길이와 이름은 『한국민족문화대백과사전』, 마냥의 책은 영어 위키백과 「Antoine Magnan」, 거울은 Serres 외 5명(2022), 낱눈은 Streinzer 외 3명(2013)과 Rigosi 외 2명(2017), 드론과 옵테란은 Hazelaar 외 5명(2025)과 대학, 회사 누리집에서 봤어요. 움직이는 바닥(Portelli 외 2명, 2010), 잔잔한 물(Heran과 Lindauer, 1963), 날갯짓(Altshuler 외 4명, 2005)은 요약만 읽었어요. 꿀벌 비행 논문 열 편은 2024년에 자료가 이상하다는 지적을 받았어요. 학술지는 네 편을 바로잡거나 우려를 알렸고, 저자는 결론이 그대로라고 답했어요. 열 편은 쓰지 않았지만, 착륙 논문 지은이 넷 가운데 한 명이 그 저자예요.',
    people: ['franceschini'],
    outside: {
      title: '꿀벌이 되어 책 앞을 지나가기',
      steps: [
        '책이 나란히 꽂힌 책장의 맨 아래 칸 앞이 좋아요. 없으면 바닥에 책을 1 m쯤 한 줄로 세워요. 가운데 책의 책등에 눈에 띄는 색종이를 종이테이프로 납작하게 붙여요. 책에서 20 cm와 60 cm 떨어진 바닥에는 종이테이프로 책과 나란한 줄을 하나씩 붙여요.',
        '휴대폰을 세우고, 뒤쪽 카메라가 책을 보게 해요. 영상을 찍으면서 20 cm 줄을 따라 옆으로 밀어요. 1 m를 가는 동안 천천히 다섯을 세요. 60 cm 줄에서도 똑같은 빠르기로 해요.',
        '두 영상을 틀어, 색종이가 화면 한쪽 끝에서 반대쪽 끝까지 가는 시간을 견주어 봐요. 똑같은 빠르기로 밀었는데도, 가까이에서 찍은 영상에서는 세 배쯤 빨리 지나가요.',
        '이번에는 20 cm 줄에서 열다섯을 세며 천천히 밀어요. 색종이가 60 cm 줄에서 찍은 영상과 비슷한 빠르기로 지나가나요? 가까워지면 느려지기. 꿀벌이 좁은 곳에서 하는 일이에요.'
      ],
      tip: [
        '밤에 버스나 기차를 타면 창밖의 달을 봐요. 나무와 집은 휙휙 뒤로 가는데, 달은 우리를 따라오는 것처럼 보여요. 달은 아주 멀어서, 눈앞을 거의 흘러가지 않기 때문이에요.',
        '벌에 쏘인 뒤 어지럽거나 숨쉬기 힘들면 바로 119에 전화해요.'
      ],
      guides: [
        { title: '벌집을 봤을 때(소방청, 정책브리핑)', url: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148970257' }
      ]
    },
    think: '깜깜한 밤이나 짙은 안개 속에서는 흘러가는 풍경이 잘 보이지 않아요. 그럴 때 드론은 무엇에 기대어 날면 좋을까요?'
  },
  /* ------------------------------------------------------------ 보름달물해파리 */
  {
    id: 'moon-jellyfish',
    status: 'ready',
    organism: '보름달물해파리',
    sciName: 'Aurelia aurita',
    group: '바다 생물',
    functions: ['save-energy'],
    way: { 'save-energy': '한 번 오므리고 쉬는 동안, 몸 밑에서 도는 물이 한 번 더 밀어 줘요' },
    kin: [
      { id: 'dandelion', why: '씨앗이 떨어지는 동안, 털 낙하산 위에 도넛 모양 공기 고리가 따라와요' },
      { id: 'seal-whisker', why: '앞서간 것이 물에 남긴 소용돌이를, 수염으로 느껴 뒤쫓아요' }
    ],
    level: 'process',
    question: '보름달물해파리는 어떻게 쉬는 동안에도 앞으로 나아갈까?',
    teaser: '한 번 오므린 뒤 힘을 빼면, 몸 밑에서 도넛 모양으로 도는 물이 한 번 더 밀어 줘요.',
    summary: {
      problem: '해파리는 근육이 몸무게의 1%를 넘지 않아요. 물고기처럼 힘껏 헤엄칠 수 없어요.',
      strategy: '둥근 몸을 한 번 오므려 물을 밀고, 힘을 빼요. 몸이 저절로 펴질 때 그 밑에 도넛 모양으로 도는 물 고리가 생겨, 한 번 더 밀어 줘요.',
      human: '가장자리가 말랑한 로봇 해파리(연구), 쥐의 심장 근육으로 헤엄치는 인공 해파리(연구), 소리가 거의 나지 않는 로봇 해파리(시제품)'
    },
    note: '해파리는 물에 떠다니기만 하는 것처럼 보여요. 하지만 보름달물해파리는 스스로 헤엄쳐요. 캐나다 서쪽에는 뭍 깊숙이 들어온 좁은 바다가 있어요. 그곳의 보름달물해파리는 해가 보일 때 모두 같은 쪽으로 헤엄쳐 떼를 이뤘어요. 다만 느려서 바닷물의 흐름에 실려 가기도 해요. 2000년 일본 우와해에 생긴 아주 큰 떼는 물의 흐름이 모은 것이었어요.',
    observe: {
      text: '투명하고 둥근 몸통을 갓이라고 해요. 위에서 내려다보면 갓 한가운데에 네 잎 클로버 같은 무늬가 비쳐요. 알이나 정자를 만드는 생식소예요. 가만히 지켜보면 갓을 한 번 오므리고, 잠깐 쉬고, 다시 오므려요. 우리나라 바다에서 가장 흔히 보는 해파리로, 늦봄부터 늦가을 사이에 많아요. 수가 크게 늘면 고기잡이 그물을 망가뜨리기도 해요.',
      photo: {
        src: 'assets/img/moon-jellyfish-from-above.jpg',
        size: [1280, 1287],
        alt: '초록빛 물에 떠 있는 투명하고 둥근 해파리를 위에서 내려다본 모습. 한가운데에 크림색 고리 네 개가 네 잎 클로버처럼 모여 있어요',
        caption: '2014년 6월 미국 보스턴 항구에서 찍었어요. 보름달물해파리에는 겉모습만으로 구별하기 어려운 종이 여럿 있어요. 이 바다에 살고 뒤에 나오는 연구에도 쓴 종은 Aurelia aurita, 우리 바다의 종은 Aurelia coerulea예요.',
        credit: 'Rizka',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moon_Jelly,_Boston,_Massachusetts.JPG',
        want: '위에서 내려다본, 네 잎 무늬가 또렷한 보름달물해파리'
      }
    },
    zoom: [
      {
        label: '옆에서 보면',
        scale: '다 자란 크기 약 15 cm',
        text: '갓을 종 모양으로 오므린 모습이에요. 오므리는 힘은 갓 안쪽에 깔린 근육에서 나와요. 그런데 이 근육은 두께가 세포 한 겹뿐이에요. 갓의 대부분은 투명하고 탄력 있는 [[젤]]이에요.',
        photo: {
          src: 'assets/img/moon-jellyfish-side.jpg',
          size: [1280, 853],
          alt: '검은 바탕에 청록빛으로 빛나는 해파리 두 마리. 둥글게 오므린 갓 밑으로 띠처럼 긴 팔이 늘어져 있어요',
          caption: '벨기에의 동물원 파이리 다이자(Pairi Daiza) 수조에서 찍었어요. 조명 때문에 청록빛으로 보여요. 갓 밑에 늘어진 것은 입 둘레의 팔이에요.',
          credit: 'Luc Viatour',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg',
          want: '갓을 오므린 보름달물해파리를 옆에서 본 모습'
        }
      },
      {
        label: '가장자리',
        scale: '촉수 길이 2~3 cm',
        text: '갓의 가장자리예요. 실처럼 가는 촉수가 촘촘히 달려 있어요. 갓에 비치는 갈라진 줄은, 먹이를 소화하는 한가운데에서 뻗어 나온 관이에요. 갓을 오므리는 근육은 갓의 끝까지 이어지지 않아요. 그래서 가장자리는 아주 말랑하고, 헤엄칠 때 물에 밀려 휘어요. 이 말랑한 끝이 왜 중요한지는 사람들이 로봇을 만들면서 드러났어요.',
        photo: {
          src: 'assets/img/moon-jellyfish-rim.jpg',
          size: [1280, 960],
          alt: '해파리 갓의 가장자리를 가까이 본 모습. 물결처럼 굽은 하얀 테두리 아래로 머리카락 같은 촉수가 촘촘히 늘어져 있고, 갓에는 두 갈래로 갈라지는 가는 줄이 비쳐요',
          caption: '2012년 5월 일본 도쿄의 스미다 수족관에서 찍은 보름달물해파리예요. 왼쪽 아래의 넓적한 것은 입 둘레의 팔이에요.',
          credit: 'Kakidai (일부)',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aurelia_aurita%E2%85%A0.JPG',
          want: '갓의 가장자리와 촉수를 가까이에서 본 모습'
        }
      },
      {
        label: '현미경으로',
        scale: '검은 막대가 0.5 mm',
        text: '어린 보름달물해파리예요. 이 시기를 에피라라고 해요. 너비가 약 2 mm밖에 안 돼요. 아직 둥근 갓이 없고, 끝이 갈라진 팔 여덟 개가 별처럼 뻗어 있어요. 이 어린 모습을 본떠 만든 인공 해파리도 있어요.',
        photo: {
          src: 'assets/img/moon-jellyfish-ephyra.jpg',
          size: [1280, 1296],
          alt: '흰 바탕 위의 붉은 별 모양 생물. 가운데 둥근 몸에서 끝이 두 갈래로 갈라진 팔 여덟 개가 뻗어 있고, 오른쪽 아래에 0.5 mm를 나타내는 검은 막대가 있어요',
          caption: '미국 예일 대학 피보디 박물관이 보관하는 현미경 표본이에요. 붉은색은 표본을 만들 때 물들인 색으로 보여요.',
          credit: 'Daniel J. Drew, Yale Peabody Museum',
          license: 'CC0',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aurelia_aurita_(YPM_IZ_077015).jpeg',
          want: '팔 여덟 개가 또렷한 어린 보름달물해파리'
        }
      }
    ],
    how: {
      diagram: 'moonjelly',
      steps: [
        '보름달물해파리가 위로 헤엄치는 모습을 볼게요. 먼저 근육으로 갓을 오므려 물을 아래로 밀고, 그 힘으로 위로 나아가요. 이때 갓 가장자리에서 물이 도넛 모양으로 돌며 첫 번째 고리가 생겨요. 이 고리는 뒤에 남아요.',
        '그다음에는 근육의 힘을 빼요. 오므라들었던 갓은 눌렀다 놓은 고무공처럼 저절로 펴져요. 갓을 이루는 젤에 탄력이 있기 때문이에요. 이때 갓 밑으로 물이 들어오며 두 번째 고리가 생겨요. 첫 번째 고리와는 반대로 돌아요.',
        '갓이 다 펴지면 해파리는 갓을 움직이지 않고 쉬어요. 하지만 두 번째 고리는 갓 밑에서 계속 돌아요. 고리 가운데로 솟는 물이 갓을 밑에서 밀어 올려요. 그래서 근육이 쉬는 동안에도 한 번 더 나아가요.',
        '2013년에 발표한 연구에서는 이렇게 덤으로 간 거리를 쟀어요. 가만히 쉬는 시간은 한 번 헤엄치는 시간의 절반쯤이었고, 그사이 나아간 거리는 전체의 3분의 1쯤이었어요. 쉬지 않고 바로 또 오므린다면, 같은 거리를 가는 데 에너지가 적어도 1.5배쯤 들 거라고 어림했어요.',
        '근육이 적은 데다 이렇게 쉬어 가니, 같은 무게로 같은 거리를 갈 때 헤엄에 쓰는 에너지가 연어보다도 적다는 계산이 나왔어요. 다만 실제로는 이 계산보다 더 들 거라는 연구가 2026년에 나왔어요. 갓 밑에 남은 두 번째 고리는 다음번에도 쓸모가 있어요. 2021년에 발표한 연구에서는, 고리가 남아 있을 때 갓을 오므리면 가만히 있다 출발할 때보다 더 멀리 나아갔어요.'
      ]
    },
    principle: '한 번 밀고 힘을 빼면, 탄력 있는 몸이 저절로 펴지며 만든 물살이 한 번 더 밀어 준다.',
    human: [
      {
        name: '가장자리가 말랑한 로봇 해파리',
        text: '미국 버지니아 공대를 비롯한 연구진은 보름달물해파리를 본떠 지름 16 cm쯤 되는 로봇을 만들었어요. 가장자리가 뻣뻣하면, 갓을 오므릴 때 나아갔다가 펴질 때 뒤로 밀렸어요. 두 고리가 너무 가까이 생겨 서로 부딪쳤기 때문이에요. 가장자리에 말랑한 띠를 달자 첫 번째 고리가 더 커지고 세졌어요. 두 고리도 멀리 떨어졌고, 로봇은 그제야 앞으로 나아갔어요. 들인 전력은 띠가 없을 때와 똑같았어요. 그래도 몸 크기에 견준 빠르기는 살아 있는 해파리에 못 미쳤어요. 2012년에 발표한 연구예요.',
        photo: {
          src: 'assets/img/moon-jellyfish-robot-rim.jpg',
          size: [566, 675],
          alt: '위아래로 놓인 사진 두 장. 위는 푸른 물속의 투명한 보름달물해파리, 아래는 물속에서 공기 방울이 묻은 회색 로봇 해파리이고 가장자리에 화살표와 영어 Flap이 있어요',
          caption: '위는 살아 있는 보름달물해파리, 아래는 로봇이에요. ‘Flap’에서 뻗은 화살표가 가리키는 곳이 말랑한 띠예요.',
          credit: 'Colin 외 6명 (2012), PLOS ONE 그림 1 일부',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          sourceUrl: 'https://doi.org/10.1371/journal.pone.0048909',
          want: '물속의 로봇 해파리와 본보기가 된 해파리'
        }
      },
      {
        name: '쥐의 심장 근육으로 헤엄치는 인공 해파리',
        text: '심장도 해파리처럼 근육을 오므려 속에 든 것을 밀어내요. 하버드 대학의 케빈 킷 파커(Kevin Kit Parker)는 수족관에서 해파리를 보다가 이 점을 떠올렸어요. 캘리포니아 공과대학교 연구진과 함께 얇은 실리콘 막에 쥐의 심장 근육 세포를 키웠어요. 둥근 몸을 그대로 베낀 것은 나아가지 못했지만, 팔이 여덟 개인 어린 해파리를 본뜬 것은 헤엄쳤어요. 전기를 흘리면 근육이 막을 오므리고, 힘이 풀리면 탄력 있는 막이 저절로 펴져요. 2012년에 발표한 이 연구는 심장 같은 근육 펌프를 더 잘 알려고 한 일이에요.'
      },
      {
        name: '소리가 거의 나지 않는 로봇 해파리',
        text: '독일 막스 플랑크 지능시스템 연구소가 2023년에 발표한 시제품이에요. 너비 16 cm로, 다 자란 보름달물해파리만 해요. 전기를 넣으면 팔 여섯 개가 물을 밀고, 전기를 끄면 탄력 있는 층이 팔을 도로 펴요. 물 바로 위에서 잰 소리는 둘레의 소음과 거의 구별되지 않았어요. 물살을 일으켜 물건을 건드리지 않고 나르기도 했어요. 하지만 같은 무게를 같은 거리만큼 옮기는 데 보름달물해파리보다 훨씬 많은 에너지를 썼어요. 2026년 12월까지 이런 로봇을 파는 곳은 찾지 못했어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '쉬어 가면 이롭다는 것은 로봇에서도 보였어요. 2019년에 발표한 몸통 너비 3 mm짜리 로봇은 어린 해파리를 본떴어요. 오므린 뒤 잠깐 멈추게 하자, 같은 에너지를 들이고도 한 번에 더 멀리 갔어요. 하지만 평균 빠르기는 뚜렷이 늘지 않았어요. 물 고리가 밀어 주는 것과는 방법도 달라요. 페달을 멈춘 자전거처럼, 나아가던 대로 조금 더 미끄러졌어요.' },
        { id: 'limits', note: '근육이 아주 적다는 한계 안에서 헤엄치는 방법이에요. 대신 힘껏 달아나거나 물살을 거스르기는 어려워요. 바다를 오래 살피는 작은 로봇에는 어울리지만, 제시간에 닿아야 하는 배에는 맞지 않아요.' }
      ],
      ethos: '보름달물해파리에게는 힘을 빼는 시간도 헤엄이에요. 말랑한 가장자리도 물을 다루는 데 한몫해요. 로봇은 그 모양과 움직임을 하나씩 따라 하는 중이에요. 살아 있는 해파리에 전자 장치를 달아 조종하는 연구도 있지만, 해파리를 본뜨는 일과는 다른 길이에요. 해파리에게 괜찮은 일인지도 물어야 해요.'
    },
    papers: ['moon-jellyfish-second-push', 'jellyfish-robot-soft-rim', 'moon-jellyfish-virtual-wall'],
    sourcesNote: '이 페이지에서 닮은 종과 갓 속의 관 이야기는 2021년 「PeerJ」 논문, 떼 이야기는 천사이드(Churnside) 연구진의 2016년 「Journal of Plankton Research」 논문, 인공 해파리는 2012년 「네이처 바이오테크놀로지」 논문과 하버드 대학의 보도자료, 조용한 로봇은 2023년 「Science Advances」 논문, 3 mm짜리 로봇은 2019년 「네이처 커뮤니케이션스」 논문, 다시 잰 에너지와 전자 장치는 2026년 「PNAS Nexus」 논문에서 봤어요. 우리 바다의 해파리는 국립수산과학원 누리집과 그곳 연구진의 2024년 「Water」 논문, 상자 놀이는 미국 과학관 이매지네이션 스테이션(Imagination Station)의 수업 자료를 따랐어요.',
    people: ['dabiri'],
    outside: {
      title: '종이 상자로 공기 고리 보내기',
      steps: [
        '뚜껑까지 닫히는 종이 상자를 준비해요. 긴 쪽이 30 cm쯤이고, 가장 작은 면도 박스 테이프보다 넉넉히 큰 것이 좋아요. 그 면에 박스 테이프를 눕혀 놓고 둘레를 따라 동그라미를 그려요. 구멍은 어른이 칼로 오려요. 벌어진 틈은 테이프로 모두 막아요.',
        '창문을 닫아 바람을 막아요. 두루마리 휴지를 세 칸 끊어 식탁 가장자리에 붙여 늘어뜨려요. 상자는 두 걸음쯤 떨어진 의자에 올려요. 넓은 면이 양옆에 오고, 구멍이 휴지를 보게 해요.',
        '상자 양옆을 손뼉 치듯 한 번만 탁 치고, 손을 멈춰요. 잠깐 뒤에 휴지가 흔들려요. 구멍을 빠져나온 공기가 도넛 모양으로 돌며 휴지까지 간 거예요. 손은 쉬고 있는데 고리가 휴지를 밀었어요.',
        '의자를 한 걸음씩 더 멀리 옮기며 다시 해 봐요. 고리는 어디까지 갈까요? 이 고리는 멀리 날아가서 밀고, 보름달물해파리의 두 번째 고리는 갓 밑에 머물며 밀어요.'
      ],
      tip: [
        '수족관에서 보름달물해파리를 만나면, 갓이 움직이는 때와 멈춘 때를 속으로 세어 보세요.',
        '바다나 바닷가에서 해파리를 보면, 죽은 것이라도 만지지 않아요. 쏘이면 바로 물 밖으로 나와 어른과 안전 요원에게 알려요. 두드러기가 날 수 있어요. 쏘인 살갗은 문지르지 말고, 수돗물이 아닌 바닷물로 씻어요. 계속 아프거나 온몸이 아프면 바로 119에 전화해요.'
      ],
      guides: [
        { title: '해파리에 쏘였을 때(서울특별시)', url: 'https://news.seoul.go.kr/welfare/archives/223980' },
        { title: '주요 해파리 정보(국립수산과학원)', url: 'https://www.nifs.go.kr/portal/me/jelyC/actionJelyFishInfo.do' }
      ]
    },
    think: '한 번 밀고 기다리는 편이 쉬지 않고 미는 것보다 나은 일에는 또 무엇이 있을까요? 그네를 밀어 줄 때를 떠올려 보세요.'
  }
];
