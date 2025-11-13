/**
 * Perplexity Search Agent Provider
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { model, payload } = await req.json();
    const { prompt, messages } = payload;

    const apiKey = process.env.PERPLEXITY_API_KEY;

    if (!apiKey) {
      throw new Error('Perplexity API key not configured');
    }

    // Convert to Perplexity format
    const perplexityMessages = messages || [
      { role: 'user', content: prompt }
    ];

    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || 'llama-3.1-sonar-large-128k-online',
        messages: perplexityMessages,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Perplexity API error: ${errorText}`);
    }

    const data = await response.json();

    const result = {
      content: data.choices[0].message.content,
      model: data.model,
      usage: data.usage,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('Perplexity agent error:', error);

    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
