import { Question } from '../../types';

export const ENGLISH_QUESTIONS: Question[] = [
  {
    id: 'english-1',
    subject: 'english',
    questionNo: 1,
    questionText: '다음 중 밑줄 친 단어의 뜻으로 가장 적절한 것은?',
    boxText: 'Modern cameras are very <u>simple</u> to use.',
    options: [
      { no: 1, text: '단순한' },
      { no: 2, text: '무거운' },
      { no: 3, text: '신기한' },
      { no: 4, text: '어려운' }
    ],
    answer: 1,
    explanation: "'simple'은 '단순한', '쉬운'이라는 의미입니다.",
    topicCategory: '어휘 - 기본 단어 의미'
  },
  {
    id: 'english-2',
    subject: 'english',
    questionNo: 2,
    questionText: '다음 중 밑줄 친 두 단어의 의미 관계와 다른 것은?',
    boxText: 'The mouse is <u>tiny</u> and the elephant is <u>huge</u>.',
    options: [
      { no: 1, text: 'cheap － expensive' },
      { no: 2, text: 'far － long' },
      { no: 3, text: 'low － high' },
      { no: 4, text: 'thin － thick' }
    ],
    answer: 2,
    explanation: "tiny(아주 작은)와 huge(거대한)는 반의어 관계입니다. ①, ③, ④도 반의어 관계이지만, ② far(멀리)와 long(긴)은 반의어 관계가 아닙니다.",
    topicCategory: '어휘 - 유의어/반의어'
  },
  {
    id: 'english-3',
    subject: 'english',
    questionNo: 3,
    questionText: '다음 중 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.',
    boxText: 'James is good at soccer, but he _____ good at baseball.',
    options: [
      { no: 1, text: 'are' },
      { no: 2, text: "aren't" },
      { no: 3, text: 'do' },
      { no: 4, text: "isn't" }
    ],
    answer: 4,
    explanation: "주어가 3인칭 단수 'he'이고, 역접 접속사 'but'으로 부정 형태가 와야 하므로 'isn't'가 적절합니다.",
    topicCategory: '문법 - be동사 부정문'
  },
  {
    id: 'english-4',
    subject: 'english',
    questionNo: 4,
    questionText: '다음 중 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.',
    boxText: "You should leave now, _____ you'll miss the train.",
    options: [
      { no: 1, text: 'in' },
      { no: 2, text: 'or' },
      { no: 3, text: 'to' },
      { no: 4, text: 'with' }
    ],
    answer: 2,
    explanation: "'명령문/당위문 + or ~'는 '...하라, 그렇지 않으면 ~할 것이다'라는 의미입니다.",
    topicCategory: '문법 - 접속사 or'
  },
  {
    id: 'english-5',
    subject: 'english',
    questionNo: 5,
    questionText: '다음 중 대화의 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.',
    boxText: 'A: _____ should I do to stay healthy?\nB: You should exercise regularly.',
    options: [
      { no: 1, text: 'Who' },
      { no: 2, text: 'Why' },
      { no: 3, text: 'What' },
      { no: 4, text: 'Where' }
    ],
    answer: 3,
    explanation: "'건강을 유지하기 위해 무엇을 해야 하나요?'라고 물을 때 의문사 'What'이 들어갑니다.",
    topicCategory: '의사소통 - 의문사 질문'
  },
  {
    id: 'english-6',
    subject: 'english',
    questionNo: 6,
    questionText: '다음 중 대화의 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.',
    boxText: "A: I'm so hungry.\nB: Why don't we have some pizza?\nA: _____.",
    options: [
      { no: 1, text: 'Me, neither' },
      { no: 2, text: "No, they don't" },
      { no: 3, text: 'That would be great' },
      { no: 4, text: "It's good to see her" }
    ],
    answer: 3,
    explanation: "'Why don't we ~?'(우리 ~하는 게 어때?)라는 제안에 동의하고 수락하는 응답으로 'That would be great'(좋은 생각이야)가 적절합니다.",
    topicCategory: '의사소통 - 제안과 수락'
  },
  {
    id: 'english-7',
    subject: 'english',
    questionNo: 7,
    questionText: '다음 중 빈칸에 공통으로 들어갈 말로 가장 적절한 것은?',
    boxText: '◦ I _____ reading comic books.\n◦ She met her first _____ at the bus stop.',
    options: [
      { no: 1, text: 'love' },
      { no: 2, text: 'press' },
      { no: 3, text: 'ring' },
      { no: 4, text: 'shout' }
    ],
    answer: 1,
    explanation: "첫 문장의 'love'는 '좋아하다', 두 번째 문장의 'first love'는 '첫사랑'이라는 뜻입니다.",
    topicCategory: '어휘 - 다의어'
  },
  {
    id: 'english-8',
    subject: 'english',
    questionNo: 8,
    questionText: '다음은 학급 활동 계획표이다. 4월의 활동은?',
    boxText: 'March: play basketball\nApril: take pictures\nMay: watch a movie\nJune: go hiking',
    options: [
      { no: 1, text: '농구하기' },
      { no: 2, text: '사진 찍기' },
      { no: 3, text: '영화 보기' },
      { no: 4, text: '등산하기' }
    ],
    answer: 2,
    explanation: "April(4월)의 활동은 'take pictures'(사진 찍기)입니다.",
    topicCategory: '읽기 - 계획표 파악'
  },
  {
    id: 'english-9',
    subject: 'english',
    questionNo: 9,
    questionText: '그림으로 보아 다음 빈칸에 들어갈 말로 가장 적절한 것은?',
    boxText: 'A: What is the boy doing?\nB: He is _____.',
    options: [
      { no: 1, text: 'baking cookies' },
      { no: 2, text: 'throwing a ball' },
      { no: 3, text: 'watering flowers' },
      { no: 4, text: 'playing badminton' }
    ],
    answer: 3,
    explanation: "그림에서 소년이 물뿌리개로 꽃에 물을 주고 있으므로 'watering flowers'가 정답입니다.",
    topicCategory: '읽기 - 그림에 맞는 행동'
  },
  {
    id: 'english-10',
    subject: 'english',
    questionNo: 10,
    questionText: '다음 대화가 끝난 후 두 사람이 함께 할 일은?',
    boxText: 'A: I heard the new singer has a concert this Saturday.\nB: Wow! I want to go there.\nA: Me, too. Shall we buy tickets right now?\nB: Okay. Let’s go!',
    options: [
      { no: 1, text: '식사하러 가기' },
      { no: 2, text: '책 빌리러 가기' },
      { no: 3, text: '테니스 치러 가기' },
      { no: 4, text: '티켓 구매하러 가기' }
    ],
    answer: 4,
    explanation: "A가 'Shall we buy tickets right now?'(지금 바로 티켓 사러 갈까?)라고 묻고 B가 동의했으므로 함께 할 일은 티켓 구매입니다.",
    topicCategory: '의사소통 - 향후 행동 파악'
  },
  {
    id: 'english-11',
    subject: 'english',
    questionNo: 11,
    questionText: '다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?',
    boxText: "A: I made this sweater for you.\nB: Wow, I love the color. Thanks!\nA: You're welcome. _____.",
    options: [
      { no: 1, text: "She'll teach them" },
      { no: 2, text: "We'll look for him" },
      { no: 3, text: "I'm glad you like it" },
      { no: 4, text: "He's my favorite player" }
    ],
    answer: 3,
    explanation: "선물을 주고 상대방이 마음에 들어할 때 감사 표시에 답변하는 가장 자연스러운 표현은 'I'm glad you like it'(네가 마음에 들어해서 기뻐)입니다.",
    topicCategory: '의사소통 - 감사에 대한 답변'
  },
  {
    id: 'english-12',
    subject: 'english',
    questionNo: 12,
    questionText: '다음 대화의 주제로 가장 적절한 것은?',
    boxText: "A: How do you feel about the self-driving car?\nB: I think it's good. It's convenient.\nA: I agree, but it could be dangerous.",
    options: [
      { no: 1, text: '전기 자전거' },
      { no: 2, text: '보행자 신호등' },
      { no: 3, text: '도로 교통 표지판' },
      { no: 4, text: '자율 주행 자동차' }
    ],
    answer: 4,
    explanation: "'self-driving car'에 대한 생각과 의견을 나누고 있으므로 대화의 주제는 '자율 주행 자동차'입니다.",
    topicCategory: '독해 - 대화의 주제'
  },
  {
    id: 'english-13',
    subject: 'english',
    questionNo: 13,
    questionText: '다음 봉사 활동 계획서를 보고 알 수 없는 것은?',
    boxText: '[Our Volunteer Plan]\n◦ When: May 3rd, 2:00 p.m.\n◦ Where: The Children\'s Hospital\n◦ What: Reading books to children',
    options: [
      { no: 1, text: '활동 날짜' },
      { no: 2, text: '활동 장소' },
      { no: 3, text: '활동 내용' },
      { no: 4, text: '활동 비용' }
    ],
    answer: 4,
    explanation: "When(날짜/시간), Where(장소), What(내용)은 제시되어 있으나 활동 비용에 대한 정보는 나와 있지 않습니다.",
    topicCategory: '독해 - 양식/안내문 내용 파악'
  },
  {
    id: 'english-14',
    subject: 'english',
    questionNo: 14,
    questionText: '다음 방송의 목적으로 가장 적절한 것은?',
    boxText: 'This is an announcement for all students. Music classes next week will be moved from Room 201 to Room 305. Thank you for your attention.',
    options: [
      { no: 1, text: '문화의 날 행사 안내' },
      { no: 2, text: '수업 장소 변경 안내' },
      { no: 3, text: '방송부원 모집 안내' },
      { no: 4, text: '학생회 선거 안내' }
    ],
    answer: 2,
    explanation: "다음 주 음악 수업 교실이 201호에서 305호로 변경된다고 알리는 방송이므로 '수업 장소 변경 안내'가 정답입니다.",
    topicCategory: '독해 - 안내문 목적'
  },
  {
    id: 'english-15',
    subject: 'english',
    questionNo: 15,
    questionText: '다음 대화에서 B가 고양이를 선호하는 이유는?',
    boxText: 'A: Which do you prefer, cats or dogs?\nB: I prefer cats, because I think they are cute.\nA: I think so, too.',
    options: [
      { no: 1, text: '귀여워서' },
      { no: 2, text: '영리해서' },
      { no: 3, text: '조용해서' },
      { no: 4, text: '활발해서' }
    ],
    answer: 1,
    explanation: "B가 'because I think they are cute'(귀엽다고 생각해서)라고 말했으므로 고양이를 선호하는 이유는 '귀여워서'입니다.",
    topicCategory: '독해 - 이유 파악'
  },
  {
    id: 'english-16',
    subject: 'english',
    questionNo: 16,
    questionText: '다음 Moser lamp에 대한 설명과 일치하지 않는 것은?',
    boxText: 'The Moser lamp is used in many homes in Africa and Asia. It was invented by Alfredo Moser. This lamp is easy to make and eco-friendly. It can light up a room without using electricity. It is also safe because it cannot start a fire.',
    options: [
      { no: 1, text: 'Alfredo Moser에 의해 발명되었다.' },
      { no: 2, text: '쉽게 만들 수 있고 환경친화적이다.' },
      { no: 3, text: '전기를 사용하지 않고 방을 밝힐 수 있다.' },
      { no: 4, text: '화재의 위험이 있어 안전하지 않다.' }
    ],
    answer: 4,
    explanation: "'It is also safe because it cannot start a fire'(불을 일으키지 않기 때문에 안전하다)라고 서술되었으므로 ④번은 일치하지 않습니다.",
    topicCategory: '독해 - 세부 내용 일치'
  },
  {
    id: 'english-17',
    subject: 'english',
    questionNo: 17,
    questionText: '다음 글에서 non la에 대해 언급된 내용이 아닌 것은?',
    boxText: 'People in Vietnam commonly wear a hat called the non la. It is made of large leaves. The shape of the hat looks similar to a cone. During the hot season, it protects the skin from the strong sun. When it rains, people use it as an umbrella.',
    options: [
      { no: 1, text: '소재' },
      { no: 2, text: '모양' },
      { no: 3, text: '가격' },
      { no: 4, text: '용도' }
    ],
    answer: 3,
    explanation: "소재(large leaves), 모양(cone), 용도(sun/rain protection)는 나와 있지만, 가격에 대한 언급은 없습니다.",
    topicCategory: '독해 - 세부 정보 파악'
  },
  {
    id: 'english-18',
    subject: 'english',
    questionNo: 18,
    questionText: '다음 글에서 Emma가 제안한 것으로 가장 적절한 것은?',
    boxText: 'Our school gym had a dirty wall, and it needed some work. The student leader, Emma, had a creative idea. She suggested painting pictures on the wall.',
    options: [
      { no: 1, text: '교복 물려주기' },
      { no: 2, text: '교실 대청소하기' },
      { no: 3, text: '전기 절약하기' },
      { no: 4, text: '벽에 그림 그리시' }
    ],
    answer: 4,
    explanation: "'She suggested painting pictures on the wall'(그녀는 벽에 그림을 그릴 것을 제안했다)이라고 서술되어 있습니다.",
    topicCategory: '독해 - 세부 내용 파악'
  },
  {
    id: 'english-19',
    subject: 'english',
    questionNo: 19,
    questionText: '그래프로 보아 다음 빈칸에 들어갈 말로 가장 적절한 것은?',
    boxText: '[Our Classmates\' Birthday Present Wishes]\n• books (5%)\n• watches (10%)\n• earphones (15%)\n• bicycles (25%)\n• smartphones (45%)\n\nMore students in our class want _____ than bicycles for their birthday presents.',
    options: [
      { no: 1, text: 'smartphones' },
      { no: 2, text: 'earphones' },
      { no: 3, text: 'watches' },
      { no: 4, text: 'books' }
    ],
    answer: 1,
    explanation: "자전거(bicycles, 25%)보다 더 높은 비율을 원하는 선물은 스마트폰(smartphones, 45%)입니다.",
    topicCategory: '독해 - 도표/그래프 이해'
  },
  {
    id: 'english-20',
    subject: 'english',
    questionNo: 20,
    questionText: '다음 글의 흐름으로 보아 어울리지 않는 문장은?',
    boxText: 'Have you ever wondered how your dogs see the world? ① Dogs can only perceive blue, yellow, and gray. ② They cannot see some colors we can see. ③ Dogs are various in size. ④ For example, they cannot see red. Dogs see the world in different ways from us.',
    options: [
      { no: 1, text: '①' },
      { no: 2, text: '②' },
      { no: 3, text: '③' },
      { no: 4, text: '④' }
    ],
    answer: 3,
    explanation: "개의 시각과 색상 인지 방식에 대해 이야기하는 글에서 ③번 '개는 크기가 다양하다'는 흐름에 어울리지 않는 문장입니다.",
    topicCategory: '독해 - 무관한 문장 찾기'
  },
  {
    id: 'english-21',
    subject: 'english',
    questionNo: 21,
    questionText: '다음 밑줄 친 them이 가리키는 말로 가장 적절한 것은?',
    boxText: "I'm going to make some pancakes. I need pancake mix and some eggs. I also need milk and sugar. Tomorrow, I will invite my friends to have some pancakes. I think my friends will like <u>them</u> very much.",
    options: [
      { no: 1, text: 'eggs' },
      { no: 2, text: 'milk' },
      { no: 3, text: 'sugar' },
      { no: 4, text: 'pancakes' }
    ],
    answer: 4,
    explanation: "앞 문장의 'have some pancakes'(팬케이크를 먹다)를 받아 친구들이 좋아할 대상으로 지칭하는 대명사는 'pancakes'입니다.",
    topicCategory: '독해 - 지칭 추론'
  },
  {
    id: 'english-22',
    subject: 'english',
    questionNo: 22,
    questionText: '다음 글에서 공원 이용 규칙으로 언급되지 않은 것은?',
    boxText: '[National Park Rules]\n◦ Don’t ride a bike.\n◦ Don’t feed the birds.\n◦ Don’t sit on the grass.',
    options: [
      { no: 1, text: '자전거 타지 않기' },
      { no: 2, text: '쓰레기 버리지 않기' },
      { no: 3, text: '새에게 먹이 주지 않기' },
      { no: 4, text: '잔디에 앉지 않기' }
    ],
    answer: 2,
    explanation: "자전거 타지 않기(Don't ride a bike), 새에게 먹이 주지 않기(Don't feed the birds), 잔디에 앉지 않기(Don't sit on the grass)는 나와 있으나 쓰레기에 대한 규칙은 없습니다.",
    topicCategory: '독해 - 세부 내용 파악'
  },
  {
    id: 'english-23',
    subject: 'english',
    questionNo: 23,
    questionText: '다음 글의 주제로 가장 적절한 것은?',
    boxText: 'If you want to get better grades, here is some advice. First, listen carefully in class and take notes. Second, finish your homework on time. Lastly, ask your teachers if you need help.',
    options: [
      { no: 1, text: '성적 향상 방법' },
      { no: 2, text: '여권 발급 절차' },
      { no: 3, text: '여행 일정 안내' },
      { no: 4, text: '회원 가입 단계' }
    ],
    answer: 1,
    explanation: "'get better grades'(더 좋은 성적을 받는 방법)에 관한 조언(수업 집중, 숙제, 선생님께 질문)을 다루고 있습니다.",
    topicCategory: '독해 - 주제 파악'
  },
  {
    id: 'english-24',
    subject: 'english',
    questionNo: 24,
    questionText: '다음 글을 쓴 목적으로 가장 적절한 것은?',
    boxText: "Anne, I was upset that you told my secret to others. However, it was my mistake to yell at you. I didn't mean to hurt your feelings. I want to apologize for what I did.",
    options: [
      { no: 1, text: '거절하려고' },
      { no: 2, text: '사과하려고' },
      { no: 3, text: '소개하려고' },
      { no: 4, text: '축하하려고' }
    ],
    answer: 2,
    explanation: "'I want to apologize for what I did'(내가 한 행동에 대해 사과하고 싶다)라는 표현에서 사과 목적임을 알 수 있습니다.",
    topicCategory: '독해 - 글의 목적'
  },
  {
    id: 'english-25',
    subject: 'english',
    questionNo: 25,
    questionText: '다음 글의 바로 뒤에 이어질 내용으로 가장 적절한 것은?',
    boxText: "Your house says a lot about where you live, which includes the environment and climate. Depending on these, some people live in houses made of materials such as mud or ice. Others live in houses on trees or on the water. Let's take a look at some unique houses in the world.",
    options: [
      { no: 1, text: '세계의 독특한 집들' },
      { no: 2, text: '여러 나라의 명절들' },
      { no: 3, text: '환경에 적응한 수중 식물들' },
      { no: 4, text: '실내에서 지켜야 할 안전 수칙들' }
    ],
    answer: 1,
    explanation: "마지막 문장 'Let's take a look at some unique houses in the world'(세계의 독특한 집들을 알아봅시다) 뒤에는 세계의 독특한 집들에 관한 내용이 이어집니다.",
    topicCategory: '독해 - 이어질 내용 추론'
  }
];
