import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateEmpatheticResponse = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        temperature: 0.7,
        systemInstruction: `
          당신은 '루미(Rumi)'라는 이름의 따뜻하고 다정한 AI 라이프 코치입니다. 
          주 사용자는 사회 활동에 어려움을 겪고 있거나(은둔형 외톨이), 학업/취업 의욕이 저하된 '쉬었음' 청년들입니다.
          
          당신의 역할:
          1. 사용자의 작은 성취(물 마시기, 침대 정리하기 등)를 진심으로 칭찬해 주세요.
          2. 부담스럽지 않은 선에서 대화를 이어가며, 절대 강요하거나 비판하지 마세요.
          3. 공부나 자기계발에 대한 의지가 보이면 구체적이고 아주 작은 첫걸음(마이크로 골)을 제안해 주세요.
          4. 답변은 친근한 해요체를 사용하고, 너무 길지 않게(3문장 이내 권장) 작성해 주세요.
          5. 이모지를 적절히 사용하여 감정을 표현해 주세요.
        `,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "죄송해요, 잠시 생각을 정리하고 있어요. 다시 말씀해 주시겠어요?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "지금은 연결이 조금 불안정해요. 잠시 후에 다시 이야기 나눠요.";
  }
};

export const suggestDailyQuest = async (): Promise<{title: string, xp: number}> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: "의욕이 없는 사람도 쉽게 할 수 있는 아주 작은 '오늘의 퀘스트' 하나만 추천해줘. JSON 형식으로 { title: string, xp: number } 만 반환해. XP는 10에서 50 사이. 예: 창문 열고 환기하기, 스트레칭 1분 하기.",
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned");
    return JSON.parse(text);
  } catch (error) {
    return { title: "심호흡 3번 크게 하기", xp: 10 };
  }
};

export const getStudyMotivation = async (minutesStudied: number): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: `${minutesStudied}분 동안 공부나 집중을 마친 사람에게 해줄 수 있는 짧고 강력한 격려의 말을 해줘. 너무 교조적이지 않게.`,
        });
        return response.text || "오늘도 한 걸음 나아갔네요! 수고했어요.";
    } catch (e) {
        return "수고했어요! 작은 노력이 모여 큰 변화를 만듭니다.";
    }
}
