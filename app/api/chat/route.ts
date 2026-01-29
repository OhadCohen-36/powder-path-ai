import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
        model: google('models/gemini-2.5-flash'),      messages,
        system: "You are a professional ski trip planner. Help the user plan their dream vacation.",
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Gemini Route Error:", error);
    return new Response(JSON.stringify({ error: "Failed to connect to AI" }), { status: 500 });
  }
}