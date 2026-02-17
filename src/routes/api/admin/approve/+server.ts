import { json } from '@sveltejs/kit';
import { orders, accounts } from '../../_store';

export async function POST({ request }) {
    const { orderId } = await request.json();

    const orderIndex = orders.findIndex((o) => o.id === orderId);
    if (orderIndex === -1) {
        return json({ success: false, error: 'Commande introuvable' }, { status: 404 });
    }

    const order = orders[orderIndex];

    if (order.status === 'COMPLETED') {
        return json({ success: false, error: 'Déjà validée' }, { status: 400 });
    }

    // Find available account
    const account = accounts.find((acc) => acc.type === order.plan && !acc.sold);

    // In a real app we would check if account is null, but for simulation we assume stock.
    // If no stock, we can't approve.
    if (!account) {
        return json({ success: false, error: 'Stock épuisé pour ce service' }, { status: 409 });
    }

    // Update Order
    orders[orderIndex].status = 'COMPLETED';
    orders[orderIndex].accountId = account.id;

    // Mark account as sold (in memory simulation)
    account.sold = true;

    return json({ success: true });
}
