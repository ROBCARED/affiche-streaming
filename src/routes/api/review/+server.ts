import { json } from '@sveltejs/kit';
import { reviews } from '../_store';

export async function POST({ request }) {
    const { orderId, rating, comment } = await request.json();

    if (!rating || rating < 1 || rating > 5) {
        return json({ success: false, error: 'Note invalide (1-5)' }, { status: 400 });
    }

    const newReview = {
        id: `REV-${Date.now().toString().slice(-6)}`,
        orderId,
        rating,
        comment: comment || '',
        date: new Date().toISOString(),
        verified: true // Since coming from completed order page
    };

    reviews.push(newReview);

    return json({ success: true });
}

export async function GET() {
    return json({ success: true, reviews });
}
