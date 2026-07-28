import { Question } from '../../types';

export const MATH_QUESTIONS: Question[] = [
  {
    id: 'math-1',
    subject: 'math',
    questionNo: 1,
    questionText: '다음은 100을 소인수분해하는 과정을 나타낸 것이다. 100을 소인수분해한 결과로 옳은 것은?',
    boxText: '100 → 2 × 50 → 2 × (2 × 25) → 2 × 2 × (5 × 5)',
    options: [
      { no: 1, text: '2 × 5' },
      { no: 2, text: '2² × 5' },
      { no: 3, text: '2² × 5²' },
      { no: 4, text: '2³ × 5³' }
    ],
    answer: 3,
    explanation: '100 = 2 × 2 × 5 × 5 = 2² × 5² 입니다.',
    topicCategory: '소인수분해'
  },
  {
    id: 'math-2',
    subject: 'math',
    questionNo: 2,
    questionText: '다음 중 수의 대소 관계가 옳은 것은?',
    options: [
      { no: 1, text: '-5 > -2' },
      { no: 2, text: '-3 < 0' },
      { no: 3, text: '0 > 3/2' },
      { no: 4, text: '6 < -2' }
    ],
    answer: 2,
    explanation: '음수는 0보다 작으므로 -3 < 0 이 맞습니다.',
    topicCategory: '정수와 유리수 - 대소 관계'
  },
  {
    id: 'math-3',
    subject: 'math',
    questionNo: 3,
    questionText: '다음을 문자를 사용한 식으로 바르게 나타낸 것은?',
    boxText: '한 상자에 사과가 12개씩 들어 있을 때, x개의 상자에 들어 있는 사과의 개수',
    options: [
      { no: 1, text: '(12 + x)개' },
      { no: 2, text: '(12 - x)개' },
      { no: 3, text: '(12 × x)개' },
      { no: 4, text: '(12 ÷ x)개' }
    ],
    answer: 3,
    explanation: '한 상자에 12개씩 x개의 상자에 들어 있는 총 사과 개수는 곱셈을 사용하여 (12 × x)개, 즉 12x 개입니다.',
    topicCategory: '문자와 식'
  },
  {
    id: 'math-4',
    subject: 'math',
    questionNo: 4,
    questionText: '일차방정식 4x + 1 = 2x + 13 의 해는?',
    options: [
      { no: 1, text: '6' },
      { no: 2, text: '7' },
      { no: 3, text: '8' },
      { no: 4, text: '9' }
    ],
    answer: 1,
    explanation: '4x - 2x = 13 - 1 ⇒ 2x = 12 ⇒ x = 6 입니다.',
    topicCategory: '일차방정식'
  },
  {
    id: 'math-5',
    subject: 'math',
    questionNo: 5,
    questionText: '그림과 같이 평행한 두 직선 l, m이 다른 한 직선 n과 만날 때, ∠x의 크기는?',
    boxText: '직선 l과 m은 평행함 (l // m)\n직선 m과 직선 n이 이루는 동위각/엇각의 위치에 80°가 주어짐',
    options: [
      { no: 1, text: '65°' },
      { no: 2, text: '70°' },
      { no: 3, text: '75°' },
      { no: 4, text: '80°' }
    ],
    answer: 4,
    explanation: '평행한 두 직선에서 엇각(또는 동위각)의 크기는 같으므로 ∠x = 80°입니다.',
    topicCategory: '기하 - 평행선의 성질'
  },
  {
    id: 'math-6',
    subject: 'math',
    questionNo: 6,
    questionText: '그림과 같이 원 O에서 ∠AOB = 60°, ∠COD = 120°이다. 부채꼴 AOB의 넓이가 24 cm²일 때, 부채꼴 COD의 넓이는?',
    options: [
      { no: 1, text: '38 cm²' },
      { no: 2, text: '48 cm²' },
      { no: 3, text: '58 cm²' },
      { no: 4, text: '68 cm²' }
    ],
    answer: 2,
    explanation: '부채꼴의 넓이는 중심각의 크기에 정비례합니다. 중심각이 60°에서 120°로 2배가 되므로, 넓이도 24 cm² × 2 = 48 cm²가 됩니다.',
    topicCategory: '원과 부채꼴'
  },
  {
    id: 'math-7',
    subject: 'math',
    questionNo: 7,
    questionText: '다음은 어느 산악회원 16명의 나이를 조사하여 줄기와 잎 그림으로 나타낸 것이다. 나이가 60세 이상인 회원의 수는?',
    boxText: '나이 (2|6은 26세)\n줄기 | 잎\n  2  | 6, 9\n  3  | 2, 3, 6\n  4  | 1, 6, 8\n  5  | 1, 2, 2, 3\n  6  | 2, 3, 4, 5',
    options: [
      { no: 1, text: '1' },
      { no: 2, text: '2' },
      { no: 3, text: '3' },
      { no: 4, text: '4' }
    ],
    answer: 4,
    explanation: '줄기가 6인 나이는 62세, 63세, 64세, 65세로 총 4명입니다.',
    topicCategory: '통계 - 줄기와 잎 그림'
  },
  {
    id: 'math-8',
    subject: 'math',
    questionNo: 8,
    questionText: '순환소수 0.1̇3̇ 의 순환마디는?',
    options: [
      { no: 1, text: '1' },
      { no: 2, text: '3' },
      { no: 3, text: '13' },
      { no: 4, text: '131' }
    ],
    answer: 3,
    explanation: '0.131313...에서 되풀이되는 숫자의 배열인 순환마디는 13입니다.',
    topicCategory: '유리수와 소수 - 순환소수'
  },
  {
    id: 'math-9',
    subject: 'math',
    questionNo: 9,
    questionText: '(a³)³ 을 간단히 한 것은?',
    options: [
      { no: 1, text: 'a⁸' },
      { no: 2, text: 'a⁹' },
      { no: 3, text: 'a¹⁰' },
      { no: 4, text: 'a¹¹' }
    ],
    answer: 2,
    explanation: '지수법칙 (aᵐ)ⁿ = aᵐˣⁿ에 의하여 (a³)³ = a³ˣ³ = a⁹ 입니다.',
    topicCategory: '식의 계산 - 지수법칙'
  },
  {
    id: 'math-10',
    subject: 'math',
    questionNo: 10,
    questionText: '함수 f(x) = 5x에 대하여 f(2)의 값은?',
    options: [
      { no: 1, text: '10' },
      { no: 2, text: '12' },
      { no: 3, text: '14' },
      { no: 4, text: '16' }
    ],
    answer: 1,
    explanation: 'f(2)는 x = 2일 때의 함숫값이므로 f(2) = 5 × 2 = 10 입니다.',
    topicCategory: '함수 - 함숫값'
  },
  {
    id: 'math-11',
    subject: 'math',
    questionNo: 11,
    questionText: '그림은 연립방정식 { x + y = 3, x - y = 1 } 의 해를 구하기 위하여 두 일차방정식의 그래프를 좌표평면 위에 나타낸 것이다. 이 연립방정식의 해는?',
    boxText: '두 직선의 교점의 좌표: (2, 1)',
    options: [
      { no: 1, text: 'x = 1, y = 1' },
      { no: 2, text: 'x = 1, y = 2' },
      { no: 3, text: 'x = 2, y = 1' },
      { no: 4, text: 'x = 2, y = 2' }
    ],
    answer: 3,
    explanation: '두 일차방정식 그래프의 교점의 좌표 (2, 1)이 연립방정식의 해입니다. 즉 x = 2, y = 1 입니다.',
    topicCategory: '연립일차방정식'
  },
  {
    id: 'math-12',
    subject: 'math',
    questionNo: 12,
    questionText: '그림과 같이 AB = AC인 이등변삼각형 ABC에서 ∠ACB의 외각의 크기가 110°일 때, ∠ABC의 크기는?',
    options: [
      { no: 1, text: '65°' },
      { no: 2, text: '70°' },
      { no: 3, text: '75°' },
      { no: 4, text: '80°' }
    ],
    answer: 2,
    explanation: '∠ACB = 180° - 110° = 70° 입니다. 이등변삼각형 ABC에서 두 밑각의 크기는 같으므로 ∠ABC = ∠ACB = 70° 입니다.',
    topicCategory: '기하 - 이등변삼각형'
  },
  {
    id: 'math-13',
    subject: 'math',
    questionNo: 13,
    questionText: '그림에서 □ABCD ∽ □EFGH 일 때, GH의 길이는?',
    boxText: '직사각형 ABCD: 세로 AD = 8cm, 가로 CD = 12cm\n직사각형 EFGH: 가로 FG = 6cm',
    options: [
      { no: 1, text: '1cm' },
      { no: 2, text: '2cm' },
      { no: 3, text: '3cm' },
      { no: 4, text: '4cm' }
    ],
    answer: 4,
    explanation: '대응변의 비 CD : FG = 12 : 6 = 2 : 1 입니다. 따라서 세로 변 AD : EH (또는 GH) = 8 : GH = 2 : 1 이므로 GH = 4cm 입니다.',
    topicCategory: '기하 - 도형의 닮음'
  },
  {
    id: 'math-14',
    subject: 'math',
    questionNo: 14,
    questionText: '그림은 어느 카페에서 판매하는 빵 3종류와 음료 2종류를 나타낸 것이다. 빵과 음료를 각각 한 가지씩 주문하는 경우의 수는?',
    boxText: '빵 (단팥빵, 크림빵, 소보로빵 - 3종류)\n음료 (우유, 주스 - 2종류)',
    options: [
      { no: 1, text: '5' },
      { no: 2, text: '6' },
      { no: 3, text: '7' },
      { no: 4, text: '8' }
    ],
    answer: 2,
    explanation: '곱의 법칙에 따라 3 × 2 = 6가지입니다.',
    topicCategory: '확률과 통계 - 경우의 수'
  },
  {
    id: 'math-15',
    subject: 'math',
    questionNo: 15,
    questionText: '√3 × √6 = √(3 × 6) = √(3² × 2) = a√2 일 때, 수 a의 값은?',
    options: [
      { no: 1, text: '1' },
      { no: 2, text: '2' },
      { no: 3, text: '3' },
      { no: 4, text: '4' }
    ],
    answer: 3,
    explanation: '√(3² × 2) = 3√2 이므로 a = 3 입니다.',
    topicCategory: '제곱근과 실수'
  },
  {
    id: 'math-16',
    subject: 'math',
    questionNo: 16,
    questionText: '이차방정식 (x - 2)(x - 6) = 0의 한 근이 2이다. 다른 한 근은?',
    options: [
      { no: 1, text: '6' },
      { no: 2, text: '7' },
      { no: 3, text: '8' },
      { no: 4, text: '9' }
    ],
    answer: 1,
    explanation: '(x - 2)(x - 6) = 0의 두 근은 x = 2 또는 x = 6 이므로 다른 한 근은 6입니다.',
    topicCategory: '이차방정식'
  },
  {
    id: 'math-17',
    subject: 'math',
    questionNo: 17,
    questionText: '이차함수 y = -(x - 1)² + 2의 그래프에 대한 설명으로 옳은 것은?',
    options: [
      { no: 1, text: '원점을 지난다.' },
      { no: 2, text: '아래로 볼록하다.' },
      { no: 3, text: '직선 x = 2를 축으로 한다.' },
      { no: 4, text: '꼭짓점의 좌표는 (1, 2)이다.' }
    ],
    answer: 4,
    explanation: '이차함수 y = a(x - p)² + q에서 꼭짓점 좌표는 (p, q)이므로 꼭짓점은 (1, 2)입니다. (최고차항 계수가 -1이므로 위로 볼록, 축의 방정식은 x = 1입니다.)',
    topicCategory: '이차함수'
  },
  {
    id: 'math-18',
    subject: 'math',
    questionNo: 18,
    questionText: '그림과 같이 AB = 5cm인 직각삼각형 ABC에서 cos B = 4/5 일 때, BC의 길이는?',
    options: [
      { no: 1, text: '1cm' },
      { no: 2, text: '2cm' },
      { no: 3, text: '3cm' },
      { no: 4, text: '4cm' }
    ],
    answer: 4,
    explanation: 'cos B = (밑변 BC) / (빗변 AB) = BC / 5 = 4/5 이므로 BC = 4cm 입니다.',
    topicCategory: '삼각비'
  },
  {
    id: 'math-19',
    subject: 'math',
    questionNo: 19,
    questionText: '그림과 같이 원 O 위에 서로 다른 네 점 A, B, C, D가 있다. 호 AB에 대한 원주각 ∠ADB = 35°일 때, ∠ACB의 크기는?',
    options: [
      { no: 1, text: '25°' },
      { no: 2, text: '30°' },
      { no: 3, text: '35°' },
      { no: 4, text: '40°' }
    ],
    answer: 3,
    explanation: '한 원에서 한 호에 대한 원주각의 크기는 일정하므로 호 AB에 대한 원주각 ∠ACB = ∠ADB = 35° 입니다.',
    topicCategory: '원의 성질 - 원주각'
  },
  {
    id: 'math-20',
    subject: 'math',
    questionNo: 20,
    questionText: '자료는 학생 10명의 턱걸이 횟수를 조사하여 나타낸 것이다. 이 자료의 최빈값은?',
    boxText: '턱걸이 횟수(회): 6, 5, 5, 6, 5, 7, 7, 5, 8, 5',
    options: [
      { no: 1, text: '5회' },
      { no: 2, text: '6회' },
      { no: 3, text: '7회' },
      { no: 4, text: '8회' }
    ],
    answer: 1,
    explanation: '값 중 가장 자주 나타나는 값인 최빈값은 5회가 5번 등장하므로 5회입니다.',
    topicCategory: '통계 - 대표값(최빈값)'
  }
];
