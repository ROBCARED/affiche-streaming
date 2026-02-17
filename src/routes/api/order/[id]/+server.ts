import { json } from '@sveltejs/kit';
import { orders, accounts } from '../../_store';

export async function GET({ params }) {
    const { id } = params;
    const order = orders.find((o) => o.id === id);

    if (!order) {
        return json({ success: false, error: 'Commande introuvable' }, { status: 404 });
    }

    if (order.status === 'COMPLETED' && order.accountId) {
        const account = accounts.find((a) => a.id === order.accountId);
        return json({
            success: true,
            status: 'COMPLETED',
            account: {
                email: account?.email,
                password: account?.pass,
                type: account?.type
            }
        });
    }

    return json({
        success: true,
        status: order.status,
        paymentMethod: order.paymentMethod
    });
}
