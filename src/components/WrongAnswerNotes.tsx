import React, { useState } from 'react';
import { Sparkles, BookOpen, Trash2, RotateCcw, CheckCircle2, XCircle, Filter, HelpCircle } from 'lucide-react';
import { Question, UserAnswers, SubjectId } from '../types';
import { SUBJECTS, getAllQuestionsList } from '../data/questions';
import { PassageViewer } from './PassageViewer';
import { GeminiTeacherModal } from './GeminiTeacherModal';

interface WrongAnswerNotesProps {
  answers: UserAnswers;
  onClearWrongAnswer?: (qId: string) => void;
}

export const WrongAnswerNotes: React.FC<WrongAnswerNotesProps> = ({
  answers,
  onClearWrongAnswer
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  
  // Gemini Teacher Modal State
  const [teacherModalQuestion, setTeacherModalQuestion] = useState<Question | null>(null);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);

  const allQuestions = getAllQuestionsList();

  // Wrong questions list
  const wrongQuestions = allQuestions.filter((q) => {
    const userAns = answers[q.id];
    return userAns !== undefined && userAns !== q.answer;
  });

  const filteredWrongQuestions = wrongQuestions.filter((q) => {
    if (selectedSubject === 'all') return true;
    return q.subject === selectedSubject;
  });

  const openTeacherModal = (q: Question) => {
    setTeacherModalQuestion(q);
    setIsTeacherModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-500/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>AI 기반 맞춤 약점 보완</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">
              나의 오답노트 & GEMINI 선생님 맞춤 과외
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              틀린 문항을 복습하여 취약 유형을 극복하세요. GEMINI AI 선생님이 1:1로 기초 개념부터 오답 원인까지 정밀 해설해 드립니다.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/20 text-center min-w-[140px]">
            <div className="text-xs text-slate-300 font-semibold">복습할 오답 문항</div>
            <div className="text-3xl font-black text-amber-400 my-0.5">
              {wrongQuestions.length}<span className="text-sm text-slate-300">개</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Filter Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedSubject('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            selectedSubject === 'all'
              ? 'bg-slate-900 text-white shadow'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          전체 과목 ({wrongQuestions.length})
        </button>

        {SUBJECTS.map((sub) => {
          const subWrongCount = wrongQuestions.filter((q) => q.subject === sub.id).length;
          return (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                selectedSubject === sub.id
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{sub.name}</span>
              {subWrongCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] bg-rose-500 text-white rounded-full">
                  {subWrongCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Wrong Questions List */}
      {filteredWrongQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold">
            🎉
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            복습할 오답이 없습니다!
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            모든 문제를 완벽하게 풀었거나 아직 오답이 등록되지 않았습니다. 실전 모의고사를 풀어보세요.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredWrongQuestions.map((q) => {
            const userChoice = answers[q.id];
            const subjectInfo = SUBJECTS.find((s) => s.id === q.subject);

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4"
              >
                {/* Item Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-full bg-rose-600 text-white font-extrabold text-xs flex items-center justify-center">
                      {q.questionNo}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
                      {subjectInfo?.name} · {q.topicCategory || '기초 개념'}
                    </span>
                  </div>

                  {/* Ask GEMINI Teacher Button */}
                  <button
                    onClick={() => openTeacherModal(q)}
                    id={`wrong-ask-teacher-${q.id}`}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center space-x-1.5 active:scale-95"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>GEMINI 선생님 1:1 특강</span>
                  </button>
                </div>

                {/* Passage Viewer */}
                <PassageViewer question={q} />

                {/* Question Statement */}
                <div className="font-bold text-slate-900 text-base">
                  {q.questionNo}. {q.questionText}
                </div>

                {/* Options List */}
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isUserChoice = userChoice === opt.no;
                    const isCorrectChoice = q.answer === opt.no;

                    return (
                      <div
                        key={opt.no}
                        className={`p-3 rounded-xl text-sm font-medium border flex items-start space-x-3 ${
                          isCorrectChoice
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold'
                            : isUserChoice
                            ? 'bg-rose-50 border-rose-300 text-rose-950 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                            isCorrectChoice
                              ? 'bg-emerald-600 text-white'
                              : isUserChoice
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {opt.no}
                        </span>
                        <span className="flex-1 pt-0.5">{opt.text}</span>
                        {isCorrectChoice && (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-200/60 px-2 py-0.5 rounded">
                            정답
                          </span>
                        )}
                        {isUserChoice && !isCorrectChoice && (
                          <span className="text-xs font-bold text-rose-700 bg-rose-200/60 px-2 py-0.5 rounded">
                            나의 오답
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Standard Explanation */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-indigo-700 mr-2">💡 해설:</span>
                  {q.explanation}
                </div>

              </div>
            );
          })}
        </div>
      )}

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
