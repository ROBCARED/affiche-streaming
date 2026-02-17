import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

export async function POST({ request }) {
    const { orderId, rating, comment } = await request.json();

    if (!rating || rating < 1 || rating > 5) {
        return json({ success: false, error: 'Note invalide (1-5)' }, { status: 400 });
    }

    const newReview = {
        order_id: orderId,
        rating,
        comment: comment || ''
    };

    const { error } = await supabase.from('reviews').insert(newReview);

    if (error) {
        console.error('Review insert error:', error);
        return json({ success: false, error: error.message }, { status: 500 });
    }

    return json({ success: true });
}

export async function GET() {
    const { data: reviews, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });

    if (error) {
        return json({ success: false, error: error.message }, { status: 500 });
    }

    return json({ success: true, reviews });
}
