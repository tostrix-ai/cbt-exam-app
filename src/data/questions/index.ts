import { SubjectId, SubjectInfo, Question } from '../../types';
import { KOREAN_QUESTIONS } from './korean';
import { MATH_QUESTIONS } from './math';
import { ENGLISH_QUESTIONS } from './english';
import { SOCIAL_QUESTIONS } from './social';
import { SCIENCE_QUESTIONS } from './science';
import { ETHICS_QUESTIONS } from './ethics';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'korean',
    name: '국어',
    code: '1교시',
    totalQuestions: 25,
    timeLimitMinutes: 40,
    iconName: 'BookOpen',
    color: 'bg-emerald-500 text-emerald-600 border-emerald-200 dark:bg-emerald-950 dark:border-emerald-800',
    description: '문학, 화법과 작문, 문법 및 독해 지문 (25문항)'
  },
  {
    id: 'math',
    name: '수학',
    code: '2교시',
    totalQuestions: 20,
    timeLimitMinutes: 40,
    iconName: 'Calculator',
    color: 'bg-indigo-500 text-indigo-600 border-indigo-200 dark:bg-indigo-950 dark:border-indigo-800',
    description: '소인수분해, 방정식, 함수, 기하 및 통계 (20문항)'
  },
  {
    id: 'english',
    name: '영어',
    code: '3교시',
    totalQuestions: 25,
    timeLimitMinutes: 40,
    iconName: 'Languages',
    color: 'bg-amber-500 text-amber-600 border-amber-200 dark:bg-amber-950 dark:border-amber-800',
    description: '어휘, 기초 문법, 의사소통 표현 및 독해 (25문항)'
  },
  {
    id: 'social',
    name: '사회',
    code: '4교시',
    totalQuestions: 25,
    timeLimitMinutes: 40,
    iconName: 'Globe',
    color: 'bg-rose-500 text-rose-600 border-rose-200 dark:bg-rose-950 dark:border-rose-800',
    description: '지리, 정치, 경제, 사회 및 한국사 (25문항)'
  },
  {
    id: 'science',
    name: '과학',
    code: '5교시',
    totalQuestions: 25,
    timeLimitMinutes: 40,
    iconName: 'Atom',
    color: 'bg-sky-500 text-sky-600 border-sky-200 dark:bg-sky-950 dark:border-sky-800',
    description: '물리, 화학, 생명과학 및 지구과학 (25문항)'
  },
  {
    id: 'ethics',
    name: '도덕',
    code: '6교시',
    totalQuestions: 25,
    timeLimitMinutes: 40,
    iconName: 'Heart',
    color: 'bg-teal-500 text-teal-600 border-teal-200 dark:bg-teal-950 dark:border-teal-800',
    description: '개인·가정·사회 윤리, 통일 및 생명 윤리 (25문항)'
  }
];

export const ALL_QUESTIONS: Record<SubjectId, Question[]> = {
  korean: KOREAN_QUESTIONS,
  math: MATH_QUESTIONS,
  english: ENGLISH_QUESTIONS,
  social: SOCIAL_QUESTIONS,
  science: SCIENCE_QUESTIONS,
  ethics: ETHICS_QUESTIONS
};

export function getQuestionsForSubject(subject: SubjectId): Question[] {
  return ALL_QUESTIONS[subject] || [];
}

export function getAllQuestionsList(): Question[] {
  return [
    ...KOREAN_QUESTIONS,
    ...MATH_QUESTIONS,
    ...ENGLISH_QUESTIONS,
    ...SOCIAL_QUESTIONS,
    ...SCIENCE_QUESTIONS,
    ...ETHICS_QUESTIONS
  ];
}

export function getQuestionById(id: string): Question | undefined {
  return getAllQuestionsList().find(q => q.id === id);
}
