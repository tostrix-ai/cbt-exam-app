import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, Sparkles, BookOpen, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { Question, UserAnswers, SubjectId, SubjectInfo } from '../types';
import { SUBJECTS, ALL_QUESTIONS, getAllQuestionsList } from '../data/questions';
import { GeminiTeacherModal } from './GeminiTeacherModal';

interface ExamResultViewProps {
  answers: UserAnswers;
  onRetakeExam: () => void;
  onGoToWrongNotes: () => void;
  mode: 'full' | 'single';
  selectedSubject?: SubjectId;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  answers,
  onRetakeExam,
  onGoToWrongNotes,
  mode,
  selectedSubject = 'korean'
}) => {
  const [filterSubject, setFilterSubject] = useState<SubjectId | 'all'>('all');
  const [onlyWrongFilter, setOnlyWrongFilter] = useState(false);

  // Gemini Teacher Modal State
  const [teacherModalQuestion, setTeacherModalQuestion] = useState<Question | null>(null);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);

  // Subjects evaluated
  const evaluatedSubjects = mode === 'full' 
    ? SUBJECTS 
    : SUBJECTS.filter(s => s.id === selectedSubject);

  // Calculate scores per subject
  const subjectScores = evaluatedSubjects.map((sub) => {
    const questions = ALL_QUESTIONS[sub.id] || [];
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        correct += 1;
      }
    });
    const total = questions.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      subject: sub,
      correctCount: correct,
      totalCount: total,
      score
    };
  });

  const totalScoreSum = subjectScores.reduce((acc, curr) => acc + curr.score, 0);
  const averageScore = Math.round(totalScoreSum / subjectScores.length);
  const isPassed = averageScore >= 60;

  // Filter questions for detailed list
  const activeQuestions = mode === 'full'
    ? (filterSubject === 'all' 
        ? getAllQuestionsList() 
        : ALL_QUESTIONS[filterSubject] || [])
    : ALL_QUESTIONS[selectedSubject] || [];

  const displayedQuestions = activeQuestions.filter((q) => {
    const userAns = answers[q.id];
    const isCorrect = userAns === q.answer;
    if (onlyWrongFilter && isCorrect) return false;
    return true;
  });

  const openTeacherModal = (q: Question) => {
    setTeacherModalQuestion(q);
    setIsTeacherModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Report Card Summary Banner */}
      <div className={`rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border ${
        isPassed 
          ? 'bg-gradient-to-br from-indigo-900 via-slate-900 to-emerald-950 border-emerald-500/30' 
          : 'bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 border-rose-500/30'
      }`}>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Pass / Fail Status Badge & Text */}
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                isPassed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                2026년 제1회 중졸 검정고시 성적표
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isPassed ? '🎉 합격을 진심으로 축하합니다!' : '💪 조금만 더 힘내세요! 재도전 가능해요'}
            </h2>

            <p className="text-slate-300 text-sm max-w-lg">
              {isPassed 
                ? '전 과목 평균 60점 이상을 달성하셨습니다. GEMINI 선생님 오답 노트로 취약 개념을 완벽하게 마무리하세요!' 
                : '검정고시 합격 기준은 전 과목 평균 60점 이상입니다. GEMINI 선생님 1:1 해설을 통해 모르는 개념을 짚고 다시 도전해보세요.'}
            </p>
          </div>

          {/* Big Score Dial */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center min-w-[200px] shadow-lg">
            <div className="text-xs text-slate-300 font-semibold mb-1">전 과목 평균 점수</div>
            <div className="text-5xl font-black tracking-tight text-white my-1">
              {averageScore}<span className="text-2xl font-bold text-slate-300">점</span>
            </div>
            <div className={`mt-2 py-1 px-3 rounded-lg text-xs font-bold inline-block ${
              isPassed ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
            }`}>
              {isPassed ? '합격 (Pass)' : '불합격 (Fail)'}
            </div>
          </div>

        </div>
      </div>

      {/* Subject Score Breakdown Cards */}
      <div className="space-y-3">
        <h3 className="font-bold text-lg text-slate-900 flex items-center space-x-2">
          <Award className="w-5 h-5 text-indigo-600" />
          <span>과목별 득점 현황</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjectScores.map(({ subject, correctCount, totalCount, score }) => {
            const isSubPassed = score >= 60;
            return (
              <div
                key={subject.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                      {subject.code}
                    </span>
                    <span className="font-bold text-slate-900">{subject.name}</span>
                  </div>
                  <span className={`text-lg font-black ${isSubPassed ? 'text-indigo-600' : 'text-rose-600'}`}>
                    {score}점
                  </span>
                </div>

                {/* Score Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isSubPassed ? 'bg-indigo-600' : 'bg-rose-500'
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-slate-500 font-medium pt-1">
                  <span>정답 {correctCount}문항 / 전체 {totalCount}문항</span>
                  <span>{isSubPassed ? '기준 통과' : '보충 필요'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          onClick={onRetakeExam}
          id="result-retake-btn"
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>시험 다시 응시하기</span>
        </button>

        <button
          onClick={onGoToWrongNotes}
          id="result-wrong-notes-btn"
          className="px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2 text-sm"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>오답노트 & GEMINI 선생님 복습</span>
        </button>
      </div>

      {/* Detailed Question Explanations List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4">
        
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-lg text-slate-900">
              문제별 상세 해설 & 정답 확인
            </h3>
          </div>

          {/* Subject Filter Tabs */}
          {mode === 'full' && (
            <div className="flex items-center space-x-1 overflow-x-auto pb-1 max-w-full">
              <button
                onClick={() => setFilterSubject('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  filterSubject === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                전체 과목
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setFilterSubject(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    filterSubject === s.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Only Wrong Filter Toggle */}
          <button
            onClick={() => setOnlyWrongFilter(!onlyWrongFilter)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              onlyWrongFilter
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {onlyWrongFilter ? '✓ 틀린 문제만 보기' : '전체 문제 보기'}
          </button>
        </div>

        {/* Questions Cards */}
        <div className="space-y-4">
          {displayedQuestions.map((q) => {
            const userChoice = answers[q.id];
            const isCorrect = userChoice === q.answer;
            const subjectInfo = SUBJECTS.find(s => s.id === q.subject);

            return (
              <div
                key={q.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isCorrect 
                    ? 'bg-emerald-50/30 border-emerald-200' 
                    : 'bg-rose-50/40 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center text-white ${
                      isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                    }`}>
                      {q.questionNo}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                      {subjectInfo?.name} · {q.topicCategory || '기초 개념'}
                    </span>
                    {isCorrect ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>정답</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-rose-600 flex items-center space-x-1">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>오답</span>
                      </span>
                    )}
                  </div>

                  {/* Ask GEMINI Teacher Button */}
                  <button
                    onClick={() => openTeacherModal(q)}
                    className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-xl shadow-2xs transition-all flex items-center space-x-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>GEMINI 선생님에게 물어보기</span>
                  </button>
                </div>

                <div className="font-semibold text-slate-900 text-sm sm:text-base mb-3">
                  {q.questionText}
                </div>

                {/* Selected Choice & Correct Choice Display */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm my-3 font-medium">
                  <div className={`p-2.5 rounded-xl border ${
                    userChoice === undefined 
                      ? 'bg-slate-100 border-slate-200 text-slate-500' 
                      : userChoice === q.answer 
                      ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950 font-bold' 
                      : 'bg-rose-100/80 border-rose-300 text-rose-950 font-bold'
                  }`}>
                    제출 답안: {userChoice ? `${userChoice}번 (${q.options[userChoice - 1]?.text})` : '미입력 (무응답)'}
                  </div>

                  <div className="p-2.5 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-950 font-bold">
                    정답: {q.answer}번 ({q.options[q.answer - 1]?.text})
                  </div>
                </div>

                {/* Explanation text */}
                <div className="bg-white/80 p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-indigo-700 mr-1.5">💡 해설:</span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* GEMINI Teacher Modal */}
      {teacherModalQuestion && (
        <GeminiTeacherModal
          isOpen={isTeacherModalOpen}
          onClose={() => setIsTeacherModalOpen(false)}
          question={teacherModalQuestion}
          userAnswer={answers[teacherModalQuestion.id]}
        />
      )}

    </div>
  );
};
