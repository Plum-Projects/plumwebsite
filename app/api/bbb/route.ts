import { NextResponse } from 'next/server';
import { fetchBbbResources } from '../../../lib/bbb';

export async function GET() {
  const token = process.env.BBB_API_TOKEN;
  if (!token || token === 'your_bbb_api_token_here') {
    return NextResponse.json(
      { error: 'BBB_API_TOKEN or BBB_AUTHOR_ID not configured in .env' },
      { status: 503 }
    );
  }

  const resources = await fetchBbbResources('last_update_date');
  // Return in the format the store page expects
  return NextResponse.json({ data: resources });
}
