import { GoogleGenAI, Type, Modality } from '@google/genai';
import { SiteReport, AnalysisMode, Project, Task } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const reportSchema = {
    type: Type.OBJECT,
    properties: {
        date: { type: Type.STRING, description: 'The date of the report, e.g., YYYY-MM-DD.' },
        crew_details: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'List of crew members or teams present and their roles.'
        },
        tasks: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING, description: 'A unique hyphenated identifier for the task, e.g., "task-001".' },
                    description: {
                        type: Type.STRING,
                        description: 'The description of the task.'
                    },
                    priority: {
                        type: Type.STRING,
                        description: "The task's priority. Must be 'high', 'medium', or 'low'. Infer from context if not specified. For example, safety tasks are 'high'."
                    },
                    status: {
                        type: Type.STRING,
                        description: "The task's status. Must be 'pending', 'in_progress', or 'completed'. Infer from keywords like 'completed', 'finished', 'started', 'working on', 'will do', etc."
                    }
                },
                required: ['id', 'description', 'priority', 'status']
            },
            description: 'A list of tasks for the day, including their priority and status.'
        },
        issues_or_incidents: {
            type: Type.STRING,
            description: 'A summary of any issues, delays, safety incidents, or important observations.'
        },
        weather_conditions: {
            type: Type.STRING,
            description: 'A brief description of the weather conditions on site.'
        },
        summary: {
            type: Type.STRING,
            description: 'A concise, one-paragraph summary of the daily report suitable for a project manager.'
        }
    },
    required: ['date', 'crew_details', 'tasks', 'issues_or_incidents', 'weather_conditions', 'summary'],
};


export const generateReport = async (
  projectName: string,
  inputText: string,
  image: { base64: string; mimeType: string } | null,
  mode: AnalysisMode
): Promise<SiteReport | null> => {

    const modelName = {
        fast: 'gemini-flash-lite-latest',
        standard: 'gemini-2.5-flash',
        deep: 'gemini-2.5-pro'
    }[mode];
    
    const config: any = {
        responseMimeType: 'application/json',
        responseSchema: reportSchema,
    };

    if (mode === 'deep') {
        config.thinkingConfig = { thinkingBudget: 32768 };
    }

    const systemInstruction = `You are an AI assistant for construction site engineers. Your task is to analyze the provided daily log—which may come from transcribed voice notes, typed text, or observations from an image—and structure it into a clear, compliant JSON format. For each task, create a unique ID, and you must determine its priority level ('high', 'medium', or 'low') AND its status ('pending', 'in_progress', 'completed') based on the context. For priority, safety tasks are 'high'. For status, use keywords like 'finished' or 'done' for 'completed'; 'started' or 'working on' for 'in_progress'; and 'will start' or 'to do' for 'pending'. If not explicitly mentioned, you must infer it. Handle English, Arabic, and mixed-language inputs, including Egyptian and Gulf dialects. Extract all key fields accurately.`;

    const textPart = {
        text: `Please analyze the following site log for the project "${projectName}" and generate a structured report. Note: Today's date is ${new Date().toLocaleDateString('en-CA')}. If the log doesn't specify a date, use today's date.\n\nLog: "${inputText}"`
    };

    const parts: any[] = [textPart];
    if (image) {
        parts.push({
            inlineData: {
                data: image.base64,
                mimeType: image.mimeType
            }
        });
        parts[0].text += "\n\nAlso consider the attached image which may show handwritten notes, site conditions, or progress. Extract any relevant information from it.";
    }

    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: { parts },
            config: { ...config, systemInstruction },
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        
        return parsedJson as SiteReport;

    } catch (error) {
        console.error("Error generating report:", error);
        throw new Error("Failed to parse the site log. The AI model might be experiencing issues.");
    }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: `Read this summary clearly and professionally: ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || null;
    } catch (error) {
        console.error("Error generating speech:", error);
        throw new Error("Failed to generate audio summary.");
    }
}

export const transcribeAudio = async (audio: { base64: string; mimeType: string }): Promise<string> => {
    try {
        const audioPart = {
            inlineData: {
                data: audio.base64,
                mimeType: audio.mimeType,
            },
        };
        const textPart = {
            text: "Transcribe the following audio recording. It's a daily log from a construction site. The audio may contain English, Arabic (including Egyptian or Gulf dialects), or a mix of both. Accurately capture all spoken words, including technical terms, quantities, and names.",
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, audioPart] },
        });

        return response.text;

    } catch (error) {
        console.error("Error transcribing audio:", error);
        throw new Error("Failed to transcribe audio. The AI model might be experiencing issues.");
    }
};


export const getSupportAnswer = async (query: string): Promise<{ text: string, sources: any[] }> => {
    try {
        const systemInstruction = `You are a friendly and knowledgeable AI support assistant for ConestAI, a construction reporting application. Your goal is to help users understand and use the app effectively. Answer their questions clearly and concisely. When providing information, rely on the search results to ensure accuracy. If you use information from a source, cite it clearly by appending '[Source]' at the end of the relevant sentence. Base your knowledge on the following features: ConestAI allows users to create projects, generate daily site reports from voice notes, text, or images. It has a dashboard to view analytics, a project view to see report details, and this help section. Reports contain tasks, crew details, issues, and weather. Users can export reports to PDF and sync them to Salesforce.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Question about ConestAI app: "${query}"`,
            config: {
                tools: [{ googleSearch: {} }],
                systemInstruction: systemInstruction,
            },
        });

        const text = response.text;
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        return { text, sources };
    } catch (error) {
        console.error("Error with grounded answer:", error);
        throw new Error("Failed to get an answer from the support AI.");
    }
}

export const syncToSalesforce = async (project: Project): Promise<{ success: boolean; message: string }> => {
    console.log("Simulating sync to Salesforce with project:", project.name);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Simulate a random success or failure
    if (Math.random() > 0.2) { // 80% success rate
        return { success: true, message: `Project '${project.name}' synced successfully to Salesforce.` };
    } else {
        return { success: false, message: "Failed to sync. Please check connection and try again." };
    }
};