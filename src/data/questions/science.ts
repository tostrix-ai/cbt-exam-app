import { Question } from '../../types';

export const SCIENCE_QUESTIONS: Question[] = [
  {
    id: 'science-1',
    subject: 'science',
    questionNo: 1,
    questionText: '그림과 같이 물체를 밀어 용수철을 압축시켰을 때 용수철에 작용하는 탄성력의 방향은?',
    boxText: '물체를 왼쪽으로 밀어 용수철을 압축시킴\n(A: 위, B: 왼쪽, C: 아래, D: 오른쪽)',
    options: [
      { no: 1, text: 'A' },
      { no: 2, text: 'B' },
      { no: 3, text: 'C' },
      { no: 4, text: 'D' }
    ],
    answer: 4,
    explanation: '탄성력은 물체 변형 방향의 반대 방향으로 작용합니다. 용수철을 왼쪽(B)으로 밀어 압축시켰으므로 탄성력은 오른쪽(D) 방향입니다.',
    topicCategory: '물리 - 힘과 운동(탄성력)'
  },
  {
    id: 'science-2',
    subject: 'science',
    questionNo: 2,
    questionText: '다음 설명에서 ㉠에 공통으로 들어가는 것은?',
    boxText: '◦ ( ㉠ )은/는 주로 돋보기, 현미경 등에 이용된다.\n◦ 나란하게 입사하는 빛이 ( ㉠ )을/를 통과하면 한 점에 모인다.',
    options: [
      { no: 1, text: '오목 렌즈' },
      { no: 2, text: '오목 거울' },
      { no: 3, text: '볼록 렌즈' },
      { no: 4, text: '볼록 거울' }
    ],
    answer: 3,
    explanation: '나란하게 들어오는 빛을 굴절시켜 한 점(초점)으로 모아주는 광학 도구는 볼록 렌즈입니다.',
    topicCategory: '물리 - 빛과 파동(렌즈)'
  },
  {
    id: 'science-3',
    subject: 'science',
    questionNo: 3,
    questionText: '표는 니크롬선을 연결한 전기회로에서 측정한 전류, 저항, 전압의 크기를 나타낸 것이다. ㉠에 해당하는 것은?',
    boxText: '전류(A): 1 A, 2 A, 3 A\n저항(Ω): 2 Ω, 2 Ω, 2 Ω\n전압(V): 2 V, 4 V, ( ㉠ ) V',
    options: [
      { no: 1, text: '4' },
      { no: 2, text: '6' },
      { no: 3, text: '8' },
      { no: 4, text: '10' }
    ],
    answer: 2,
    explanation: '옴의 법칙(V = I × R)에 의해 전압 V = 전류(3 A) × 저항(2 Ω) = 6 V 입니다.',
    topicCategory: '물리 - 전기와 자기(옴의 법칙)'
  },
  {
    id: 'science-4',
    subject: 'science',
    questionNo: 4,
    questionText: '그림은 온도가 다른 두 물체 A와 B를 접촉시켜 놓았을 때 시간에 따른 온도 변화를 나타낸 것이다. 이에 대한 설명으로 옳은 것은?',
    boxText: '물체 A: 처음 온도 70℃ → 20분 후 30℃ 도달\n물체 B: 처음 온도 10℃ → 20분 후 30℃ 도달',
    options: [
      { no: 1, text: '열평형 온도는 30 ℃이다.' },
      { no: 2, text: '10 분일 때 온도는 A가 B보다 낮다.' },
      { no: 3, text: '열평형에 도달하는 데 걸린 시간은 20 분이다.' },
      { no: 4, text: '10~20 분 사이에 B를 구성하는 입자의 운동은 느려진다.' }
    ],
    answer: 1,
    explanation: '두 물체가 열을 주고받아 온도가 같아진 열평형 온도는 그래프에서 30 ℃입니다. (열평형 도달 시간은 20분입니다.)',
    topicCategory: '물리 - 열과 우리 생활'
  },
  {
    id: 'science-5',
    subject: 'science',
    questionNo: 5,
    questionText: '그림은 사람이 물체에 화살표 방향으로 힘을 가해 미는 모습을 나타낸 것이다. 물체의 이동거리가 0m일 경우, 이 사람이 물체에 한 일의 양(J)은?',
    options: [
      { no: 1, text: '0' },
      { no: 2, text: '20' },
      { no: 3, text: '40' },
      { no: 4, text: '60' }
    ],
    answer: 1,
    explanation: '과학에서의 일의 양 W = 힘(F) × 이동거리(s) 입니다. 이동거리가 0m이므로 한 일의 양은 0 J 입니다.',
    topicCategory: '물리 - 일과 에너지'
  },
  {
    id: 'science-6',
    subject: 'science',
    questionNo: 6,
    questionText: '그림은 A지점에서 가만히 놓은 쇠구슬이 운동하는 모습을 나타낸 것이다. 각 지점에서 쇠구슬의 역학적 에너지 크기를 비교한 것으로 옳은 것은? (단, 공기 저항과 마찰은 무시한다.)',
    options: [
      { no: 1, text: 'A = B < C' },
      { no: 2, text: 'A < B = C' },
      { no: 3, text: 'A > B = C' },
      { no: 4, text: 'A = B = C' }
    ],
    answer: 4,
    explanation: '공기 저항이나 마찰이 없을 때 위치 에너지와 운동 에너지의 합인 역학적 에너지는 항상 일정하게 보존됩니다(A = B = C).',
    topicCategory: '물리 - 역학적 에너지 보존'
  },
  {
    id: 'science-7',
    subject: 'science',
    questionNo: 7,
    questionText: '그림은 일정량의 기체의 압력에 따른 부피 변화를 나타낸 것이다. 기체의 압력이 2 기압일 때 이 기체의 부피(L)는? (단, 온도는 일정하다.)',
    boxText: '1기압일 때 부피: 4L\n2기압일 때 부피: ? L',
    options: [
      { no: 1, text: '1' },
      { no: 2, text: '2' },
      { no: 3, text: '3' },
      { no: 4, text: '4' }
    ],
    answer: 2,
    explanation: '보일의 법칙(P × V = 일정)에 의해 1기압 × 4L = 2기압 × V L 이므로 V = 2 L 입니다.',
    topicCategory: '화학 - 기체의 성질(보일 법칙)'
  },
  {
    id: 'science-8',
    subject: 'science',
    questionNo: 8,
    questionText: '그림은 어떤 물질의 세 가지 상태를 입자 모형으로 나타낸 것이다. 각 물질의 상태를 옳게 짝지은 것은?',
    boxText: '(가) 입자들이 멀리 떨어져 자유롭게 운동 (기체)\n(나) 입자들이 매우 규칙적이고 빽빽함 (고체)\n(다) 입자들이 비교적 가까이 불규칙함 (액체)',
    options: [
      { no: 1, text: '(가) 기체, (나) 고체, (다) 액체' },
      { no: 2, text: '(가) 액체, (나) 기체, (다) 고체' },
      { no: 3, text: '(가) 고체, (나) 기체, (다) 액체' },
      { no: 4, text: '(가) 고체, (나) 액체, (다) 기체' }
    ],
    answer: 4,
    explanation: '(가) 고체, (나) 액체, (다) 기체의 순서대로 정렬된 선택지를 찾으면 ④번입니다.',
    topicCategory: '화학 - 물질의 상태 변화'
  },
  {
    id: 'science-9',
    subject: 'science',
    questionNo: 9,
    questionText: '그림은 물의 상태 변화를 나타낸 것이다. A~D 중 열에너지를 흡수하는 과정을 모두 고른 것은?',
    boxText: '얼음 ──(A: 융해)──> 물 ──(B: 기화)──> 수증기\n수증기 ──(C: 액화)──> 물 ──(D: 응고)──> 얼음',
    options: [
      { no: 1, text: 'A, B' },
      { no: 2, text: 'A, C' },
      { no: 3, text: 'B, C' },
      { no: 4, text: 'B, D' }
    ],
    answer: 1,
    explanation: '상태 변화 시 열에너지를 흡수하는 과정은 융해(A), 기화(B), 승화(고체→기체)입니다.',
    topicCategory: '화학 - 상태 변화와 열에너지'
  },
  {
    id: 'science-10',
    subject: 'science',
    questionNo: 10,
    questionText: '그림은 물 분자를 모형으로 나타낸 것이다. 이를 화학식으로 옳게 나타낸 것은?',
    boxText: '산소(O) 원자 1개와 수소(H) 원자 2개가 결합한 분자 모형',
    options: [
      { no: 1, text: 'HCl' },
      { no: 2, text: 'CH₄' },
      { no: 3, text: 'H₂O' },
      { no: 4, text: 'CO₂' }
    ],
    answer: 3,
    explanation: '물 분자는 수소 원자 2개와 산소 원자 1개로 이루어져 있으므로 화학식은 H₂O 입니다.',
    topicCategory: '화학 - 분자와 화학식'
  },
  {
    id: 'science-11',
    subject: 'science',
    questionNo: 11,
    questionText: '다음은 물질의 특성을 이용하여 혼합물을 분리하는 예이다. 혼합물을 분리할 때 공통으로 사용된 물질의 특성은?',
    boxText: '◦ 물과 식용유의 분리\n◦ 모래 속에 섞인 사금 채취',
    options: [
      { no: 1, text: '밀도' },
      { no: 2, text: '끓는점' },
      { no: 3, text: '어는점' },
      { no: 4, text: '용해도' }
    ],
    answer: 1,
    explanation: '물과 식용유, 모래와 사금은 서로 섞이지 않는 두 물질의 밀도 차이를 이용하여 분리합니다.',
    topicCategory: '화학 - 혼합물의 분리'
  },
  {
    id: 'science-12',
    subject: 'science',
    questionNo: 12,
    questionText: '그림은 암모니아가 생성되는 과정을 나타낸 것이다. 이를 화학 반응식으로 나타낼 때 ㉠에 해당하는 것은?',
    boxText: 'N₂ + ( ㉠ ) H₂ → 2 NH₃',
    options: [
      { no: 1, text: '1' },
      { no: 2, text: '2' },
      { no: 3, text: '3' },
      { no: 4, text: '4' }
    ],
    answer: 3,
    explanation: '반응 전후 원자의 개수가 같아야 하므로 수소(H) 원자 6개를 맞추기 위해 H₂ 앞에 계수 3이 들어갑니다.',
    topicCategory: '화학 - 화학 반응식'
  },
  {
    id: 'science-13',
    subject: 'science',
    questionNo: 13,
    questionText: '다음은 구리 8g이 산소와 모두 반응하여 산화 구리(Ⅱ)가 생성되는 반응을 나타낸 것이다. 이때 반응한 구리와 산소의 질량비는?',
    boxText: '구리 (8g) + 산소 (2g) → 산화 구리(Ⅱ) (10g)',
    options: [
      { no: 1, text: '1 : 2' },
      { no: 2, text: '1 : 3' },
      { no: 3, text: '4 : 1' },
      { no: 4, text: '5 : 1' }
    ],
    answer: 3,
    explanation: '반응한 구리와 산소의 질량비 = 8g : 2g = 4 : 1 입니다.',
    topicCategory: '화학 - 일정 성분비 법칙'
  },
  {
    id: 'science-14',
    subject: 'science',
    questionNo: 14,
    questionText: '그림은 갈라파고스제도에 사는 핀치의 부리 모양을 나타낸 것이다. 핀치의 부리 모양이 다양해진 원인으로 가장 적절한 것은?',
    boxText: '단단한 열매를 먹는 핀치 / 선인장을 먹는 핀치 / 곤충을 먹는 핀치',
    options: [
      { no: 1, text: '깃털의 색깔' },
      { no: 2, text: '날개의 크기' },
      { no: 3, text: '먹이의 종류' },
      { no: 4, text: '천적의 종류' }
    ],
    answer: 3,
    explanation: '각 섬의 환경 및 먹이 종류에 적응하며 핀치의 부리 모양이 다양하게 진화하였습니다.',
    topicCategory: '생명 - 진화와 다형성'
  },
  {
    id: 'science-15',
    subject: 'science',
    questionNo: 15,
    questionText: '다음 중 생물을 계 단위로 분류했을 때 각 계에 속하는 생물의 예를 옳게 짝지은 것은?',
    options: [
      { no: 1, text: '균계 － 소나무' },
      { no: 2, text: '동물계 － 고양이' },
      { no: 3, text: '식물계 － 아메바' },
      { no: 4, text: '원생생물계 － 버섯' }
    ],
    answer: 2,
    explanation: '고양이는 동물계에 속합니다. (소나무: 식물계, 아메바: 원생생물계, 버섯: 균계)',
    topicCategory: '생명 - 생물의 분류(5계)'
  },
  {
    id: 'science-16',
    subject: 'science',
    questionNo: 16,
    questionText: '다음은 식물이 빛에너지를 이용하여 스스로 양분을 만드는 과정이다. 이에 해당하는 것은?',
    boxText: '물 + 이산화 탄소 ──(빛에너지)──> 포도당 + 산소',
    options: [
      { no: 1, text: '호흡' },
      { no: 2, text: '광합성' },
      { no: 3, text: '삼투압' },
      { no: 4, text: '증산 작용' }
    ],
    answer: 2,
    explanation: '식물이 엽록체에서 빛에너지를 흡수하여 물과 이산화탄소로부터 포도당과 산소를 만드는 작용은 광합성입니다.',
    topicCategory: '생명 - 식물의 광합성'
  },
  {
    id: 'science-17',
    subject: 'science',
    questionNo: 17,
    questionText: '다음 설명에 해당하는 것은?',
    boxText: '◦ 단백질, 지방과 함께 우리 몸을 구성하는 3대 영양소이다.\n◦ 주로 에너지원으로 사용되며 밥, 빵, 국수 등에 많이 들어 있다.',
    options: [
      { no: 1, text: '물' },
      { no: 2, text: '무기염류' },
      { no: 3, text: '바이타민' },
      { no: 4, text: '탄수화물' }
    ],
    answer: 4,
    explanation: '밥, 빵, 국수의 주성분이며 주 에너지원으로 사용되는 3대 영양소는 탄수화물입니다.',
    topicCategory: '생명 - 소화와 영양소'
  },
  {
    id: 'science-18',
    subject: 'science',
    questionNo: 18,
    questionText: '그림은 순종의 둥근 완두와 순종의 주름진 완두를 교배하여 자손 1대를 얻은 결과를 나타낸 것이다. 자손 1대에서 나타나는 표현형과 유전자형을 옳게 짝지은 것은? (단, R은 r에 대해 우성이다.)',
    boxText: '어버이: RR (둥근 완두) × rr (주름진 완두) → 자손 1대: ?',
    options: [
      { no: 1, text: '둥근 완두, Rr' },
      { no: 2, text: '둥근 완두, rr' },
      { no: 3, text: '주름진 완두, RR' },
      { no: 4, text: '주름진 완두, Rr' }
    ],
    answer: 1,
    explanation: 'RR와 rr를 교배하면 자손 1대의 유전자형은 모두 Rr가 되며, 우성 유전자 R에 의해 표현형은 둥근 완두가 됩니다.',
    topicCategory: '생명 - 멘델의 유전 법칙'
  },
  {
    id: 'science-19',
    subject: 'science',
    questionNo: 19,
    questionText: '다음 설명에 해당하는 것은?',
    boxText: '◦ 내분비샘에서 만들어져 혈액으로 분비된다.\n◦ 신경에 비해 신호가 천천히 전달되고, 효과가 지속적이다.',
    options: [
      { no: 1, text: '땀' },
      { no: 2, text: '눈물' },
      { no: 3, text: '위액' },
      { no: 4, text: '호르몬' }
    ],
    answer: 4,
    explanation: '내분비샘에서 분비되어 혈관을 통해 표적 기관으로 이동하며 항상성을 조절하는 물질은 호르몬입니다.',
    topicCategory: '생명 - 자극과 반응(호르몬)'
  },
  {
    id: 'science-20',
    subject: 'science',
    questionNo: 20,
    questionText: '다음 설명에 해당하는 것은?',
    boxText: '◦ 지구계의 구성 요소이다.\n◦ 지각, 맨틀, 외핵, 내핵으로 구성된다.',
    options: [
      { no: 1, text: '기권' },
      { no: 2, text: '수권' },
      { no: 3, text: '지권' },
      { no: 4, text: '생물권' }
    ],
    answer: 3,
    explanation: '지구 표면과 지구 내부(지각, 맨틀, 외핵, 내핵)를 포함하는 지구계의 구성 요소는 지권입니다.',
    topicCategory: '지구 - 지구계와 층상 구조'
  },
  {
    id: 'science-21',
    subject: 'science',
    questionNo: 21,
    questionText: '그림은 전 세계 판의 분포와 경계를 나타낸 것이다. 판의 경계에서 활발하게 발생하는 것은?',
    options: [
      { no: 1, text: '가뭄' },
      { no: 2, text: '지진' },
      { no: 3, text: '태풍' },
      { no: 4, text: '오로라' }
    ],
    answer: 2,
    explanation: '판의 경계에서는 지각 변동인 지진과 화산 활동이 활발하게 일어납니다.',
    topicCategory: '지구 - 판구조론'
  },
  {
    id: 'science-22',
    subject: 'science',
    questionNo: 22,
    questionText: '그림은 우리나라 동쪽 하늘에서 몇 시간 동안 별의 일주 운동을 관측한 모습이다. 이와 같은 현상이 나타나는 원인은?',
    options: [
      { no: 1, text: '달의 공전' },
      { no: 2, text: '지구의 자전' },
      { no: 3, text: '화성의 공전' },
      { no: 4, text: '태양의 자전' }
    ],
    answer: 2,
    explanation: '지구가 자전축을 중심으로 하루에 한 바퀴씩 자전하기 때문에 별이 하루에 한 바퀴씩 회전해 보이는 일주 운동이 나타납니다.',
    topicCategory: '지구 - 지구의 자전과 일주 운동'
  },
  {
    id: 'science-23',
    subject: 'science',
    questionNo: 23,
    questionText: '그림은 우리나라 주변의 해류를 나타낸 것이다. 해류 A~D 중 한류에 해당하는 것은?',
    boxText: 'A: 동해 북쪽에서 내려오는 차가운 해류 (북한 한류)',
    options: [
      { no: 1, text: 'A' },
      { no: 2, text: 'B' },
      { no: 3, text: 'C' },
      { no: 4, text: 'D' }
    ],
    answer: 1,
    explanation: '고위도에서 저위도로 내려오는 차가운 해류인 A(북한 한류)가 한류에 해당합니다.',
    topicCategory: '지구 - 해일과 해류'
  },
  {
    id: 'science-24',
    subject: 'science',
    questionNo: 24,
    questionText: '다음 설명에 해당하는 우리나라의 계절은?',
    boxText: '◦ 주로 남쪽에는 고기압이, 북쪽에는 저기압이 위치한다(남고북저형 기압 배치).\n◦ 북태평양 기단의 영향을 받아 덥고 습한 날씨가 나타난다.',
    options: [
      { no: 1, text: '봄' },
      { no: 2, text: '여름' },
      { no: 3, text: '가을' },
      { no: 4, text: '겨울' }
    ],
    answer: 2,
    explanation: '북태평양 기단의 영향으로 무더위와 열대야, 덥고 습한 남서 기류가 불어오는 계절은 여름입니다.',
    topicCategory: '지구 - 기단과 계절 변화'
  },
  {
    id: 'science-25',
    subject: 'science',
    questionNo: 25,
    questionText: '표는 별의 겉보기 등급을 나타낸 것이다. 지구에서 가장 밝게 보이는 것은?',
    boxText: '별: 태양 (-26.8), 시리우스 (-1.5), 리겔 (0.1), 데네브 (1.3)',
    options: [
      { no: 1, text: '태양' },
      { no: 2, text: '시리우스' },
      { no: 3, text: '리겔' },
      { no: 4, text: '데네브' }
    ],
    answer: 1,
    explanation: '겉보기 등급의 수치가 작을수록(음수일수록) 지구에서 눈으로 볼 때 밝게 보입니다. 태양이 -26.8로 가장 밝습니다.',
    topicCategory: '지구 - 별의 밝기와 등급'
  }
];
