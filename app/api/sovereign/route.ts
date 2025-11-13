/**
 * Sovereign Mission System - Unified API Endpoint
 */

import { NextRequest, NextResponse } from 'next/server';
import { sovereignSystem } from '../../sovereign';
import { SovereignRequest } from '../../sovereign/core/types';

export async function POST(req: NextRequest) {
  try {
    const request: SovereignRequest = await req.json();

    // Validate request
    if (!request.type || !request.action) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_REQUEST',
            message: 'Request must include type and action',
          },
        },
        { status: 400 }
      );
    }

    // Process request through sovereign system
    const response = await sovereignSystem.process(request);

    return NextResponse.json(response);
  } catch (error) {
    console.error('Sovereign API error:', error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: (error as Error).message,
        },
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'status':
        const status = sovereignSystem.getSystemStatus();
        return NextResponse.json({ success: true, data: status });

      case 'health':
        return NextResponse.json({
          success: true,
          data: {
            status: 'healthy',
            timestamp: new Date(),
          },
        });

      default:
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'INVALID_ACTION',
              message: `Unknown action: ${action}`,
            },
          },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Sovereign API GET error:', error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: (error as Error).message,
        },
      },
      { status: 500 }
    );
  }
}
