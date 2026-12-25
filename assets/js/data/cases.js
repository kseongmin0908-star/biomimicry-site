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
    functions: ['repel-water'],
    way: { 'repel-water': '작은 돌기와 왁스로 물방울을 공처럼 세워 굴려요' },
    level: 'form',
    question: '연잎은 어떻게 비를 맞아도 젖지 않고, 진흙 속에서도 깨끗할까?',
    teaser: '잎 표면의 아주 작은 돌기가 물방울을 구슬처럼 굴려 먼지까지 쓸어 가요.',
    summary: {
      problem: '진흙 연못에서 자라는데, 잎이 더러워지면 햇빛을 받기 어려워요.',
      strategy: '잎 표면의 아주 작은 돌기와 왁스가 물방울을 공처럼 세우고, 굴러가는 물방울이 먼지를 쓸어 가요.',
      human: '빗물에 저절로 씻기는 외벽 페인트, 요구르트가 묻지 않는 뚜껑'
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
        name: '빗물에 씻기는 외벽 페인트',
        text: '연잎처럼 거친 표면을 만드는 페인트예요. 비가 오면 건물 벽의 먼지가 함께 씻겨 내려가요. 1999년 독일에서 처음 나왔어요.',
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
        text: '연잎처럼 거친 표면을 입힌 숟가락이에요. 꿀을 떠도 숟가락에 묻지 않고 그대로 흘러내려요.',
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
        name: '요구르트가 묻지 않는 뚜껑',
        text: '뚜껑 안쪽에 아주 작은 돌기를 만들어, 요구르트가 달라붙지 않고 동그랗게 굴러떨어져요.'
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
      ethos: '연잎은 왁스와 빗물만으로 이 일을 해내요. 그런데 사람이 만든 발수 코팅 중에는 자연에서 잘 분해되지 않는 불소 화합물을 쓰는 것도 있어요. 모양뿐 아니라 재료까지 자연에게 배우는 것이 남은 숙제예요.'
    },
    papers: ['lotus-paper'],
    people: ['barthlott'],
    outside: {
      title: '토란잎과 양배추잎에 물 떨어뜨려 보기',
      steps: [
        '연잎이 없다면 시장이나 집 텃밭에서 토란잎이나 양배추잎을 구해요. 둘 다 물을 잘 튕겨요. 토란은 즙이 살갗에 닿으면 가려울 수 있으니 장갑을 끼고 만지고, 날것을 입에 넣지 않아요.',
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
        scale: '열매 지름 약 2~3 cm',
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
        '갈고리 하나는 약하지만, 수백 개가 한꺼번에 걸리면 단단히 붙어요.',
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
      ethos: '우엉 열매는 할 일을 마치면 흙으로 돌아가지만, 대부분의 벨크로는 나일론이나 폴리에스터 같은 플라스틱이라 잘 썩지 않아요. 자연으로 돌아가는 재료로 갈고리 테이프를 만드는 것이 다음 과제예요.'
    },
    papers: ['velcro-patent'],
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
    teaser: '조금씩 굵어지는 긴 부리가 물을 부드럽게 갈라요. 이 부리가 고속열차의 얼굴이 되었어요.',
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
    level: 'form',
    question: '게코도마뱀은 어떻게 유리 벽을 거꾸로 걸을까?',
    teaser: '발가락 밑의 아주 가는 털 수백만 가닥이 벽에 바짝 다가가 붙어요. 접착제도 물기도 없이요.',
    summary: {
      problem: '나무줄기, 바위, 매끈한 잎 위를 재빨리 오르내리며 먹이를 잡고 천적을 피해야 해요.',
      strategy: '발가락 밑의 털이 끝에서 수백 갈래로 갈라져 벽에 아주 가까이 닿아요. 이렇게 가까워지면 분자 사이의 약한 끌림이 수없이 모여 몸을 붙잡아요.',
      human: '접착제 없이 붙었다 떨어지는 게코 테이프, 벽을 오르는 로봇, 우주에서 쓰는 집게'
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
          caption: '게코도마뱀이 벗은 허물을 전자현미경으로 봤어요. 위 두 장(a, b)은 발가락, 아래 두 장(c, d)은 몸 피부예요. 발가락에만 털(강모)이 숲처럼 빽빽해요. 위 사진의 막대는 10 µm이고, 이 배율에서는 털끝의 주걱까지는 보이지 않아요.',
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
        '수백만 가닥의 [[강모]]와 그 끝의 셀 수 없이 많은 주걱이 저마다 조금씩 끌어당기니, 모두 합치면 몸무게를 넉넉히 버티는 힘이 돼요.',
        '이 힘은 털을 벽에 나란히 당길 때 강하고, 털이 벽과 이루는 각도가 커지면 약해져요. 그래서 발가락을 끝부터 말아 올리면 힘을 거의 들이지 않고 떨어져요.'
      ]
    },
    principle: '하나의 굵은 접촉을 아주 많은 가는 접촉으로 쪼개면, 끈끈한 물질 없이도 표면에 단단히 붙고, 당기는 각도만 바꿔 쉽게 뗄 수 있다.',
    human: [
      {
        name: '게코 테이프',
        text: '2003년 영국 맨체스터 대학 연구진이 플라스틱으로 아주 가는 기둥을 빽빽하게 세운 테이프를 만들었어요. 접착제 없이도 붙었다 떨어져요.'
      },
      {
        name: '벽을 오르는 로봇',
        text: '미국 스탠퍼드 대학의 로봇 “스티키봇”은 게코 발을 흉내 낸 발바닥으로 유리 벽을 올랐어요.'
      },
      {
        name: '우주에서 쓰는 집게',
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
        { id: 'form', note: '접착제라는 재료 대신 털의 모양과 크기만으로 붙어요.' },
        { id: 'energy', note: '붙을 때도 뗄 때도 힘을 거의 쓰지 않아요. 털의 각도만 바꾸면 돼요.' }
      ],
      ethos: '게코의 털은 수없이 붙였다 떼도 끈끈함이 줄지 않고, 걷는 동안 먼지도 저절로 털려 나가요. 사람이 만든 게코 테이프는 아직 먼지에 약하고, 오래 쓰면 힘이 떨어져요. 자연처럼 스스로 깨끗해지는 접착은 아직 남은 숙제예요.'
    },
    papers: ['gecko-paper', 'gecko-vdw'],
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
    level: 'process',
    question: '홍합은 어떻게 파도 속에서도 바위에 붙어 있을까?',
    teaser: '발에서 실(족사)을 뽑아 바위에 붙여요. 실 끝의 접착판은 젖은 바위에도 달라붙어요.',
    summary: {
      problem: '파도가 치는 바닷가 바위에 붙어 살아야 해요. 그런데 물속에서는 보통의 접착제가 잘 붙지 않아요.',
      strategy: '발에서 가는 실을 여러 가닥 뽑아, 실 끝의 작은 접착판을 바위에 붙여요. 접착판의 단백질에는 [[도파]]라는 성분이 많아 젖은 바위에도 달라붙어요.',
      human: '물에 담그기만 하면 거의 모든 물체를 덮는 코팅, 젖은 몸속에서 쓸 의료용 접착제 연구'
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
        '홍합은 발을 바위에 대고, 발 아래쪽 홈에 접착 단백질을 쏟아 내 실 한 가닥을 빚어요. 틀에 부어 모양을 만드는 것과 비슷해요.',
        '실 끝의 접착판에는 [[도파]]가 많은 단백질이 있어요. 도파는 젖은 바위 표면에도 단단히 결합해요.',
        '실 한 가닥의 바위 쪽은 뻣뻣하고 몸 쪽은 잘 늘어나요. 파도가 당기면 늘어나는 부분이 충격을 흡수해요.',
        '여러 가닥이 여러 방향으로 뻗어 있어서, 어느 쪽에서 파도가 쳐도 힘이 여러 실로 나뉘어요.'
      ]
    },
    principle: '젖은 표면에도 결합하는 성분을 접착제에 넣고, 뻣뻣한 부분과 늘어나는 부분을 이어 충격을 나누면, 물속에서도 오래 붙어 있을 수 있다.',
    human: [
      {
        name: '물에 담그는 코팅',
        text: '2007년 미국 노스웨스턴 대학 연구진은 홍합 접착 단백질의 성분을 닮은 도파민 용액에 물건을 담그기만 하면, 금속과 플라스틱, 도자기까지 거의 모든 표면에 얇은 막이 생긴다는 것을 보여 줬어요. 이 막 위에 다른 기능을 덧입힐 수 있어요.'
      },
      {
        name: '젖은 곳에 쓰는 의료용 접착제',
        text: '피와 체액으로 젖은 몸속에서 상처를 붙이거나 피를 멈추게 하는 접착제가 홍합에게 배워 연구되고 있어요. 우리나라 연구진도 이 분야를 활발히 연구해요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'local', note: '바닷물 속이라는 조건에 맞춰, 젖은 곳에서도 붙는 화학을 써요.' },
        { id: 'form', note: '실 한 가닥 안에서도 뻣뻣한 곳과 늘어나는 곳을 나눠 파도의 충격을 받아 내요.' }
      ],
      ethos: '홍합은 차가운 바닷물 속에서 몸이 만든 단백질로 접착제를 만들어요. 독한 용매나 높은 열이 필요 없어요. 사람이 만드는 많은 접착제는 석유에서 얻은 원료와 독한 용매를 쓰고, 붙인 물건을 나중에 재활용하기 어렵게 만들어요.'
    },
    papers: ['mussel-dopa', 'mussel-coating'],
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
    way: { 'repel-water': '가는 털 사이에 공기를 가둬 물 위에 떠요' },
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
        '소금쟁이 다리의 털은 물을 싫어하고, 털과 털 사이, 털의 홈 속에 공기가 갇혀요. 그래서 물이 다리 사이로 스며들지 못해요.',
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
        { id: 'form', note: '몸을 띄우는 데 특별한 물질보다 털의 모양과 배열이 중요해요.' },
        { id: 'energy', note: '헤엄치지 않고 물의 표면 장력에 몸을 맡겨, 떠 있는 데 힘을 쓰지 않아요.' }
      ],
      ethos: '소금쟁이는 물 표면이 깨끗해야 살 수 있어요. 세제나 기름이 섞이면 [[표면 장력]]이 약해져 물에 빠져요. 소금쟁이가 사는 물은 그 자체로 물이 건강하다는 신호예요.'
    },
    papers: ['strider-legs', 'strider-propulsion'],
    people: [],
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
        '2012년 연구에서는 진짜 상어 피부를 휘어지게 움직였을 때, 비늘을 갈아 낸 같은 피부보다 평균 12% 빨리 나아갔어요. 딱딱한 판에 붙이면 효과가 없었어요. 비늘이 저항을 줄이는 것 말고도 앞으로 나아가는 힘을 키울 수 있다는 실마리도 나왔어요.'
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
        text: '상어 비늘 무늬를 닮은 아주 작은 무늬를 표면에 새기면 세균이 자리 잡기 어렵다는 연구가 있어, 병원 물품에 시도되고 있어요.',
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
    papers: ['shark-skin'],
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
    level: 'form',
    question: '혹등고래 지느러미의 울퉁불퉁한 혹은 무슨 일을 할까?',
    teaser: '지느러미 앞쪽 가장자리의 혹이 물 흐름을 붙잡아, 큰 몸으로도 날렵하게 돌아요.',
    summary: {
      problem: '몸길이가 십몇 미터나 되는데, 작은 물고기 떼를 잡으려면 좁게 빙글빙글 돌아야 해요.',
      strategy: '긴 가슴지느러미의 앞쪽 가장자리에 혹이 줄지어 있어요. 혹이 물 흐름을 나누어, 지느러미를 크게 기울여도 흐름이 표면에서 떨어져 나가지 않게 해요.',
      human: '혹을 단 풍력 발전기 날개(시제품)와 큰 천장 선풍기 날개'
    },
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
        text: '혹등고래는 물고기 떼 아래에서 공기 방울을 뿜어 그물처럼 가둔 뒤, 좁게 돌며 떠올라 한입에 삼키기도 해요. 이렇게 좁게 돌 때 긴 지느러미가 방향타 노릇을 해요.',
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
        '혹이 줄지어 있으면 혹 사이 골짜기를 따라 흐름 방향으로 작은 소용돌이가 생겨요. 이 소용돌이가 바깥의 빠른 흐름을 표면 쪽으로 끌어와, 흐름이 떨어져 나가지 않게 붙잡아요.',
        '2004년 [[풍동]] 실험에서 혹을 단 지느러미 모형은 매끈한 모형보다 약 40% 더 기울여도 실속하지 않았고, 양력은 크고 저항은 작았어요.'
      ]
    },
    principle: '날개 앞쪽 가장자리를 물결 모양으로 만들면, 흐름을 표면에 붙잡아 두는 작은 소용돌이가 생겨 크게 기울여도 힘을 잃지 않는다.',
    human: [
      {
        name: '혹을 단 풍력 발전기 날개',
        text: '지느러미 혹을 연구한 미국의 생물학자 프랭크 피시는 동료와 회사 웨일파워를 세워, 앞쪽 가장자리에 혹을 단 풍력 발전기 날개 시제품을 만들어 2007~2008년 캐나다에서 시험했어요. 회사는 발전량이 늘었다고 발표했지만 같은 조건에서 비교한 시험은 아니었고, 이 날개를 단 발전기가 팔린 기록은 찾지 못했어요.'
      },
      {
        name: '큰 천장 선풍기 날개',
        text: '같은 원리를 공장과 축사에 다는 큰 천장 선풍기 날개에 쓴 제품이 2009년 캐나다에서 나왔고, 2018년에는 중국 회사도 팔고 있었어요. 회사는 전기를 덜 쓴다고 광고했지만, 독립된 기관이 잰 결과는 찾지 못했어요. 캐나다 회사는 2018년 무렵부터 누리집에서 혹 이야기를 뺐고, 2026년 12월 지금은 ‘세일핀(Sailfin)’이라는 새 날개 이름만 내세워요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'form', note: '혹이라는 작은 모양 변화만으로 흐름을 다스려요. 움직이는 장치가 하나도 없어요.' },
        { id: 'energy', note: '흐름이 떨어져 나가지 않으면, 같은 움직임에 드는 힘이 줄어요.' }
      ],
      ethos: '혹등고래는 한때 고래잡이로 수가 크게 줄었다가, 국제적인 보호 덕분에 많이 회복했어요. 지느러미의 비밀을 배울 수 있었던 것도 고래가 살아남았기 때문이에요.'
    },
    papers: ['humpback-flipper'],
    people: ['fish'],
    outside: {
      title: '선풍기 앞에서 종이 날개 기울여 보기',
      steps: [
        '두꺼운 종이를 손바닥만 하게 잘라, 앞쪽 가장자리를 살짝 둥글게 접어 날개를 만들어요.',
        '선풍기는 어른에게 켜 달라고 해요. 바람 앞에서 날개를 조금씩 기울이며, 날개가 위로 들리는 느낌이 어떻게 바뀌는지 느껴 봐요. 너무 많이 기울이면 갑자기 힘이 빠지는 순간이 있어요. 선풍기 덮개 사이로 손가락이나 종이를 넣지 않아요.',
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
    functions: ['light-strong'],
    way: { 'light-strong': '육각형으로 나눠 벽을 가장 적게 써요' },
    level: 'form',
    question: '꿀벌은 왜 육각형으로 방을 지을까?',
    teaser: '육각형 방은 가장 적은 벽으로 공간을 빈틈없이 나눠요. 밀랍은 꿀벌에게 아주 비싼 재료예요.',
    summary: {
      problem: '꿀을 저장하고 새끼를 키울 방이 아주 많이 필요해요. 그런데 방을 짓는 밀랍은 꿀을 많이 먹어야 겨우 조금 만들어져요.',
      strategy: '방을 육각형으로 지어 이웃 방과 벽을 함께 써요. 육각형은 같은 넓이를 빈틈없이 나누면서 벽의 길이가 가장 짧아요.',
      human: '비행기와 인공위성의 가볍고 튼튼한 벌집 판, 문짝과 가구 속 종이 벌집'
    },
    observe: {
      text: '벌통에서 꺼낸 벌집 판을 보면 똑같은 육각형 방이 앞뒤로 빽빽하게 늘어서 있어요. 벽은 종이보다 얇은데, 꿀이 가득 찬 판은 묵직한 무게를 견뎌요.',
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
        text: '벌집 판은 양면에 방이 있어요. 방은 13도쯤 위로 기울어져 있어요. 꿀이 흘러내리지 않게 하려는 것이라고 오랫동안 여겨 왔어요. 하지만 벌집 판을 거꾸로 매달아도 꿀벌이 꿀을 똑같이 저장했다는 실험이 있어요.',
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
        text: '일벌을 키우는 방은 너비가 5 mm쯤이에요. 벽 두께는 0.1 mm 안팎으로 아주 얇아요. 벽 세 개가 만나는 곳은 모두 120도로 고르게 벌어져 있어요.',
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
      ethos: '꿀벌은 몸에서 만든 밀랍으로 집을 짓고, 밀랍은 녹여서 다시 쓸 수 있어요. 사람이 만든 벌집 판은 재료에 따라 달라요. 종이로만 만든 판은 재활용하기 쉬운 편이지만, 여러 재료를 붙여 만든 판은 재활용하기 어려운 경우가 많아요. 또 꿀벌은 꽃가루받이로 우리 먹거리를 지켜 주는데, 최근 많은 꿀벌이 사라지고 있어요. 배우는 것만큼 지키는 것도 중요해요.'
    },
    papers: ['honeycomb-proof', 'comb-tilt', 'growth-form'],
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
    way: { 'light-strong': '속을 비우고, 얇은 벽을 버팀대로 받쳐요' },
    level: 'form',
    question: '새의 뼈는 속이 비었는데 어떻게 튼튼할까?',
    teaser: '얇은 벽의 관 모양 뼈 안쪽을 가느다란 버팀대가 엇갈려 받쳐요.',
    summary: {
      problem: '날려면 몸이 가벼워야 하지만, 날개를 퍼덕이고 땅에 내려앉을 때의 큰 힘도 견뎌야 해요.',
      strategy: '날개와 다리의 긴 뼈가 속이 빈 관 모양이에요. 같은 재료로 굵은 관을 만들면 잘 휘지 않고, 큰 새의 뼈 안쪽은 가는 버팀대가 엇갈려 받쳐요.',
      human: '속이 빈 관으로 만든 자전거와 비행기의 뼈대, 삼각형 버팀대로 짠 다리와 탑'
    },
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
        text: '새는 여러 뼈가 붙어 하나가 되었고, 앞다리는 날개가 되었어요. 날개를 움직이는 큰 근육이 붙는 가슴뼈 가운데에는 배의 용골 같은 판이 솟아 있어요.',
        photo: {
          src: 'assets/img/bird-skeleton-pigeon.jpg',
          size: [3456, 4608],
          alt: '받침대 위에 세운 비둘기 뼈대 표본',
          caption: '비둘기 뼈대 표본이에요. 몸집에 비해 뼈가 아주 가늘어요.',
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
        '관의 벽이 너무 얇으면 쉽게 찌그러져요. 큰 새의 뼈 안쪽에서는 가는 버팀대가 삼각형을 이루며 벽을 받쳐 이것을 막아요.',
        '2010년 연구에서는 새의 뼈가 쥐 같은 포유류의 뼈보다 오히려 밀도가 높다는 것이 밝혀졌어요. 새의 뼈대는 가벼운 재료로 된 것이 아니라, 단단하고 무거운 재료를 아끼는 모양으로 쓴 거예요.'
      ]
    },
    principle: '같은 양의 재료라도 힘을 받지 않는 가운데를 비우고 바깥으로 옮기면 훨씬 덜 휘고, 얇아진 벽은 삼각형 버팀대로 받치면 된다.',
    human: [
      {
        name: '자전거와 비행기의 뼈대',
        text: '자전거 뼈대, 비행기 날개의 뼈대, 건물의 기둥에 속이 빈 관을 써요. 같은 무게로 더 튼튼하게 만들 수 있어요.'
      },
      {
        name: '삼각형 버팀대로 짠 다리',
        text: '철교와 크레인, 송전탑은 가는 부재를 삼각형으로 엮어 힘을 나눠요. 생물학자 다시 웬트워스 톰프슨은 1942년에 고쳐 펴낸 『성장과 형태에 관하여』에서, 독수리 날개 끝 쪽 손뼈 속 버팀대가 비행기 날개 뼈대에 쓰는 삼각형 버팀대 구조(워런 트러스)와 꼭 닮았다고 소개했어요.',
        photo: {
          src: 'assets/img/warren-truss-bridge.jpg',
          size: [4896, 3264],
          alt: '철 부재를 삼각형으로 엮은 철교',
          caption: '뉴질랜드의 마누헤리키아 다리예요. 철 부재를 삼각형으로 엮었어요.',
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
    papers: ['bird-bone-density', 'growth-form'],
    people: ['thompson', 'mattheck', 'pawlyn'],
    outside: {
      title: '종이 한 장으로 기둥 세우기',
      steps: [
        'A4 종이 세 장을 준비해요. 한 장은 꽉 말아 가는 막대로, 한 장은 굵은 원통으로, 한 장은 삼각기둥으로 접어 테이프로 붙여요.',
        '세 기둥을 세우고 위에 책을 한 권씩 올려 봐요. 어느 기둥이 가장 많이 버티나요?',
        '눕혀서 양 끝을 받치고 가운데를 손가락으로 눌러 봐요. 어느 것이 가장 덜 휘나요?'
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
    functions: ['regulate-temp'],
    way: { 'regulate-temp': '하루 동안 오르내리는 바깥 온도로 집 속 공기를 돌려요' },
    kin: [{ id: 'pinecone', why: '전기도 모터도 없이, 젖고 마르는 것만으로 비늘을 여닫아요' }],
    level: 'process',
    question: '흰개미집은 어떻게 에어컨 없이 숨을 쉴까?',
    teaser: '하루 동안 오르내리는 바깥 온도가 집 속 공기를 저절로 돌려요.',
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
        '낮에는 햇볕을 받는 바깥쪽 벽의 가는 통로가 가운데 굵은 굴뚝보다 빨리 데워져요. 따뜻한 공기는 가벼우니 바깥 통로를 따라 오르고, 가운데 굴뚝으로 내려와요.',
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
        { id: 'sunlight', note: '낮에는 햇볕에 벽이 데워지고 밤에는 식는 하루의 리듬을 그대로 공기를 돌리는 힘으로 써요.' },
        { id: 'local', note: '흙과 침이라는 그 자리의 재료로, 그 땅의 기후에 맞는 집을 지어요.' },
        { id: 'cooperation', note: '흰개미는 버섯을 길러 먹고, 버섯은 흰개미 덕분에 자라요. 집의 숨쉬기는 둘 모두를 살려요.' }
      ],
      ethos: '흰개미집 이야기는 생체모방의 바탕이 되는 지식도 계속 고쳐 쓰인다는 것을 보여 줘요. 처음 알려진 “흰개미 에어컨” 설명은 뒤의 연구로 바뀌었지만, 흰개미에게 배운 건물은 여전히 에너지를 아끼고 있어요. 자연에게 계속 다시 묻는 태도가 중요해요.'
    },
    papers: ['termite-ventilation'],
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
    kin: [{ id: 'morpho', why: '햇빛 가운데 파란빛만 골라 세게 되돌려요' }],
    level: 'form',
    question: '사하라은개미는 어떻게 뜨거운 사막 한낮을 견딜까?',
    teaser: '은빛 털이 햇빛을 되비추고, 몸의 열은 눈에 보이지 않는 빛으로 하늘에 내보내요.',
    summary: {
      problem: '모래 표면이 60 °C를 훌쩍 넘는 한낮에 밖으로 나와, 더위에 쓰러진 다른 곤충을 먹이로 찾아요. 천적인 도마뱀이 더위를 피해 숨는 시간이에요.',
      strategy: '몸 윗면과 옆면이 단면이 삼각형인 은빛 털로 덮여 있어요. 털이 햇빛을 거울처럼 되비추고, 몸에서 나오는 열은 [[적외선]]으로 하늘에 잘 내보내요.',
      human: '햇빛 아래에서도 저절로 시원해지는 냉각 필름과 페인트 연구'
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
        scale: '몸길이 약 1 cm',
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
        text: '사하라 사막의 한낮 모래 표면은 60 °C를 훌쩍 넘어요. 이 개미가 버틸 수 있는 몸 온도의 한계는 약 53 °C예요.',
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
        '삼각형 털 속으로 들어간 빛은 털의 기울어진 면에서 밖으로 나가지 못하고 되튀어요([[전반사]]). 그래서 털로 덮인 몸은 은빛으로 보이고, 햇빛을 덜 흡수해요.',
        '데워진 물체는 눈에 보이지 않는 적외선을 내보내며 식어요. 은빛 털은 이 적외선을 잘 내보내서, 몸의 열이 맑은 하늘로 빠져나가요.',
        '빛을 되비추는 일과 열을 내보내는 일, 두 가지를 털 하나가 함께 해요. 그래서 털이 있는 개미는 털을 없앤 개미보다 햇빛 아래에서 몸이 덜 뜨거워졌어요.'
      ]
    },
    principle: '햇빛은 되비추고 몸의 열은 적외선으로 잘 내보내는 표면을 만들면, 전기를 쓰지 않고도 햇빛 아래에서 시원함을 지킬 수 있다.',
    human: [
      {
        name: '저절로 시원해지는 필름과 페인트',
        text: '햇빛을 거의 되비추고 열을 적외선으로 하늘에 내보내, 한낮에도 바깥 공기보다 차가워지는 필름과 페인트가 연구되고 있어요. 이것을 [[복사 냉각]]이라고 해요. 은개미의 털은 이런 재료를 설계하는 데 실마리를 줬어요.'
      },
      {
        name: '건물 지붕과 인공위성',
        text: '햇빛을 막고 열을 내보내는 원리는 건물 지붕을 시원하게 하고, 우주에서 인공위성의 온도를 관리하는 데에도 쓰여요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'sunlight', note: '햇빛을 피하기만 하지 않고, 되비추고 남은 열은 하늘로 내보내며 햇빛 아래에서 살아요.' },
        { id: 'limits', note: '가장 뜨거운 사막이라는 한계가 털 하나로 빛을 다스리는 영리한 해법을 낳았어요.' },
        { id: 'form', note: '털의 단면 모양만으로 빛과 열을 다스려요.' }
      ],
      ethos: '에어컨은 집 안을 식히는 대신 바깥으로 열을 내보내고 많은 전기를 써요. 은개미는 전기 없이, 바깥을 더 뜨겁게 만들지도 않고 시원함을 얻어요. 더워지는 도시에서 꼭 배워야 할 방식이에요.'
    },
    papers: ['silver-ant'],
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
    note: '흔히 “나미브사막풍뎅이”로 알려졌지만 실제로는 거저리 무리의 딱정벌레예요. 2001년 논문은 등의 돌기 무늬가 물을 모은다고 보고했고, 2010년 연구는 등이 매끈한 다른 종의 물구나무 자세가 더 중요하다고 보았어요. 이 페이지는 두 이야기를 함께 소개해요.',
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
          caption: '나미브 사막 모래 위의 Onymacris unguicularis예요.',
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
          caption: '등에 돌기가 있는 Stenocara gracilipes예요. 2001년 논문은 연구한 딱정벌레를 이 속(Stenocara)이라고 적었지만, 2003년 나미브 사막 연구자들은 논문 사진 속 딱정벌레가 다른 무리인 Physosterna cribripes로 보인다고 지적했어요. Physosterna cribripes는 요즘 분류에서 Adesmia 속에 넣어 Adesmia (Physosterna) cribripes라고도 적지만, 어느 쪽이든 Stenocara와는 다른 무리예요.',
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
        text: '나미브 사막은 비가 거의 오지 않지만, 바다 위의 차가운 공기 때문에 생긴 안개가 바닷가에서 꽤 안쪽까지 자주 밀려와요.',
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
        '2001년 논문은 물이 잘 붙는 돌기 꼭대기와 물을 튕기는 바탕이 이 일을 돕는다고 보았어요. 2010년 연구는 네 종의 등이 모두 물을 튕기고, 등 구조에 따른 물 모으기 차이는 작다고 보고했어요. 물구나무를 서는 종에게는 등의 구조보다 물구나무 자세로 안개를 맞는 행동이 더 중요하다는 결론이에요.'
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
    papers: ['beetle-paper', 'beetle-fogbasking'],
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
    teaser: '원뿔 모양 가시가 작은 물방울을 끝에서 뿌리 쪽으로 저절로 옮겨 줘요.',
    summary: {
      problem: '비가 드문 멕시코의 사막에 살아요. 새벽 안개 같은 적은 물도 놓치지 않아야 해요.',
      strategy: '가시가 끝은 뾰족하고 뿌리 쪽은 굵은 원뿔 모양이에요. 가시 끝에 맺힌 물방울은 굵은 쪽으로 저절로 밀려가고, 가시 뿌리의 솜털이 물을 빨아들여요.',
      human: '안개에서 물을 모으는 원뿔 바늘 표면과 물을 한쪽으로 옮기는 섬유 연구'
    },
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
        scale: '전자현미경으로 본 세 부분',
        text: '가시 하나는 세 부분으로 나뉘어요. 끝에는 뒤로 젖혀진 작은 미늘이 있고, 가운데에는 굵은 쪽으로 갈수록 넓어지는 홈이 나 있고, 뿌리 쪽에는 솜털이 띠처럼 붙어 있어요.',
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
        '안개 방울이 바람을 타고 와 가시 끝의 미늘에 걸려 맺혀요.',
        '원뿔 모양 가시 위에서는 물방울의 가는 쪽이 더 많이 휘어 안쪽 압력이 높아져요. 그래서 물방울이 압력이 낮은 굵은 쪽으로 저절로 밀려가요. 이 압력을 [[라플라스 압력]]이라고 해요.',
        '가운데의 홈은 뿌리 쪽으로 갈수록 넓어지고 매끈해져서 물이 더 잘 퍼져요. 이것도 물방울을 뿌리 쪽으로 끌어당겨요.',
        '가시 뿌리에 도착한 물은 솜털에 빨려 들어가 줄기 쪽으로 스며들어요. 펌프 없이 모양만으로 물이 한 방향으로 흘러요.'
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
        { id: 'local', note: '비 대신 그 땅의 안개를 물로 써요.' },
        { id: 'energy', note: '물을 옮기는 데 따로 힘을 쓰지 않아요.' }
      ],
      ethos: '선인장은 물을 모으기만 하지 않고 아끼기도 해요. 한낮에는 숨구멍을 닫고, 서늘한 밤에 열어 공기를 들여요. 물이 부족한 곳의 기술도 물을 모으는 장치만큼 물을 아끼는 방법이 중요해요.'
    },
    papers: ['cactus-fog'],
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
    kin: [{ id: 'silver-ant', why: '색이 아니라 시원함을 얻으려고 햇빛을 되비춰요' }],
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
    functions: ['save-energy'],
    way: { 'save-energy': '앞 새의 날개 끝 바깥에서 올라가는 공기를 타요' },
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
    kin: [{ id: 'humpback', why: '지느러미 앞쪽 가장자리의 혹으로 물 흐름을 바꿔요' }],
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
    kin: [{ id: 'owl', why: '어두울 때 사냥하는 올빼미는 날갯소리를 줄이는 쪽을 택했어요' }],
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
    kin: [{ id: 'silver-ant', why: '색이 아니라 시원함을 얻으려고 햇빛을 되비춰요' }],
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
    way: { grasp: '어디서든 휘는 팔로 감싸고, 빨판으로 붙잡아요', attach: '접착제 없이, 빨판 속 압력을 낮춰 빨아 붙어요' },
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
    functions: ['light-strong'],
    way: { 'light-strong': '단단한 조각과 늘어나는 사슬을 한 실에 섞어요' },
    level: 'process',
    question: '거미줄은 어떻게 가늘고 가벼운데도 그렇게 질길까?',
    teaser: '물에 녹인 단백질을 당겨 뽑아서, 단단한 조각과 잘 늘어나는 사슬이 섞인 실을 만들어요.',
    summary: {
      problem: '거미는 날아드는 곤충을 붙잡고, 높은 곳에서 떨어질 때 몸을 매달 실이 필요해요. 그런데 거미는 실을 몸속에서 조금씩밖에 만들 수 없어요. 가늘고 가벼워도 쉽게 끊어지지 않는 실이어야 해요.',
      strategy: '뱃속에서 물에 진하게 녹인 단백질을 가는 관으로 보내며 산성으로 바꾸고, 당겨서 실로 굳혀요. 실 속에는 단단한 조각과 잘 늘어나는 사슬이 섞여 있어, 가늘고 가벼운 실인데도 질겨요. 쓰임에 맞게 여러 가지 실을 만들고, 낡은 그물을 먹어서 다시 쓰는 거미도 많아요.',
      human: '미생물이 만든 거미줄 단백질(또는 거기서 출발해 새로 설계한 단백질)로 뽑은 실, 그 실을 쓴 옷과 시곗줄, 운동화 시제품'
    },
    note: '“거미줄은 강철보다 5배 강하다”는 말은 같은 무게끼리 견준 이야기예요. 같은 굵기로 견주면 거미의 [[드래그라인]]은 아주 센 강철(고강도 강철)보다 조금 약하고, [[케블라]]보다도 약해요. 대신 끊어지기 전까지 충격을 받아 내는 [[질김]]은 이런 재료들보다 몇 배나 커요.',
    noteMore: '어떤 보도자료에는 ‘강철보다 30배 강하다’는 말까지 나오지만, 실제로 잰 값으로는 같은 무게끼리 견줘도 4~5배쯤이에요. ‘거미줄이 자연에서 가장 센 재료’라는 말도 조심해야 해요. 2015년에는 삿갓조개 이빨의 아주 작은 조각을 잰 연구진이, 그 세기가 거미줄보다 크다고 발표했어요. 거미줄끼리도 차이가 커요. 2010년에는 마다가스카르의 다윈나무껍질거미 실이 ‘가장 질긴 생물 재료’로 발표됐어요. 2019년에는 그만큼 질긴 주머니나방 애벌레(도롱이벌레)의 실도 보고됐어요.',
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
        text: '독일 회사 암실크(AMSilk)는 2008년 뮌헨 공과대학의 연구에서 출발했어요. 유럽에 사는 거미의 유전자를 넣은 대장균으로, 거미줄 단백질을 본뜬 단백질을 만들어요. 2016년 아디다스가 이 실로 윗부분을 짠 운동화를 선보였지만, 시제품이었어요. 2019년에는 이 실을 다른 합성 섬유와 섞은 오메가 시곗줄이 팔렸어요. 2026년 1월에는 발렌시아가가 봄 컬렉션의 흰 셔츠와 검은 셔츠 원피스, 이렇게 2가지 옷에 이 회사의 단백질 실을 써서 몇몇 매장과 온라인에서 팔기 시작했어요. 두 옷이 이 실로만 짠 것인지는 밝히지 않았어요. 한편 미국 회사 볼트 스레즈(Bolt Threads)는 2017년 효모(이스트)로 만든 비슷한 단백질 실로 넥타이 50개를 팔았지만, 지금 회사 누리집에는 더는 운영하지 않는다고 적혀 있어요.'
      }
    ],
    evaluate: {
      principles: [
        { id: 'energy', note: '거미는 상온에서 물에 녹인 재료로, 아주 작은 힘만 들여 실을 뽑아요. 재닌 베니어스는 이 모습을, 케블라처럼 석유 원료를 가열하고 압력을 걸어 섬유를 뽑는 사람의 방식과 견주었어요.' },
        { id: 'form', note: '그물의 틀과 바큇살에는 세고 단단한 실을, 곤충을 붙잡는 나선에는 잘 늘어나고 끈적한 실을 써요. 비슷한 단백질로 쓰임에 딱 맞는 여러 가지 실을 만들어요.' },
        { id: 'recycle', note: '많은 둥근 그물 거미는 낡은 그물을 먹고 그 재료를 새 실에 다시 써요. 다만 얼마나 다시 쓰는지는 연구마다 크게 달라요. 많아야 30% 남짓이었다는 연구도 있고, 90%가 넘었다는 연구도 있어요.' }
      ],
      ethos: '거미는 상온에서, 물에 녹인 단백질로 가볍고 질긴 실을 뽑아요. 튼튼한 재료를 만들려면 높은 열과 독한 약품이 꼭 필요하다는 생각을 다시 보게 해 줘요. 그런데 사람이 지금까지 주로 본뜬 것은 거미줄 단백질의 설계도예요. KAIST 연구 팀도 실을 뽑을 때는 독한 약품을 썼어요. 2017년에는 스웨덴 연구 팀이 거미처럼 독한 약품 없이 실을 뽑는 장치를 실험실에서 선보였어요. 물에 녹인 단백질을 가는 관으로 밀어내 산성인 물에 닿게 하는 방식이에요. 다만 이렇게 뽑은 실은 [[질김]]이 진짜 거미줄만큼 된 것도 있지만, 세기는 아직 진짜의 4분의 1을 넘기 어려워요. 지금 팔리는 제품의 실이 이런 방법으로 만들어지는지는 공개된 자료로는 알 수 없어요. 재료뿐 아니라 만드는 방법까지 자연에게 배우는 일이 아직 남아 있어요.'
    },
    papers: ['darwin-bark-spider-silk', 'spider-silk-ph-switch', 'spider-silk-ecoli'],
    people: ['freiotto', 'benyus'],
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
    functions: ['save-energy'],
    way: { 'save-energy': '물을 먹으면 휘는 비늘이 근육 없이 저절로 여닫혀요' },
    level: 'process',
    question: '솔방울은 어떻게 근육도 없이 비가 오면 닫히고 마르면 열릴까?',
    teaser: '물을 먹으면 늘어나는 층과 거의 늘지 않는 층이 붙은 비늘 덕분에, 젖으면 닫히고 마르면 열려요.',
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
        text: '2019년 독일 렘스탈 정원 박람회(Remstal Gartenschau)를 맞아 우르바흐에 세운 높이 약 14 m의 나무 탑이에요. 멩게스 연구 팀과 구조공학자 얀 크니퍼스(Jan Knippers)의 연구 팀이 설계했어요. 나무는 마를 때 나뭇결 방향에 따라 줄어드는 정도가 달라요. 연구진은 물기가 많은 가문비나무 종류의 판 두 장을 결이 서로 직각이 되게 붙여, 건조실에서 말렸어요. 그러자 한 장이 더 줄어들며 길이 5 m의 판이 계산해 둔 곡면으로 저절로 휘었어요. 휜 판을 겹쳐 붙여 두께 90 mm의 굽은 판 12개를 만들고 탑을 세웠어요. 겹쳐 붙이면 모양이 고정되어, 탑은 날씨에 따라 움직이지 않아요. 습도로 휘는 성질은 판을 만들 때만 쓴 거예요. 연구진은 이 방법이면 두꺼운 판을 억지로 구부리거나 깎아 내며 나무를 버리지 않아도 된다고 설명해요. 이 방법을 분석한 2019년 논문은 이를 생체모방이라 부르고, 습도로 모양을 바꾸는 생물의 예로 1997년의 솔방울 연구를 맨 먼저 들었어요. 연구소는 우르바흐 탑을 스스로 휜 건물 크기의 부재로 지은 세계 첫 구조물이라고 소개해요.',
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
    functions: ['light-strong'],
    way: { 'light-strong': '힘이 몰리는 곳에 나무를 덧입혀 둥글게 이어요' },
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
  }
];
