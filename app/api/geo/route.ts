import { NextRequest, NextResponse } from 'next/server';
import { TIERS, tierForCountryCode } from '@/lib/ava/pricing';

export const dynamic = 'force-dynamic';

// Which price tier applies to this visitor. Uses the country header the hosting provider
// adds to every request (Vercel: x-vercel-ip-country). Nothing is stored or logged.
export async function GET(req: NextRequest) {
  const code = req.headers.get('x-vercel-ip-country') || req.headers.get('cf-ipcountry');
  const info = TIERS[tierForCountryCode(code)];
  return NextResponse.json(
    { tier: info.tier, display: info.display, region: info.region },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
