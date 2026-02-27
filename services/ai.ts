import { GoogleGenAI, Type } from "@google/genai";

// Fix: Use process.env.API_KEY directly as per Gemini API guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStoreDescription = async (storeName: string, genre: string, area: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `あなたは地域ポータルサイトの編集者です。「${area}」にある「${genre}」の店舗「${storeName}」の魅力を、上品で信頼感のある言葉で100文字程度で紹介文を作成してください。
      
      【重要ガイドライン】
      1. 街のライフスタイル誌のような、清潔感と品格のある表現を徹底してください。
      2. 風俗関連や夜の店舗であっても、露出度の高い表現や直接的な単語は避け、「大人の社交場」「リラクゼーション」「洗練された空間」といった、公共の場でも閲覧可能な表現に変換してください。
      3. 女性読者も親しみやすい、明るく安心感のあるトーンにしてください。`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "AI generation currently unavailable.";
  }
};

export const getAnalyticsInsights = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `以下のアクセス解析データに基づき、店舗の成長のための戦略的な改善提案を3つ、専門的かつ前向きなトーンで出力してください。
      データ: ${JSON.stringify(data)}`,
    });
    return response.text;
  } catch (error) {
    return "Could not generate insights.";
  }
};