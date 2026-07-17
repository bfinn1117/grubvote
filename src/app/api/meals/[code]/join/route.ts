import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;
    const body = await request.json();
    const { name, cuisines, dietary, price_min, price_max } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Missing required field: name' },
        { status: 400 }
      );
    }

    // Look up meal by short_code
    const { data: meal, error: mealError } = await supabase
      .from('meals')
      .select('*')
      .eq('short_code', code)
      .single();

    if (mealError || !meal) {
      return NextResponse.json(
        { error: 'Meal not found' },
        { status: 404 }
      );
    }

    if (meal.status !== 'open') {
      return NextResponse.json(
        { error: 'Meal is no longer accepting participants' },
        { status: 400 }
      );
    }

    // Insert participant
    const { data: participant, error: insertError } = await supabase
      .from('participants')
      .insert({
        meal_id: meal.id,
        name,
        cuisines: cuisines || [],
        dietary: dietary || [],
        price_min: price_min ?? 1,
        price_max: price_max ?? 4,
      })
      .select()
      .single();

    if (insertError) {
      console.error('Insert participant error:', insertError);
      return NextResponse.json(
        { error: 'Failed to join meal' },
        { status: 500 }
      );
    }

    return NextResponse.json(participant, { status: 201 });
  } catch (err) {
    console.error('Join meal error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
