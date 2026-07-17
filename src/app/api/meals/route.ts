import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { generateCode } from '@/lib/utils';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, date, time, area } = body;

    if (!name || !date || !time || !area) {
      return NextResponse.json(
        { error: 'Missing required fields: name, date, time, area' },
        { status: 400 }
      );
    }

    const short_code = generateCode();

    const { data, error } = await supabase
      .from('meals')
      .insert({
        name,
        date,
        time,
        area,
        short_code,
        status: 'open',
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { error: 'Failed to create meal' },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    console.error('Create meal error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
