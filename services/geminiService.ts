
import { GoogleGenAI, Modality, Type, FunctionDeclaration } from "@google/genai";
import { Task, ActivityLog, CalendarEvent, Client, User } from "../types";

// Auxiliares de codificação/decodificação conforme as regras
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < dataInt16.length; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }
  return buffer;
}

// Lógica de Retry para mitigar 429 (Quota Exceeded)
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0 && (error?.message?.includes('quota') || error?.status === 429)) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export const taskManagementTools: FunctionDeclaration[] = [
  {
    name: 'createTask',
    parameters: {
      type: Type.OBJECT,
      description: 'Cria uma nova tarefa no sistema NeoCode OS.',
      properties: {
        title: { type: Type.STRING, description: 'Título da tarefa' },
        description: { type: Type.STRING, description: 'Descrição detalhada' },
        priority: { type: Type.STRING, enum: ['LOW', 'MEDIUM', 'HIGH'], description: 'Nível de prioridade' },
        assigneeName: { type: Type.STRING, description: 'Nome do responsável (Illan, Felipe ou Alencar)' }
      },
      required: ['title', 'priority', 'assigneeName']
    }
  }
];

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async getChatResponse(prompt: string, context: { 
    tasks: Task[], 
    logs: ActivityLog[], 
    events: CalendarEvent[], 
    clients: Client[],
    users: User[],
    currentUser: User
  }) {
    return withRetry(async () => {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Você é o NeoCode Intelligence, uma IA sofisticada com a persona similar ao JARVIS. 
        Você é altamente proativo e refere-se aos sócios com deferência extrema.
        
        USUÁRIO ATUAL: ${context.currentUser.fullName}
        CONTEXTO: ${JSON.stringify({
          tasksCount: context.tasks.length,
          recentTasks: context.tasks.slice(0, 5),
          clients: context.clients.map(c => c.company)
        })}
        
        PERGUNTA: ${prompt}`,
        config: { tools: [{ functionDeclarations: taskManagementTools }] }
      });

      return {
        text: response.text || "Comando processado, senhor.",
        functionCalls: response.functionCalls
      };
    });
  }

  async generateSpeech(text: string) {
    return withRetry(async () => {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Diga com tom de JARVIS sofisticado: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const bytes = decodeBase64(base64Audio);
        const buffer = await decodeAudioData(bytes, audioCtx);
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(audioCtx.destination);
        source.start();
        return audioCtx;
      }
      return null;
    });
  }

  async summarizeOperationStatus(tasks: Task[], logs: ActivityLog[]) {
    try {
      return await withRetry(async () => {
        const response = await this.ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Analise a saúde da NeoCode. Gere 1 frase curta Jarvis style. Dados: ${JSON.stringify(tasks.slice(0, 5))}`,
        });
        return response.text || "Sistemas operacionais em parâmetros nominais, senhor.";
      });
    } catch (error) {
      return "Operação NeoCode aguardando novas diretrizes estratégicas.";
    }
  }
}

export const geminiService = new GeminiService();
