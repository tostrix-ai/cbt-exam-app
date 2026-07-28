import React from 'react';
import { 
  BookOpen, 
  Calculator, 
  Languages, 
  Globe, 
  Atom, 
  Heart, 
  Sparkles, 
  Play, 
  Award, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { SubjectId, SubjectInfo } from '../types';
import { SUBJECTS } from '../data/questions';

interface SubjectSelectProps {
  onStartExam: (mode: 'full' | 'single', subjectId?: SubjectId) => void;
  onGoToWrongNotes: () => void;
  wrongCount: number;
}

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Calculator,
  Languages,
  Globe,
  Atom,
  Heart
};

export const SubjectSelect: React.FC<SubjectSelectProps> = ({
  onStartExam,
  onGoToWrongNotes,
  wrongCount
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-10 shadow-2xl border border-slate-800">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>2026년 제1회 중학교 졸업학력 검정고시 최신 문제 반영</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            중졸 검정고시 CBT 모의고사<br />
            <span className="bg-gradient-to-r from-emerald-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              & GEMINI AI 선생님 1:1 과외
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            실제 시험과 동일한 <strong>문제 순서, 문항 수, 난이도</strong>로 실전을 완벽하게 대비하세요.
            모르는 문제나 개념은 <strong>GEMINI AI 선생님</strong>이 기초부터 친절히 가르쳐 드립니다.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onStartExam('full')}
              id="start-full-mock-btn"
              className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center space-x-2 active:scale-98"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>전과목 실전 모의고사 시작 (145문항)</span>
            </button>

            {wrongCount > 0 && (
              <button
                onClick={onGoToWrongNotes}
                id="hero-wrong-notes-btn"
                className="px-5 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm sm:text-base rounded-2xl transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>나의 오답노트 복습 ({wrongCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Feature Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            100%
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">실제 문항 수 일치</div>
            <div className="text-xs text-slate-500">국, 수, 영, 사, 과, 도 (145문항)</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            AI
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">GEMINI 선생님 모드</div>
            <div className="text-xs text-slate-500">1:1 개념 해설 & 쌍둥이 문제</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            OMR
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">디지털 OMR 카드</div>
            <div className="text-xs text-slate-500">실시간 채점 & 자동 성적표</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            📝
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">맞춤 오답노트</div>
            <div className="text-xs text-slate-500">틀린 문제 자동 보관</div>
          </div>
        </div>
      </div>

      {/* Single Subject Selection Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              과목별 집중 모의고사
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              원하는 과목을 선택하여 집중 연습할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECTS.map((sub) => {
            const IconComponent = iconMap[sub.iconName] || BookOpen;

            return (
              <div
                key={sub.id}
                onClick={() => onStartExam('single', sub.id)}
                id={`subject-card-${sub.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-md hover:border-indigo-400 cursor-pointer transition-all space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${sub.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-slate-400 block">{sub.code}</span>
                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {sub.name}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
                      {sub.totalQuestions}문항
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sub.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:text-indigo-700">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-500 font-medium">소요시간 약 40분</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <span>응시하기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
