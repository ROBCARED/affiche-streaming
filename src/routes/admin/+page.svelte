<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';

	// Define interface for Order since we are using TS
	interface Order {
		id: string;
		plan: 'Netflix' | 'Prime';
		status: 'PENDING' | 'COMPLETED';
		paymentMethod: string;
		timestamp: number;
		accountId?: number;
	}

	let orders: Order[] = [];
	let loading = true;
	let authenticated = false;
	let passwordInput = '';
	let interval: any;

	async function fetchOrders() {
		try {
			const res = await fetch('/api/admin/orders');
			const data = await res.json();
			if (data.success) {
				orders = data.orders;
			}
		} catch (e) {
			console.error('Error fetching orders', e);
		} finally {
			loading = false;
		}
	}

	async function approveOrder(orderId: string) {
		try {
			const res = await fetch('/api/admin/approve', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ orderId })
			});
			const data = await res.json();

			if (data.success) {
				// Refresh immediately
				fetchOrders();
				alert('Commande validée !');
			} else {
				alert(data.error || 'Erreur lors de la validation');
			}
		} catch (e) {
			alert('Erreur réseau');
		}
	}

	function login() {
		if (passwordInput === 'admin123') {
			authenticated = true;
			fetchOrders();
			interval = setInterval(fetchOrders, 5000);
		} else {
			alert('Mot de passe incorrect');
		}
	}

	onMount(() => {
		// Only fetch if authenticated (or moved to login success)
	});

	onDestroy(() => {
		if (interval) clearInterval(interval);
	});

	function formatTime(ts: number) {
		return new Date(ts).toLocaleTimeString();
	}
</script>

<div class="admin-container">
	{#if !authenticated}
		<div class="login-card">
			<h1>Accès Admin</h1>
			<input type="password" placeholder="Mot de passe" bind:value={passwordInput} />
			<button on:click={login}>Se connecter</button>
		</div>
	{:else}
		<header>
			<h1>Administration Ventes</h1>
			<div class="status-badge">Live</div>
		</header>

		{#if loading}
			<div class="loading">Chargement...</div>
		{:else}
			<div class="orders-list">
				{#if orders.length === 0}
					<div class="empty-state">Aucune commande pour le moment.</div>
				{/if}

				{#each orders as order (order.id)}
					<div class="order-card {order.status.toLowerCase()}" in:fade>
						<div class="order-info">
							<span class="order-id">#{order.id}</span>
							<span class="order-plan">{order.plan}</span>
							<span class="order-payment">{order.paymentMethod}</span>
							<span class="order-time">{formatTime(order.timestamp)}</span>
						</div>
						<div class="order-actions">
							{#if order.status === 'PENDING'}
								<button class="approve-btn" on:click={() => approveOrder(order.id)}>
									<i class="fas fa-check"></i> Valider Paiement
								</button>
							{:else}
								<div class="status-done">
									<i class="fas fa-check-circle"></i> Livré
								</div>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		{/if}
	{/if}
</div>

<style>
	.admin-container {
		max-width: 800px;
		margin: 0 auto;
		padding: 40px 20px;
		color: #fff;
		padding-top: 100px;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 40px;
		border-bottom: 1px solid #333;
		padding-bottom: 20px;
	}

	h1 {
		margin: 0;
	}

	.status-badge {
		background: red;
		padding: 5px 10px;
		border-radius: 4px;
		font-weight: bold;
		font-size: 0.8rem;
		animate: pulse 2s infinite;
	}

	.order-card {
		background: #1a1a1a;
		border-radius: 8px;
		padding: 20px;
		margin-bottom: 15px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-left: 5px solid #555;
	}

	.order-card.pending {
		border-left-color: #ffcc00;
		background: rgba(255, 204, 0, 0.05);
	}

	.order-card.completed {
		border-left-color: #25d366;
		opacity: 0.7;
	}

	.order-info {
		display: flex;
		gap: 20px;
		align-items: center;
	}

	.order-id {
		font-family: monospace;
		color: #888;
	}

	.order-plan {
		font-weight: 800;
		font-size: 1.1rem;
	}

	.order-payment {
		background: #333;
		padding: 4px 8px;
		border-radius: 4px;
		font-size: 0.9rem;
	}

	.order-time {
		color: #666;
		font-size: 0.8rem;
	}

	.approve-btn {
		background: #25d366;
		color: #fff;
		border: none;
		padding: 10px 20px;
		border-radius: 6px;
		font-weight: bold;
		cursor: pointer;
		transition: transform 0.2s;
	}

	.approve-btn:hover {
		transform: scale(1.05);
		background: #1ebc57;
	}

	.status-done {
		color: #25d366;
		font-weight: bold;
		display: flex;
		align-items: center;
		gap: 5px;
	}

	.empty-state {
		text-align: center;
		color: #666;
		padding: 40px;
	}

	.login-card {
		background: #1a1a1a;
		padding: 40px;
		border-radius: 12px;
		text-align: center;
		max-width: 400px;
		margin: 100px auto;
		border: 1px solid #333;
	}

	.login-card h1 {
		margin-bottom: 30px;
		font-size: 1.5rem;
	}

	.login-card input {
		width: 100%;
		padding: 12px;
		margin-bottom: 20px;
		background: #333;
		border: 1px solid #555;
		color: white;
		border-radius: 6px;
	}

	.login-card button {
		background: var(--netflix-red, #e50914);
		color: white;
		border: none;
		padding: 12px 30px;
		border-radius: 6px;
		font-weight: bold;
		cursor: pointer;
		width: 100%;
	}

	.login-card button:hover {
		background: #b20710;
	}

	/* ===== MOBILE RESPONSIVE ===== */
	@media (max-width: 768px) {
		.admin-container {
			padding: 80px 12px 20px 12px;
		}

		header {
			flex-direction: column;
			gap: 10px;
			text-align: center;
			margin-bottom: 20px;
			padding-bottom: 15px;
		}

		header h1 {
			font-size: 1.3rem;
		}

		.order-card {
			flex-direction: column;
			align-items: flex-start;
			gap: 12px;
			padding: 15px;
		}

		.order-info {
			flex-wrap: wrap;
			gap: 8px;
			width: 100%;
		}

		.order-id {
			font-size: 0.75rem;
			width: 100%;
		}

		.order-plan {
			font-size: 1rem;
		}

		.order-payment {
			font-size: 0.8rem;
		}

		.order-time {
			font-size: 0.75rem;
		}

		.order-actions {
			width: 100%;
		}

		.approve-btn {
			width: 100%;
			padding: 10px 15px;
			text-align: center;
			font-size: 0.9rem;
		}

		.status-done {
			font-size: 0.9rem;
		}

		.login-card {
			margin: 60px 15px;
			padding: 25px;
		}

		.login-card h1 {
			font-size: 1.2rem;
			margin-bottom: 20px;
		}

		.login-card input {
			padding: 10px;
			font-size: 0.9rem;
		}

		.login-card button {
			padding: 10px 20px;
			font-size: 0.9rem;
		}

		.empty-state {
			padding: 20px;
			font-size: 0.9rem;
		}
	}
</style>
