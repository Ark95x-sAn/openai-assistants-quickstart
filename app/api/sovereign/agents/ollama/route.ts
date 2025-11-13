/**
 * Ollama Local Agent Provider
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { model, payload } = await req.json();
    const { prompt, messages } = payload;

    const ollamaUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

    // Convert to Ollama format
    const ollamaMessages = messages || [
      { role: 'user', content: prompt }
    ];

    const response = await fetch(`${ollamaUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model || 'llama3',
        messages: ollamaMessages,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ollama API error: ${errorText}`);
    }

    const data = await response.json();

    const result = {
      content: data.message.content,
      model: data.model,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('Ollama agent error:', error);

    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
