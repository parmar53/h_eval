import { NextRequest, NextResponse } from 'next/server';

// Stub endpoint — already wired up, extend as needed for the task.
// Currently just accepts a submission and logs it.

export async function POST(request: NextRequest) {
  const body = await request.json();

  console.log('Session note submission received:', body);

  return NextResponse.json({ status: 'ok', receivedAt: new Date().toISOString() });
}
