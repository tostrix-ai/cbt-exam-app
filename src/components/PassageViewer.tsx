import React from 'react';
import { BookOpen, HelpCircle } from 'lucide-react';
import { Question } from '../types';

interface PassageViewerProps {
  question: Question;
}

export const PassageViewer: React.FC<PassageViewerProps> = ({ question }) => {
  const { passage, boxText, tableData } = question;

  if (!passage && !boxText && !tableData) return null;

  return (
    <div className="space-y-4 mb-4">
      {/* Passage Box ( 지문 ) */}
      {passage && (
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 sm:p-5 shadow-sm text-slate-800">
          <div className="flex items-center justify-between border-b border-amber-200 pb-2.5 mb-3">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-amber-700" />
              <span className="font-bold text-sm text-amber-900">
                [지문] {passage.title ? `<${passage.title}>` : '다음 글을 읽고 물음에 답하시오'}
              </span>
            </div>
            {passage.author && (
              <span className="text-xs font-semibold text-amber-800 bg-amber-200/50 px-2 py-0.5 rounded">
                {passage.author}
              </span>
            )}
          </div>
          <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif text-slate-900">
            {passage.content}
          </div>
        </div>
      )}

      {/* Box Text ( <보기> 또는 문제 보충 박스 ) */}
      {boxText && (
        <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 shadow-xs text-slate-800">
          <div className="flex items-center space-x-2 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span>자료 / 보기 내용</span>
          </div>
          <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-slate-900 font-sans">
            {boxText}
          </div>
        </div>
      )}

      {/* Table Data (표 형식) */}
      {tableData && (
        <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-xs my-2">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100">
              <tr>
                {tableData.headers.map((h, idx) => (
                  <th key={idx} className="px-3 py-2 text-left text-xs font-medium text-slate-600 tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {tableData.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 whitespace-nowrap text-slate-800 font-medium">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
