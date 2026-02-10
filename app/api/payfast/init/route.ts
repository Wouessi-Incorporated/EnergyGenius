
import {NextResponse} from 'next/server';
import {priceByCode} from '@/lib/pricing';

export async function POST(req: Request){
  const form = await req.formData();
  const plan = String(form.get('plan') || 'SME') as any;
  void priceByCode(plan);
  const base = process.env.APP_BASE_URL || 'http://localhost:3000';
  return NextResponse.redirect(new URL('/en/success', base));
}
