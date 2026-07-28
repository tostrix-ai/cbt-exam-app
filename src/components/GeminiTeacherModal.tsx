import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send, Lightbulb, HelpCircle, FilePlus2, MessageSquare, Bot, User, RefreshCw } from 'lucide-react';
import { Question, TeacherChatMessage } from '../types';

interface GeminiTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: Question;
  userAnswer?: number;
}

export const GeminiTeacherModal: React.FC<GeminiTeacherModalProps> = ({
  isOpen,
  onClose,
  question,
  userAnswer
}) => {
  const [messages, setMessages] = useState<TeacherChatMessage[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Initial welcome message or automatic response trigger
  useEffect(() => {
    if (isOpen && question) {
      setMessages([
        {
          id: 'welcome-1',
          sender: 'teacher',
          text: `안녕하세요! 😊 중졸 검정고시 **GEMINI 선생님**입니다!\n\n현재 보고 계신 문제:\n**[${question.questionNo}번] ${question.questionText}**\n\n아래 버튼을 눌러 무엇이든 질문해 보세요!`,
          timestamp: Date.now()
        }
      ]);
      setErrorMessage(null);
    }
  }, [isOpen, question]);

  if (!isOpen || !question) return null;

  const requestTeacherApi = async (
    mode: 'explain' | 'why_correct' | 'similar_question' | 'custom',
    customPromptText?: string
  ) => {
    setIsLoading(true);
    setErrorMessage(null);

    // Add user message if custom or mode triggered
    const userMsgText = customPromptText || 
      (mode === 'explain' ? '💡 개념을 기초부터 쉽게 설명해 주세요!' :
       mode === 'why_correct' ? `🎯 왜 정답이 ${question.answer}번인지 자세히 풀어주세요!` :
       '📝 이 문제와 비슷한 유사 연습 문제를 만들어주세요!');

    const newHistory = [
      ...messages,
      {
        id: `user-${Date.now()}`,
        sender: 'user' as const,
        text: userMsgText,
        timestamp: Date.now()
      }
    ];

    setMessages(newHistory);
    if (customPromptText) setInputQuery('');

    try {
      const response = await fetch('/api/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          userAnswer,
          mode,
          customPrompt: customPromptText,
          chatHistory: newHistory
        })
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || '답변을 불러오지 못했습니다.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `teacher-${Date.now()}`,
          sender: 'teacher',
          text: data.reply,
          timestamp: Date.now()
        }
      ]);
    } catch (err: any) {
      console.error('Gemini Teacher Error:', err);
      setErrorMessage(err.message || 'GEMINI 선생님 연결 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isLoading) return;
    requestTeacherApi('custom', inputQuery.trim());
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col h-[90vh] overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 via-sky-400 to-indigo-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base sm:text-lg text-white">
                  GEMINI AI 선생님 1:1 과외
                </h3>
                <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                  AI 일타 강사
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {question.questionNo}번 문제 ({question.topicCategory || '기초 개념'}) 맞춤 해설 및 Q&A
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            id="close-teacher-modal-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Question Context Banner */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 px-4 text-xs sm:text-sm text-slate-700 flex items-start space-x-2">
          <HelpCircle className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1 line-clamp-2">
            <span className="font-bold text-slate-900 mr-1.5">Q{question.questionNo}.</span>
            {question.questionText}
          </div>
          <div className="flex-shrink-0 bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded-md">
            정답 {question.answer}번
          </div>
        </div>

        {/* Quick Presets Bar */}
        <div className="p-3 bg-indigo-50/60 border-b border-indigo-100 flex flex-wrap gap-2">
          <button
            disabled={isLoading}
            onClick={() => requestTeacherApi('explain')}
            id="btn-teacher-explain"
            className="px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 text-indigo-700 font-semibold text-xs rounded-xl shadow-2xs transition-all flex items-center space-x-1.5 disabled:opacity-50"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>💡 기초 개념 쉽게 설명</span>
          </button>

          <button
            disabled={isLoading}
            onClick={() => requestTeacherApi('why_correct')}
            id="btn-teacher-why-correct"
            className="px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 text-indigo-700 font-semibold text-xs rounded-xl shadow-2xs transition-all flex items-center space-x-1.5 disabled:opacity-50"
          >
            <HelpCircle className="w-3.5 h-3.5 text-sky-500" />
            <span>🎯 정답 원리 & 오답 분석</span>
          </button>

          <button
            disabled={isLoading}
            onClick={() => requestTeacherApi('similar_question')}
            id="btn-teacher-similar"
            className="px-3 py-1.5 bg-white border border-indigo-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 text-indigo-700 font-semibold text-xs rounded-xl shadow-2xs transition-all flex items-center space-x-1.5 disabled:opacity-50"
          >
            <FilePlus2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>📝 쌍둥이 유사 문제 생성</span>
          </button>
        </div>

        {/* Chat History Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40">
          {messages.map((msg) => {
            const isTeacher = msg.sender === 'teacher';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${
                  isTeacher ? 'justify-start' : 'justify-end'
                }`}
              >
                {isTeacher && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[80%] p-3.5 rounded-2xl shadow-2xs text-sm leading-relaxed ${
                    isTeacher
                      ? 'bg-white border border-slate-200 text-slate-900 rounded-tl-none font-sans whitespace-pre-wrap'
                      : 'bg-indigo-600 text-white rounded-tr-none font-medium whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>

                {!isTeacher && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-center space-x-2 bg-white border border-slate-200 p-3 rounded-2xl w-fit shadow-xs">
              <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" />
              <span className="text-xs text-slate-600 font-medium">
                GEMINI 선생님이 꼼꼼하게 생각을 정리하고 계십니다... 💡
              </span>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium rounded-xl">
              {errorMessage}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Custom Input Box Form */}
        <form
          onSubmit={handleCustomSubmit}
          className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="궁금한 내용을 GEMINI 선생님에게 자유롭게 질문해보세요..."
              disabled={isLoading}
              id="teacher-chat-input"
              className="w-full pl-3 pr-10 py-2.5 bg-slate-100 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-slate-900 transition-all"
            />
            <MessageSquare className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          </div>

          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            id="teacher-chat-submit-btn"
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-1 shadow-sm text-sm"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">전송</span>
          </button>
        </form>

      </div>
    </div>
  );
};
