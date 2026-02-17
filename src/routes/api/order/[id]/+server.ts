import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

export async function GET({ params }) {
    const { id } = params;

    // Fetch order with joined account info if it exists
    const { data: order, error } = await supabase
        .from('orders')
        .select(`
            *,
            accounts (
                email,
                pass,
                type
            )
        `)
        .eq('id', id)
        .single();

    if (error || !order) {
        return json({ success: false, error: 'Commande introuvable' }, { status: 404 });
    }

    if (order.status === 'COMPLETED' && order.accounts) {
        // Supabase returns the joined relation as an object property
        const account = order.accounts;
        // Check if account is an array or object (single relation -> object)
        // With basic join it might be an object if 1:1 or N:1

        return json({
            success: true,
            status: 'COMPLETED',
            account: {
                email: account.email,
                password: account.pass,
                type: account.type
            },
            paymentMethod: order.payment_method
        });
    }

    return json({
        success: true,
        status: order.status,
        paymentMethod: order.payment_method
    });
}
