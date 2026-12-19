/*
 * 기능 목록
 * 사례를 생물 종류가 아니라 "무엇을 하는가"로 묶어요.
 * 생체모방 디자인에서는 사람의 문제를 "자연은 어떻게 ___할까?"라는
 * 생물의 질문으로 바꾸는 것부터 시작해요. blank는 홈 화면 질문의 빈칸에 들어가요.
 */
window.NATURE = window.NATURE || {};

NATURE.functions = [
  {
    id: 'attach',
    name: '붙기',
    question: '자연은 어떻게 붙을까?',
    blank: '붙을까?',
    short: '벽을 걷고, 털에 달라붙어 여행해요.'
  },
  {
    id: 'repel-water',
    name: '물 튕기기',
    question: '자연은 어떻게 젖지 않고 깨끗할까?',
    blank: '젖지 않을까?',
    short: '비를 맞아도 젖지 않고, 진흙 속에서도 깨끗해요.'
  },
  {
    id: 'reduce-drag',
    name: '저항 줄이기',
    question: '자연은 어떻게 적은 힘으로 빠르게 움직일까?',
    blank: '빠르게 움직일까?',
    short: '물과 공기를 부드럽게 가르며 나아가요.'
  },
  {
    id: 'light-strong',
    name: '가볍고 튼튼하게',
    question: '자연은 어떻게 적은 재료로 튼튼할까?',
    blank: '가볍고 튼튼할까?',
    short: '재료를 아끼면서도 큰 힘을 버텨요.'
  },
  {
    id: 'regulate-temp',
    name: '온도 조절',
    question: '자연은 어떻게 덥지도 춥지도 않을까?',
    blank: '온도를 맞출까?',
    short: '에어컨도 난로도 없이 알맞은 온도를 지켜요.'
  },
  {
    id: 'collect-water',
    name: '물 모으기',
    question: '자연은 어떻게 물을 모을까?',
    blank: '물을 모을까?',
    short: '비가 거의 오지 않는 곳에서도 물을 얻어요.'
  },
  {
    id: 'color',
    name: '색 내기',
    question: '자연은 어떻게 색을 내고 바꿀까?',
    blank: '색을 낼까?',
    short: '물감 없이 빛나는 색을 내고, 필요할 때 색을 바꿔요.'
  },
  {
    id: 'save-energy',
    name: '힘 아끼기',
    question: '자연은 어떻게 힘을 아껴 움직일까?',
    blank: '힘을 아낄까?',
    short: '튕겨 나오는 힘줄과 함께 나는 대형으로 힘을 아껴요.'
  },
  {
    id: 'grasp',
    name: '잡기',
    question: '자연은 어떻게 부드럽게 잡을까?',
    blank: '부드럽게 잡을까?',
    short: '뼈 없이도 감고, 쥐고, 빨아들여 잡아요.'
  },
  {
    id: 'quiet',
    name: '소리 줄이기',
    question: '자연은 어떻게 소리 없이 움직일까?',
    blank: '조용히 움직일까?',
    short: '날갯소리도, 터널을 빠져나오는 굉음도 줄여요.'
  },
  {
    id: 'sense',
    name: '알아차리기',
    question: '자연은 어떻게 보이지 않는 것을 알아차릴까?',
    blank: '보이지 않는 걸 찾을까?',
    short: '깜깜한 밤에도 먹이를 찾고, 아주 옅은 냄새도 맡아요.'
  }
];

/* 흉내 내는 수준: 생김새를 따라 할 수도, 일하는 방식을, 생태계 전체를 따라 할 수도 있어요. */
NATURE.levels = {
  form: { name: '형태', text: '생김새를 따라 해요.', example: '연잎 표면의 돌기를 따라 만든 페인트' },
  process: { name: '과정', text: '생물이 일하는 방식을 따라 해요.', example: '광합성을 따라 하는 인공 광합성 연구' },
  ecosystem: { name: '생태계', text: '생물들이 어울려 사는 방식을 따라 해요.', example: '숲처럼 서로의 남은 것을 재료로 쓰는 산업단지' }
};
