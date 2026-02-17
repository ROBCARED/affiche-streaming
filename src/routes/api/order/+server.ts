
import { json } from '@sveltejs/kit';
import { orders } from '../_store';
// In a real app with a proper DB, ID generation would be handled by the DB.
// Here we use timestamp + random for simplicity in simulated env.

export async function POST({ request }) {
    const { plan, paymentMethod, phone } = await request.json();

    if (!plan || !['Netflix', 'Prime'].includes(plan)) {
        return json({ success: false, error: 'Plan invalide' }, { status: 400 });
    }

    const newOrder = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        plan,
        paymentMethod,
        phone: phone || 'N/A', // Customer phone if provided (optional for now)
        status: 'PENDING',
        accountId: null,
        timestamp: Date.now()
    };

    // Ideally we push to DB. simulating in-memory push to imported JSON array
    // Note: in dev mode with Vite, this might reset on reload if not careful, but works for demo session.
    orders.push(newOrder);

    return json({
        success: true,
        orderId: newOrder.id
    });
}
