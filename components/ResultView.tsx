
import React, { useEffect, useState } from 'react';
import { MBTIType, TypeInfo } from '../types';
import { TYPE_MAP } from '../constants';
import { getGeminiAnalysis } from '../services/geminiService';

interface ResultViewProps {
  type: MBTIType;
  scores: Record<string, number>;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ type, scores, onReset }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const info = TYPE_MAP[type];

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const result = await getGeminiAnalysis(type, scores);
      setAnalysis(result || '분석을 가져오지 못했습니다.');
      setLoading(false);
    };
    fetchAnalysis();
  }, [type, scores]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-fadeIn">
      <div className="text-center mb-12">
        <h3 className="text-indigo-600 font-bold text-lg mb-2">나의 성격 유형은...</h3>
        <h1 className="text-6xl font-black text-gray-900 mb-4">{type}</h1>
        <p className="text-2xl font-bold text-gray-700">{info.title}</p>
        <p className="text-lg text-gray-500 mt-2 italic">"{info.subtitle}"</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="glass p-6 rounded-2xl shadow-sm border border-indigo-50">
          <h4 className="text-xl font-bold mb-4 flex items-center text-indigo-700">
            <span className="mr-2">📝</span> 성격 특징
          </h4>
          <p className="text-gray-700 leading-relaxed">
            {info.description}
          </p>
        </div>

        <div className="glass p-6 rounded-2xl shadow-sm border border-indigo-50">
          <h4 className="text-xl font-bold mb-4 flex items-center text-indigo-700">
            <span className="mr-2">💡</span> 장단점 요약
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-bold text-green-600 mb-2">강점</p>
              <ul className="text-sm space-y-1">
                {info.strengths.map(s => <li key={s}>• {s}</li>)}
              </ul>
            </div>
            <div>
              <p className="font-bold text-red-500 mb-2">약점</p>
              <ul className="text-sm space-y-1">
                {info.weaknesses.map(w => <li key={w}>• {w}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mbti-gradient p-8 rounded-3xl shadow-xl text-white mb-12">
        <h4 className="text-2xl font-bold mb-6 flex items-center">
          <span className="mr-3">✨</span> Gemini AI 심층 분석
        </h4>
        {loading ? (
          <div className="flex flex-col items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
            <p className="animate-pulse">AI가 당신의 성격을 분석 중입니다...</p>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed text-indigo-50">
            {analysis}
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => window.location.reload()}
          className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors"
        >
          다시 검사하기
        </button>
        <button
          onClick={() => {
            const text = `나의 MBTI 유형은 ${type} (${info.title}) 입니다! #MBTI #성격테스트`;
            if (navigator.share) {
              navigator.share({ title: 'MBTI 결과', text, url: window.location.href });
            } else {
              alert('결과가 복사되었습니다!');
            }
          }}
          className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors shadow-lg"
        >
          결과 공유하기
        </button>
      </div>
    </div>
  );
};

export default ResultView;
