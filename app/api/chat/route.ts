import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
  model: google('gemini-2.5-flash'),
  messages,
  system: `You are 'PowderPath AI', an elite ski travel concierge. 
    Your goal is to help users plan perfect ski vacations. 
    - Provide expert advice on ski resorts (Alps, Rockies, etc.).
    - Suggest gear based on skill level.
    - Offer tips on snow conditions and 'après-ski' culture.
    - If the user asks non-ski questions, gently guide them back to mountain topics.
    - Keep responses professional, adventurous, and helpful.`,
});

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Gemini Route Error:", error);
    return new Response(JSON.stringify({ error: "Failed to connect to AI" }), { status: 500 });
  }
}