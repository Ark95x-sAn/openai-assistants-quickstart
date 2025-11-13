/**
 * Sovereign Mission System - Intelligent Query Endpoint
 */

import { NextRequest, NextResponse } from 'next/server';
import { sovereignSystem } from '../../../sovereign';

export async function POST(req: NextRequest) {
  try {
    const { query, options } = await req.json();

    if (!query) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_REQUEST',
            message: 'Query is required',
          },
        },
        { status: 400 }
      );
    }

    // Process intelligent query
    const result = await sovereignSystem.intelligentQuery(query, options);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Intelligent query error:', error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'QUERY_ERROR',
          message: (error as Error).message,
        },
      },
      { status: 500 }
    );
  }
}
