import { NextRequest, NextResponse } from 'next/server';

const IPINFO_TOKEN = process.env.IPINFO_TOKEN;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const ip = searchParams.get('ip') || 'me';

    const res = await fetch(`https://ipinfo.io/${ip}/json?token=${IPINFO_TOKEN}`, { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch IP info' }, { status: 400 });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
