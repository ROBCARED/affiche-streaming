import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

export async function GET() {
    const { data: orders, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        return json({ success: false, error: error.message }, { status: 500 });
    }

    // Map DB columns to frontend expected format
    const mappedOrders = orders.map(o => ({
        ...o,
        paymentMethod: o.payment_method, // DB snake_case to frontend camelCase
        timestamp: new Date(o.created_at).getTime() // Convert ISO string to number for frontend interface
    }));

    return json({
        success: true,
        orders: mappedOrders
    });
}
