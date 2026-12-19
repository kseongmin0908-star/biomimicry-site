/*
 * 책, 논문, 특허
 * titleKo는 공식 번역서 제목이 아니라 "우리말 풀이"예요.
 * level: 1 쉬움, 2 보통, 3 어려움
 * 사례 페이지의 "논문 쉽게 읽기"는 findings와 why를 보여줘요.
 * DOI와 특허 번호는 공개하기 전에 한 번 더 확인해요.
 */
window.NATURE = window.NATURE || {};

NATURE.library = [
  { id: 'daodejing', type: '고전', title: '道德經', titleKo: '도덕경', author: '노자', when: '기원전', level: 2,
    about: '“가장 좋은 것은 물과 같다”처럼 물과 풀, 나무에 빗대어 삶의 지혜를 말한 책이에요. 이름난 구절 “도는 자연을 본받는다”의 자연(自然)은 숲이나 바다가 아니라 ‘저절로 그러함’이라는 뜻이에요.' },

  { id: 'codex-flight', type: '기록', title: 'Codice sul volo degli uccelli', titleKo: '새의 비행에 관한 코덱스',
    author: '레오나르도 다빈치', when: '1505년경', level: 2,
    about: '새가 날개를 젓고 바람을 타는 모습을 관찰해 그린 노트예요. 사람이 나는 기계를 상상한 스케치가 담겨 있어요.' },

  { id: 'vogelflug', type: '책', title: 'Der Vogelflug als Grundlage der Fliegekunst', titleKo: '비행술의 기초가 되는 새의 비행',
    author: '오토 릴리엔탈', when: '1889', level: 3,
    about: '황새의 날개를 재고 실험해, 날개 모양과 비행의 관계를 정리한 책이에요.' },

  { id: 'growth-form', type: '책', title: 'On Growth and Form', titleKo: '성장과 형태에 관하여',
    author: '다시 웬트워스 톰프슨', when: '1917', level: 3,
    about: '생물의 모양이 물리 법칙과 수학으로 설명된다는 것을 보여 준 고전이에요.' },

  { id: 'biomimicry-book', type: '책', title: 'Biomimicry: Innovation Inspired by Nature', titleKo: '생체모방: 자연에서 얻은 혁신',
    author: '재닌 베니어스', when: '1997', level: 1,
    about: '자연을 모델, 척도, 스승으로 보자고 제안하며 생체모방이라는 말을 널리 알린 책이에요. 이 사이트의 자연의 원칙도 이 책에서 왔어요.' },

  { id: 'cats-paws', type: '책', title: "Cats' Paws and Catapults", titleKo: '고양이 발과 투석기',
    author: '스티븐 보겔', when: '1998', level: 2,
    about: '자연의 기술과 사람의 기술이 어떻게 같고 다른지 비교한 책이에요.' },

  { id: 'design-in-nature', type: '책', title: 'Design in Nature: Learning from Trees', titleKo: '자연 속의 디자인: 나무에게 배우기',
    author: '클라우스 마테크', when: '1998', level: 3,
    about: '나무와 뼈, 발톱과 가시 같은 자연의 모양이 힘을 어떻게 고르게 나누는지 풀어 쓰고, 그 규칙에서 나온 부품 설계법을 그림과 함께 소개한 책이에요. 1992년에 나온 독일어 책을 영어로 옮겼어요.' },

  { id: 'biomimicry-architecture', type: '책', title: 'Biomimicry in Architecture', titleKo: '자연을 닮은 생태모방건축기법',
    author: '마이클 폴린', when: '2011', level: 2,
    about: '구조, 재료, 물, 온도, 빛, 에너지, 쓰레기처럼 건축이 풀어야 할 문제마다 자연은 어떻게 푸는지와 그것을 건물에 옮긴 예를 모은 책이에요. 2020년에 이 제목의 우리말 번역서가 나왔어요.' },

  { id: 'lotus-paper', type: '논문',
    title: 'Purity of the sacred lotus, or escape from contamination in biological surfaces',
    titleKo: '성스러운 연꽃의 깨끗함: 생물 표면은 어떻게 오염을 피할까',
    author: 'Wilhelm Barthlott, Christoph Neinhuis', when: '1997', level: 3,
    journal: 'Planta 202권, 1~8쪽', doi: '10.1007/s004250050096',
    about: '거친 잎일수록 물을 잘 튕기고 깨끗하다는 것을 밝혀 “연잎 효과”를 널리 알린 논문이에요.',
    findings: [
      '물을 잘 튕기는 잎일수록 표면이 매끈하지 않고 거칠었어요. 작은 돌기와 왁스 결정이 함께 있었어요.',
      '이런 잎에 먼지를 묻히고 물을 떨어뜨리자, 굴러가는 물방울이 먼지를 거의 다 씻어 냈어요. 물이 잘 묻는 잎에서는 먼지가 남았어요.',
      '연구진은 이 현상을 “연잎 효과”라고 불렀어요. 바르틀로트가 1992년에 처음 쓴 이 이름은 이 논문으로 널리 알려졌어요.'
    ],
    why: '“매끈해야 깨끗하다”는 상식을 뒤집었어요. 거칠수록 깨끗할 수 있다는 발견이 수많은 자가 세정 기술로 이어졌어요.' },

  { id: 'velcro-patent', type: '특허',
    title: 'Velvet type fabric and method of producing same',
    titleKo: '벨벳 같은 천과 그 제조 방법',
    author: 'George de Mestral', when: '1955', level: 2,
    journal: '미국 특허 제2,717,437호', url: 'https://patents.google.com/patent/US2717437A/en',
    about: '갈고리 면과 고리 면으로 된 천, 벨크로의 원래 특허예요.',
    findings: [
      '고리 모양의 실이 촘촘한 천과, 그 고리를 잘라 갈고리로 만든 천을 한 쌍으로 써요.',
      '두 천을 맞대어 누르면 갈고리가 고리에 걸려 붙고, 벗겨 내듯 당기면 떨어져요.',
      '나일론처럼 열로 모양을 고정할 수 있는 합성섬유를 써서 갈고리 모양이 유지되게 했어요.'
    ],
    why: '열매가 가진 원리를 공장에서 대량으로 만들 수 있는 천으로 바꾼, 생체모방의 교과서 같은 사례예요.' },

  { id: 'gecko-paper', type: '논문',
    title: 'Adhesive force of a single gecko foot-hair',
    titleKo: '게코도마뱀 발바닥 털 한 가닥의 접착력',
    author: 'Kellar Autumn 외 7명', when: '2000', level: 3,
    journal: 'Nature 405권, 681~685쪽', doi: '10.1038/35015073',
    about: '게코도마뱀 발바닥 털 한 가닥이 내는 힘을 처음으로 직접 측정한 논문이에요.',
    findings: [
      '아주 작은 힘 측정 장치로 발바닥 털 한 가닥이 내는 힘을 처음으로 직접 쟀어요.',
      '털 한 가닥은 몸 전체를 보고 예상했던 것보다 열 배쯤 더 잘 붙었어요.',
      '털을 벽에 살짝 눌렀다가 나란하게 끌어당길 때 가장 강하게 붙었고, 털이 벽과 이루는 각도가 커지면 쉽게 떨어졌어요.'
    ],
    why: '게코가 어떻게 그렇게 빨리 붙었다 떨어지는지 털 한 가닥의 수준에서 처음 설명했어요. 그 뒤 수많은 인공 건식 접착제 연구가 이 논문에서 출발했어요.' },

  { id: 'gecko-vdw', type: '논문',
    title: 'Evidence for van der Waals adhesion in gecko setae',
    titleKo: '게코 털은 반데르발스 힘으로 붙는다는 증거',
    author: 'Kellar Autumn 외 9명', when: '2002', level: 3,
    journal: 'PNAS 99권, 12252~12256쪽', doi: '10.1073/pnas.192252799',
    about: '게코 털이 물기가 아니라 분자 사이의 약한 끌림으로 붙는다는 것을 실험으로 보인 논문이에요.',
    findings: [
      '살아 있는 게코의 발가락은 물을 싫어하는 표면과 물을 좋아하는 표면에 똑같이 잘 붙었어요. 물기로 붙는 것이라면 이럴 수 없어요.',
      '털 한 가닥도 두 표면에서 똑같이 붙었어요. 그래서 물기가 아니라 [[반데르발스 힘]]으로 붙는다고 결론 내렸어요.',
      '털 끝을 흉내 낸 인공 구조를 서로 다른 두 재료로 만들었더니 둘 다 예상대로 붙었어요. 재료보다 끝의 크기와 모양이 중요하다는 뜻이에요.'
    ],
    why: '붙는 힘이 재료의 화학이 아니라 모양에서 나온다는 것을 보여, 여러 재료로 게코 접착을 만들 수 있는 길을 열었어요.' },

  { id: 'mussel-dopa', type: '논문',
    title: 'Polyphenolic substance of Mytilus edulis: novel adhesive containing L-dopa and hydroxyproline',
    titleKo: '홍합의 접착 물질: 도파가 들어 있는 새로운 접착제',
    author: 'J. Herbert Waite, Marvin L. Tanzer', when: '1981', level: 3,
    journal: 'Science 212권, 1038~1040쪽', doi: '10.1126/science.212.4498.1038',
    about: '홍합 족사 끝의 접착판에 도파가 많다는 것을 밝히고, 접착 단백질을 처음 뽑아낸 논문이에요.',
    findings: [
      '홍합 족사 끝의 접착판에 [[도파]]라는 아미노산이 많다는 것을 확인했어요.',
      '족사를 만드는 발 속 샘에서 단백질을 뽑아 정제했더니, 도파와 몇 가지 특별한 아미노산이 많이 들어 있었어요.',
      '이 단백질은 실험실에서도 끈적하게 달라붙어, 족사의 접착에 쓰인다고 보았어요.'
    ],
    why: '물속 접착의 비밀을 화학에서 찾기 시작한 출발점이에요. 그 뒤 수십 년 동안 홍합을 닮은 접착제 연구가 이어졌어요.' },

  { id: 'mussel-coating', type: '논문',
    title: 'Mussel-inspired surface chemistry for multifunctional coatings',
    titleKo: '홍합에서 배운 표면 화학: 여러 가지로 쓰이는 코팅',
    author: 'Haeshin Lee, Shara M. Dellatore, William M. Miller, Phillip B. Messersmith', when: '2007', level: 3,
    journal: 'Science 318권, 426~430쪽', doi: '10.1126/science.1147241',
    about: '도파민 용액에 담그기만 하면 거의 모든 재료에 얇은 막이 생긴다는 것을 보인 논문이에요.',
    findings: [
      '홍합 접착 단백질의 성분을 닮은 도파민을 물에 녹이고 물건을 담갔더니, 스스로 엉겨 붙어 얇은 막을 만들었어요.',
      '귀금속, 산화물, 플라스틱, 반도체, 세라믹 같은 거의 모든 재료 위에 막이 생겼어요.',
      '이 막 위에 다른 분자나 금속을 덧붙여 여러 기능을 가진 표면을 만들 수 있었어요.'
    ],
    why: '담그기라는 간단한 방법으로 어떤 표면이든 다룰 수 있게 해, 의료 기기부터 전지와 필터까지 수많은 연구에 쓰이게 되었어요.' },

  { id: 'strider-legs', type: '논문',
    title: 'Water-repellent legs of water striders',
    titleKo: '소금쟁이 다리는 왜 물에 젖지 않을까',
    author: 'Xuefeng Gao, Lei Jiang', when: '2004', level: 2,
    journal: 'Nature 432권, 36쪽', doi: '10.1038/432036a',
    about: '소금쟁이 다리가 물을 튕기는 비밀이 털과 홈이 겹친 구조에 있다는 것을 밝힌 짧은 논문이에요.',
    findings: [
      '전자현미경으로 보니 다리에 바늘 같은 털이 한 방향으로 빽빽하게 나 있고, 털마다 아주 가는 홈이 있었어요.',
      '다리는 물을 아주 강하게 튕겼어요. [[접촉각]]이 160도를 넘었어요.',
      '다리 하나가 몸무게의 약 15배를 버텼어요. 연구진은 물을 튕기는 힘이 기름 성분보다 털의 겹겹 구조에서 나온다고 설명했어요.'
    ],
    why: '물 위를 걷는 비밀이 구조에 있다는 것을 보여, 물에 젖지 않는 재료 연구에 큰 영향을 줬어요.' },

  { id: 'strider-propulsion', type: '논문',
    title: 'The hydrodynamics of water strider locomotion',
    titleKo: '소금쟁이는 어떻게 물을 밀고 나아갈까',
    author: 'David L. Hu, Brian Chan, John W. M. Bush', when: '2003', level: 3,
    journal: 'Nature 424권, 663~666쪽', doi: '10.1038/nature01793',
    about: '소금쟁이가 물결이 아니라 다리 뒤에 생기는 작은 소용돌이로 물을 밀어 나아간다는 것을 밝히고, 같은 원리의 로봇을 만든 논문이에요.' },

  { id: 'shark-skin', type: '논문',
    title: 'The hydrodynamic function of shark skin and two biomimetic applications',
    titleKo: '상어 피부의 물 흐름 기능과 두 가지 생체모방 실험',
    author: 'Johannes Oeffner, George V. Lauder', when: '2012', level: 3,
    journal: 'Journal of Experimental Biology 215권, 785~795쪽', doi: '10.1242/jeb.063040',
    about: '상어 피부와 상어 피부를 흉내 낸 재료를 로봇 지느러미에 붙여, 정말 빨라지는지 직접 잰 논문이에요.',
    findings: [
      '진짜 상어 피부, 홈 무늬 실리콘, 상어 피부를 본뜬 수영복 천을 로봇 지느러미에 붙여, 스스로 헤엄치는 속도를 비교했어요.',
      '휘어지는 상어 피부는 비늘을 갈아 낸 같은 피부보다 평균 12.3% 빨랐어요. 하지만 딱딱한 판에 붙이면 효과가 없었어요.',
      '홈 무늬 실리콘은 7.2% 빨랐고, 수영복 천은 꾸준한 차이가 없었어요. 상어 비늘은 저항을 줄일 뿐 아니라 앞으로 나아가는 힘도 키울 수 있다는 결과도 나왔어요.'
    ],
    why: '“상어 피부는 저항을 줄인다”는 오래된 믿음을 실제로 재 보고, 피부가 휘어지는 것이 중요하다는 새 실마리를 줬어요.' },

  { id: 'humpback-flipper', type: '논문',
    title: 'Leading-edge tubercles delay stall on humpback whale (Megaptera novaeangliae) flippers',
    titleKo: '앞쪽 가장자리의 혹은 혹등고래 지느러미의 실속을 늦춘다',
    author: 'D. S. Miklosovic, M. M. Murray, L. E. Howle, F. E. Fish', when: '2004', level: 2,
    journal: 'Physics of Fluids 16권, L39~L42쪽', doi: '10.1063/1.1688341',
    about: '혹등고래 지느러미 모형으로 풍동 실험을 해, 혹이 실속을 늦춘다는 것을 보인 논문이에요.',
    findings: [
      '혹등고래 지느러미를 단순하게 본뜬 모형 두 개를 만들었어요. 하나는 앞쪽 가장자리에 혹을 달고, 하나는 매끈하게 두었어요.',
      '[[풍동]]에서 모형을 점점 기울이며 힘을 쟀더니, 혹이 있는 모형은 약 40% 더 기울여도 [[실속]]하지 않았어요.',
      '혹이 있는 모형은 양력이 더 크고 저항은 더 작았어요.'
    ],
    why: '“날개 앞쪽은 매끈해야 한다”는 생각을 흔들고, 혹이 있는 날개를 풍력 발전기 시제품과 천장 선풍기로 이끌었어요.' },

  { id: 'honeycomb-proof', type: '논문',
    title: 'The Honeycomb Conjecture',
    titleKo: '벌집 추측: 육각형이 가장 짧은 벽으로 평면을 나눈다',
    author: 'Thomas C. Hales', when: '2001', level: 3,
    journal: 'Discrete & Computational Geometry 25권, 1~22쪽', doi: '10.1007/s004540010071',
    about: '평면을 같은 넓이의 칸으로 나눌 때 정육각형이 벽의 길이를 가장 짧게 만든다는 오래된 추측을 증명한 수학 논문이에요. 1999년에 먼저 공개되었어요.',
    findings: [
      '평면을 넓이가 같은 칸으로 나누는 모든 방법 가운데, 칸의 둘레를 합한 길이가 가장 짧은 것은 정육각형 칸이라는 것을 증명했어요.',
      '칸의 벽이 곧은 선이 아니라 휘어져도 된다고 해도 정육각형이 가장 좋았어요.',
      '고대 그리스의 수학자 파푸스도 꿀벌의 육각형을 이야기했을 만큼 오래된 질문이었어요.'
    ],
    why: '꿀벌의 집이 “가장 아끼는 모양”이라는 직관을 수학으로 확인했어요. 꿀벌이 계산을 하는 것은 아니에요. 오랜 세월 밀랍을 덜 쓰는 방식이 살아남은 결과로 볼 수 있어요.' },

  { id: 'bird-bone-density', type: '논문',
    title: 'Bone density and the lightweight skeletons of birds',
    titleKo: '뼈의 밀도와 새의 가벼운 뼈대',
    author: 'Elizabeth R. Dumont', when: '2010', level: 2,
    journal: 'Proceedings of the Royal Society B 277권, 2193~2198쪽', doi: '10.1098/rspb.2010.0117',
    about: '새의 뼈가 정말 가벼운 재료인지, 새와 쥐와 박쥐의 뼈 밀도를 재서 비교한 논문이에요.',
    findings: [
      '작은 새, 쥐 무리, 박쥐의 머리뼈, 위팔뼈, 넓적다리뼈의 무게와 부피를 재서 밀도를 계산했어요.',
      '세 뼈 모두 새가 가장 밀도가 높았고, 박쥐가 그 뒤를 바짝 따랐어요.',
      '밀도가 높은 뼈는 더 단단하고 강해요. 새의 뼈가 얇고 가냘퍼 보여도 몸무게에서 차지하는 비율이 땅 위의 포유류와 비슷한 까닭도 이것으로 설명했어요.'
    ],
    why: '“새의 뼈는 가볍다”는 흔한 설명을 바로잡았어요. 새의 비결은 가벼운 재료가 아니라, 단단한 재료를 아껴 쓰는 모양에 있어요.' },

  { id: 'termite-ventilation', type: '논문',
    title: 'Termite mounds harness diurnal temperature oscillations for ventilation',
    titleKo: '흰개미집은 하루의 온도 변화로 숨을 쉰다',
    author: 'Hunter King, Samuel Ocko, L. Mahadevan', when: '2015', level: 3,
    journal: 'PNAS 112권, 11589~11593쪽', doi: '10.1073/pnas.1423242112',
    about: '흰개미집 안의 공기 흐름을 직접 재서, 하루의 온도 변화가 집을 환기시킨다는 것을 보인 논문이에요.',
    findings: [
      '흰개미집 안의 공기 흐름과 온도를 직접 재서, 하루 동안 오르내리는 바깥 온도가 공기를 움직인다는 것을 보였어요.',
      '흐름의 방향은 낮과 밤에 바뀌었고, 이 흐름이 둥지의 이산화탄소를 밖으로 내보냈어요.',
      '연구진은 이런 구조가 힘을 들이지 않는 건물 환기의 모델이 될 수 있다고 했어요.'
    ],
    why: '“흰개미 에어컨”이라는 오래된 설명을 실제 측정으로 고쳐 썼어요. 생체모방의 바탕이 되는 생물학 지식도 계속 새로 쓰인다는 것을 보여 줘요.' },

  { id: 'silver-ant', type: '논문',
    title: 'Keeping cool: Enhanced optical reflection and radiative heat dissipation in Saharan silver ants',
    titleKo: '시원함 지키기: 사하라은개미의 빛 되비추기와 열 내보내기',
    author: 'Norman Nan Shi 외 5명', when: '2015', level: 3,
    journal: 'Science 349권, 298~301쪽', doi: '10.1126/science.aab3564',
    about: '사하라은개미의 삼각형 털이 햇빛을 되비추고 몸의 열을 내보낸다는 것을 밝힌 논문이에요.',
    findings: [
      '은개미의 털은 단면이 삼각형이었고, 이 모양 덕분에 눈에 보이는 빛과 가까운 [[적외선]]을 아주 잘 되비췄어요.',
      '같은 털이 몸의 열을 먼 적외선으로 내보내는 능력도 높여 줬어요.',
      '털이 있는 개미는 털을 없앤 개미보다 햇빛 아래에서 몸이 덜 뜨거워졌어요.'
    ],
    why: '털 하나의 모양이 빛을 되비추는 일과 열을 내보내는 일을 함께 한다는 것을 보여, 전기 없이 식는 재료 연구에 실마리를 줬어요.' },

  { id: 'beetle-paper', type: '논문',
    title: 'Water capture by a desert beetle',
    titleKo: '사막 딱정벌레의 물 모으기',
    author: 'Andrew R. Parker, Chris R. Lawrence', when: '2001', level: 2,
    journal: 'Nature 414권, 33~34쪽', doi: '10.1038/35102108',
    about: '나미브 사막 딱정벌레의 등에서 물이 잘 붙는 돌기와 물을 튕기는 바탕이 함께 안개를 모은다고 보고한 논문이에요.',
    findings: [
      '딱정벌레의 등에는 돌기가 흩어져 있고, 돌기 꼭대기는 왁스가 없어 물이 잘 붙고, 그 사이는 왁스로 덮여 물을 튕긴다고 보고했어요.',
      '안개 방울이 돌기 꼭대기에 모여 커지면 굴러 내려가 입으로 모인다고 설명했어요.',
      '이 원리를 텐트나 건물 덮개, 물을 모으는 장치에 쓸 수 있다고 제안했어요.'
    ],
    why: '물 모으기 표면 연구의 출발점이 된 논문이에요. 다만 뒤의 연구에서 이 설명의 일부를 다시 따져 보고 있어요.' },

  { id: 'beetle-fogbasking', type: '논문',
    title: 'Fog-basking behaviour and water collection efficiency in Namib Desert Darkling beetles',
    titleKo: '나미브 사막 거저리의 안개 쬐기 행동과 물 모으기 효율',
    author: 'Thomas Nørgaard, Marie Dacke', when: '2010', level: 2,
    journal: 'Frontiers in Zoology 7권, 23', doi: '10.1186/1742-9994-7-23',
    about: '등이 매끈한 거저리와 돌기가 있는 거저리를 비교해, 안개를 모으는 데 무엇이 중요한지 다시 따져 본 논문이에요.',
    findings: [
      '등이 매끈한 두 종과 돌기가 있는 두 종, 모두 네 종의 나미브 사막 거저리를 비교했어요.',
      '물구나무 자세로 안개를 쬐는 것은 등이 매끈한 한 종(Onymacris unguicularis)뿐이었어요.',
      '네 종 모두 등 표면은 물을 튕겼어요. 몸 크기를 고려하면 돌기가 있는 한 종과 물구나무를 서는 매끈한 종이 물을 잘 모았지만, 그 차이는 작았어요. 연구진은 등의 구조보다 안개 쬐기 행동이 더 중요하다고 결론 내렸어요.'
    ],
    why: '유명한 생체모방 이야기를 다시 확인한 연구예요. 자연에게 배울 때는 실제 생물이 어떻게 사는지 끝까지 관찰해야 한다는 것을 보여 줘요.' },

  { id: 'cactus-fog', type: '논문',
    title: 'A multi-structural and multi-functional integrated fog collection system in cactus',
    titleKo: '여러 구조가 함께 일하는 선인장의 안개 모으기',
    author: 'Jie Ju 외 5명', when: '2012', level: 3,
    journal: 'Nature Communications 3권, 1247', doi: '10.1038/ncomms2253',
    about: '토끼귀선인장의 원뿔 가시와 솜털이 함께 안개를 모은다는 것을 밝힌 논문이에요.',
    findings: [
      '토끼귀선인장의 줄기에 고르게 흩어진 원뿔 가시와 솜털 다발이 안개를 모은다는 것을 밝혔어요.',
      '가시 하나는 끝의 미늘, 가운데의 홈, 뿌리의 솜털 세 부분이 저마다 다른 일을 해요.',
      '원뿔 모양이 만드는 [[라플라스 압력]]의 차이와, 홈이 만드는 젖음의 차이가 물방울을 뿌리 쪽으로 옮겼어요.'
    ],
    why: '하나의 구조가 아니라 여러 구조가 함께 일하는 “시스템”으로 물을 모은다는 것을 보여, 안개 모으기 장치 설계에 실마리를 줬어요.' },

  { id: 'chameleon-photonic-crystals', type: '논문',
    title: 'Photonic crystals cause active colour change in chameleons',
    titleKo: '카멜레온은 피부 속 광결정으로 색을 바꾼다',
    author: 'Jérémie Teyssier, Suzanne V. Saenko, Dirk van der Marel, Michel C. Milinkovitch', when: '2015', level: 3,
    journal: 'Nature Communications 6권, 6368', doi: '10.1038/ncomms7368',
    about: '팬서카멜레온 수컷이 피부 속 [[구아닌]] 결정 사이의 간격을 바꿔 몸빛을 바꾼다는 것을, 생물학과 물리학의 방법을 함께 써서 보인 논문이에요.',
    findings: [
      '쉬는 피부와 흥분한 피부를 전자현미경으로 비교하니, 구아닌 결정의 크기는 같고 결정 사이 거리만 달랐어요. 쉴 때의 거리가 평균 30% 짧았어요.',
      '결정 사이를 좁히려고 흥분한 피부 조각을 점점 진한 소금물에 담그자, 색이 파란 쪽으로 옮겨 갔어요. 컴퓨터로 계산한 색 변화도 실제 관찰과 잘 맞았어요.',
      '그 아래의 두 번째 세포 층은 특히 [[적외선]]을 많이 반사했어요. 하얀 피부 조각 하나가 빛을 얼마나 되돌려 보내는지 재서 계산하니, 햇빛 에너지의 약 45%가 몸속으로 들어가지 않고 되돌아갔어요.'
    ],
    why: '색소만으로는 설명하기 어려웠던 ‘색깔 자체가 바뀌는’ 변화를 빛과 구조의 물리로 설명했어요. 몸이 밝아지거나 어두워지는 것은 여전히 색소로 설명해요. 늘리면 색이 바뀌는 필름은 그전에도 있었지만, 이 발견 뒤로 카멜레온의 방법을 본보기로 삼은 재료 연구들이 나왔어요.' },

  { id: 'chameleon-social-signal', type: '논문',
    title: 'Selection for Social Signalling Drives the Evolution of Chameleon Colour Change',
    titleKo: '카멜레온의 색 바꾸기는 신호를 보내려고 진화했다',
    author: 'Devi Stuart-Fox, Adnan Moussalli', when: '2008', level: 2,
    journal: 'PLoS Biology 6권, e25', doi: '10.1371/journal.pbio.0060025',
    about: '남아프리카의 드워프카멜레온 여러 종류를 비교해서, 몸빛을 크게 바꾸는 능력이 숨기보다 서로에게 신호를 보내려고 진화했을 가능성이 크다는 것을 보여 준 논문이에요.',
    findings: [
      '남아프리카에 사는 드워프카멜레온 21종류를 사는 곳에서 조사했어요. 당시 이름이 붙은 14종 모두와, 생김새와 유전자가 뚜렷이 다른 7개 무리예요. 나뭇가지 위에서 수컷끼리 맞붙게 하고, 힘을 뽐낼 때와 져서 물러설 때의 몸빛을 빛을 재는 기계로 쟀어요.',
      '색을 크게 바꾸는 종류일수록, 다툴 때 보이는 색이 주변 식물이나 바로 옆 몸 부위와 더 뚜렷하게 대비되었어요. 이 대비는 카멜레온의 눈에 어떻게 보일지 계산해서 비교했어요.',
      '사는 곳의 배경이 다양할수록 색을 더 많이 바꾼다는 증거, 곧 숨으려고 색 바꾸는 능력이 생겼다는 증거는 찾지 못했어요. 천적인 새의 눈으로 계산해도 같았어요.'
    ],
    why: '“카멜레온은 숨으려고 색을 바꾼다”는 널리 퍼진 생각을 실험과 비교로 다시 따져 봤어요. 숨는 데 쓰지 않는다는 뜻은 아니고, 색을 크게 바꾸는 능력이 생긴 까닭이 주로 신호에 있다는 뜻이에요. 생물의 능력이 무엇을 위해 생겼는지 바로 알아야 제대로 본받을 수 있어요.' },

  { id: 'chameleon-background-match', type: '논문',
    title: 'Flap-necked chameleons change colour to match their background',
    titleKo: '플랩넥카멜레온은 바탕에 맞춰 몸빛을 바꾼다',
    author: 'Tom Major 외 5명', when: '2025', level: 2,
    journal: 'Biology Letters 21권, 20250134', doi: '10.1098/rsbl.2025.0134',
    about: '카멜레온이 정말 바탕색에 맞춰 몸빛을 바꾸는지, 색과 무늬가 다른 바탕 위에 올려놓고 시간에 따라 재 본 논문이에요.',
    findings: [
      '아프리카의 플랩넥카멜레온을 여러 색과 무늬로 꾸민 상자 속 막대 위에 올려놓고, 몇 분 간격으로 사진을 찍어 몸빛을 쟀어요. 천적인 새의 눈에 어떻게 보일지도 계산했어요.',
      '검은 바탕에서는 몸이 어두워졌어요. 새의 눈으로 잰 밝기가 평균 약 23% 줄었어요. 노란 바탕과 주황 바탕에서는 몸빛이 바탕과 점점 비슷해졌고, 노란 바탕에서 가장 빨랐어요.',
      '검정과 하양, 노랑과 연두가 섞인 무늬 바탕에서는 무늬를 따라 하지 않았어요. 원래 몸빛과 비슷한 연두나 청록 바탕에서는 몸빛이 크게 바뀌지 않았어요.'
    ],
    why: '카멜레온이 숨으려고도 몸빛을 바꾼다는 것을 조건을 맞춘 실험으로 보였어요. 다만 뚜렷하게 나타난 것은 검은 바탕에서 어두워지기와 노랑·주황 바탕에 가까워지기 정도였어요. 21분 동안 무늬는 따라 하지 않았어요. 연구진은 무늬를 바꾸는 데 더 오래 걸리거나, 실험에 쓴 무늬가 그런 반응을 끌어내지 못했을 수도 있다고 봤어요. 그래도 “무엇이든 똑같이 따라 하는 카멜레온”이라는 이미지와는 거리가 멀다는 것을 보여 줬어요.' },

  { id: 'elephant-trunk-strategies', type: '논문',
    title: 'Elephants evolved strategies reducing the biomechanical complexity of their trunk',
    titleKo: '코끼리는 복잡한 코를 단순한 방법으로 움직인다',
    author: 'Paule Dagenais, Sean Hensman, Valérie Haechler, Michel C. Milinkovitch', when: '2021', level: 3,
    journal: 'Current Biology 31권, 4727~4737쪽', doi: '10.1016/j.cub.2021.08.029',
    about: '남아프리카공화국에 사는 수컷 아프리카코끼리 두 마리가 모양, 크기, 무게가 다른 물건을 집어 옮기는 모습을 동작 추적 장치로 기록하고, 아프리카코끼리와 아시아코끼리 코의 근육을 의료 영상과 얇게 썬 단면으로 살핀 논문이에요.',
    findings: [
      '두 코끼리가 물건을 집어 든 550번의 모습을 17가지 기본 동작으로 나눠 살펴봤어요. 물건이 작으면 코끝으로 집고, 30 cm쯤으로 크면 코를 감아 쥐는 쪽으로 바뀌었어요.',
      '바닥에 놓인 납작한 원판(지름 30 cm)은 코끝으로 집는 대신 숨을 들이마셔 코끝에 빨아 붙여 들었어요. 사고로 코끝 손가락을 잃은 코끼리는 빨아 붙이기도, 코끝으로 집기도 못 해서 아주 작은 물건까지 코를 감아 쥐었어요.',
      '옆에 있는 물건 쪽으로 코를 뻗을 때는 코를 단단한 토막 몇 개로 만들고, 그 사이를 팔꿈치와 손목처럼 꺾었어요. 이렇게 꺾이는 곳을 [[가짜 관절]]이라고 해요.'
    ],
    why: '끝없이 자유롭게 움직일 수 있을 것 같은 코도, 실제로는 몇 가지 기본 동작을 골라 조합한다는 것을 보여 줬어요. 유럽연합의 프로보시스 사업에서 나온 연구로, 관절 없는 부드러운 로봇 팔을 어떻게 움직일지 실마리를 줘요. 다만 코끼리 두 마리만 관찰한 결과예요.' },

  { id: 'elephant-trunk-grip', type: '논문',
    title: 'Elephant trunks use an adaptable prehensile grip',
    titleKo: '코끼리 코는 무게에 맞춰 쥐는 법을 바꾼다',
    author: 'Andrew K. Schulz 외 7명', when: '2023', level: 2,
    journal: 'Bioinspiration & Biomimetics 18권, 026008', doi: '10.1088/1748-3190/acb477',
    about: '미국 애틀랜타 동물원의 아프리카코끼리 한 마리에게 무게가 다른 역기를 코로만 들게 한 논문이에요. 코의 모양과 주름은 스미스소니언 박물관에 얼려 둔 다른 코끼리의 코로 쟀어요.',
    findings: [
      '20~60 kg 역기를 들 때, 무거울수록 코를 더 많이 감았어요. 60 kg은 한 바퀴 넘게 감아서 들었어요. 연구진은 많이 감는 것이 역기가 미끄러지지 않게 붙잡는 데 도움이 될 것으로 봤어요.',
      '무거울수록 코를 더 똑바로 세우고 더 살살 들었어요. 영상으로 잰 코의 기울기와 역기가 빨라지는 정도로 계산해 보니, 역기 무게가 세 배가 되어도 코가 당기는 힘은 20%쯤만 늘었어요.',
      '계산해 보니, 코를 많이 감을수록 주름 덕분에 역기에 닿는 넓이가 늘어났어요.'
    ],
    why: '코끼리가 힘만 세게 쓰는 것이 아니라, 쥐는 방법을 바꿔 무게에 대처한다는 것을 영상으로 재고 계산해서 보여 줬어요. 다만 코끼리 한 마리를, 역기가 위아래로만 움직이는 장치로 실험했어요. 연구진은 이 장치 때문에 코끼리가 힘을 다 쓰지 못했을 것으로 봤어요. 주름진 표면으로 더 잘 쥐는 부드러운 로봇 손에 실마리를 줘요.' },

  { id: 'ibis-inwake-energy', type: '논문',
    title: 'Small energy benefits of in-wake flying in long-duration migratory flights',
    titleKo: '긴 이동 비행에서 앞 새를 따라 날아 얻는 이득은 작다',
    author: 'Elisa Perinot 외 7명', when: '2024', level: 3,
    journal: 'Proceedings of the Royal Society B 291권, 20241173', doi: '10.1098/rspb.2024.1173',
    about: '사람이 모는 초경량 비행기를 따라 독일에서 이탈리아까지 약 720 km를 이동한 어린 붉은볼따오기 무리에, 정밀 GPS와 몸의 움직임, 심장 박동을 재는 기록계를 달았어요. 앞 새를 따라 날 때 드는 힘이 얼마나 줄어드는지를 몸의 움직임, 심장 박동, 날갯짓 수로 어림한 논문이에요.',
    findings: [
      '정밀 GPS로 무리 속 새들의 자리를 cm 단위로 재 보니, 뒤따르는 새는 앞 새의 바로 뒤를 피해 비스듬히 뒤쪽에 자주 자리 잡았어요.',
      '앞 새의 공기를 타는 동안에는 날갯짓을 쉬고 미끄러지듯 나는 때가 늘어, 1분에 날갯짓을 최대 5.4번 건너뛰었어요.',
      '심장 박동은 잰 5마리 가운데 2마리에서만 뚜렷이 줄었고, 그것도 많아야 4.2%였어요. 연구진은 실제 긴 이동에서 얻는 이득이 기대보다 작다고 보았어요.'
    ],
    why: '“V자로 날면 힘이 크게 준다”는 오랜 믿음을, 실제로 이동하는 새 무리에서 심장 박동과 몸의 움직임으로 따져 본 드문 연구예요. 효과는 있지만 작다는 정직한 결과는, 자연에서 배울 때 숫자를 꼼꼼히 확인해야 한다는 것을 보여 줘요.' },

  { id: 'flapping-wake-model', type: '논문',
    title: 'A minimal wake–vortex model explains formation flight of flapping birds',
    titleKo: '간단한 소용돌이 모형으로 날갯짓하는 새의 V자 비행을 설명하다',
    author: 'Olivia Pomerenk, Kenneth S. Breuer', when: '2026', level: 3,
    journal: 'PNAS 123권, e2606668123', doi: '10.1073/pnas.2606668123',
    about: '날갯짓하는 새 두 마리가 앞뒤로 날 때, 앞 새가 남긴 소용돌이가 뒤 새에게 주는 힘을 간단한 모형으로 계산한 논문이에요. 뒤 새가 가장 힘을 덜 쓰는 자리와 날갯짓 방법을 찾았어요.',
    findings: [
      '붉은볼따오기 크기로 계산한 가장 좋은 자리는, 옆으로 떨어진 거리(약 0.9 m)가 실제 새들에게서 잰 값과 거의 같았어요. 앞뒤 거리는 실제(약 1.2 m)보다 길게(약 1.8 m) 나왔어요. 연구진은 실제 새들의 앞뒤 거리가 워낙 들쭉날쭉해서, 이 정도면 꽤 가깝다고 보았어요.',
      '가장 좋은 자리의 뒤 새는 앞 새보다 반 박자 늦게 날개를 쳤어요. 다시 말해 앞 새가 날개를 내릴 때 뒤 새는 날개를 올렸어요. 이렇게 날면 날갯짓 폭을 약 28% 줄여도 되고, 날아가는 데 드는 힘이 11% 줄었어요.',
      '아낀 힘의 대부분은 몸을 띄우는 데서보다, 날개를 크게 휘저을 때 날개에 걸리는 공기 저항을 이기는 데 드는 힘에서 나왔어요.'
    ],
    why: '“앞 새의 올라가는 공기를 탄다”는 설명에서 한 걸음 더 들어가, 뒤 새가 날갯짓을 어떻게 바꿔 힘을 아끼는지 보여 줬어요. 연구진은 대학 보도자료에서 이 방법이 여러 대의 드론을 함께 날리는 데도 도움이 될 수 있다고 했어요.' },

  { id: 'kangaroo-hopping-cost', type: '논문',
    title: 'Energetic Cost of Locomotion in Kangaroos',
    titleKo: '캥거루가 움직이는 데 드는 에너지',
    author: 'Terence J. Dawson, C. Richard Taylor', when: '1973', level: 2,
    journal: 'Nature 246권, 313~314쪽', doi: '10.1038/246313a0',
    about: '붉은캥거루를 러닝머신에서 뛰게 하며 마스크로 산소 소비를 재고, 같은 몸무게의 네발 동물이 달릴 때 쓸 것으로 계산한 에너지와 비교한 논문이에요.',
    findings: [
      '암컷 붉은캥거루 두 마리(18 kg, 28 kg)는 시속 6~7 km보다 느릴 때 꼬리를 짚고 걸었고, 그보다 빠르면 깡충 뛰었어요. 꼬리를 짚고 걷기는 에너지가 많이 들었어요.',
      '작은 캥거루는 시속 7 km에서 22 km까지 빨라져도 산소 소비가 늘지 않고 오히려 조금 줄었어요. 1분에 뛰는 횟수는 거의 같았고, 한 번에 뛰는 거리가 늘었어요.',
      '시속 18 km보다 느리면 같은 몸무게의 네발 동물이 달릴 때(계산한 값)보다 에너지가 더 들었고, 더 빠르면 덜 드는 것으로 보였어요. 연구진은 그 까닭이 아마 뒷다리와 꼬리의 힘줄, 특히 아주 굵은 아킬레스건에 담기는 [[탄성 에너지]]일 거라고 보았어요.'
    ],
    why: '빨리 뛰어도 에너지를 더 쓰지 않는 캥거루의 특징을 실험으로 보여 주어, 힘줄을 용수철로 보는 여러 연구로 이어졌어요. 다만 캥거루 두 마리로 한 실험이어서, 그 뒤 다른 연구들이 왈라비와 붉은캥거루로 다시 확인했어요.' },

  { id: 'kangaroo-energetics', type: '논문',
    title: 'Energetics and biomechanics of locomotion by red kangaroos (Macropus rufus)',
    titleKo: '붉은캥거루가 움직일 때 드는 에너지와 몸의 움직임',
    author: 'Rodger Kram, Terence J. Dawson', when: '1998', level: 3,
    journal: 'Comparative Biochemistry and Physiology B 120권, 41~49쪽', doi: '10.1016/S0305-0491(98)00022-4',
    about: '붉은캥거루를 평지와 오르막에서 뛰게 하며 산소 소비를 재고 뛰는 모습을 분석해서, 빨리 뛰어도 에너지가 거의 늘지 않는 까닭을 따져 본 논문이에요.',
    findings: [
      '붉은캥거루가 평지에서 더 빨리 뛰어도 1분에 쓰는 산소의 양은 거의 같았어요. 그래서 같은 거리를 가는 데 드는 에너지는 빨리 뛸수록 줄었어요.',
      '오르막을 뛰게 하자 평지보다 에너지가 훨씬 많이 들었어요. 이것으로 계산한 근육의 효율은 약 30%로 보통 수준이었어요. 근육이 특별히 효율적이어서 에너지를 아끼는 것은 아니라는 결과예요.',
      '빨리 뛰어도 발목의 [[지렛대 비율]]은 그대로였어요. 그래서 연구진은 캥거루가 어느 속도에서나 같은 크기의 근육 힘을, 더 빨리 낼 뿐이라고 보았어요.'
    ],
    why: '‘캥거루는 근육이 특별해서 힘을 아낀다’는 다른 설명을 오르막 실험으로 따져 보았어요. 근육의 효율이 보통이었으니, 다리 힘줄이 용수철 노릇을 한다는 설명이 더 그럴듯해졌어요. 또 붉은캥거루가 평소에 힘줄에 무리가 덜 가는 비교적 느린 속도를 즐겨 쓴다는 점도 짚었어요. 빨리 뛰어도 근육이 내는 힘이 같았다는 결과는, 빨리 뛸수록 힘줄이 더 세게 당겨진다고 계산한 2025년 연구와 엇갈려요. 다만 두 연구가 살핀 속도가 서로 달라서, 정말 어긋나는지는 아직 풀리지 않은 물음이에요.' },

  { id: 'kangaroo-posture', type: '논문',
    title: 'Postural adaptations may contribute to the unique locomotor energetics seen in hopping kangaroos',
    titleKo: '자세 변화가 캥거루 뛰기의 남다른 에너지 절약을 도울 수 있다',
    author: 'Lauren Thornton 외 7명', when: '2025', level: 3,
    journal: 'eLife 13권, RP96437', doi: '10.7554/eLife.96437',
    about: '동물원 캥거루가 뛰는 모습을 3차원으로 찍고 발이 땅을 누르는 힘을 재서, 컴퓨터 속 근육·뼈 모형으로 다리 힘줄이 받는 힘을 계산한 논문이에요.',
    findings: [
      '호주의 한 동물원에서 캥거루 16마리(동부회색캥거루 11마리, 어린 붉은캥거루 2마리, 종을 가리지 못한 3마리, 13.7~26.6 kg)가 초속 약 2~4.5 m(시속 약 7~16 km)로 뛰는 모습을 분석했어요.',
      '빨리 뛸수록 발이 땅을 누르는 힘이 커지고 발목도 더 깊이 굽혀져, 힘줄이 받는 힘이 커졌어요. 연구진은 느리게 뛸 때와 빠르게 뛸 때의 자세 차이만으로도 힘줄이 받는 힘이 20% 가까이 커질 수 있다고 계산했어요. 다만 속도에 따라 발목의 [[지렛대 비율]]이 달라지는 것은 통계로 뚜렷하게 확인되지 않았어요.',
      '내려앉을 때 발목이 받아 둔 에너지와 뛰어오를 때 내놓은 에너지가 함께 늘어서, 둘의 차이는 속도가 달라도 비슷했어요. 연구진은 늘어난 몫을 근육이 아니라 힘줄이 맡았을 것으로 해석했어요. 다만 이 연구는 쓰는 에너지(산소)를 직접 재지는 않았어요.'
    ],
    why: '“캥거루는 왜 빨리 뛰어도 힘이 더 들지 않을까?”라는 50년 넘은 물음에 ‘자세’라는 새 실마리를 보탰어요. 연구진은 이런 자세가 큰 캥거루의 힘줄을 끊어질 한계에 더 가깝게 만들 수 있다는 점도 짚었어요. 느린 속도만 살폈기 때문에, 더 빨리 뛸 때도 그런지는 더 연구해야 해요.' },

  { id: 'owl-feather-morphometry', type: '논문',
    title: 'Morphometric characterisation of wing feathers of the barn owl Tyto alba pratincola and the pigeon Columba livia',
    titleKo: '원숭이올빼미와 비둘기의 날개깃을 재어 비교하다',
    author: 'Thomas Bachmann 외 5명', when: '2007', level: 2,
    journal: 'Frontiers in Zoology 4권, 23', doi: '10.1186/1742-9994-4-23',
    about: '몸무게가 비슷한 원숭이올빼미와 비둘기의 날개깃을 모아, 크기부터 [[주사전자현미경]]으로 본 아주 작은 구조까지 재서 비교한 논문이에요.',
    findings: [
      '몸무게는 비슷했지만 올빼미의 깃털이 더 컸어요. 가장 바깥쪽 날개깃의 길이는 올빼미가 평균 24.5 cm, 비둘기가 19.3 cm였어요.',
      '올빼미의 가장 바깥쪽 날개깃 앞 가장자리에는 길이 약 1.8 mm의 톱니가 1 cm에 18개쯤 늘어서 있었어요. 비둘기 날개에서는 톱니를 찾을 수 없었어요.',
      '가장 바깥쪽 날개깃에서 가운데 줄기 뒤쪽의 넓은 부분을 재 보니, 깃털 윗면의 가는 털은 올빼미가 비둘기보다 9배쯤 길었어요(평균 약 1.3 mm와 0.14 mm). 이 털은 다른 깃털에 덮이는 곳에서 더 길었어요. 갈고리 없이 풀린 술은 올빼미의 거의 모든 날개깃과 덮깃(날개깃의 뿌리 쪽을 덮는 작은 깃털) 가장자리에 있었어요.'
    ],
    why: '올빼미 날개의 특징을 ‘부드럽다’, ‘조용하다’ 같은 느낌이 아니라 잴 수 있는 숫자로 보여 줬어요. 연구진은 이 숫자들이 소리를 줄이는 날개를 설계하는 본보기가 될 수 있다고 했어요.' },

  { id: 'owl-silent-flight-evolution', type: '논문',
    title: 'Evolution and Ecology of Silent Flight in Owls and Other Flying Vertebrates',
    titleKo: '올빼미와 하늘을 나는 다른 척추동물의 조용한 비행, 그 진화와 생태',
    author: 'Christopher J. Clark, Krista LePiane, Lori Liu', when: '2020', level: 3,
    journal: 'Integrative Organismal Biology 2권, obaa001', doi: '10.1093/iob/obaa001',
    about: '올빼미가 왜, 어떻게 조용히 나는지에 대해 널리 퍼진 생각들을, 여러 연구를 모아 하나씩 다시 따져 본 논문이에요.',
    findings: [
      '올빼미가 조용히 나는 까닭이 먹잇감에게 몰래 다가가기 위해서인지, 자기 귀가 날개 소리에 가리지 않게 하려는 것인지는 아직 결론이 나지 않았어요. 지금까지의 증거는 뒤쪽 설명에 조금 더 기운다고 정리했어요.',
      '깃털 가장자리의 술과 윗면의 벨벳 털이 공기 흐름 소리를 줄인다는 증거는 부족하다고 봤어요. 이 술과 털은 바람을 직접 맞는 곳보다 깃털끼리 겹쳐 비벼지는 곳에서 더 잘 발달해 있어서, 스치는 소리를 줄인다는 설명에 더 힘을 실었어요.',
      '물고기를 잡는 일부 올빼미는 이런 특징이 없고, 날갯짓 소리에 사람이 듣지 못하는 아주 높은 소리(초음파)가 섞여 있었어요. 또 올빼미가 아닌 쏙독새 무리의 일부와 개구리매 무리에도 벨벳 털이 있어요.'
    ],
    why: '‘올빼미 날개는 조용한 날개’라는 공식을 그대로 믿지 말고, 무엇이 실제로 소리를 줄이는지 다시 물어야 한다는 것을 보여 줘요. 저자들은 올빼미가 특별히 조용하다기보다 다른 새의 날갯짓이 시끄러운 것일 수도 있고, 올빼미가 조용한 비행의 가장 좋은 본보기가 아닐 수도 있다고 했어요.' },

  { id: 'bat-loud-calls', type: '논문',
    title: 'Echolocating Bats Cry Out Loud to Detect Their Prey',
    titleKo: '박쥐는 먹이를 찾으려고 크게 외친다',
    author: 'Annemarie Surlykke, Elisabeth K. V. Kalko', when: '2008', level: 2,
    journal: 'PLoS ONE 3권 4호, e2036', doi: '10.1371/journal.pone.0002036',
    about: '파나마의 자연 속에서 날아다니는 박쥐 11종의 소리 크기를 직접 재서, 박쥐가 얼마나 큰 소리로 먹이를 찾는지 밝힌 논문이에요.',
    findings: [
      '마이크 3개를 1 m 간격으로 세우고 사진도 함께 찍어서, 날아가는 박쥐의 위치와 소리 크기를 쟀어요. 그리고 입 앞 10 cm에서의 크기로 바꿔 계산했어요.',
      '11종 모두 먹이를 찾을 때 큰 소리를 냈어요. 대부분 122~134 dB이었고, 녹음이 적었던 몇 종은 이보다 작게 재졌는데 연구진은 실제로는 더 클 수 있다고 했어요. 물 위에서 사냥하는 불도그박쥐 2종은 평균 약 137 dB, 가장 클 때는 140 dB을 넘었지만, 물에 반사된 소리 때문에 조금 크게 재졌을 수 있다고 연구진이 밝혔어요. 견주어 보면, 시끄러운 록 공연이 115~120 dB쯤이에요.',
      '종마다 소리 세기는 10배 넘게 달랐지만, 계산해 보니 벌레를 알아챌 수 있는 거리는 2~3배 차이에 그쳤어요. 가장 크게 외친 박쥐는 공기 속에서 빨리 약해지는 높은 소리를 썼어요.'
    ],
    why: '박쥐의 초음파는 사람에게 들리지 않을 뿐, 아주 센 소리라는 것을 실제 자연에서 재서 보여 줬어요. 또 높은 소리를 쓰는 박쥐일수록 더 크게 외쳐서, 빨리 약해지는 높은 소리의 약점을 메우는 것 같다는 실마리를 줬어요.' },

  { id: 'bat-loud-cost', type: '논문',
    title: 'Echolocation at high intensity imposes metabolic costs on flying bats',
    titleKo: '아주 큰 소리로 하는 반향정위는 날고 있는 박쥐에게 힘이 든다',
    author: 'Shannon E. Currie, Arjan Boonman, Sara Troxell, Yossi Yovel, Christian C. Voigt', when: '2020', level: 3,
    journal: 'Nature Ecology & Evolution 4권 9호, 1174~1177쪽', doi: '10.1038/s41559-020-1249-8',
    about: '작은 박쥐를 바람이 부는 실험 통로(풍동)에서 날게 하면서, 소리를 크게 낼 때 몸이 힘을 얼마나 더 쓰는지 잰 논문이에요.',
    findings: [
      '유럽에 사는 몸무게 약 7 g의 작은 박쥐를 풍동에서 날게 했어요. 스피커로 시끄러운 소리를 틀어 박쥐가 더 크게 외치게 하고, 내쉬는 숨을 분석해 몸이 쓰는 힘을 쟀어요.',
      '시끄러운 소리 속에서 박쥐 소리는 평균 113 dB에서 128 dB로 커졌고, 몸이 쓰는 힘은 약 0.12 W(와트) 늘었어요. 이 연구를 발표한 독일 연구소는, 하룻밤 사냥하는 동안 계속 이렇게 크게 외치려면 벌레를 약 0.5 g 더 먹어야 한다고 어림했어요. 박쥐 몸무게의 약 14분의 1이에요.',
      '연구진은 작은 박쥐가 입 앞 10 cm에서 130 dB이 넘는 소리를 내려면 힘이 지나치게 많이 들어서, 낼 수 있는 소리 크기에 한계가 생긴다고 보았어요.'
    ],
    why: '날면서 내는 박쥐 소리는 힘이 거의 들지 않는다는 오래된 생각이, 작은 소리일 때만 맞는다는 것을 보여 줬어요. 자연의 해법에도 대가와 한계가 있다는 것을 알려 줘요.' },

  { id: 'bat-vision-echolocation', type: '논문',
    title: 'It\'s not black or white—on the range of vision and echolocation in echolocating bats',
    titleKo: '흑백으로 나눌 수 없다: 박쥐의 눈과 반향정위가 닿는 거리',
    author: 'Arjan Boonman, Yinon Bar-On, Noam Cvikel, Yossi Yovel', when: '2013', level: 3,
    journal: 'Frontiers in Physiology 4권, 248', doi: '10.3389/fphys.2013.00248',
    about: '이스라엘에 사는 박쥐 두 종이 눈과 메아리로 각각 얼마나 멀리까지 알아챌 수 있는지 계산해 비교한 논문이에요.',
    findings: [
      '해 질 녘처럼 어스름한 빛에서도 작은 벌레를 찾는 데는 메아리가 눈보다 나았어요. 모기만 한 벌레는 메아리로 약 2~5.5 m, 눈으로는 약 0.5~1.5 m 앞에서야 알아챌 것으로 계산됐어요. 연구진은 눈의 능력을 일부러 넉넉하게 잡고 계산했는데도 이런 결과가 나왔어요.',
      '숲 가장자리 같은 큰 풍경은 메아리로 약 50 m(다른 연구에서는 90 m)까지 알아챌 수 있다고 알려져 있어요. 연구진은 눈으로는 이보다 훨씬 먼 곳까지 볼 수 있다고 계산했어요.',
      '연구진은 박쥐가 두 감각으로 얻은 정보를 늘 함께 쓸 것이라고 보았어요.'
    ],
    why: '‘박쥐는 앞을 못 보고 소리로만 본다’는 생각을 바로잡아요. 박쥐가 가까운 것은 귀로, 먼 것은 눈으로 살피며 여러 감각을 함께 쓸 수 있다는 것을 보여 줘요.' },

  { id: 'bat-sonar-foliage', type: '논문',
    title: 'Detection of passageways in natural foliage using biomimetic sonar',
    titleKo: '박쥐를 본뜬 소나로 수풀 속 지나갈 틈 찾기',
    author: 'Ruihao Wang, Yimeng Liu, Rolf Müller', when: '2022', level: 3,
    journal: 'Bioinspiration & Biomimetics 17권 5호, 056009', doi: '10.1088/1748-3190/ac7aff',
    about: '박쥐를 본뜬 소나로 실제 수풀의 메아리를 모아, 메아리만 듣고도 지나갈 틈을 찾을 수 있는지 시험한 논문이에요.',
    findings: [
      '박쥐를 본뜬 소나와 카메라를 함께 써서, 좁은 틈이 있는 수풀 10곳에서 메아리 약 13만 개를 모았어요. 사진을 보고 붙인 이름표로 인공지능을 가르쳤어요.',
      '인공지능은 메아리만 듣고 ‘지나갈 틈’과 ‘나뭇잎’을 약 97%(96.64%)의 정확도로 구별했어요.',
      '인공지능은 메아리가 처음 커지기 시작하는 부분을 가장 많이 참고했어요. 메아리가 미리 정해 둔 몇 가지 크기를 넘는 순간만 적어 두는 간단한 방법으로도 약 92%를 맞혔어요.'
    ],
    why: '박쥐의 소나는 카메라나 레이저 센서보다 훨씬 적은 정보로 일하는데도, 박쥐는 빽빽한 수풀에서 좁은 틈을 잘 찾아요. 이 논문은 실제 수풀의 메아리로 그 가능성을 보여 줘서, 적은 정보로 움직이는 단순한 로봇 감각을 만드는 실마리가 돼요.' },

  { id: 'dog-sniffing-detector', type: '논문',
    title: 'Biomimetic Sniffing Improves the Detection Performance of a 3D Printed Nose of a Dog and a Commercial Trace Vapor Detector',
    titleKo: '개처럼 킁킁대면 냄새를 더 잘 잡는다: 3D 프린터로 만든 개 코와 폭발물 탐지기',
    author: 'Matthew E. Staymates 외 8명', when: '2016', level: 2,
    journal: 'Scientific Reports 6권, 36876', doi: '10.1038/srep36876',
    about: '3D 프린터로 개 코의 겉모양을 본떠 킁킁거릴 때의 공기 흐름을 눈으로 보고, 그 원리를 이미 팔리고 있는 폭발물 탐지기에 옮겨 시험한 논문이에요.',
    findings: [
      '안개와 특수 촬영으로 공기 흐름을 보니, 내쉰 숨이 콧구멍에서 옆과 아래로 뿜어지며 코 앞쪽 공기를 콧구멍 쪽으로 끌어왔어요.',
      '3D 프린터로 만든 개 코를 1초에 5번 킁킁거리게 하자, 같은 양의 공기를 들이쉬었을 때 잡힌 냄새가 계속 빨아들이기만 할 때보다 10 cm에서 약 4배, 20 cm에서 약 18배 많았어요.',
      '이미 팔리고 있는 휴대용 폭발물 탐지기에 옆 구멍으로 바람을 뿜는 입구를 달아 킁킁거리게 하자, 폭발물 냄새 신호가 최대 16배 커졌어요. 다만 탐지기 바로 아래 냄새는 조금 약하게 잡혔어요.'
    ],
    why: '개 코를 통째로 베끼지 않고 내쉬는 바람의 방향과 리듬만 빌려도 기계의 냄새 맡기가 좋아질 수 있음을 숫자로 보여 줬어요. 겉모양을 그대로 따라 하지 않고 그 밑의 원리만 옮겨도 효과를 볼 수 있다는 좋은 예예요.' },

  { id: 'canine-nasal-airflow', type: '논문',
    title: 'The fluid dynamics of canine olfaction: unique nasal airflow patterns as an explanation of macrosmia',
    titleKo: '콧속 공기 흐름으로 개의 뛰어난 후각을 설명하다',
    author: 'Brent A. Craven, Eric G. Paterson, Gary S. Settles', when: '2010', level: 3,
    journal: 'Journal of the Royal Society Interface 7권, 933~943쪽', doi: '10.1098/rsif.2009.0490',
    about: '몸집이 다른 개 7마리의 킁킁거림을 직접 재고, [[MRI]]로 찍은 개 한 마리의 콧속을 컴퓨터 모형으로 만들어 공기 흐름을 계산한 논문이에요.',
    findings: [
      '몸무게 6.8~52.9 kg인 개 7마리의 킁킁거림을 재 보니, 모두 1초에 4~7번 킁킁거렸어요. 이 빠르기는 몸집과 상관없이 비슷했지만, 한 번에 들이쉬는 공기의 양은 몸무게가 2배인 개가 거의 2배였어요.',
      '콧속 모형으로 계산해 보니 두 콧구멍이 서로 다른 곳의 공기를 따로 들이마셨어요. 연구진은 개가 이 차이로 냄새가 오는 쪽을 찾을 수 있다고 보았어요.',
      '킁킁거릴 때 콧속에서는 냄새 맡는 곳으로 공기를 잘 보내는 독특한 흐름이 생겼고, 사람 코의 흐름과는 크게 달랐어요. 연구진은 개의 뛰어난 후각이 이런 공기 흐름에 크게 기댈 수 있다고 제안했어요.'
    ],
    why: '개가 냄새를 잘 맡는 까닭을 냄새 세포 수나 [[후각 수용체]] 종류뿐 아니라, 냄새를 실어 나르는 콧속 공기 길에서 찾았어요. NIST의 3D 프린팅 개 코도 이 연구팀의 콧속 모형을 바탕으로 만들었어요.' },

  { id: 'dog-odor-threshold', type: '논문',
    title: 'Canine Olfactory Thresholds to Amyl Acetate in a Biomedical Detection Scenario',
    titleKo: '병 냄새를 찾는 탐지견처럼 훈련한 개는 얼마나 옅은 냄새까지 맡을까',
    author: 'Astrid R. Concha 외 6명', when: '2019', level: 2,
    journal: 'Frontiers in Veterinary Science 5권, 345', doi: '10.3389/fvets.2018.00345',
    about: '개 10마리를 똑같은 방법으로 30주 동안 훈련한 뒤, 바나나 비슷한 냄새가 나는 물질을 기름에 얼마나 묽게 섞어도 찾아내는지 잰 논문이에요.',
    findings: [
      '개들은 빙 둘러 놓인 통 8개 가운데 냄새 물질이 든 통 하나를 찾아 그 앞에 앉도록 배웠어요. 시험할 때는 개를 다루는 사람도 어느 통에 얼마나 묽은 냄새가 들었는지 몰랐어요.',
      '개마다 알아챈 가장 옅은 냄새는 기름에 4,000만 배로 묽힌 것부터 15억 배로 묽힌 것까지, 30배 넘게 달랐어요. 연구진은 이 차이가 꼭 냄새 맡는 능력의 차이는 아니고, 헷갈릴 때 ‘앉을지 말지’ 정하는 버릇이 개마다 달라서 생겼을 수도 있다고 덧붙였어요.',
      '논문 첫머리 요약에 적힌 숫자로는 이 차이가 1만 배가 넘는 것처럼 보여요. 하지만 그 숫자는 본문의 묽힌 비율과 맞지 않아서, 이 사이트는 본문의 숫자를 따랐어요.'
    ],
    why: '똑같이 훈련한 개들끼리도 결과가 크게 달라서, ‘개는 사람보다 몇 배’ 같은 숫자 하나로 말하기 어렵다는 것을 보여 줘요. 논문 요약의 숫자만 옮기지 말고 본문까지 확인해야 하는 까닭도 알려 줘요.' },

  { id: 'morpho-thin-film', type: '논문',
    title: 'Brilliant iridescence of Morpho butterfly wing scales is due to both a thin film lower lamina and a multilayered upper lamina',
    titleKo: '모르포나비 비늘의 눈부신 빛은 아래쪽 얇은 막과 위쪽 겹층이 함께 만든다',
    author: 'Marco A. Giraldo, Doekele G. Stavenga', when: '2016', level: 3,
    journal: 'Journal of Comparative Physiology A 202권, 381~388쪽', doi: '10.1007/s00359-016-1084-1',
    about: '모르포나비 세 종의 비늘을 하나씩 떼어 내 빛을 재고 전자현미경으로 살펴, 파란색이 비늘 어디에서 나오는지 다시 따져 본 논문이에요.',
    findings: [
      '비늘 아래쪽의 매끈한 막(두께 약 0.22 µm)도 파란빛을 되튕겼어요. 모르포 에피스트로푸스(M. epistrophus)는 이 막만으로도 비늘이 파랬지만, 모르포 키프리스(M. cypris)에서는 이 막의 몫이 아주 작았어요.',
      '세 종을 비교해 보니, 위쪽 줄에 선반이 높이 쌓이고 줄 사이가 좁은 비늘일수록 더 밝게 빛났어요.',
      '바닥 비늘의 멜라닌은 흩어지는 나머지 빛을 빨아들여 파랑을 진하게 했어요. 멜라닌이 거의 없는 모르포 에피스트로푸스는 흐릿한 파랑이었어요.'
    ],
    why: '모르포의 파랑을 ‘줄 위의 겹층’ 하나로만 설명하던 이야기를 넓혔어요. 같은 모르포라도 종마다 색을 내는 방법이 조금씩 다르다는 것을 보여 줘요. 다만 2026년 연구에서는 더위를 겪은 나비가 줄 사이가 좁아졌는데도 날개가 덜 밝았어요. ‘줄 사이가 좁을수록 밝다’는 설명이 늘 맞는지는 더 알아봐야 해요.' },

  { id: 'morpho-vapour-sensor', type: '논문',
    title: 'Towards outperforming conventional sensor arrays with fabricated individual photonic vapour sensors inspired by Morpho butterflies',
    titleKo: '모르포나비를 본뜬 센서 하나로 섞인 기체를 구별하다',
    author: 'Radislav A. Potyrailo 외 14명', when: '2015', level: 3,
    journal: 'Nature Communications 6권, 7959', doi: '10.1038/ncomms8959',
    about: '모르포나비 비늘이 기체에 따라 다른 빛을 낸다는 발견을 바탕으로, 비늘을 닮은 구조를 직접 만들어 기체 센서로 시험한 논문이에요.',
    findings: [
      '모르포나비 비늘의 나무 모양 줄을 본보기로 삼되, 만들기 쉽게 모양을 단순하게 바꿨어요. 길이가 같은 얇은 선반을 6층 쌓은 구조로도 기체를 구별하는 데 문제가 없었어요.',
      '구조의 위쪽과 아래쪽 표면 성질을 다르게 만들자 기체마다 반사 빛이 다른 모양으로 바뀌어, 서로 비슷한 알코올들도 구별했어요.',
      '습기가 섞이고 기체가 뒤섞인 상황에서도 양을 잴 수 있었고, 시험한 기존 센서 묶음보다 구별을 잘했다고 보고했어요.'
    ],
    why: '생물의 모양을 그대로 베끼지 않고 꼭 필요한 원리만 골라 단순하게 다시 설계한 예예요. 아직 실험실 연구라는 점도 함께 알아 두면 좋아요.' },

  { id: 'morpho-heat-iridescence', type: '논문',
    title: 'Hot temperature during development alters iridescence in Morpho butterflies',
    titleKo: '자라는 동안 겪은 더위가 모르포나비의 날개 빛을 바꾼다',
    author: 'Juliette J. Rubin 외 5명', when: '2026', level: 2,
    journal: 'PNAS Nexus 5권, pgag243', doi: '10.1093/pnasnexus/pgag243',
    about: '파나마의 연구소에서 블루 모르포 애벌레를 키우고, 번데기를 온도가 다른 세 방에 나눠 두었어요. 어른 나비가 된 뒤 날개의 빛과 비늘의 아주 작은 구조를 재서, 번데기 때의 온도가 날개 빛을 바꾸는지 살핀 논문이에요.',
    findings: [
      '파나마에 사는 무리와 에콰도르 아마존에 사는 무리, 두 무리의 블루 모르포를 썼어요. 번데기를 늘 28 °C인 방, 낮 28 °C·밤 14 °C인 방, 낮 35 °C·밤 28 °C인 방에 나눠 두었어요. 가장 더운 방은 온실가스를 줄이지 못할 때 앞으로 열대가 겪을 수 있는 더위를 흉내 냈어요.',
      '가장 더운 방에서는 번데기가 더 많이 죽었어요. 늘 28 °C인 방과 비교해, 번데기 때 죽은 비율이 파나마 무리는 41%에서 69%로, 아마존 무리는 21%에서 48%로 늘었어요. 살아남은 나비는 날개가 덜 밝았고, 모르포를 잡아먹는 새와 다른 모르포의 눈으로 계산해 보면 적어도 한 각도에서 색이 달라 보였어요. 밤에만 서늘했던 방의 나비는 늘 28 °C인 방의 나비와 거의 구별되지 않았어요.',
      '가장 더운 방에서 자란 나비는 비늘 위 줄 사이가 좁아지고, 앞날개 덮개 비늘의 폭도 좁아졌어요. 보통은 줄 사이가 좁을수록 더 밝다고 알려졌는데, 이 나비들은 오히려 가장 어두웠어요. 연구진도 수수께끼 같은 결과라고 했고, 선반 수나 비늘이 휜 정도처럼 재지 못한 부분도 있다고 밝혔어요.'
    ],
    why: '이전의 비슷한 연구 두 편은 온대 지방의 나비를 살폈어요. 이 연구는 열대에 사는 블루 모르포로, 아주 작은 구조로 내는 색도 자라는 동안의 더위에 흐트러질 수 있다는 것을 보여 줬어요. 다만 실험실의 번데기는 더위를 피할 곳이 없었어요. 숲에서는 애벌레가 서늘한 곳을 찾아 번데기가 될 수도 있어서, 숲에서도 같은 일이 생길지는 더 알아봐야 해요.' },

  { id: 'octopus-sucker-adhesion', type: '논문',
    title: 'The Morphology and Adhesion Mechanism of Octopus vulgaris Suckers',
    titleKo: '참문어 빨판의 생김새와 붙는 원리',
    author: 'Francesca Tramacere, Lucia Beccai, Michael Kuba, Alessandro Gozzi, Angelo Bifone, Barbara Mazzolai', when: '2013', level: 2,
    journal: 'PLOS ONE 8권, e65074', doi: '10.1371/journal.pone.0065074',
    about: '이탈리아 바다에서 잡은 참문어의 빨판을 [[MRI]], 초음파, 얇게 자른 조직으로 들여다보고, 빨판이 오래 붙어 있는 원리에 대한 가설을 세운 논문이에요.',
    findings: [
      '참문어 빨판의 위쪽 방 천장에 표면이 오톨도톨한 돌기가 있어요. [[MRI]]로 재 보니 이 돌기가 방 안 빈 곳의 5분의 4 가까이를 채웠어요.',
      '살아 있는 문어가 붙어 있을 때 초음파로 찍어 보니, 돌기가 좁은 목의 위쪽 벽에 닿아 있었어요. 연구진은 이 때문에 빨판 속 물이 두 칸으로 나뉜다고 해석했어요.',
      '연구진은 돌기가 목을 막으면 근육이 쉬어도 낮은 압력이 유지된다는 가설을 세웠어요. 목의 크기를 어림잡아 계산하면 빨아들이는 데 드는 힘이 12분의 1까지 줄 수 있다고 했어요.'
    ],
    why: '빨판이 붙는 원리를 근육과 물의 압력으로 설명하던 기존 연구에, 돌기라는 생김새가 힘을 아껴 줄 수 있다는 새 가설을 더했어요. 2017년 성균관대학교 연구팀의 문어 빨판 패치 논문도 이 연구를 인용했어요.' },

  { id: 'octopus-wet-patch', type: '논문',
    title: 'A wet-tolerant adhesive patch inspired by protuberances in suction cups of octopi',
    titleKo: '문어 빨판의 돌기를 본떠 젖어도 붙는 패치',
    author: 'Sangyul Baik, Da Wan Kim, Youngjin Park, Tae-Jin Lee, Suk Ho Bhang, Changhyun Pang', when: '2017', level: 3,
    journal: 'Nature 546권, 396~400쪽', doi: '10.1038/nature22382',
    about: '문어 빨판 속 돌기를 아주 작은 크기로 본떠, 마른 곳과 젖은 곳, 물속에서 모두 붙었다 떨어지는 패치를 만든 성균관대학교 연구팀의 논문이에요.',
    findings: [
      '작은 컵 안에 둥근 돌기가 들어 있는 구조를, 복잡한 화학 처리 없이 틀에 재료를 부어 굳히는 간단한 방법으로 만들었어요.',
      '이 패치는 [[실리콘 웨이퍼]], 유리, 거친 피부에 마른 상태, 축축한 상태, 물속, 기름 속에서 모두 되풀이해 붙었다 떨어졌어요.',
      '연구진은 돌기 덕분에 빨아들이는 힘이 커진다고 설명했어요. 큰 실리콘 웨이퍼를 공기 중과 물속에서 옮기면서 표면에 아무것도 남기지 않았어요.'
    ],
    why: '자연의 모양 하나를 아주 작게 옮겨 새 기능을 얻은 우리나라 연구팀의 생체모방 연구예요. 다만 다른 연구자는 큰 흡착판과 비교하면 붙는 힘이 비슷하거나 조금 약하다고 평가했고, 이 패치 자체는 아직 연구 단계예요.' },

  { id: 'darwin-bark-spider-silk', type: '논문',
    title: 'Bioprospecting Finds the Toughest Biological Material: Extraordinary Silk from a Giant Riverine Orb Spider',
    titleKo: '강 위에 그물을 치는 거미에게서 찾은 가장 질긴 생물 재료',
    author: 'Ingi Agnarsson, Matjaž Kuntner, Todd A. Blackledge', when: '2010', level: 2,
    journal: 'PLoS ONE 5권, e11234', doi: '10.1371/journal.pone.0011234',
    about: '마다가스카르의 강 위에 그물을 치는 다윈나무껍질거미의 실을 재서, 그때까지 알려진 생물 재료 가운데 가장 질기다는 것을 보인 논문이에요.',
    findings: [
      '다윈나무껍질거미는 강이나 호수 위에 넓이 최대 2.8 m²의 그물을 치고, 양쪽 기슭을 최대 25 m 길이의 실로 이어요.',
      '거미를 붙잡아 두고 실을 바로 당겨 뽑아서 재니, 이 거미의 [[끌줄]]은 끊어질 때까지 받아내는 에너지가 보통 둥근 그물 거미 실의 약 2배였고, 케블라의 10배가 넘었어요.',
      '실의 세기는 다른 센 거미줄들과 비슷했어요. 대신 끊어지기 전까지 늘어나는 정도가 다른 둥근 그물 거미 실의 약 2배여서 아주 질겼어요.'
    ],
    why: '거미가 사는 모습을 보고 특별한 실이 있을 거라고 먼저 예측한 뒤 실제로 찾아냈어요. 2021년 후속 연구에서는 가까운 친척 거미도 같은 실 단백질 유전자를 가졌지만, 다윈나무껍질거미가 그 유전자를 더 많이 쓴다는 결과가 나왔어요.' },

  { id: 'spider-silk-ph-switch', type: '논문',
    title: 'Carbonic Anhydrase Generates CO2 and H+ That Drive Spider Silk Formation Via Opposite Effects on the Terminal Domains',
    titleKo: '거미는 실샘 속 산성도를 바꿔 실을 굳힌다',
    author: 'Marlene Andersson 외 15명', when: '2014', level: 3,
    journal: 'PLoS Biology 12권, e1001921', doi: '10.1371/journal.pbio.1001921',
    about: '거미의 실샘을 따라 산성도를 직접 재고, 물에 녹아 있던 단백질이 어떻게 순식간에 실로 굳는지에 대한 설명을 내놓은 논문이에요.',
    findings: [
      '무당거미와 같은 무리인 Trichonephila clavipes(논문 속 이름 Nephila clavipes)의 실샘에서 [[pH]]를 재니, 단백질을 만드는 안쪽 끝에서는 7.6, 실이 나가는 관의 중간에서는 5.7이었어요.',
      '이 산성도 차이는 이산화탄소와 물에서 수소 이온을 만드는 효소(탄산탈수효소)가 만들고 지켰어요.',
      '산성이 되면 단백질의 한쪽 끝은 서로 맞잡아 사슬을 잇고, 다른 쪽 끝은 풀리며 실이 굳는 방아쇠를 당겨요. 그래서 실을 1초에 1 m 넘게 빨리 뽑아도 관의 끝부분에서만 굳어요.'
    ],
    why: '거미가 높은 열이나 독한 약품 없이, 관 속 산성도를 바꿔 실이 굳는 때와 자리를 맞춘다는 것을 보여 줬어요. 거미 없이 거미줄 같은 실을 만들려는 연구에 중요한 실마리가 됐어요.' },

  { id: 'spider-silk-ecoli', type: '논문',
    title: 'Native-sized recombinant spider silk protein produced in metabolically engineered Escherichia coli results in a strong fiber',
    titleKo: '대장균이 만든, 거미의 것만큼 큰 거미줄 단백질로 튼튼한 실을 뽑았다',
    author: 'Xiao-Xia Xia 외 5명', when: '2010', level: 3,
    journal: 'PNAS 107권, 14059~14063쪽', doi: '10.1073/pnas.1003366107',
    about: 'KAIST(한국과학기술원) 연구팀이 대장균을 고쳐 거미가 만드는 것만큼 긴 거미줄 단백질을 만들고, 그 단백질로 뽑은 실의 세기를 잰 논문이에요.',
    findings: [
      '거미줄 단백질은 같은 조각이 수없이 되풀이되는 아주 긴 단백질이라, 대장균이 끝까지 만들기 어려웠어요. 연구팀은 이 단백질에 특히 많이 드는 재료를 대장균이 넉넉히 갖추도록 고쳐, 가장 큰 단백질들의 생산량을 약 10~35배 늘렸어요.',
      '단백질이 길수록 실이 튼튼해졌어요. 실을 뽑아 본 것 가운데 가장 긴 단백질(조각 96개)로 만든 실은 같은 굵기로 치면 진짜 거미줄이 버티는 힘의 약 40~70%를 버텼고, 진짜 거미줄보다 덜 늘어나는 대신 더 뻣뻣했어요.',
      '연구팀은 단백질을 독한 화학 약품에 녹인 뒤, 가는 바늘로 알코올 통에 밀어 넣어 실을 뽑고, 손으로 5배 길이까지 늘였어요.'
    ],
    why: '거미를 기르지 않고도 미생물로 거미가 만드는 크기의 거미줄 단백질을 만들 수 있다는 것을 보여 준 연구예요. 다만 거미처럼 물에서 실을 뽑지는 못했어요. 그 뒤 2017년 스웨덴 연구팀은 독한 약품 없이 실을 뽑는 장치를 만들었어요. 물에 녹인 단백질을 가는 관으로 밀어내 산성인 물에 닿게 하는 방식이에요. 한편 거미줄 유전자를 넣은 누에에게 거미줄 단백질이 섞인 실을 뽑게 한 연구도 2010년 무렵부터 나왔어요. 2023년에는 중국 연구팀이, 거미줄 단백질을 온전한 길이로 만드는 누에를 처음 만들었다고 발표했어요.' }
];
