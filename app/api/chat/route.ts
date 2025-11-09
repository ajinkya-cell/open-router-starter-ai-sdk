import 'dotenv/config';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

import { createOpenRouter } from '@openrouter/ai-sdk-provider';

const openrouter = createOpenRouter({
  apiKey: process.env.OPENR_API_KEY || "",
});
// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openrouter.chat('deepseek/deepseek-chat-v3.1'),
    messages: convertToModelMessages(messages),
  });

    return result.toUIMessageStreamResponse();


}