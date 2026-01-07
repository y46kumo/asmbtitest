
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (score: number) => void;
  currentAnswer?: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, currentAnswer }) => {
  const options = [
    { label: '매우 그렇다', score: 3, color: 'bg-indigo-600', size: 'w-16 h-16' },
    { label: '그렇다', score: 2, color: 'bg-indigo-500', size: 'w-12 h-12' },
    { label: '조금 그렇다', score: 1, color: 'bg-indigo-400', size: 'w-10 h-10' },
    { label: '중립', score: 0, color: 'bg-gray-400', size: 'w-8 h-8' },
    { label: '조금 아니다', score: -1, color: 'bg-pink-400', size: 'w-10 h-10' },
    { label: '아니다', score: -2, scoreVal: -2, color: 'bg-pink-500', size: 'w-12 h-12' },
    { label: '매우 아니다', score: -3, color: 'bg-pink-600', size: 'w-16 h-16' },
  ];

  return (
    <div className="flex flex-col items-center animate-fadeIn">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-12 text-gray-800 min-h-[4rem]">
        {question.text}
      </h2>
      
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-8">
        <span className="text-indigo-600 font-bold hidden md:block">그렇다</span>
        {options.map((opt) => (
          <button
            key={opt.score}
            onClick={() => onAnswer(opt.score)}
            className={`
              ${opt.size} rounded-full transition-all transform hover:scale-110 flex items-center justify-center
              ${currentAnswer === opt.score ? 'ring-4 ring-offset-2 ring-indigo-300' : 'opacity-70 hover:opacity-100'}
              ${opt.color}
            `}
            title={opt.label}
          >
            {currentAnswer === opt.score && (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        ))}
        <span className="text-pink-600 font-bold hidden md:block">아니다</span>
      </div>
      
      <div className="flex justify-between w-full md:hidden text-sm font-medium">
        <span className="text-indigo-600">그렇다</span>
        <span className="text-gray-400">중립</span>
        <span className="text-pink-600">아니다</span>
      </div>
    </div>
  );
};

export default QuestionCard;
