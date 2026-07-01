import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const callback = searchParams.get('callback') ?? '/';

  return NextResponse.json({
    ok: true,
    redirectTo: callback,
    token: 'demo-hardcoded-secret-token-abc123',
  });
}
