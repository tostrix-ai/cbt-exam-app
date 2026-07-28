export type SubjectId = 'korean' | 'math' | 'english' | 'social' | 'science' | 'ethics';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  code: string;
  totalQuestions: number;
  timeLimitMinutes: number;
  iconName: string;
  color: string;
  description: string;
}

export interface QuestionOption {
  no: number; // 1, 2, 3, 4
  text: string;
}

export interface Question {
  id: string; // e.g. "korean-1"
  subject: SubjectId;
  questionNo: number; // 1 ~ 25 (or 20 for math)
  passage?: {
    title?: string;
    content: string;
    author?: string;
    boxText?: string;
  };
  boxText?: string; // e.g., <보기> or explanation text in question box
  image?: string; // SVG icon or illustration identifier if any
  tableData?: {
    headers: string[];
    rows: (string | number)[][];
  };
  questionText: string;
  options: QuestionOption[];
  answer: number; // 1, 2, 3, 4
  explanation: string; // Default concept summary
  topicCategory?: string; // e.g., "문학 - 시", "수학 - 이차방정식"
}

export type UserAnswers = Record<string, number>; // questionId -> chosen answer (1~4)
export type Bookmarks = Record<string, boolean>; // questionId -> isBookmarked

export interface ExamSession {
  sessionId: string;
  mode: 'full' | 'single';
  selectedSubject?: SubjectId;
  startTime: number; // timestamp
  elapsedSeconds: number;
  answers: UserAnswers;
  bookmarks: Bookmarks;
  isSubmitted: boolean;
  scoreResult?: ExamResult;
}

export interface SubjectScore {
  subject: SubjectId;
  subjectName: string;
  totalQuestions: number;
  correctCount: number;
  score: number; // 100-point scale
  passed: boolean;
}

export interface ExamResult {
  sessionId: string;
  date: string; // ISO string
  mode: 'full' | 'single';
  selectedSubject?: SubjectId;
  subjectScores: SubjectScore[];
  averageScore: number;
  isOverallPassed: boolean; // average >= 60
  totalTimeSeconds: number;
  answers: UserAnswers;
}

export interface ExamHistoryRecord {
  id: string;
  date: string;
  mode: 'full' | 'single';
  subjectScores: {
    subjectId: SubjectId;
    subjectName: string;
    correctCount: number;
    totalCount: number;
    score: number;
  }[];
  averageScore: number;
  totalCount: number;
  correctCount: number;
}

export interface TeacherChatMessage {
  id: string;
  sender: 'user' | 'teacher';
  text: string;
  timestamp: number;
}

export interface TeacherPromptRequest {
  question: Question;
  userAnswer?: number;
  mode: 'explain' | 'why_correct' | 'similar_question' | 'custom';
  customPrompt?: string;
}
