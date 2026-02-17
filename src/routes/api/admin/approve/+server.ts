import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

export async function POST({ request }) {
    const { orderId } = await request.json();

    // 1. Get Order
    const { data: order, error: orderError } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();

    if (orderError || !order) {
        return json({ success: false, error: 'Commande introuvable' }, { status: 404 });
    }

    if (order.status === 'COMPLETED') {
        return json({ success: false, error: 'Déjà validée' }, { status: 400 });
    }

    // 2. Find available account
    const { data: account, error: accountError } = await supabase
        .from('accounts')
        .select('*')
        .eq('type', order.plan)
        .eq('sold', false)
        .limit(1)
        .single();

    if (accountError || !account) {
        return json({ success: false, error: 'Stock épuisé pour ce service' }, { status: 409 });
    }

    // 3. Update Order directly
    const { error: updateOrderError } = await supabase
        .from('orders')
        .update({
            status: 'COMPLETED',
            account_id: account.id
        })
        .eq('id', orderId);

    if (updateOrderError) {
        return json({ success: false, error: 'Erreur mise à jour commande' }, { status: 500 });
    }

    // 4. Mark account as sold
    await supabase.from('accounts').update({ sold: true }).eq('id', account.id);

    return json({ success: true });
}
