/**
 * OpenAI Agent Provider
 */

import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { model, payload } = await req.json();

    const { prompt, messages, functions } = payload;

    // Use chat completions
    const completion = await openai.chat.completions.create({
      model: model || 'gpt-4o',
      messages: messages || [
        { role: 'user', content: prompt }
      ],
      functions: functions,
      temperature: 0.7,
    });

    const result = {
      content: completion.choices[0].message.content,
      functionCall: completion.choices[0].message.function_call,
      model: completion.model,
      usage: completion.usage,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('OpenAI agent error:', error);

    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
