import React from 'react';
import { CheckCircle2, Bookmark, Send, AlertTriangle } from 'lucide-react';
import { Question, UserAnswers, Bookmarks } from '../types';

interface OMRSheetProps {
  questions: Question[];
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  answers: UserAnswers;
  bookmarks: Bookmarks;
  onSubmitExam: () => void;
  subjectName: string;
}

export const OMRSheet: React.FC<OMRSheetProps> = ({
  questions,
  currentQuestionIndex,
  setCurrentQuestionIndex,
  answers,
  bookmarks,
  onSubmitExam,
  subjectName
}) => {
  const answeredCount = questions.filter(q => answers[q.id] !== undefined).length;
  const totalCount = questions.length;
  const remainingCount = totalCount - answeredCount;
  const bookmarkedCount = questions.filter(q => bookmarks[q.id]).length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 flex flex-col h-full max-h-[85vh]">
      {/* OMR Header */}
      <div className="border-b border-slate-200 pb-3 mb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
            <h3 className="font-bold text-slate-800 text-base">
              {subjectName} OMR 답안지
            </h3>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
            {answeredCount} / {totalCount} 작성
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 mt-2.5 overflow-hidden">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(answeredCount / totalCount) * 100}%` }}
          />
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-3 gap-2 mt-3 text-center text-xs">
          <div className="bg-emerald-50 text-emerald-700 py-1.5 px-1 rounded-lg font-medium border border-emerald-100 flex items-center justify-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>완료 {answeredCount}</span>
          </div>
          <div className="bg-amber-50 text-amber-700 py-1.5 px-1 rounded-lg font-medium border border-amber-100 flex items-center justify-center space-x-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>미입력 {remainingCount}</span>
          </div>
          <div className="bg-indigo-50 text-indigo-700 py-1.5 px-1 rounded-lg font-medium border border-indigo-100 flex items-center justify-center space-x-1">
            <Bookmark className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
            <span>보관 {bookmarkedCount}</span>
          </div>
        </div>
      </div>

      {/* OMR Question Grid */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2 divide-y divide-slate-100">
        {questions.map((q, idx) => {
          const isCurrent = currentQuestionIndex === idx;
          const userChoice = answers[q.id];
          const isBookmarked = bookmarks[q.id];

          return (
            <div
              key={q.id}
              onClick={() => setCurrentQuestionIndex(idx)}
              id={`omr-item-${q.questionNo}`}
              className={`pt-2 flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${
                isCurrent
                  ? 'bg-indigo-50/90 ring-2 ring-indigo-500 font-bold'
                  : 'hover:bg-slate-50'
              }`}
            >
              {/* Question Number & Bookmark Icon */}
              <div className="flex items-center space-x-1.5 w-16">
                <span className={`text-sm ${isCurrent ? 'text-indigo-900 font-extrabold' : 'text-slate-700 font-medium'}`}>
                  {q.questionNo}번
                </span>
                {isBookmarked && (
                  <Bookmark className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                )}
              </div>

              {/* OMR Marking Bubbles (1, 2, 3, 4) */}
              <div className="flex items-center space-x-1.5">
                {[1, 2, 3, 4].map((no) => {
                  const isSelected = userChoice === no;
                  return (
                    <span
                      key={no}
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-900'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {no}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      <div className="mt-4 pt-3 border-t border-slate-200">
        <button
          id="omr-submit-btn"
          onClick={onSubmitExam}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 via-indigo-700 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm sm:text-base active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>OMR 답안지 최종 제출</span>
        </button>
      </div>
    </div>
  );
};
