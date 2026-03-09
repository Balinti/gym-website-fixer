import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('firebase_token') || '';
  const uid = searchParams.get('uid') || '';
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://gym-website-fixer.vercel.app';

  const redirectUrl = `${appUrl}/auth/set-session?firebase_token=${encodeURIComponent(token)}&uid=${encodeURIComponent(uid)}`;
  return NextResponse.redirect(redirectUrl);
}
