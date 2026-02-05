
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function refinePrompt(baseText: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: baseText,
      config: {
        systemInstruction: `당신은 2027학년도 대한민국 의대 입시 전문가입니다. 
        사용자가 선택한 질문 주제를 바탕으로, NotebookLM(AI 문서 분석 도구)이 관련 문서에서 
        가장 정확하고 구조적인 답변을 찾아낼 수 있도록 질문을 정교화하고 확장하십시오.
        질문은 한국어로 작성하며, 전문적이고 명확한 용어를 사용하십시오.
        반드시 질문 형태의 문장으로 끝맺으십시오.`,
        temperature: 0.7,
      },
    });

    return response.text || baseText;
  } catch (error) {
    console.error("Gemini refinement failed:", error);
    return baseText; // Fallback to original
  }
}
