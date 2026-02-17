<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { page } from '$app/stores';
	import { fade } from 'svelte/transition';

	let status: 'PENDING' | 'COMPLETED' | 'ERROR' = 'PENDING';
	let orderId: string | null = null;

	let email = '';
	let password = '';
	let type = '';

	let interval: any;
	let paymentMethod: 'TMoney' | 'Wero' | null = null;

	$: whatsappNumber = paymentMethod === 'Wero' ? '33776200035' : '22891095420'; // Default to TMoney if null
	$: paymentMethodName = paymentMethod === 'Wero' ? 'Wero' : 'T-Money';

	const pollStatus = async () => {
		if (!orderId) return;

		try {
			const res = await fetch(`/api/order/${orderId}`);
			const data = await res.json();

			if (data.success) {
				if (data.paymentMethod) {
					paymentMethod = data.paymentMethod;
				}

				if (data.status === 'COMPLETED') {
					status = 'COMPLETED';
					email = data.account.email;
					password = data.account.password;
					type = data.account.type;
					clearInterval(interval);
				} else {
					// Still Pending
				}
			} else {
				status = 'ERROR';
				clearInterval(interval);
			}
		} catch (e) {
			console.error('Polling error', e);
		}
	};

	onMount(() => {
		orderId = $page.url.searchParams.get('orderId');
		if (orderId) {
			pollStatus(); // Check immediately
			interval = setInterval(pollStatus, 3000); // Check every 3 seconds
		} else {
			// Fallback for demo if no orderId provided - show error or redirect
			status = 'ERROR';
		}
	});

	onDestroy(() => {
		if (interval) clearInterval(interval);
	});

	function copyToClipboard(text: string) {
		navigator.clipboard.writeText(text);
		alert('Copié !');
	}

	// Review Logic
	let rating = 0;
	let comment = '';
	let reviewSubmitted = false;

	async function submitReview() {
		if (rating === 0) return;

		try {
			const res = await fetch('/api/review', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					orderId,
					rating,
					comment
				})
			});
			const data = await res.json();
			if (data.success) {
				reviewSubmitted = true;
			} else {
				alert("Erreur lors de l'envoi de l'avis.");
			}
		} catch (e) {
			alert('Erreur de connexion.');
		}
	}
</script>

<div class="delivery-container">
	{#if status === 'PENDING'}
		<div class="pending-card" in:fade>
			<div class="spinner">
				<i class="fas fa-circle-notch fa-spin"></i>
			</div>
			<h1>Paiement en cours de vérification</h1>
			<p class="subtitle">
				Votre commande <strong>#{orderId}</strong> est en attente de validation.
			</p>
			<p class="info">
				Dès que nous recevons votre transfert, cette page se mettra à jour automatiquement avec vos
				accès.
			</p>
			<div class="warning-box">
				<i class="fas fa-info-circle"></i> Ne fermez pas cette page.
			</div>

			<div class="actions">
				<a
					href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Bonjour, je viens d'effectuer le paiement ${paymentMethodName} pour la commande #${orderId}. Pouvez-vous valider ?`)}`}
					target="_blank"
					class="whatsapp-notify-btn"
				>
					<i class="fab fa-whatsapp"></i> Notifier le vendeur sur WhatsApp
				</a>
			</div>
		</div>
	{:else if status === 'COMPLETED'}
		<div class="success-card" in:fade>
			<div class="icon-circle">
				<i class="fas fa-check" />
			</div>
			<h1>Paiement Validé !</h1>
			<p class="subtitle">Voici vos accès pour <strong>{type}</strong> :</p>

			<div class="credentials-box">
				<div class="credential-row">
					<span class="label">Email :</span>
					<div class="value-group">
						<span class="value">{email}</span>
						<button class="copy-btn" on:click={() => copyToClipboard(email)}>
							<i class="fas fa-copy" />
						</button>
					</div>
				</div>
				<div class="credential-row">
					<span class="label">Mot de passe :</span>
					<div class="value-group">
						<span class="value">{password}</span>
						<button class="copy-btn" on:click={() => copyToClipboard(password)}>
							<i class="fas fa-copy" />
						</button>
					</div>
				</div>

				<div class="divider" />

				<div class="credential-row">
					<span class="label">Expire le :</span>
					<div class="value-group expiry">
						<span class="value"
							>{new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span
						>
						<i class="fas fa-calendar-alt" style="color: #888;"></i>
					</div>
				</div>
			</div>

			<div class="instructions">
				<h3>Instructions :</h3>
				<ol>
					<li>Allez sur le site ou l'application <strong>{type}</strong>.</li>
					<li>Connectez-vous avec ces identifiants.</li>
					<li>Profitez de votre streaming !</li>
				</ol>
			</div>

			<!-- Review Section -->
			{#if !reviewSubmitted}
				<div class="review-section">
					<h3>Votre avis compte !</h3>
					<p>Laissez une note pour aider les autres clients.</p>
					<div class="stars-input">
						{#each [1, 2, 3, 4, 5] as star}
							<i
								class="fas fa-star {star <= rating ? 'active' : ''}"
								on:click={() => (rating = star)}
							></i>
						{/each}
					</div>
					<textarea placeholder="Un commentaire ? (Optionnel)" bind:value={comment}></textarea>
					<button class="submit-review-btn" on:click={submitReview} disabled={rating === 0}>
						Envoyer mon avis
					</button>
				</div>
			{:else}
				<div class="review-success">
					<i class="fas fa-heart"></i>
					<h3>Merci pour votre avis !</h3>
				</div>
			{/if}

			<a href="/" class="home-btn">Retour à l'accueil</a>
		</div>
	{:else}
		<div class="error-card">
			<i class="fas fa-exclamation-triangle"></i>
			<h1>Erreur</h1>
			<p>Impossible de trouver cette commande.</p>
			<a href="/offres" class="home-btn">Retour aux offres</a>
		</div>
	{/if}
</div>

<style>
	.delivery-container {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		background: #0a0a0a;
		color: white;
	}

	/* Pending State */
	.pending-card {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
		padding: 40px;
		max-width: 500px;
		text-align: center;
		animation: pulse-border 2s infinite;
	}

	@keyframes pulse-border {
		0% {
			border-color: rgba(255, 255, 255, 0.1);
		}
		50% {
			border-color: rgba(255, 204, 0, 0.5);
		}
		100% {
			border-color: rgba(255, 255, 255, 0.1);
		}
	}

	.spinner {
		font-size: 3rem;
		color: #ffcc00;
		margin-bottom: 20px;
	}

	.info {
		color: #aaa;
		font-size: 0.9rem;
		margin-bottom: 30px;
	}

	.warning-box {
		background: rgba(255, 204, 0, 0.1);
		color: #ffcc00;
		padding: 10px;
		border-radius: 8px;
		font-size: 0.9rem;
		margin-bottom: 20px;
	}

	.help-link {
		color: #666;
		text-decoration: underline;
		font-size: 0.8rem;
	}

	.actions {
		margin-top: 20px;
		display: flex;
		justify-content: center;
	}

	.whatsapp-notify-btn {
		background: #25d366;
		color: white;
		text-decoration: none;
		padding: 12px 24px;
		border-radius: 50px;
		font-weight: bold;
		display: inline-flex;
		align-items: center;
		gap: 10px;
		transition:
			transform 0.2s,
			background 0.2s;
		box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
	}

	.whatsapp-notify-btn:hover {
		transform: scale(1.05);
		background: #1ebc57;
	}

	/* Success State */
	.success-card {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 24px;
		padding: 40px;
		max-width: 500px;
		width: 100%;
		text-align: center;
		box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
	}

	.icon-circle {
		width: 80px;
		height: 80px;
		background: #25d366;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 20px;
		font-size: 2rem;
		box-shadow: 0 0 20px rgba(37, 211, 102, 0.4);
	}

	h1 {
		margin: 0 0 10px;
		font-size: 2rem;
	}

	.subtitle {
		color: #ccc;
		margin-bottom: 30px;
	}

	.credentials-box {
		background: rgba(0, 0, 0, 0.3);
		border-radius: 12px;
		padding: 20px;
		margin-bottom: 30px;
		border: 1px dashed #555;
	}

	.credential-row {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		margin-bottom: 15px;
	}

	.credential-row:last-child {
		margin-bottom: 0;
	}

	.label {
		font-size: 0.8rem;
		color: #888;
		margin-bottom: 5px;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.value-group {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		background: rgba(255, 255, 255, 0.1);
		padding: 10px 15px;
		border-radius: 8px;
	}

	.value-group.expiry {
		background: rgba(255, 204, 0, 0.1);
		border: 1px solid rgba(255, 204, 0, 0.2);
	}

	.value {
		font-family: monospace;
		font-size: 1.1rem;
		color: #fff;
	}

	.copy-btn {
		background: none;
		border: none;
		color: #ccc;
		cursor: pointer;
		transition: color 0.2s;
	}

	.copy-btn:hover {
		color: white;
	}

	.instructions {
		text-align: left;
		margin-bottom: 30px;
		background: rgba(255, 255, 255, 0.02);
		padding: 20px;
		border-radius: 12px;
	}

	.instructions h3 {
		margin: 0 0 10px;
		font-size: 1.1rem;
	}

	.instructions ol {
		padding-left: 20px;
		margin: 0;
		color: #ddd;
	}

	.instructions li {
		margin-bottom: 5px;
	}

	.home-btn {
		display: inline-block;
		text-decoration: none;
		color: #aaa;
		border: 1px solid #555;
		padding: 10px 20px;
		border-radius: 8px;
		transition: all 0.2s;
	}

	.home-btn:hover {
		border-color: #fff;
		color: #fff;
	}

	.error-card {
		text-align: center;
		color: #ff3333;
	}

	.error-card i {
		font-size: 3rem;
		margin-bottom: 20px;
	}

	/* Review Styles */
	.review-section {
		margin-bottom: 30px;
		background: rgba(255, 255, 255, 0.05);
		padding: 20px;
		border-radius: 12px;
	}

	.review-section h3 {
		font-size: 1.2rem;
		margin-bottom: 10px;
	}

	.stars-input {
		font-size: 2rem; /* Bigger stars */
		color: #666; /* Lighter default color */
		margin-bottom: 15px;
		cursor: pointer;
		display: flex;
		gap: 10px;
	}

	.stars-input i {
		transition:
			color 0.2s,
			transform 0.2s;
	}

	.stars-input i:hover {
		transform: scale(1.2);
		color: #ddd;
	}

	.stars-input i.active {
		color: #ffcc00;
		text-shadow: 0 0 10px rgba(255, 204, 0, 0.5);
	}

	.review-section textarea {
		width: 100%;
		padding: 12px;
		border-radius: 8px;
		border: 1px solid #555;
		background: rgba(255, 255, 255, 0.05); /* Lighter background */
		color: white;
		margin-bottom: 15px;
		resize: vertical;
		min-height: 80px;
		font-family: inherit;
	}

	.submit-review-btn {
		background: var(--netflix-red, #e50914);
		color: white;
		border: none;
		padding: 10px 20px;
		border-radius: 6px;
		font-weight: bold;
		cursor: pointer;
		transition: background 0.2s;
	}

	.submit-review-btn:disabled {
		background: #555;
		cursor: not-allowed;
	}

	.submit-review-btn:hover:not(:disabled) {
		background: #b20710;
	}

	.review-success {
		color: #25d366;
		margin-bottom: 30px;
		animation: fade-in 0.5s;
	}

	.review-success i {
		font-size: 2rem;
		margin-bottom: 10px;
	}

	/* ===== MOBILE RESPONSIVE ===== */
	@media (max-width: 768px) {
		.delivery-container {
			padding: 15px;
		}

		.pending-card,
		.success-card {
			padding: 25px 20px;
			border-radius: 16px;
		}

		h1 {
			font-size: 1.5rem;
		}

		.spinner {
			font-size: 2rem;
		}

		.subtitle {
			font-size: 0.9rem;
		}

		.info {
			font-size: 0.85rem;
		}

		.credentials-box {
			padding: 15px;
		}

		.value {
			font-size: 0.95rem;
			word-break: break-all;
		}

		.label {
			font-size: 0.75rem;
		}

		.instructions {
			padding: 15px;
		}

		.instructions h3 {
			font-size: 1rem;
		}

		.instructions ol {
			font-size: 0.9rem;
		}

		.whatsapp-notify-btn {
			padding: 10px 20px;
			font-size: 0.9rem;
		}

		.stars-input {
			font-size: 1.8rem;
			gap: 8px;
		}

		.review-section {
			padding: 15px;
		}

		.review-section h3 {
			font-size: 1rem;
		}
	}
</style>
