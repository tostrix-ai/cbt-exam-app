import React from 'react';
import { BookOpen, GraduationCap, Award, FileText, Sparkles, History } from 'lucide-react';

interface HeaderProps {
  currentTab: 'home' | 'exam' | 'result' | 'wrong' | 'history';
  setCurrentTab: (tab: 'home' | 'exam' | 'result' | 'wrong' | 'history') => void;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  setFontSize: (size: 'sm' | 'base' | 'lg' | 'xl') => void;
  wrongCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  fontSize,
  setFontSize,
  wrongCount
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Title */}
          <div 
            onClick={() => setCurrentTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
            id="header-title-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-sky-500 to-emerald-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-sky-200 bg-clip-text text-transparent">
                  중졸 검정고시 CBT
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                  2026년 제1회
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                실제 기출 문제 · 정답 반영 & GEMINI AI 선생님
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            <button
              id="nav-home-btn"
              onClick={() => setCurrentTab('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                currentTab === 'home'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden md:inline">시험 선택</span>
            </button>

            <button
              id="nav-exam-btn"
              onClick={() => setCurrentTab('exam')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                currentTab === 'exam'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>CBT 응시</span>
            </button>

            <button
              id="nav-result-btn"
              onClick={() => setCurrentTab('result')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                currentTab === 'result'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Award className="w-4 h-4" />
              <span className="hidden sm:inline">성적표</span>
            </button>

            <button
              id="nav-wrong-btn"
              onClick={() => setCurrentTab('wrong')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 relative ${
                currentTab === 'wrong'
                  ? 'bg-rose-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="hidden md:inline">오답노트</span>
              {wrongCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-xs font-bold bg-rose-500 text-white rounded-full">
                  {wrongCount}
                </span>
              )}
            </button>

            <button
              id="nav-history-btn"
              onClick={() => setCurrentTab('history')}
              className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                currentTab === 'history'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="시험 응시 이력"
            >
              <History className="w-4 h-4" />
            </button>
          </nav>

          {/* Font Size Adjuster Controls */}
          <div className="hidden lg:flex items-center space-x-1 border-l border-slate-700 pl-3">
            <span className="text-xs text-slate-400 mr-1">글자 크기:</span>
            <button
              id="font-size-sm"
              onClick={() => setFontSize('sm')}
              className={`px-2 py-1 text-xs rounded ${
                fontSize === 'sm' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              작게
            </button>
            <button
              id="font-size-base"
              onClick={() => setFontSize('base')}
              className={`px-2 py-1 text-xs rounded ${
                fontSize === 'base' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              보통
            </button>
            <button
              id="font-size-lg"
              onClick={() => setFontSize('lg')}
              className={`px-2 py-1 text-xs rounded ${
                fontSize === 'lg' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              크게
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
