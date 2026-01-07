
import { GoogleGenAI } from "@google/genai";
import { MBTIType } from "../types";

export const getGeminiAnalysis = async (mbtiType: MBTIType, scores: Record<string, number>) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
      사용자의 MBTI 결과가 '${mbtiType}'로 나왔습니다.
      각 지표별 점수는 다음과 같습니다:
      - 에너지 방향(E/I): ${scores.EI > 0 ? '외향' : '내향'}
      - 인식 기능(S/N): ${scores.SN > 0 ? '감각' : '직관'}
      - 판단 기능(T/F): ${scores.TF > 0 ? '사고' : '감정'}
      - 생활 양식(J/P): ${scores.JP > 0 ? '판단' : '인식'}

      전문적인 심리학자이자 MBTI 전문가의 관점에서 다음 내용을 포함하여 한국어로 분석 보고서를 작성해 주세요:
      1. '${mbtiType}' 유형의 핵심 특징 (재치 있고 공감 가는 문체로)
      2. 이 사용자를 위한 맞춤형 조언 3가지
      3. 어울리는 직업군 추천
      4. 이 유형의 사람들이 스트레스를 받을 때 나타나는 특징과 해소법

      마크다운 형식을 사용하여 가독성 좋게 작성해 주세요.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 분석을 불러오는 중에 오류가 발생했습니다. 나중에 다시 시도해 주세요.";
  }
};
