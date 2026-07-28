import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SubjectSelect } from './components/SubjectSelect';
import { CBTExamView } from './components/CBTExamView';
import { ExamResultView } from './components/ExamResultView';
import { WrongAnswerNotes } from './components/WrongAnswerNotes';
import { HistoryView } from './components/HistoryView';
import { SubjectId, UserAnswers, Bookmarks, ExamHistoryRecord } from './types';
import { SUBJECTS, ALL_QUESTIONS, getAllQuestionsList } from './data/questions';

export function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'exam' | 'result' | 'wrong' | 'history'>('home');
  const [examMode, setExamMode] = useState<'full' | 'single'>('full');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('korean');

  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [bookmarks, setBookmarks] = useState<Bookmarks>({});
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');

  const [historyList, setHistoryList] = useState<ExamHistoryRecord[]>(() => {
    try {
      const saved = localStorage.getItem('cbt_exam_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cbt_exam_history', JSON.stringify(historyList));
    } catch (e) {
      console.error('Failed to save exam history', e);
    }
  }, [historyList]);

  // Start exam
  const handleStartExam = (mode: 'full' | 'single', subId?: SubjectId) => {
    setExamMode(mode);
    if (subId) setSelectedSubject(subId);
    setUserAnswers({});
    setBookmarks({});
    setCurrentTab('exam');
  };

  // Reset exam state
  const handleResetExam = () => {
    if (window.confirm('작성한 답안을 초기화하고 처음부터 다시 응시하시겠습니까?')) {
      setUserAnswers({});
      setBookmarks({});
    }
  };

  // Submit OMR and calculate final result
  const handleSubmitExam = () => {
    const evaluatedQuestions = examMode === 'full'
      ? getAllQuestionsList()
      : ALL_QUESTIONS[selectedSubject] || [];

    let correctCount = 0;
    evaluatedQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.answer) {
        correctCount += 1;
      }
    });

    const totalCount = evaluatedQuestions.length;
    const averageScore = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    const newRecord: ExamHistoryRecord = {
      id: `record-${Date.now()}`,
      date: new Date().toISOString(),
      mode: examMode,
      subjectScores: SUBJECTS.map((sub) => {
        const subQuestions = ALL_QUESTIONS[sub.id] || [];
        let subCorrect = 0;
        subQuestions.forEach((q) => {
          if (userAnswers[q.id] === q.answer) subCorrect += 1;
        });
        return {
          subjectId: sub.id,
          subjectName: sub.name,
          correctCount: subCorrect,
          totalCount: subQuestions.length,
          score: subQuestions.length > 0 ? Math.round((subCorrect / subQuestions.length) * 100) : 0
        };
      }),
      averageScore,
      totalCount,
      correctCount
    };

    setHistoryList((prev) => [newRecord, ...prev]);
    setCurrentTab('result');
  };

  // Calculate wrong count
  const allQuestions = getAllQuestionsList();
  const wrongCount = allQuestions.filter((q) => {
    const ans = userAnswers[q.id];
    return ans !== undefined && ans !== q.answer;
  }).length;

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        fontSize={fontSize}
        setFontSize={setFontSize}
        wrongCount={wrongCount}
      />

      {/* Main Container Views */}
      <main className="flex-1 pb-12">
        {currentTab === 'home' && (
          <SubjectSelect
            onStartExam={handleStartExam}
            onGoToWrongNotes={() => setCurrentTab('wrong')}
            wrongCount={wrongCount}
          />
        )}

        {currentTab === 'exam' && (
          <CBTExamView
            mode={examMode}
            selectedSubject={selectedSubject}
            answers={userAnswers}
            setAnswers={setUserAnswers}
            bookmarks={bookmarks}
            setBookmarks={setBookmarks}
            onSubmitExam={handleSubmitExam}
            fontSize={fontSize}
            onResetExam={handleResetExam}
          />
        )}

        {currentTab === 'result' && (
          <ExamResultView
            answers={userAnswers}
            onRetakeExam={() => handleStartExam(examMode, selectedSubject)}
            onGoToWrongNotes={() => setCurrentTab('wrong')}
            mode={examMode}
            selectedSubject={selectedSubject}
          />
        )}

        {currentTab === 'wrong' && (
          <WrongAnswerNotes
            answers={userAnswers}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            historyList={historyList}
            onClearHistory={() => setHistoryList([])}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>2026년 제1회 중학교 졸업학력 검정고시 CBT 모의고사 시스템</span>
          <span>Powered by Google GEMINI AI Teacher</span>
        </div>
      </footer>

    </div>
  );
}

export default App;
