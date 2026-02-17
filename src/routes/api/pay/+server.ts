
import { json } from '@sveltejs/kit';
import accounts from '$lib/server/accounts.json';
// Note: In a real app with a writeable DB, we would import a DB handler.
// Since we can't easily write back to the JSON file in this runtime environment safely without node fs,
// we will simulate the "sold" status in memory or just pick a random one for valid demo.

export async function POST({ request }) {
    const { plan, paymentMethod } = await request.json();

    // minimal delay to simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Validate Plan
    if (!plan || !['Netflix', 'Prime'].includes(plan)) {
        return json({ success: false, error: 'Plan invalide' }, { status: 400 });
    }

    // Find an available account
    // In a real app: await db.findFirst({ where: { type: plan, sold: false } })
    const account = accounts.find((acc) => acc.type === plan && !acc.sold);

    if (!account) {
        return json(
            { success: false, error: 'Rupture de stock pour ce service. Veuillez réessayer plus tard.' },
            { status: 409 }
        );
    }

    // success
    return json({
        success: true,
        account: {
            email: account.email,
            password: account.pass,
            type: account.type
        }
    });
}
