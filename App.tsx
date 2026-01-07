
import React, { useState, useCallback, useMemo } from 'react';
import { QUESTIONS } from './constants';
import { Answers, MBTIType } from './types';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import ResultView from './components/ResultView';

type Phase = 'intro' | 'test' | 'result';

const App: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [finalResult, setFinalResult] = useState<{ type: MBTIType, scores: Record<string, number> } | null>(null);

  const startTest = () => {
    setPhase('test');
    setCurrentIdx(0);
    setAnswers({});
  };

  const calculateResult = useCallback((ans: Answers) => {
    const scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
    
    QUESTIONS.forEach(q => {
      const score = ans[q.id] || 0;
      const weightedScore = q.positive ? score : -score;
      scores[q.dimension] += weightedScore;
    });

    const type = [
      scores.EI >= 0 ? 'E' : 'I',
      scores.SN >= 0 ? 'S' : 'N',
      scores.TF >= 0 ? 'T' : 'F',
      scores.JP >= 0 ? 'J' : 'P'
    ].join('');

    return { type, scores };
  }, []);

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [QUESTIONS[currentIdx].id]: score };
    setAnswers(newAnswers);

    if (currentIdx < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIdx(prev => prev + 1), 300);
    } else {
      const res = calculateResult(newAnswers);
      setFinalResult(res);
      setPhase('result');
    }
  };

  const goBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    } else {
      setPhase('intro');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
      {/* Header */}
      <header className="fixed top-0 w-full p-6 flex justify-center items-center z-10 bg-white/50 backdrop-blur-sm border-b border-gray-100">
        <h1 className="text-xl font-black text-indigo-600 tracking-tighter cursor-pointer" onClick={() => setPhase('intro')}>
          MBTI INSIGHTS
        </h1>
      </header>

      <main className="w-full max-w-2xl mt-20 mb-10">
        {phase === 'intro' && (
          <div className="text-center animate-fadeIn py-12">
            <div className="mbti-gradient w-24 h-24 rounded-3xl mx-auto mb-8 flex items-center justify-center text-4xl shadow-lg">
              ✨
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              당신은 어떤 사람인가요?
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-md mx-auto leading-relaxed">
              20개의 간단한 질문을 통해 당신의 성격 유형을 분석하고, AI가 제안하는 심층적인 인사이트를 만나보세요.
            </p>
            <button
              onClick={startTest}
              className="mbti-gradient text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all w-full md:w-auto"
            >
              테스트 시작하기
            </button>
            <p className="mt-8 text-sm text-gray-400">
              약 3분 정도 소요됩니다.
            </p>
          </div>
        )}

        {phase === 'test' && (
          <div className="glass p-8 md:p-12 rounded-3xl shadow-xl relative animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <button 
                onClick={goBack}
                className="text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                이전
              </button>
              <span className="text-sm font-bold text-indigo-500">
                {currentIdx + 1} / {QUESTIONS.length}
              </span>
            </div>
            
            <ProgressBar current={currentIdx + 1} total={QUESTIONS.length} />
            
            <QuestionCard 
              key={QUESTIONS[currentIdx].id}
              question={QUESTIONS[currentIdx]} 
              onAnswer={handleAnswer}
              currentAnswer={answers[QUESTIONS[currentIdx].id]}
            />
          </div>
        )}

        {phase === 'result' && finalResult && (
          <ResultView 
            type={finalResult.type} 
            scores={finalResult.scores} 
            onReset={() => setPhase('intro')} 
          />
        )}
      </main>

      <footer className="mt-auto py-8 text-center text-gray-400 text-sm">
        <p>© 2024 MBTI INSIGHTS. Powered by Gemini AI.</p>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
