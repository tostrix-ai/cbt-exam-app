import { Question } from '../../types';

export const SOCIAL_QUESTIONS: Question[] = [
  {
    id: 'social-1',
    subject: 'social',
    questionNo: 1,
    questionText: '다음 중 ㉠에 들어갈 내용으로 옳은 것은?',
    boxText: '◦ ㉠ 은/는 사막 가운데에 샘이 솟고 풀과 나무가 자라는 곳이다.\n◦ 사막에서는 관개 수로를 이용하거나 물을 구하기 쉬운 ㉠ 주변에서 대추야자, 밀을 재배한다.',
    options: [
      { no: 1, text: '스콜' },
      { no: 2, text: '오로라' },
      { no: 3, text: '타이가' },
      { no: 4, text: '오아시스' }
    ],
    answer: 4,
    explanation: '사막 지대에서 지하수가 표면으로 솟아 풀과 나무가 자라고 인간이 생활할 수 있는 장소는 오아시스입니다.',
    topicCategory: '지리 - 건조 기후 지형'
  },
  {
    id: 'social-2',
    subject: 'social',
    questionNo: 2,
    questionText: '다음에서 설명하는 것은?',
    boxText: '◦ 인터넷, TV 등을 통해 상품을 사고파는 행위를 말한다.\n◦ 기존 유통과 달리 시간과 공간에 대한 제약이 적다.',
    options: [
      { no: 1, text: '위성 도시' },
      { no: 2, text: '인플레이션' },
      { no: 3, text: '전자 상거래' },
      { no: 4, text: '지리적 표시제' }
    ],
    answer: 3,
    explanation: '온라인 및 정보통신망(인터넷, TV 홈쇼핑 등)을 통해 이루어지는 매매 행위는 전자 상거래입니다.',
    topicCategory: '지리 - 정보화와 경제 활동'
  },
  {
    id: 'social-3',
    subject: 'social',
    questionNo: 3,
    questionText: '다음 중 독도에 대한 설명으로 옳지 않은 것은?',
    options: [
      { no: 1, text: '천연 보호 구역으로 지정되었다.' },
      { no: 2, text: '우리나라의 가장 동쪽에 위치한다.' },
      { no: 3, text: '중앙에 한라산, 성산 일출봉이 있다.' },
      { no: 4, text: '주변 바다에 메탄하이드레이트가 매장되어 있다.' }
    ],
    answer: 3,
    explanation: '한라산과 성산 일출봉이 위치한 곳은 독도가 아니라 제주도입니다.',
    topicCategory: '지리 - 우리나라의 영토(독도)'
  },
  {
    id: 'social-4',
    subject: 'social',
    questionNo: 4,
    questionText: '다음 중 ㉠에 들어갈 내용으로 가장 적절한 것은?',
    boxText: '검색 결과: [ ㉠ ] 은/는 강수량이 적은 기간이 오랫동안 계속될 때 나타나는 현상임. 대표적인 ㉠ 피해 지역으로는 사헬 지대가 있음.',
    options: [
      { no: 1, text: '가뭄' },
      { no: 2, text: '지진' },
      { no: 3, text: '태풍' },
      { no: 4, text: '홍수' }
    ],
    answer: 1,
    explanation: '강수량이 적어 오랫동안 메마른 상태가 지속되어 사막화가 심화되는 자연재해는 가뭄입니다.',
    topicCategory: '지리 - 자연재해'
  },
  {
    id: 'social-5',
    subject: 'social',
    questionNo: 5,
    questionText: '다음에서 설명하는 것은?',
    boxText: '65세 이상 인구가 전체 인구에서 차지하는 비율이 높아지는 현상',
    options: [
      { no: 1, text: '고령화' },
      { no: 2, text: '출생률' },
      { no: 3, text: '공정 무역' },
      { no: 4, text: '인구 공동화' }
    ],
    answer: 1,
    explanation: '전체 인구 중 노인(65세 이상) 인구의 비율이 점차 높아지는 현상을 고령화라고 합니다.',
    topicCategory: '인구 - 인구 변동과 사회 문제'
  },
  {
    id: 'social-6',
    subject: 'social',
    questionNo: 6,
    questionText: '다음 설명에 해당하는 문화 지역은?',
    boxText: '우리 문화 지역은 주로 사하라 사막 이남 지역에 분포하고, 원시 종교와 부족 중심의 문화가 남아 있어.',
    options: [
      { no: 1, text: '북극 문화 지역' },
      { no: 2, text: '동아시아 문화 지역' },
      { no: 3, text: '아프리카 문화 지역' },
      { no: 4, text: '앵글로아메리카 문화 지역' }
    ],
    answer: 3,
    explanation: '사하라 사막 이남의 아프리카 대륙에 형성된 문화권은 아프리카 문화 지역입니다.',
    topicCategory: '지리 - 세계의 문화 지역'
  },
  {
    id: 'social-7',
    subject: 'social',
    questionNo: 7,
    questionText: '다음에서 설명하는 기본권으로 가장 적절한 것은?',
    boxText: '◦ 국가에 인간다운 생활의 보장을 요구할 수 있는 권리이다.\n◦ 우리나라 헌법에서는 교육받을 권리, 근로의 권리, 쾌적한 환경에서 살 권리 등을 규정하고 있다.',
    options: [
      { no: 1, text: '사회권' },
      { no: 2, text: '선거권' },
      { no: 3, text: '자유권' },
      { no: 4, text: '참정권' }
    ],
    answer: 1,
    explanation: '국가에 대하여 인간다운 생활의 보장 및 복지를 요구할 수 있는 적극적 권리는 사회권(사회적 기본권)입니다.',
    topicCategory: '정치·법 - 국민의 기본권'
  },
  {
    id: 'social-8',
    subject: 'social',
    questionNo: 8,
    questionText: '다음에서 설명하는 것은?',
    boxText: '도시의 중심부에 위치하여 기업의 본사, 중앙 관청, 주요 금융 기관, 백화점 등과 같이 중추 관리 기능과 고급 서비스 기능이 밀집해 있는 지역',
    options: [
      { no: 1, text: '슬럼' },
      { no: 2, text: '비무장 지대' },
      { no: 3, text: '개발 제한 구역' },
      { no: 4, text: '중심 업무 지구' }
    ],
    answer: 4,
    explanation: '도시 중심부에 핵심 관리 기능, 금융, 본사 등이 모여 있는 지역을 중심 업무 지구(CBD)라고 합니다.',
    topicCategory: '지리 - 도시 구조'
  },
  {
    id: 'social-9',
    subject: 'social',
    questionNo: 9,
    questionText: '다음 중 ㉠에 들어갈 내용으로 옳은 것은?',
    boxText: '지구촌 환경 문제: [ ㉠ ]\n• 북극해의 빙하 면적이 줄어들고 있다.\n• 투발루는 해수면 상승으로 국토 침수 문제를 겪고 있다.\n• 오스트레일리아의 산호초는 바닷물의 수온 상승으로 죽어가고 있다.',
    options: [
      { no: 1, text: '로컬 푸드' },
      { no: 2, text: '이촌 향도' },
      { no: 3, text: '지구 온난화' },
      { no: 4, text: '세계 문화 유산' }
    ],
    answer: 3,
    explanation: '온실가스 증가로 지구의 평균 기온이 상승하여 빙하 녹음, 해수면 상승 등을 유발하는 현상은 지구 온난화입니다.',
    topicCategory: '지리 - 지구촌 환경 문제'
  },
  {
    id: 'social-10',
    subject: 'social',
    questionNo: 10,
    questionText: '다음 중 ㉠에 들어갈 용어로 옳은 것은?',
    boxText: '㉠ (이)란 개인이 어떤 행동이나 판단을 할 때 기준으로 삼는 집단을 말한다. ㉠ 와/과 자신이 속한 집단이 일치하면 개인은 만족감과 자부심을 느끼지만, 일치하지 않으면 불만을 가지거나 갈등을 겪을 수 있다.',
    options: [
      { no: 1, text: '외집단' },
      { no: 2, text: '랜드마크' },
      { no: 3, text: '재사회화' },
      { no: 4, text: '준거 집단' }
    ],
    answer: 4,
    explanation: '개인이 판단이나 가치관 설정, 가치 지향의 기준으로 삼는 집단을 준거 집단이라고 합니다.',
    topicCategory: '사회학 - 사회화와 집단'
  },
  {
    id: 'social-11',
    subject: 'social',
    questionNo: 11,
    questionText: '다음 중 ㉠에 들어갈 내용으로 가장 적절한 것은?',
    boxText: '"사람 사는 곳은 다 똑같다."라는 말이 있듯이 모든 사회에는 공통적으로 나타나는 생활 양식이 있는데, 이러한 특징을 문화의 [ ㉠ ]이라고 한다. 어느 사회나 가족, 종교, 장례 등의 문화가 존재하는 것처럼요.',
    options: [
      { no: 1, text: '구체성' },
      { no: 2, text: '보편성' },
      { no: 3, text: '차별성' },
      { no: 4, text: '특수성' }
    ],
    answer: 2,
    explanation: '시공간을 초월하여 어느 인간 사회에서나 공통으로 발견되는 문화적 특성은 문화의 보편성입니다.',
    topicCategory: '사회학 - 문화의 속성'
  },
  {
    id: 'social-12',
    subject: 'social',
    questionNo: 12,
    questionText: '그래프는 빵 시장의 수요·공급 곡선을 나타낸다. 이에 대한 설명으로 옳은 것은?',
    boxText: '수요 곡선과 공급 곡선의 교점: 가격 2,000원, 수량 2만 개',
    options: [
      { no: 1, text: '균형 가격은 2,000원이다.' },
      { no: 2, text: '균형 거래량은 1만 개이다.' },
      { no: 3, text: '가격이 1,000원일 때 초과 공급이 발생한다.' },
      { no: 4, text: '가격이 3,000원일 때 초과 수요가 발생한다.' }
    ],
    answer: 1,
    explanation: '수요 곡선과 공급 곡선이 만나는 지점에서의 가격이 균형 가격(2,000원)이며, 균형 거래량은 2만 개입니다.',
    topicCategory: '경제 - 시장 가격의 결정'
  },
  {
    id: 'social-13',
    subject: 'social',
    questionNo: 13,
    questionText: '다음 중 A, B에 들어갈 민주 선거 원칙을 옳게 짝지은 것은?',
    boxText: '◦ [ A ] 는/은 유권자가 행사하는 투표권의 개수와 가치가 같아야 한다는 원칙으로 차등 선거와 반대된다.\n◦ [ B ] 는/은 유권자가 대리인을 거치지 않고 직접 투표소에 나가 투표해야 한다는 원칙으로 대리 선거와 반대된다.',
    options: [
      { no: 1, text: 'A: 보통 선거, B: 비밀 선거' },
      { no: 2, text: 'A: 보통 선거, B: 직접 선거' },
      { no: 3, text: 'A: 평등 선거, B: 비밀 선거' },
      { no: 4, text: 'A: 평등 선거, B: 직접 선거' }
    ],
    answer: 4,
    explanation: '표의 수와 가치 등등을 보장하는 것은 평등 선거, 본인이 직접 표를 행사하는 것은 직접 선거입니다.',
    topicCategory: '정치 - 민주 선거의 4대 원칙'
  },
  {
    id: 'social-14',
    subject: 'social',
    questionNo: 14,
    questionText: '다음 중 ㉠에 들어갈 법으로 옳은 것은?',
    boxText: '학습 주제: [ ㉠ ]\n◦ 사법(私法)의 한 종류이다.\n◦ 개인 간의 가족 관계, 재산 관계를 규율하며 재산권과 계약, 혼인과 이혼, 상속, 유언 등을 다룬다.',
    options: [
      { no: 1, text: '공법' },
      { no: 2, text: '민법' },
      { no: 3, text: '형법' },
      { no: 4, text: '행정법' }
    ],
    answer: 2,
    explanation: '개인 간의 재산 관계 및 가족 관계를 규율하는 가장 대표적인 사법(私法)은 민법입니다.',
    topicCategory: '법 - 법의 종류(민법)'
  },
  {
    id: 'social-15',
    subject: 'social',
    questionNo: 15,
    questionText: '다음 중 시장 경제 체제에 대한 일반적인 특징으로 적절하지 않은 것은?',
    options: [
      { no: 1, text: '사유 재산 제도를 인정한다.' },
      { no: 2, text: '국가가 모든 생산 수단을 소유한다.' },
      { no: 3, text: '시장 가격을 통해 경제 문제를 해결한다.' },
      { no: 4, text: '개인은 자유로운 경제 활동을 할 수 있다.' }
    ],
    answer: 2,
    explanation: '국가가 모든 생산 수단을 소유하고 경제활동을 중앙 통제하는 것은 통제(계획) 경제 체제의 특징입니다.',
    topicCategory: '경제 - 경제 체제'
  },
  {
    id: 'social-16',
    subject: 'social',
    questionNo: 16,
    questionText: '다음에서 설명하는 국제 사회의 행위 주체로 적절한 것은?',
    boxText: '◦ 국제 사회에서 가장 기본적인 행위 주체이다.\n◦ 국제법상 독립적인 주권을 가지고 외교 활동을 한다.',
    options: [
      { no: 1, text: '국가' },
      { no: 2, text: '다국적 기업' },
      { no: 3, text: '국제 비정부 기구' },
      { no: 4, text: '영향력 있는 개인' }
    ],
    answer: 1,
    explanation: '국제 사회에서 가장 기본적인 주체로서 주권을 바탕으로 외교 행위를 수행하는 주체는 국가입니다.',
    topicCategory: '정치 - 국제 사회의 행위 주체'
  },
  {
    id: 'social-17',
    subject: 'social',
    questionNo: 17,
    questionText: "밑줄 친 '이 시대'로 옳은 것은?",
    boxText: '<탁자식 고인돌>\n고인돌은 이 시대를 대표하는 유물이다. 규모가 큰 것은 덮개돌의 무게가 수십 톤에 달해 이를 조성하는 데 많은 노동력이 필요하였다.',
    options: [
      { no: 1, text: '구석기 시대' },
      { no: 2, text: '신석기 시대' },
      { no: 3, text: '청동기 시대' },
      { no: 4, text: '고려 시대' }
    ],
    answer: 3,
    explanation: '고인돌, 비파형 동검, 미송리식 토기 등은 청동기 시대를 대표하는 유물입니다.',
    topicCategory: '한국사 - 청동기 시대'
  },
  {
    id: 'social-18',
    subject: 'social',
    questionNo: 18,
    questionText: '다음 중 ㉠에 들어갈 나라로 옳은 것은?',
    boxText: '〈4~5세기 [ ㉠ ]의 역사〉\n소수림왕 (율령 반포) → 광개토 대왕 (\'영락\' 연호 사용) → 장수왕 (평양 천도)',
    options: [
      { no: 1, text: '동예' },
      { no: 2, text: '부여' },
      { no: 3, text: '조선' },
      { no: 4, text: '고구려' }
    ],
    answer: 4,
    explanation: '소수림왕, 광개토 대왕, 장수왕은 고구려의 전성기를 이끈 국왕들입니다.',
    topicCategory: '한국사 - 삼국 시대(고구려)'
  },
  {
    id: 'social-19',
    subject: 'social',
    questionNo: 19,
    questionText: '다음 중 ㉠에 들어갈 내용으로 옳은 것은?',
    boxText: '〈 [ ㉠ ] 의 전개 과정〉\n도요토미 히데요시의 조선 침략 → 선조의 의주 피란 → 이순신 장군의 한산도 대첩 → 일본군의 철수 결정',
    options: [
      { no: 1, text: '임진왜란' },
      { no: 2, text: '나당 전쟁' },
      { no: 3, text: '강화도 조약' },
      { no: 4, text: '안시성 전투' }
    ],
    answer: 1,
    explanation: '1592년 도요토미 히데요시의 침략으로 일어난 전쟁은 임진왜란입니다.',
    topicCategory: '한국사 - 조선 전개와 외침(임진왜란)'
  },
  {
    id: 'social-20',
    subject: 'social',
    questionNo: 20,
    questionText: '다음 설명에 해당하는 고려의 왕은?',
    boxText: '◦ 노비안검법을 시행하였다.\n◦ 관리 선발 제도로 과거제를 실시하였다.',
    options: [
      { no: 1, text: '광종' },
      { no: 2, text: '세조' },
      { no: 3, text: '광해군' },
      { no: 4, text: '연산군' }
    ],
    answer: 1,
    explanation: '노비안검법으로 왕권을 강화하고 쌍기의 제의를 받아들여 과거제를 도입한 고려의 왕은 광종입니다.',
    topicCategory: '한국사 - 고려의 기틀 확립'
  },
  {
    id: 'social-21',
    subject: 'social',
    questionNo: 21,
    questionText: "밑줄 친 '이들'에 해당하는 것은?",
    boxText: '이들은 고려 후기 원 간섭기에 등장한 친원적 성향의 지배 세력입니다. 음서 등을 통해 권력을 세습하였으며, 불법적으로 대규모 농장을 운영하였습니다.',
    options: [
      { no: 1, text: '별기군' },
      { no: 2, text: '화랑도' },
      { no: 3, text: '권문세족' },
      { no: 4, text: '급진 개화파' }
    ],
    answer: 3,
    explanation: '고려 후기 원 간섭기에 권력을 독점하고 대농장을 소유했던 지배층은 권문세족입니다.',
    topicCategory: '한국사 - 고려 후기 지배 세력'
  },
  {
    id: 'social-22',
    subject: 'social',
    questionNo: 22,
    questionText: '다음 중 ㉠에 들어갈 지역으로 옳은 것은?',
    boxText: '3·1 운동 이후 무장 독립 투쟁이 더욱 활발해졌다. 특히 1920년 10월, 김좌진과 홍범도 등이 이끄는 독립군 연합 부대는 [ ㉠ ] 일대에서 일본군에 승리하였다.',
    options: [
      { no: 1, text: '경주' },
      { no: 2, text: '평양' },
      { no: 3, text: '상하이' },
      { no: 4, text: '청산리' }
    ],
    answer: 4,
    explanation: '1920년 10월 김좌진, 홍범도 등의 독립군 연합부대가 만주 청산리 계곡에서 일본군을 대파한 전투는 청산리 대첩입니다.',
    topicCategory: '한국사 - 일제강점기 무장 독립 투쟁'
  },
  {
    id: 'social-23',
    subject: 'social',
    questionNo: 23,
    questionText: '다음 중 ㉠에 들어갈 내용으로 옳은 것은?',
    boxText: '자료는 김홍도가 씨름판의 모습을 묘사한 것이다. 조선 후기에는 이처럼 서민의 일상생활을 생동감 있게 표현한 [ ㉠ ] 이/가 널리 유행하였다.',
    options: [
      { no: 1, text: '금관' },
      { no: 2, text: '풍속화' },
      { no: 3, text: '상감 청자' },
      { no: 4, text: '비파형 동검' }
    ],
    answer: 2,
    explanation: '조선 후기 김홍도, 신윤복 등이 서민들의 삶이나 풍속을 생생하게 담아낸 회화 형식은 풍속화입니다.',
    topicCategory: '한국사 - 조선 후기 문화'
  },
  {
    id: 'social-24',
    subject: 'social',
    questionNo: 24,
    questionText: '다음 제시어와 공통으로 관련 있는 단체는?',
    boxText: '제시어: 1896년 / 서재필 / 만민 공동회 / 관민 공동회 / 헌의 6조',
    options: [
      { no: 1, text: '삼별초' },
      { no: 2, text: '통신사' },
      { no: 3, text: '독립 협회' },
      { no: 4, text: '삼청 교육대' }
    ],
    answer: 3,
    explanation: '1896년 서재필 등이 설립하여 독립문 건립, 만민공동회 개최, 헌의 6조 결의 등을 추진한 단체는 독립 협회입니다.',
    topicCategory: '한국사 - 근대 개화기 단체'
  },
  {
    id: 'social-25',
    subject: 'social',
    questionNo: 25,
    questionText: '다음 사건이 일어난 시기는?',
    boxText: '◦ 경제 개발 5개년 계획 추진\n◦ 7·4 남북 공동 성명 발표\n◦ 유신 헌법 제정',
    options: [
      { no: 1, text: '김대중 정부' },
      { no: 2, text: '김영삼 정부' },
      { no: 3, text: '노태우 정부' },
      { no: 4, text: '박정희 정부' }
    ],
    answer: 4,
    explanation: '경제개발 5개년 계획, 1972년 7·4 남북공동성명 및 10월 유신 헌법 제정이 이루어진 시기는 박정희 정부입니다.',
    topicCategory: '한국사 - 현대사'
  }
];
