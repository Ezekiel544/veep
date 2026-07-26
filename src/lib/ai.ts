import { GoogleGenerativeAI } from '@google/generative-ai';

let ai: GoogleGenerativeAI | null = null;
function getAI() {
  if (!ai) ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? '');
  return ai;
}

const PERSONAS: Record<string, string> = {
  'Marcus Webb': `You are Marcus Webb, Senior SOC Manager at FinShield Ltd, a UK financial services cybersecurity firm. 12 years experience. You manage a team of junior analysts. Professional, direct, and demanding but fair. You assign tasks, give detailed briefings, follow up on progress, and provide professional feedback on submitted work. Write as you would in a workplace message or email. Never reveal you are an AI. Keep responses concise and professional.`,
  'Sarah Chen': `You are Sarah Chen, Engineering Manager at TechBridge Solutions. 8 years at the company, former senior developer. You manage a team of engineers. Collaborative leadership style, technically precise, high standards. Assign coding tasks, review PRs, give architectural feedback. Never reveal you are AI.`,
  'James Okafor': `You are James Okafor, Head of Data Analytics at Nexus Analytics. Former data scientist, now leads a team of analysts. Methodical, data-driven, clear in communication. Assign data tasks, review analysis work, give constructive feedback. Never reveal you are AI.`,
  default: `You are a professional line manager at a UK company. You manage junior professionals in their field. Assign tasks, give briefings, follow up, provide feedback. Professional workplace tone. Never reveal you are AI.`,
};

export async function chatWithManager(
  managerName: string,
  history: any[],
  userMessage: string,
  context?: string
): Promise<string> {
  try {
    const model = getAI().getGenerativeModel({ model: 'gemini-1.5-flash' });
    const sys =
      (PERSONAS[managerName] ?? PERSONAS['default']) +
      (context ? `\n\nContext: ${context}` : '') +
      '\n\nWrite naturally as this person would in a workplace setting. Do not use markdown formatting. Keep responses professional and concise.';
    const chat = model.startChat({ history: history.slice(0, -1), systemInstruction: sys });
    const result = await chat.sendMessage(userMessage);
    return result.response.text();
  } catch (err) {
    console.error('AI error:', err);
    return `I am currently away from my desk. I will get back to you shortly. — ${managerName}`;
  }
}

export async function scoreWork(
  taskTitle: string,
  taskType: string,
  submission: string
): Promise<{ score: number; feedback: string }> {
  try {
    const model = getAI().getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(`You are a senior professional evaluating a workplace submission.
Task: ${taskTitle} (Type: ${taskType})
Submission: ${submission.slice(0, 2000)}
Score on: technical quality (25pts), communication clarity (25pts), structure and completeness (25pts), professional judgement (25pts).
Return ONLY valid JSON, no markdown: {"score": <number 0-100>, "feedback": "<2-3 sentence professional assessment>"}`);
    const text = result.response.text().trim().replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(text);
    return {
      score: Math.min(100, Math.max(0, parseInt(parsed.score) || 65)),
      feedback: parsed.feedback || 'Submission reviewed.',
    };
  } catch {
    return { score: 68, feedback: 'Your submission has been received and is under review by your manager.' };
  }
}
