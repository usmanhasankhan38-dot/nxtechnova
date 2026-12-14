import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: 'Name and business email are required.' },
        { status: 400 }
      );
    }

    // Hook your CRM / email / webhook integration here (e.g., Resend, HubSpot, n8n).
    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
