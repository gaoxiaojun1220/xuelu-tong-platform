
import { GoogleGenAI, Type } from "@google/genai";
import type { Announcement } from '../types';

// Ensure API_KEY is available in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this example, we'll throw an error if the key is missing.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const announcementSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description: "The title of the announcement."
        },
        content: {
          type: Type.STRING,
          description: "The detailed content of the announcement."
        }
      },
      required: ["title", "content"]
    }
};


export const fetchAnnouncements = async (university: string, major: string): Promise<Announcement[]> => {
  if (!API_KEY) {
    // Return mock data if API key is not set
    return Promise.resolve([
        { title: '校园网及图书卡办理通知', content: '新生请于报到后三日内，携带学生证至网络中心办理校园网账号，并至图书馆服务台激活图书卡。' },
        { title: '迎新典礼安排', content: '我校2024级新生迎新典礼定于9月5日上午9:00在校体育馆举行，请全体新生准时参加。' },
        { title: '体检注意事项', content: `请${major}专业的同学于9月6日前往校医院进行入学体检，请空腹并携带一寸照片。` }
    ]);
  }

  try {
    const prompt = `为${university}的${major}专业新生生成3条欢迎和引导性的校园通知。通知内容应简洁、实用。`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: announcementSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const announcements = JSON.parse(jsonText);
    
    // Basic validation
    if (Array.isArray(announcements) && announcements.every(a => a.title && a.content)) {
      return announcements;
    } else {
        throw new Error("Invalid data structure received from API");
    }

  } catch (error) {
    console.error('Error fetching announcements from Gemini API:', error);
    // Fallback to mock data on error
     return [
        { title: 'API调用失败 - 模拟数据', content: '无法连接到AI服务，此处为模拟的校园通知。请检查您的网络连接或API密钥。' },
        { title: '迎新典礼安排', content: '我校2024级新生迎新典礼定于9月5日上午9:00在校体育馆举行，请全体新生准时参加。' },
    ];
  }
};
