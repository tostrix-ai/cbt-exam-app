import { Question } from '../../types';

export const ETHICS_QUESTIONS: Question[] = [
  {
    id: 'ethics-1',
    subject: 'ethics',
    questionNo: 1,
    questionText: '다음에서 설명하는 인간 본성에 대한 관점은?',
    boxText: '어린아이가 우물에 빠지려고 하는 것을 본다면, 누구나 곧바로 달려가서 그 아이를 구하려 할 것이다. 이런 선한 마음은 태어날 때부터 있는 것이다.',
    options: [
      { no: 1, text: '성선설' },
      { no: 2, text: '성악설' },
      { no: 3, text: '백지설' },
      { no: 4, text: '성무선악설' }
    ],
    answer: 1,
    explanation: '인간은 태어날 때부터 선한 본성을 지니고 태어난다는 관점은 성선설(맹자)입니다.',
    topicCategory: '인간과 도덕 - 인간의 본성'
  },
  {
    id: 'ethics-2',
    subject: 'ethics',
    questionNo: 2,
    questionText: '다음에서 소개하는 인물은?',
    boxText: '◆ 도덕 인물 카드 ◆\n• 근대 서양 철학자\n• 의무론을 대표함.\n• 인간이 따라야 할 도덕 법칙이 있음을 강조함.',
    options: [
      { no: 1, text: '맹자' },
      { no: 2, text: '칸트' },
      { no: 3, text: '공자' },
      { no: 4, text: '소크라테스' }
    ],
    answer: 2,
    explanation: '정언 명령과 도덕 법칙, 의무론적 윤리를 정립한 대표적인 근대 서양 철학자는 칸트입니다.',
    topicCategory: '도덕 사상 - 의무론(칸트)'
  },
  {
    id: 'ethics-3',
    subject: 'ethics',
    questionNo: 3,
    questionText: '㉠에 공통으로 들어갈 개념으로 가장 적절한 것은?',
    boxText: '( ㉠ )은/는 몸이나 마음의 아픔과 괴로움을 의미한다. ( ㉠ )을/를 극복하기 위해 노력하면 마음의 평화를 얻는 데 도움이 된다. 그러므로 ( ㉠ )의 원인을 찾아 해결하려는 긍정적인 자세가 필요하다.',
    options: [
      { no: 1, text: '휴식' },
      { no: 2, text: '고통' },
      { no: 3, text: '복지' },
      { no: 4, text: '회복' }
    ],
    answer: 2,
    explanation: '몸이나 마음의 아픔과 괴로움의 상태를 의미하는 개념은 고통입니다.',
    topicCategory: '자아 실현 - 고통의 극복'
  },
  {
    id: 'ethics-4',
    subject: 'ethics',
    questionNo: 4,
    questionText: '올바른 자아 정체성 형성을 위한 노력으로 적절한 것을 <보기>에서 고른 것은?',
    boxText: '<보기>\nㄱ. 자신의 적성과 가치관을 파악한다.\nㄴ. 타인의 조언을 무조건 받아들인다.\nㄷ. 자신이 경험한 것은 항상 옳다고 고집한다.\nㄹ. 자신의 역할을 알고 이에 대한 책임을 다한다.',
    options: [
      { no: 1, text: 'ㄱ, ㄴ' },
      { no: 2, text: 'ㄱ, ㄹ' },
      { no: 3, text: 'ㄴ, ㄷ' },
      { no: 4, text: 'ㄷ, ㄹ' }
    ],
    answer: 2,
    explanation: '올바른 자아 정체성을 위해서는 주체적으로 적성과 가치관을 파악하고(ㄱ), 사회적 역할과 책임을 성실히 수행해야 합니다(ㄹ).',
    topicCategory: '자아 실현 - 자아 정체성'
  },
  {
    id: 'ethics-5',
    subject: 'ethics',
    questionNo: 5,
    questionText: '다음 중 도덕 판단에 해당하는 것은?',
    options: [
      { no: 1, text: '포도는 과일이다.' },
      { no: 2, text: '내 혈액형은 O형이다.' },
      { no: 3, text: '생명을 존중하는 것은 옳다.' },
      { no: 4, text: '한라산은 제주특별자치도에 있다.' }
    ],
    answer: 3,
    explanation: "①, ②, ④는 사실 여부를 확인하는 '사실 판단'이며, ③번은 옳고 그름이나 당위를 판단하는 '도덕 판단'입니다.",
    topicCategory: '도덕적 추론 - 도덕 판단'
  },
  {
    id: 'ethics-6',
    subject: 'ethics',
    questionNo: 6,
    questionText: "표에서 행복을 위한 좋은 습관을 형성하는 방법으로 적절한 것만을 모두 '✓' 표시한 학생은?",
    boxText: '방법 | A | B | C | D\n• 일상의 작은 일에도 감사한다. | | ✓ | | ✓\n• 자기 행동의 옳고 그름을 성찰한다. | ✓ | | ✓ | ✓\n• 조금이라도 어려운 일은 무조건 피한다. | | | ✓ | ',
    options: [
      { no: 1, text: 'A' },
      { no: 2, text: 'B' },
      { no: 3, text: 'C' },
      { no: 4, text: 'D' }
    ],
    answer: 4,
    explanation: '일상의 감사, 행동의 도덕적 성찰은 긍정 습관이며, 어려운 일을 무조건 피하는 것은 바람직하지 않으므로 D 학생이 올바르게 체크했습니다.',
    topicCategory: '자아 실현 - 행복과 습관'
  },
  {
    id: 'ethics-7',
    subject: 'ethics',
    questionNo: 7,
    questionText: '다음 중 화목한 가정을 이루기 위한 가족 간의 바람직한 소통 태도로 가장 적절한 것은?',
    options: [
      { no: 1, text: '대화 중에 상대의 말을 끊어요.' },
      { no: 2, text: '불평이나 잔소리를 많이 해요.' },
      { no: 3, text: '일방적으로 내가 하고 싶은 말만 해요.' },
      { no: 4, text: '상대의 말에 집중하고 공감해요.' }
    ],
    answer: 4,
    explanation: '상대방의 의견에 집중하고 경청하며 감정에 공감해 주는 태도가 바람직한 가족 소통 방식입니다.',
    topicCategory: '가정·이웃 윤리 - 가족 소통'
  },
  {
    id: 'ethics-8',
    subject: 'ethics',
    questionNo: 8,
    questionText: '다음에서 강조하는 덕목으로 가장 적절한 것은?',
    boxText: '<친구 관계와 관련된 사자성어>\n◦ 붕우유신(朋友有信)  ◦ 교우이신(交友以信)',
    options: [
      { no: 1, text: '믿음' },
      { no: 2, text: '준법' },
      { no: 3, text: '효도' },
      { no: 4, text: '절약' },
    ],
    answer: 1,
    explanation: "붕우유신, 교우이신은 모두 친구 사이에 지켜야 할 '믿음(信)'을 의미합니다.",
    topicCategory: '사회·이웃 윤리 - 친구 관계'
  },
  {
    id: 'ethics-9',
    subject: 'ethics',
    questionNo: 9,
    questionText: '다음 중 청소년기의 바람직한 성(性) 윤리로 적절하지 않은 것은?',
    options: [
      { no: 1, text: '양성평등 의식을 가져야 한다.' },
      { no: 2, text: '성적 자기 결정권을 무시한다.' },
      { no: 3, text: '성 역할에 관한 고정관념에서 벗어난다.' },
      { no: 4, text: '상대방을 인격을 지닌 인간으로 존중한다.' }
    ],
    answer: 2,
    explanation: '자신과 타인의 성적 자기 결정권을 존중하고 신중하게 행사하는 것이 바람직한 성 윤리입니다.',
    topicCategory: '청소년 윤리 - 성 윤리'
  },
  {
    id: 'ethics-10',
    subject: 'ethics',
    questionNo: 10,
    questionText: '㉠에 들어갈 내용으로 적절하지 않은 것은?',
    boxText: '△△아파트 공고문: 이웃을 위해 지켜주세요.\n◦ 층간 소음 줄이기\n◦ [ ㉠ ]\n...(이하 생략)...',
    options: [
      { no: 1, text: '주차 구역 지키기' },
      { no: 2, text: '분리배출 철저히 하기' },
      { no: 3, text: '외출 시 반려동물 목줄 착용시키기' },
      { no: 4, text: '안 쓰는 물건을 공용 복도에 방치하기' }
    ],
    answer: 4,
    explanation: '공용 복도에 물건을 방치하는 것은 통행을 방해하고 통로를 막아 이웃에게 피해를 주므로 배려 행동이 아닙니다.',
    topicCategory: '사회·이웃 윤리 - 공동체 예절'
  },
  {
    id: 'ethics-11',
    subject: 'ethics',
    questionNo: 11,
    questionText: '다음은 학생의 일기이다. 밑줄 친 ㉠~㉣ 중 환경친화적인 행동으로 적절하지 않은 것은?',
    boxText: '2026년 ○월 ○일 날씨 맑음\n오늘 친구와 약속이 있어 일어나자마자 ㉠<u>수돗물을 계속 틀은 채로 양치를 하고</u>, ㉡<u>다회용 컵에 음료수를 담아서 가방을 챙겼다</u>. 그리고 ㉢<u>대중교통을 이용해 약속 장소로 갔다</u>. 친구와 즐거운 시간을 보낸 후 마트에 들러 ㉣<u>친환경 마크 제품을 구입했다</u>.',
    options: [
      { no: 1, text: '㉠' },
      { no: 2, text: '㉡' },
      { no: 3, text: '㉢' },
      { no: 4, text: '㉣' }
    ],
    answer: 1,
    explanation: '수돗물을 틀어 놓은 채 양치하는 것은 수자원을 낭비하는 행동으로 친환경적이지 않습니다.',
    topicCategory: '생명·환경 윤리 - 환경 보호'
  },
  {
    id: 'ethics-12',
    subject: 'ethics',
    questionNo: 12,
    questionText: '㉠에 들어갈 개념으로 가장 적절한 것은?',
    boxText: '( ㉠ )이란 인간으로서 존엄성을 누리기 위해 당연히 가지는 기본적이고 보편적인 권리를 의미한다.',
    options: [
      { no: 1, text: '경쟁' },
      { no: 2, text: '인권' },
      { no: 3, text: '독단' },
      { no: 4, text: '차별' }
    ],
    answer: 2,
    explanation: '인간이라는 이유만으로 누구나 가지는 기본적인 권리를 인권이라고 합니다.',
    topicCategory: '사회·국가 윤리 - 인권 존중'
  },
  {
    id: 'ethics-13',
    subject: 'ethics',
    questionNo: 13,
    questionText: '다음 중 다문화 사회에서 필요한 자세로 가장 적절한 것은?',
    options: [
      { no: 1, text: '문화적 다양성을 존중한다.' },
      { no: 2, text: '자기 문화를 항상 비하한다.' },
      { no: 3, text: '다른 문화를 비판 없이 동경한다.' },
      { no: 4, text: '자기 문화만 우수하다고 주장한다.' }
    ],
    answer: 1,
    explanation: '서로 다른 문화적 배경과 가치를 인정하고 다양성을 존중하는 다문화 포용 태도가 필요합니다.',
    topicCategory: '다문화 윤리 - 문화 다양성'
  },
  {
    id: 'ethics-14',
    subject: 'ethics',
    questionNo: 14,
    questionText: '갈등을 평화적으로 해결하기 위한 태도로 적절한 것을 <보기>에서 고른 것은?',
    boxText: '<보기>\nㄱ. 자기 의견만 옳다고 주장한다.\nㄴ. 대화 과정에서 열린 마음을 지닌다.\nㄷ. 상대방을 이겨야 할 대상으로만 여긴다.\nㄹ. 합리적인 해결책을 찾기 위해 함께 노력한다.',
    options: [
      { no: 1, text: 'ㄱ, ㄴ' },
      { no: 2, text: 'ㄱ, ㄷ' },
      { no: 3, text: 'ㄴ, ㄹ' },
      { no: 4, text: 'ㄷ, ㄹ' }
    ],
    answer: 3,
    explanation: '평화적 갈등 해결을 위해서는 상호 존중 및 열린 자세(ㄴ)와 합리적이고 상생 가능한 대안을 공동 모색하는 태도(ㄹ)가 요구됩니다.',
    topicCategory: '사회 윤리 - 평화적 갈등 해결'
  },
  {
    id: 'ethics-15',
    subject: 'ethics',
    questionNo: 15,
    questionText: "밑줄 친 ㉠이 갖추어야 할 자세로 가장 적절한 것은?",
    boxText: '오늘날 세계 각국은 서로 긴밀하게 연결되어 영향을 주고받는다. 더불어 사는 지구 공동체를 만들기 위해서 우리는 ㉠<u>세계 시민</u>이 되어야 한다.',
    options: [
      { no: 1, text: '인류애' },
      { no: 2, text: '우월감' },
      { no: 3, text: '무책임' },
      { no: 4, text: '인종 차별' }
    ],
    answer: 1,
    explanation: '지구촌 구성원으로서 세계적 문제에 관심을 가지고 인류 전체를 사랑하는 인류애가 세계 시민의 필수 자세입니다.',
    topicCategory: '지구촌 윤리 - 세계 시민 의식'
  },
  {
    id: 'ethics-16',
    subject: 'ethics',
    questionNo: 16,
    questionText: '다음에서 설명하는 사이버 공간의 특징은?',
    boxText: '사이버 공간에서는 자신이 누구인지 밝히지 않을 수 있다. 자신의 신분이나 정체성을 드러내지 않고 활동할 수 있기 때문에 무책임한 행동을 하기 쉽다.',
    options: [
      { no: 1, text: '공유성' },
      { no: 2, text: '신속성' },
      { no: 3, text: '익명성' },
      { no: 4, text: '민감성' }
    ],
    answer: 3,
    explanation: '자신의 정체성이나 이름, 신분을 감출 수 있는 사이버 공간의 특성을 익명성이라고 합니다.',
    topicCategory: '정보 윤리 - 사이버 공간의 특성'
  },
  {
    id: 'ethics-17',
    subject: 'ethics',
    questionNo: 17,
    questionText: '다음 중 폭력에 해당하는 것은?',
    options: [
      { no: 1, text: '감사 편지 쓰기' },
      { no: 2, text: '자발적으로 봉사하기' },
      { no: 3, text: '선행을 칭찬하기' },
      { no: 4, text: '강제로 심부름시키기' }
    ],
    answer: 4,
    explanation: '상대방의 자유 의사에 반하여 위협이나 강요로 일을 시키는 것은 학교 폭력/언어·신체·심리적 폭력에 해당합니다.',
    topicCategory: '사회 윤리 - 폭력 예방'
  },
  {
    id: 'ethics-18',
    subject: 'ethics',
    questionNo: 18,
    questionText: '(가), (나)의 특징으로 옳은 것은?',
    boxText: '국가를 바라보는 관점:\n(가) 소극적 국가 (야경국가 - 치안과 국방 중심)\n(나) 적극적 국가 (복지국가 - 복지와 사회보장 확대)',
    options: [
      { no: 1, text: '(가): 국가가 국민 생활에 최대한 개입한다.' },
      { no: 2, text: '(가): 국가가 개인이 자유보다 평등을 최우선으로 추구한다.' },
      { no: 3, text: '(나): 국가는 국토방위와 치안유지에만 힘쓴다.' },
      { no: 4, text: '(나): 국가는 국민을 위해 광범위한 복지정책을 시행한다.' }
    ],
    answer: 4,
    explanation: '적극적 국가(복지국가)관은 국민의 인간다운 삶과 기본권 보장을 위해 광범위한 복지·보건·사회 정책을 적극 시행합니다.',
    topicCategory: '국가 윤리 - 국가관'
  },
  {
    id: 'ethics-19',
    subject: 'ethics',
    questionNo: 19,
    questionText: '㉠에 들어갈 용어로 옳은 것은?',
    boxText: '수업 주제: [ ㉠ ]\n• 의미: 정의롭지 못한 법이나 정책을 바꾸기 위해 공개적이고 평화적인 방법으로 법이나 정책을 위반하는 행위\n• 사례: 간디의 소금 행진',
    options: [
      { no: 1, text: '선거 참여' },
      { no: 2, text: '시민 불복종' },
      { no: 3, text: '집단 따돌림' },
      { no: 4, text: '사이버 폭력' }
    ],
    answer: 2,
    explanation: '부정의한 법률이나 정책에 비폭력적·공개적으로 저항하는 평화적 민주 행위는 시민 불복종입니다.',
    topicCategory: '사회 윤리 - 시민 불복종'
  },
  {
    id: 'ethics-20',
    subject: 'ethics',
    questionNo: 20,
    questionText: '다음 퀴즈에 대한 정답으로 가장 적절한 것은?',
    boxText: '말풍선: "개인이나 집단이 자기 이익을 얻고자 지위나 권한을 부당하게 사용하는 것을 방지하기 위해 요구되는 덕목은 무엇일까요?"',
    options: [
      { no: 1, text: '부패' },
      { no: 2, text: '용서' },
      { no: 3, text: '청렴' },
      { no: 4, text: '해악' }
    ],
    answer: 3,
    explanation: '탐욕이나 부정부패에 빠지지 않고 정직하고 깨끗하게 공무나 직무를 수행하는 덕목은 청렴입니다.',
    topicCategory: '사회 윤리 - 청렴과 부패 방지'
  },
  {
    id: 'ethics-21',
    subject: 'ethics',
    questionNo: 21,
    questionText: '다음 중 북한에서 이탈한 주민을 대하는 올바른 자세로 가장 적절한 것은?',
    options: [
      { no: 1, text: '편견을 가지고 무시한다.' },
      { no: 2, text: '적대시하거나 거부감을 갖는다.' },
      { no: 3, text: '남한 사회에 잘 적응할 수 있도록 돕는다.' },
      { no: 4, text: '도움이 필요한 부분에 무관심하게 대응한다.' }
    ],
    answer: 3,
    explanation: '북한이탈주민이 이웃으로서 남한 사회와 이웃에 안정적으로 정착하도록 열린 마음으로 지원하는 것이 올바른 태도입니다.',
    topicCategory: '통일 윤리 - 북한이탈주민'
  },
  {
    id: 'ethics-22',
    subject: 'ethics',
    questionNo: 22,
    questionText: '밑줄 친 ㉠에 해당하는 것을 <보기>에서 고른 것은?',
    boxText: '통일 한국은 ㉠<u>인류가 보편적으로 추구해 온 기본 가치</u>를 실현할 때 통일 한국 구성원들의 인간다운 삶을 보장할 수 있다.\n<보기>\nㄱ. 자유    ㄴ. 평등    ㄷ. 무력    ㄹ. 독재',
    options: [
      { no: 1, text: 'ㄱ, ㄴ' },
      { no: 2, text: 'ㄱ, ㄷ' },
      { no: 3, text: 'ㄴ, ㄹ' },
      { no: 4, text: 'ㄷ, ㄹ' }
    ],
    answer: 1,
    explanation: '인류가 공동으로 추구해 온 보편적 가치는 자유(ㄱ)와 평등(ㄴ), 평화, 인권 등입니다.',
    topicCategory: '통일 윤리 - 통일의 가치'
  },
  {
    id: 'ethics-23',
    subject: 'ethics',
    questionNo: 23,
    questionText: '㉠에 들어갈 내용으로 가장 적절한 것은?',
    boxText: '보고서 주제: [ ㉠ ]\n1. 해수면 상승\n2. 오존층의 파괴\n3. 지하자원 고갈',
    options: [
      { no: 1, text: '양성평등' },
      { no: 2, text: '남북통일' },
      { no: 3, text: '세대 차이' },
      { no: 4, text: '환경 문제' }
    ],
    answer: 4,
    explanation: '해수면 상승, 오존층 파괴, 자원 고갈은 지구촌 인류가 직면한 대표적인 생태계·환경 문제 항목들입니다.',
    topicCategory: '생명·환경 윤리 - 환경 문제'
  },
  {
    id: 'ethics-24',
    subject: 'ethics',
    questionNo: 24,
    questionText: '㉠에 공통으로 들어갈 개념은?',
    boxText: '◦ ( ㉠ )은/는 생명 활동이 정지되어 회복할 수 없는 상태를 의미함.\n◦ 도가 사상가인 장자는 ( ㉠ )이/가 사계절의 변화와 같으며 자연스러운 과정이므로 너무 슬퍼할 일이 아니라고 주장함.',
    options: [
      { no: 1, text: '희망' },
      { no: 2, text: '질병' },
      { no: 3, text: '죽음' },
      { no: 4, text: '출생' }
    ],
    answer: 3,
    explanation: '생명 활동의 완전한 정지를 의미하며 장자가 사계절의 섭리이자 자연스러운 이치로 언급한 개념은 죽음입니다.',
    topicCategory: '생명 윤리 - 생과 죽음'
  },
  {
    id: 'science-25',
    subject: 'ethics',
    questionNo: 25,
    questionText: '다음에서 설명하는 과학 기술의 긍정적인 영향으로 가장 적절한 것은?',
    boxText: '인류는 백신을 개발함으로써 과거 공포의 대상이었던 일부 전염병을 더 이상 두려워하지 않게 되었다. 또한 장기 이식 수술 기술이나 유전자를 이용한 치료 방법도 개발하였다.',
    options: [
      { no: 1, text: '노동시간 단축' },
      { no: 2, text: '자연재해의 변화 예측' },
      { no: 3, text: '인간 소외 심화' },
      { no: 4, text: '건강 증진과 수명 연장' }
    ],
    answer: 4,
    explanation: '백신 및 의료·유전자 이식 기술의 발전은 질병 퇴치와 인류의 건강 증진, 수명 연장에 기여하였습니다.',
    topicCategory: '과학·기술 윤리 - 과학의 영향'
  }
];
