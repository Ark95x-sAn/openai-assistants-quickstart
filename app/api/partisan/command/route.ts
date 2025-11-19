import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Get bridge orchestrator URL from environment or default to localhost
    const bridgeUrl =
      process.env.BRIDGE_ORCHESTRATOR_URL || "http://localhost:8082";

    // Forward request to bridge orchestrator
    const response = await fetch(`${bridgeUrl}/api/bridge/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Bridge request failed: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error processing partisan command:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to process command",
        status: "error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET(req: NextRequest) {
  try {
    const bridgeUrl =
      process.env.BRIDGE_ORCHESTRATOR_URL || "http://localhost:8082";

    const response = await fetch(`${bridgeUrl}/health`, {
      method: "GET",
    });

    const data = await response.json();

    return NextResponse.json({
      status: "ok",
      bridge_status: data,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        error:
          error instanceof Error
            ? error.message
            : "Failed to connect to bridge",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
