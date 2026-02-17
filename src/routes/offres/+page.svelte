<script lang="ts">
	import { fade, slide } from 'svelte/transition';

	let selectedPlan: 'Netflix' | 'Prime' | null = null;
	let selectedPayment: 'TMoney' | 'Wero' | null = null;
	let isProcessing = false;

	const plans = {
		Netflix: {
			name: 'Netflix Premium',
			price: '2 000 FCFA',
			euro: '3€'
		},
		Prime: {
			name: 'Prime Video Full',
			price: '3 000 FCFA',
			euro: '4.50€'
		}
	};

	const payments = {
		TMoney: {
			name: 'T-Money',
			number: '+228 91 09 54 20',
			icon: 'T',
			color: '#ffcc00',
			textColor: '#000',
			instructions: 'Envoyez le montant exact via T-Money à ce numéro.'
		},
		Wero: {
			name: 'Wero',
			number: '+33 7 76 20 00 35',
			icon: 'W',
			color: '#0066cc',
			textColor: '#fff',
			instructions: 'Effectuez le transfert Wero vers ce numéro.'
		}
	};

	function selectPlan(plan: 'Netflix' | 'Prime') {
		selectedPlan = plan;
		selectedPayment = null; // Reset payment when changing plan
	}

	function selectPayment(payment: 'TMoney' | 'Wero') {
		selectedPayment = payment;
	}

	function resetSelection() {
		selectedPlan = null;
		selectedPayment = null;
	}

	async function processPayment() {
		if (!selectedPlan || !selectedPayment) return;
		isProcessing = true;

		try {
			const response = await fetch('/api/order', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					plan: selectedPlan,
					paymentMethod: selectedPayment
				})
			});

			const data = await response.json();

			if (data.success) {
				// Redirect to delivery page to wait for validation
				window.location.href = `/livraison?orderId=${data.orderId}`;
			} else {
				alert(data.error || 'Une erreur est survenue.');
			}
		} catch (error) {
			alert('Erreur de connexion au serveur.');
		} finally {
			isProcessing = false;
		}
	}
</script>

<svelte:head>
	<title>Nos Offres Premium - Streaming</title>
</svelte:head>

<section class="offers-page">
	<div class="poster-container">
		<header>
			<h1>Nos Offres Premium</h1>
			<div class="subtitle">
				{#if !selectedPlan}
					Choisissez votre abonnement
				{:else if !selectedPayment}
					Choisissez votre mode de paiement
				{:else}
					Finaliser votre commande
				{/if}
			</div>
			{#if selectedPlan}
				<button class="back-btn" on:click={resetSelection}>
					<i class="fas fa-arrow-left" /> Changer d'offre
				</button>
			{/if}
		</header>

		<!-- STEP 1: Plan Selection -->
		{#if !selectedPlan}
			<div class="cards-container" in:fade>
				<!-- Netflix Section -->
				<div class="card netflix-card" on:click={() => selectPlan('Netflix')}>
					<div class="card-header">
						<div class="brand-icon netflix-icon">N</div>
						<div class="card-title">
							Netflix
							<div class="price-tag">
								{plans.Netflix.price} <span class="euro-price">≈ {plans.Netflix.euro}</span>
							</div>
						</div>
						<div class="price-badge">PREMIUM</div>
					</div>
					<ul class="features netflix-features">
						<li><i class="fas fa-check" />4K Ultra HD + HDR</li>
						<li><i class="fas fa-check" />Sans publicité</li>
						<li><i class="fas fa-check" />Téléchargement hors ligne</li>
					</ul>
					<button class="select-btn netflix-btn">Choisir Netflix</button>
				</div>

				<!-- Prime Video Section -->
				<div class="card prime-card" on:click={() => selectPlan('Prime')}>
					<div class="card-header">
						<div class="brand-icon prime-icon">P</div>
						<div class="card-title">
							Prime Video
							<div class="price-tag">
								{plans.Prime.price} <span class="euro-price">≈ {plans.Prime.euro}</span>
							</div>
						</div>
						<div class="price-badge">FULL</div>
					</div>
					<ul class="features prime-features">
						<li><i class="fas fa-check" />Livraison Rapide Gratuite</li>
						<li><i class="fas fa-check" />Amazon Originals Exclusifs</li>
						<li><i class="fas fa-check" />Prime Gaming inclus</li>
					</ul>
					<button class="select-btn prime-btn">Choisir Prime Video</button>
				</div>
			</div>
		{/if}

		<!-- STEP 2: Payment Selection -->
		{#if selectedPlan && !selectedPayment}
			<div class="payment-selection" in:slide>
				<div class="selection-summary">
					Vous avez choisi : <span class="highlight-plan">{plans[selectedPlan].name}</span>
				</div>

				<div class="payment-options">
					<button class="payment-option tmoney" on:click={() => selectPayment('TMoney')}>
						<div class="payment-icon tmoney-icon">T</div>
						<div class="payment-info">
							<span class="payment-name">T-Money</span>
							<span class="payment-desc">Paiement Mobile Togo</span>
						</div>
						<i class="fas fa-chevron-right arrow" />
					</button>

					<button class="payment-option wero" on:click={() => selectPayment('Wero')}>
						<div class="payment-icon wero-icon">W</div>
						<div class="payment-info">
							<span class="payment-name">Wero</span>
							<span class="payment-desc">Virement Instantané Europe</span>
						</div>
						<i class="fas fa-chevron-right arrow" />
					</button>
				</div>
			</div>
		{/if}

		<!-- STEP 3: Final Instructions -->
		{#if selectedPlan && selectedPayment}
			<div class="confirmation-step" in:slide>
				<div class="payment-details-card">
					<div class="step-number">1</div>
					<p class="instruction-text">{payments[selectedPayment].instructions}</p>

					<div class="number-display">
						<div class="amount">
							{selectedPayment === 'Wero' ? plans[selectedPlan].euro : plans[selectedPlan].price}
						</div>
						<div class="recipient">
							Envoyer au : <strong>{payments[selectedPayment].number}</strong>
						</div>
					</div>

					<div class="divider" />

					<div class="step-number">2</div>
					<p class="instruction-text">Cliquez une fois le transfert effectué.</p>

					<button class="confirm-btn" on:click={processPayment} disabled={isProcessing}>
						{#if isProcessing}
							<i class="fas fa-spinner fa-spin" /> Traitement...
						{:else}
							<i class="fas fa-paper-plane" /> J'ai payé, valider ma commande
						{/if}
					</button>
				</div>

				<button class="back-link" on:click={() => (selectedPayment = null)}>
					Choisir un autre moyen de paiement
				</button>
			</div>
		{/if}

		<div class="footer-note">Activation rapide • Support 24/7 • Garantie</div>
	</div>
</section>

<style>
	.offers-page {
		padding-top: 100px; /* Space for fixed navbar */
		display: flex;
		justify-content: center;
		min-height: 100vh;
	}

	.poster-container {
		width: 100%;
		max-width: 600px;
		background: rgba(20, 20, 20, 0.95);
		backdrop-filter: blur(20px);
		border: 1px solid var(--glass-border);
		border-radius: 24px;
		padding: 40px;
		box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
		position: relative;
		overflow: hidden;
		margin: 20px;
		transition: height 0.3s ease;
	}

	header {
		text-align: center;
		margin-bottom: 30px;
		position: relative;
	}

	h1 {
		font-size: 2.2rem;
		font-weight: 800;
		margin: 0;
		background: linear-gradient(to right, #fff, #aaa);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		text-transform: uppercase;
	}

	.subtitle {
		color: #888;
		font-size: 1rem;
		margin-top: 5px;
		font-weight: 600;
	}

	.back-btn {
		background: none;
		border: none;
		color: #aaa;
		cursor: pointer;
		font-size: 0.9rem;
		margin-top: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 5px;
		width: 100%;
		transition: color 0.2s;
	}

	.back-btn:hover {
		color: white;
	}

	/* Card Styles */
	.cards-container {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.card {
		background: var(--glass-bg);
		border: 1px solid var(--glass-border);
		border-radius: 16px;
		padding: 20px;
		position: relative;
		transition:
			transform 0.3s ease,
			border-color 0.3s;
		cursor: pointer;
	}

	.card:hover {
		transform: translateY(-5px);
		border-color: rgba(255, 255, 255, 0.3);
	}

	.netflix-card:hover {
		border-color: var(--netflix-red);
	}
	.prime-card:hover {
		border-color: var(--prime-blue);
	}

	.card-header {
		display: flex;
		align-items: center;
		margin-bottom: 15px;
	}

	.brand-icon {
		font-size: 1.5rem;
		margin-right: 15px;
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 8px;
		font-weight: bold;
	}

	.netflix-icon {
		background: rgba(229, 9, 20, 0.1);
		color: var(--netflix-red);
	}

	.prime-icon {
		background: rgba(0, 168, 225, 0.1);
		color: var(--prime-blue);
	}

	.card-title {
		font-size: 1.25rem;
		font-weight: 700;
	}

	.price-tag {
		display: block;
		font-size: 0.9rem;
		font-weight: 400;
		color: #fff;
		margin-top: 2px;
	}

	.euro-price {
		color: #888;
		font-size: 0.8em;
	}

	.price-badge {
		background: #fff;
		color: #000;
		padding: 4px 8px;
		border-radius: 4px;
		font-weight: 800;
		font-size: 0.8rem;
		margin-left: auto;
	}

	.features {
		list-style: none;
		padding: 0;
		margin: 0 0 15px 0;
	}

	.features li {
		display: flex;
		align-items: center;
		margin-bottom: 8px;
		font-size: 0.9rem;
		color: #ddd;
	}

	.features li i {
		margin-right: 10px;
		font-size: 0.8rem;
	}

	.netflix-features li i {
		color: var(--netflix-red);
	}
	.prime-features li i {
		color: var(--prime-blue);
	}

	.select-btn {
		width: 100%;
		padding: 12px;
		border: none;
		border-radius: 8px;
		font-weight: 700;
		cursor: pointer;
		transition: transform 0.2s;
	}

	.netflix-btn {
		background-color: var(--netflix-red);
		color: white;
	}

	.prime-btn {
		background-color: var(--prime-blue);
		color: white;
	}

	.select-btn:hover {
		transform: scale(1.02);
		filter: brightness(1.1);
	}

	/* Payment Selection Styles */
	.selection-summary {
		text-align: center;
		margin-bottom: 20px;
		font-size: 1.1rem;
		color: #ddd;
	}

	.highlight-plan {
		color: #fff;
		font-weight: 700;
	}

	.payment-options {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.payment-option {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		padding: 20px;
		display: flex;
		align-items: center;
		cursor: pointer;
		transition: all 0.2s;
		text-align: left;
		color: inherit;
		width: 100%;
	}

	.payment-option:hover {
		background: rgba(255, 255, 255, 0.1);
		transform: translateX(5px);
		border-color: rgba(255, 255, 255, 0.3);
	}

	.payment-icon {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		font-weight: bold;
		font-size: 1.2rem;
		margin-right: 15px;
		flex-shrink: 0;
	}

	.tmoney-icon {
		background: #ffcc00;
		color: #000;
	}
	.wero-icon {
		background: #0066cc;
		color: #fff;
	}

	.payment-info {
		flex-grow: 1;
		display: flex;
		flex-direction: column;
	}

	.payment-name {
		font-weight: 700;
		font-size: 1.1rem;
		margin-bottom: 2px;
	}

	.payment-desc {
		font-size: 0.8rem;
		color: #888;
	}

	.arrow {
		color: #555;
	}

	/* Confirmation Styles */
	.payment-details-card {
		background: rgba(255, 255, 255, 0.08);
		border-radius: 16px;
		padding: 30px;
		text-align: center;
		border: 1px solid rgba(255, 255, 255, 0.05);
	}

	.step-number {
		background: white;
		color: black;
		width: 24px;
		height: 24px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 800;
		margin: 0 auto 10px;
		font-size: 0.9rem;
	}

	.instruction-text {
		color: #ccc;
		margin-bottom: 15px;
	}

	.number-display {
		background: rgba(0, 0, 0, 0.3);
		padding: 15px;
		border-radius: 8px;
		margin-bottom: 20px;
		border: 1px dashed #555;
	}

	.amount {
		font-size: 1.5rem;
		font-weight: 800;
		color: #fff;
		margin-bottom: 5px;
	}

	.recipient {
		font-family: monospace;
		font-size: 1.1rem;
		color: #00ff88;
	}

	.divider {
		height: 1px;
		background: rgba(255, 255, 255, 0.1);
		margin: 20px 0;
	}

	.confirm-btn {
		background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 15px;
		border-radius: 12px;
		color: white;
		text-decoration: none;
		font-weight: 700;
		gap: 10px;
		box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
		transition: transform 0.2s;
	}

	.confirm-btn:hover {
		transform: scale(1.02);
	}

	.back-link {
		background: none;
		border: none;
		color: #666;
		margin-top: 20px;
		text-decoration: underline;
		cursor: pointer;
		font-size: 0.8rem;
		width: 100%;
	}

	.footer-note {
		text-align: center;
		font-size: 0.7rem;
		color: #555;
		margin-top: 20px;
	}

	/* ===== MOBILE RESPONSIVE ===== */
	@media (max-width: 768px) {
		.offers-page {
			padding-top: 70px;
		}

		.poster-container {
			padding: 20px;
			margin: 10px;
			border-radius: 16px;
		}

		h1 {
			font-size: 1.5rem;
		}

		.subtitle {
			font-size: 0.85rem;
		}

		.card {
			padding: 15px;
		}

		.brand-icon {
			width: 35px;
			height: 35px;
			font-size: 1.2rem;
			margin-right: 10px;
		}

		.card-title {
			font-size: 1.1rem;
		}

		.price-tag {
			font-size: 0.8rem;
		}

		.features li {
			font-size: 0.85rem;
		}

		.select-btn {
			padding: 10px;
			font-size: 0.9rem;
		}

		.payment-option {
			padding: 15px;
		}

		.payment-name {
			font-size: 1rem;
		}

		.number-display {
			padding: 12px;
		}

		.amount {
			font-size: 1.3rem;
		}

		.recipient {
			font-size: 0.95rem;
		}

		.confirm-btn {
			padding: 12px;
			font-size: 0.95rem;
		}
	}
</style>
