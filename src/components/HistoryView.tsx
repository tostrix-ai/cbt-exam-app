import React from 'react';
import { History, Award, Calendar, CheckCircle2, Trash2 } from 'lucide-react';
import { ExamHistoryRecord } from '../types';

interface HistoryViewProps {
  historyList: ExamHistoryRecord[];
  onClearHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  historyList,
  onClearHistory
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-bold mb-2">
            <History className="w-3.5 h-3.5 text-indigo-400" />
            <span>시험 응시 누적 이력</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            CBT 모의고사 응시 기록
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            지금까지 응시한 모의고사 성적 추이를 한눈에 확인하세요.
          </p>
        </div>

        {historyList.length > 0 && (
          <button
            onClick={onClearHistory}
            className="px-4 py-2 bg-slate-800 hover:bg-rose-600/80 text-slate-300 hover:text-white text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>기록 초기화</span>
          </button>
        )}
      </div>

      {/* History List */}
      {historyList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto text-2xl">
            📊
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            아직 응시 기록이 없습니다!
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            CBT 실전 모의고사를 풀고 답안지를 제출하면 여기에 성적 기록이 저장됩니다.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyList.map((rec) => {
            const isPassed = rec.averageScore >= 60;
            const formattedDate = new Date(rec.date).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            return (
              <div
                key={rec.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {isPassed ? '합격' : '불합격'}
                    </span>
                    <span className="font-bold text-slate-900 text-base">
                      {rec.mode === 'full' ? '2026년 제1회 전과목 실전 모의고사' : '과목별 집중 모의고사'}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-slate-500 font-medium pt-1">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formattedDate}</span>
                    </span>
                    <span>·</span>
                    <span>정답률 {rec.correctCount} / {rec.totalCount}문항</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 self-end sm:self-auto">
                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-medium">평균 점수</div>
                    <div className={`text-2xl font-black ${isPassed ? 'text-indigo-600' : 'text-rose-600'}`}>
                      {rec.averageScore}<span className="text-sm font-bold text-slate-500">점</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
