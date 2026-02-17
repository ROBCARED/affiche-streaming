import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

export async function POST({ request }) {
    const { plan, paymentMethod, phone } = await request.json();

    if (!plan || !['Netflix', 'Prime'].includes(plan)) {
        return json({ success: false, error: 'Plan invalide' }, { status: 400 });
    }

    const newOrder = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        plan,
        payment_method: paymentMethod, // Map to DB column
        phone: phone || 'N/A',
        status: 'PENDING'
    };

    const { error } = await supabase.from('orders').insert(newOrder);

    if (error) {
        console.error('Supabase error:', error);
        return json({ success: false, error: 'Erreur base de données' }, { status: 500 });
    }

    return json({
        success: true,
        orderId: newOrder.id
    });
}
