import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { calculateMatches } from '@/lib/matching';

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

    if (meal.status === 'closed') {
      return NextResponse.json(
        { error: 'Meal is already closed' },
        { status: 400 }
      );
    }

    // Update meal status to closed
    const { data: updatedMeal, error: updateError } = await supabase
      .from('meals')
      .update({ status: 'closed' })
      .eq('id', meal.id)
      .select()
      .single();

    if (updateError) {
      console.error('Update meal error:', updateError);
      return NextResponse.json(
        { error: 'Failed to close meal' },
        { status: 500 }
      );
    }

    // Fetch all participants
    const { data: participants, error: participantsError } = await supabase
      .from('participants')
      .select('*')
      .eq('meal_id', meal.id);

    if (participantsError) {
      console.error('Fetch participants error:', participantsError);
      return NextResponse.json(
        { error: 'Failed to fetch participants' },
        { status: 500 }
      );
    }

    // Run matching algorithm
    const matches = calculateMatches(participants || [], meal.area);

    return NextResponse.json({
      meal: updatedMeal,
      participants: participants || [],
      matches,
    });
  } catch (err) {
    console.error('Close meal error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
