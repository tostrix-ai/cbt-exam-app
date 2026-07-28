import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  Clock, 
  Pause, 
  Play, 
  Sparkles, 
  AlertCircle, 
  Send,
  HelpCircle,
  Eye,
  CheckCircle,
  RotateCcw
} from 'lucide-react';
import { SubjectId, Question, UserAnswers, Bookmarks, SubjectInfo } from '../types';
import { SUBJECTS, ALL_QUESTIONS, getQuestionsForSubject } from '../data/questions';
import { PassageViewer } from './PassageViewer';
import { OMRSheet } from './OMRSheet';
import { GeminiTeacherModal } from './GeminiTeacherModal';

interface CBTExamViewProps {
  mode: 'full' | 'single';
  selectedSubject?: SubjectId;
  answers: UserAnswers;
  setAnswers: React.Dispatch<React.SetStateAction<UserAnswers>>;
  bookmarks: Bookmarks;
  setBookmarks: React.Dispatch<React.SetStateAction<Bookmarks>>;
  onSubmitExam: () => void;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  onResetExam: () => void;
}

export const CBTExamView: React.FC<CBTExamViewProps> = ({
  mode,
  selectedSubject = 'korean',
  answers,
  setAnswers,
  bookmarks,
  setBookmarks,
  onSubmitExam,
  fontSize,
  onResetExam
}) => {
  // Active subject index when in full mode
  const [activeSubject, setActiveSubject] = useState<SubjectId>(selectedSubject);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // Timer state
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Gemini Teacher Modal State
  const [teacherModalQuestion, setTeacherModalQuestion] = useState<Question | null>(null);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);

  // Submit confirmation modal
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Questions for current subject
  const currentSubjectQuestions = getQuestionsForSubject(activeSubject);
  const currentQuestion = currentSubjectQuestions[currentQuestionIndex] || currentSubjectQuestions[0];

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Keyboard navigation and answer selection (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTeacherModalOpen || showSubmitModal) return;

      if (['1', '2', '3', '4'].includes(e.key) && currentQuestion) {
        const choiceNum = parseInt(e.key, 10);
        handleSelectAnswer(currentQuestion.id, choiceNum);
      } else if (e.key === 'ArrowLeft') {
        handlePrevQuestion();
      } else if (e.key === 'ArrowRight') {
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestion, currentQuestionIndex, activeSubject, isTeacherModalOpen, showSubmitModal]);

  const handleSelectAnswer = (qId: string, choiceNo: number) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: choiceNo
    }));
  };

  const handleToggleBookmark = (qId: string) => {
    setBookmarks((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentSubjectQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (mode === 'full') {
      // Switch to next subject if in full mode
      const subjectList: SubjectId[] = ['korean', 'math', 'english', 'social', 'science', 'ethics'];
      const currentSubIdx = subjectList.indexOf(activeSubject);
      if (currentSubIdx < subjectList.length - 1) {
        const nextSub = subjectList[currentSubIdx + 1];
        setActiveSubject(nextSub);
        setCurrentQuestionIndex(0);
      }
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else if (mode === 'full') {
      const subjectList: SubjectId[] = ['korean', 'math', 'english', 'social', 'science', 'ethics'];
      const currentSubIdx = subjectList.indexOf(activeSubject);
      if (currentSubIdx > 0) {
        const prevSub = subjectList[currentSubIdx - 1];
        setActiveSubject(prevSub);
        const prevQuestions = getQuestionsForSubject(prevSub);
        setCurrentQuestionIndex(prevQuestions.length - 1);
      }
    }
  };

  const openTeacherModal = (q: Question) => {
    setTeacherModalQuestion(q);
    setIsTeacherModalOpen(true);
  };

  // Format seconds to HH:MM:SS
  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs > 0 ? `${hrs.toString().padStart(2, '0')}:` : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Font size classes
  const fontClassMap = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const currentSubjectInfo = SUBJECTS.find((s) => s.id === activeSubject) || SUBJECTS[0];

  // Answer status for all subjects in total
  const allSubjectQuestions = mode === 'full' 
    ? SUBJECTS.flatMap(s => ALL_QUESTIONS[s.id])
    : currentSubjectQuestions;

  const totalAnswered = allSubjectQuestions.filter(q => answers[q.id] !== undefined).length;
  const totalQuestionsCount = allSubjectQuestions.length;
  const unansweredCount = totalQuestionsCount - totalAnswered;

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 space-y-4">
      
      {/* CBT Examination Top Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 shadow-lg flex flex-wrap items-center justify-between gap-3 border border-slate-800">
        
        {/* Subject Header / Selector */}
        <div className="flex items-center space-x-3">
          <span className="px-3 py-1 text-xs font-bold bg-indigo-600 text-white rounded-lg shadow-2xs">
            {currentSubjectInfo.code} {currentSubjectInfo.name}
          </span>
          <span className="text-xs sm:text-sm font-medium text-slate-300">
            문항 <span className="font-bold text-white text-base">{currentQuestionIndex + 1}</span> / {currentSubjectQuestions.length}
          </span>
        </div>

        {/* Full Mode Subject Tabs */}
        {mode === 'full' && (
          <div className="flex items-center space-x-1 overflow-x-auto pb-1 max-w-full sm:max-w-none">
            {SUBJECTS.map((sub) => {
              const isSubActive = sub.id === activeSubject;
              const subQuestions = ALL_QUESTIONS[sub.id];
              const subAnswered = subQuestions.filter(q => answers[q.id] !== undefined).length;
              const isDone = subAnswered === subQuestions.length;

              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    setActiveSubject(sub.id);
                    setCurrentQuestionIndex(0);
                  }}
                  id={`subject-tab-${sub.id}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 whitespace-nowrap ${
                    isSubActive
                      ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-400'
                      : isDone
                      ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 hover:bg-emerald-900/80'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <span>{sub.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-950/50">
                    {subAnswered}/{sub.totalQuestions}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Digital Timer & Actions */}
        <div className="flex items-center space-x-2 ml-auto">
          <div className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl flex items-center space-x-2 font-mono text-sm sm:text-base font-bold text-emerald-400 shadow-inner">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>{formatTime(seconds)}</span>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="ml-1 text-slate-400 hover:text-white"
              title={isTimerRunning ? '타이머 일시정지' : '타이머 시작'}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            onClick={onResetExam}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="시험 새로고침"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Grid: Left Question View + Right OMR Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Side: Question Details Panel (2 columns wide) */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 space-y-4">
            
            {/* Question Header Line */}
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-8 h-8 rounded-full bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-xs">
                  {currentQuestion?.questionNo}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
                  {currentQuestion?.topicCategory || currentSubjectInfo.name}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {/* GEMINI Teacher Call Button */}
                <button
                  onClick={() => openTeacherModal(currentQuestion)}
                  id="question-call-teacher-btn"
                  className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center space-x-1.5 active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>GEMINI 선생님 1:1 질문</span>
                </button>

                {/* Bookmark Toggle Button */}
                <button
                  onClick={() => handleToggleBookmark(currentQuestion.id)}
                  id="question-bookmark-btn"
                  className={`p-2 rounded-xl border transition-all ${
                    bookmarks[currentQuestion.id]
                      ? 'bg-amber-50 border-amber-300 text-amber-600'
                      : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
                  }`}
                  title="문제 보관/북마크"
                >
                  <Bookmark className={`w-4 h-4 ${bookmarks[currentQuestion.id] ? 'fill-amber-500' : ''}`} />
                </button>
              </div>
            </div>

            {/* Reading Passage if available */}
            <PassageViewer question={currentQuestion} />

            {/* Question Statement */}
            <div className={`font-semibold text-slate-900 leading-relaxed ${fontClassMap[fontSize]}`}>
              <span className="font-bold text-indigo-700 mr-2">{currentQuestion?.questionNo}.</span>
              {currentQuestion?.questionText}
            </div>

            {/* Options List (1, 2, 3, 4) */}
            <div className="space-y-2.5 pt-2">
              {currentQuestion?.options.map((opt) => {
                const isSelected = answers[currentQuestion.id] === opt.no;
                return (
                  <button
                    key={opt.no}
                    onClick={() => handleSelectAnswer(currentQuestion.id, opt.no)}
                    id={`choice-${currentQuestion.questionNo}-${opt.no}`}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-start space-x-3 group ${
                      isSelected
                        ? 'bg-indigo-50/90 border-indigo-600 shadow-sm ring-1 ring-indigo-500'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                      }`}
                    >
                      {opt.no}
                    </span>
                    <span className={`flex-1 font-medium leading-normal ${fontClassMap[fontSize]} ${isSelected ? 'text-indigo-950 font-bold' : 'text-slate-800'}`}>
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Keyboard shortcut hint */}
            <div className="text-right text-[11px] text-slate-400 font-medium">
              💡 키보드 숫자키 (1, 2, 3, 4) 또는 방향키(← →)로 빠른 탐색 가능
            </div>

          </div>

          {/* Navigation Prev / Next Buttons */}
          <div className="flex items-center justify-between bg-white border border-slate-200 p-3 rounded-2xl shadow-2xs">
            <button
              onClick={handlePrevQuestion}
              id="cbt-prev-btn"
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>이전 문제</span>
            </button>

            <span className="text-xs font-semibold text-slate-500">
              {currentSubjectInfo.name} ({currentQuestionIndex + 1} / {currentSubjectQuestions.length})
            </span>

            <button
              onClick={handleNextQuestion}
              id="cbt-next-btn"
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all flex items-center space-x-1 shadow-xs"
            >
              <span>다음 문제</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Right Side: OMR Sheet (1 column wide) */}
        <div className="lg:col-span-1">
          <OMRSheet
            questions={currentSubjectQuestions}
            currentQuestionIndex={currentQuestionIndex}
            setCurrentQuestionIndex={setCurrentQuestionIndex}
            answers={answers}
            bookmarks={bookmarks}
            onSubmitExam={() => setShowSubmitModal(true)}
            subjectName={currentSubjectInfo.name}
          />
        </div>

      </div>

      {/* GEMINI AI Teacher Modal */}
      {teacherModalQuestion && (
        <GeminiTeacherModal
          isOpen={isTeacherModalOpen}
          onClose={() => setIsTeacherModalOpen(false)}
          question={teacherModalQuestion}
          userAnswer={answers[teacherModalQuestion.id]}
        />
      )}

      {/* Submit Confirmation Dialog */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center space-x-3 text-indigo-900">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                OMR 답안지 최종 제출
              </h3>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm text-slate-700">
              <div className="flex justify-between">
                <span>총 문항 수:</span>
                <span className="font-bold text-slate-900">{totalQuestionsCount}문항</span>
              </div>
              <div className="flex justify-between">
                <span>작성 완료:</span>
                <span className="font-bold text-emerald-600">{totalAnswered}문항</span>
              </div>
              {unansweredCount > 0 && (
                <div className="flex justify-between text-rose-600 font-bold border-t border-slate-200 pt-2">
                  <span>미답변 문항:</span>
                  <span>{unansweredCount}문항</span>
                </div>
              )}
            </div>

            {unansweredCount > 0 && (
              <p className="text-xs text-rose-600 bg-rose-50 p-3 rounded-lg border border-rose-100 flex items-center space-x-1.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>아직 풀지 않은 {unansweredCount}문항은 오답 처리됩니다. 정말 제출하시겠습니까?</span>
              </p>
            )}

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                id="modal-cancel-btn"
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all"
              >
                다시 검토하기
              </button>
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  onSubmitExam();
                }}
                id="modal-confirm-submit-btn"
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center space-x-1"
              >
                <Send className="w-4 h-4" />
                <span>지금 제출하기</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
