
import { json } from '@sveltejs/kit';
import { orders } from '../../_store';

export function GET() {
    return json({
        success: true,
        orders
    });
}
