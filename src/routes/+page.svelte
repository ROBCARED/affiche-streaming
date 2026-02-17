<script lang="ts">
	// No script needed yet for static content
</script>

<svelte:head>
	<title>Abonnements Streaming Premium</title>
</svelte:head>

<!-- Hero Section -->
<section id="hero" class="hero">
	<div class="hero-content">
		<div class="hero-badge">TENDANCE ACTUELLE</div>
		<h1>HOUSE OF THE DRAGON</h1>
		<p class="hero-desc">
			200 ans avant les événements de Game of Thrones, la maison Targaryen règne sur les Sept
			Couronnes. Découvrez l'histoire de la Danse des Dragons.
		</p>
		<div class="hero-buttons">
			<a href="/offres" class="btn-primary"><i class="fas fa-play" /> S'abonner</a>
			<button class="btn-secondary"><i class="fas fa-info-circle" /> Plus d'infos</button>
		</div>
	</div>
	<div class="hero-overlay" />
</section>

<!-- Content Rows -->

<!-- Content Rows -->
<section id="netflix" class="row-section">
	<h2>Les Hits sur <span class="netflix-text">Netflix</span></h2>
	<div class="row-container">
		<div class="movie-card">
			<!-- Stranger Things -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"
				alt="Stranger Things"
			/>
			<div class="card-overlay">Stranger Things</div>
		</div>
		<div class="movie-card">
			<!-- Wednesday -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
				alt="Wednesday"
			/>
			<div class="card-overlay">Wednesday</div>
		</div>
		<div class="movie-card">
			<!-- Squid Game -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/ddl3i6fWbZpC9i9tD8C7Wk5C9m.jpg"
				alt="Squid Game"
			/>
			<div class="card-overlay">Squid Game</div>
		</div>
		<div class="movie-card">
			<!-- One Piece -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/cMD9Ygz11yjUhFsIVifSXNGgLg4.jpg"
				alt="One Piece"
			/>
			<div class="card-overlay">One Piece</div>
		</div>
		<div class="movie-card">
			<!-- Money Heist -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"
				alt="Money Heist"
			/>
			<div class="card-overlay">Casa de Papel</div>
		</div>
		<div class="movie-card">
			<!-- Lupin -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/sgxawbFB5Vi5hR4IY7DixQwfwXM.jpg"
				alt="Lupin"
			/>
			<div class="card-overlay">Lupin</div>
		</div>
	</div>
</section>

<section id="prime" class="row-section">
	<h2>Les Pépites <span class="prime-text">Prime Video</span></h2>
	<div class="row-container">
		<div class="movie-card">
			<!-- Rings of Power -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/mQqSGLEBOd8cbfq0k856iH6iSg6.jpg"
				alt="Rings of Power"
			/>
			<div class="card-overlay">Rings of Power</div>
		</div>
		<div class="movie-card">
			<!-- Fallout -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/AnsSKR9LuK0WnKSz3cIjyUBh4RJ.jpg"
				alt="Fallout"
			/>
			<div class="card-overlay">Fallout</div>
		</div>
		<div class="movie-card">
			<!-- The Boys -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/stTEycfG9928HYjYKypHT7djaL.jpg"
				alt="The Boys"
			/>
			<div class="card-overlay">The Boys</div>
		</div>
		<div class="movie-card">
			<!-- Reacher -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg"
				alt="Reacher"
			/>
			<div class="card-overlay">Reacher</div>
		</div>
		<div class="movie-card">
			<!-- Invincible -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/z6OKYh16t8a2Xovn1T9S98xH9.jpg"
				alt="Invincible"
			/>
			<div class="card-overlay">Invincible</div>
		</div>
		<div class="movie-card">
			<!-- Gen V -->
			<img
				src="https://media.themoviedb.org/t/p/w440_and_h660_face/uuot1N5AgZ7xYBswjoELMnODpWG.jpg"
				alt="Gen V"
			/>
			<div class="card-overlay">Gen V</div>
		</div>
	</div>
</section>

<!-- Testimonials Section -->
<section class="testimonials-section">
	<h2>Ils nous font confiance <i class="fas fa-heart" style="color: #e50914;"></i></h2>
	<div class="testimonials-grid">
		<div class="testimonial-card">
			<div class="stars">⭐⭐⭐⭐⭐</div>
			<p>"Service incroyable ! J'ai reçu mes accès Netflix en 5 minutes. Je recommande !"</p>
			<div class="author">- Jean-Paul K., Lomé</div>
		</div>
		<div class="testimonial-card">
			<div class="stars">⭐⭐⭐⭐⭐</div>
			<p>"Enfin un moyen simple de payer Prime Video avec T-Money. Merci beaucoup."</p>
			<div class="author">- Sarah D., Kpalimé</div>
		</div>
		<div class="testimonial-card">
			<div class="stars">⭐⭐⭐⭐⭐</div>
			<p>"Support très réactif sur WhatsApp. Tout fonctionne parfaitement."</p>
			<div class="author">- Michel A., Kara</div>
		</div>
	</div>
</section>

<!-- FAQ Section -->
<section class="faq-section">
	<h2>Foire Aux Questions</h2>
	<div class="faq-grid">
		<div class="faq-item">
			<h3>Combien de temps dure l'abonnement ?</h3>
			<p>
				L'abonnement est valable pour une durée de 30 jours à compter de la date d'achat. Vous
				pouvez renouveler à tout moment.
			</p>
		</div>
		<div class="faq-item">
			<h3>Comment se passe le renouvellement ?</h3>
			<p>
				Il vous suffit de repasser commande sur le site avant la fin de votre abonnement actuel.
				Nous prolongerons votre accès.
			</p>
		</div>
		<div class="faq-item">
			<h3>Que faire en cas de problème ?</h3>
			<p>
				Notre support est disponible 7j/7 sur WhatsApp :<br />
				<strong>+228 91 09 54 20</strong><br />
				<strong>+33 7 76 20 00 35</strong><br />
				Cliquez sur le bouton WhatsApp en bas de page pour nous contacter.
			</p>
		</div>
		<div class="faq-item">
			<h3>Puis-je utiliser le compte sur plusieurs appareils ?</h3>
			<p>
				Oui, vous pouvez connecter plusieurs appareils, mais le visionnage simultané dépend de
				l'offre choisie (généralement 1 à 4 écrans).
			</p>
		</div>
	</div>
</section>

<style>
	/* Hero Section */
	.hero {
		height: 85vh;
		width: 100%;
		background-image: url('https://image.tmdb.org/t/p/original/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg'); /* House of Dragon Banner */
		background-size: cover;
		background-position: center;
		position: relative;
		display: flex;
		align-items: center;
		padding-left: 5%;
	}

	.hero-overlay {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background:
			linear-gradient(to right, rgba(0, 0, 0, 0.8) 20%, transparent 100%),
			linear-gradient(to top, #0a0a0a 5%, transparent 40%);
		z-index: 1;
	}

	.hero-content {
		position: relative;
		z-index: 2;
		max-width: 600px;
	}

	.hero-badge {
		background-color: rgba(255, 255, 255, 0.2);
		padding: 5px 10px;
		border-radius: 4px;
		font-size: 0.8rem;
		font-weight: 700;
		display: inline-block;
		margin-bottom: 15px;
		border: 1px solid rgba(255, 255, 255, 0.3);
		backdrop-filter: blur(5px);
	}

	.hero h1 {
		font-size: 4rem;
		font-weight: 900;
		margin: 0 0 15px 0;
		line-height: 1;
		text-transform: uppercase;
		text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
	}

	.hero-desc {
		font-size: 1.1rem;
		color: #ddd;
		margin-bottom: 25px;
		line-height: 1.5;
		text-shadow: 0 1px 5px rgba(0, 0, 0, 0.8);
	}

	.hero-buttons {
		display: flex;
		gap: 15px;
	}

	.btn-primary {
		background-color: #fff;
		color: #000;
		padding: 12px 30px;
		border-radius: 6px;
		text-decoration: none;
		font-weight: 700;
		font-size: 1.1rem;
		display: flex;
		align-items: center;
		gap: 10px;
		transition: transform 0.2s;
	}

	.btn-primary:hover {
		transform: scale(1.05);
		background-color: rgba(255, 255, 255, 0.9);
	}

	.btn-secondary {
		background-color: rgba(109, 109, 110, 0.7);
		color: #fff;
		padding: 12px 30px;
		border-radius: 6px;
		border: none;
		font-weight: 700;
		font-size: 1.1rem;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 10px;
		backdrop-filter: blur(5px);
		transition: background-color 0.2s;
	}

	.btn-secondary:hover {
		background-color: rgba(109, 109, 110, 0.4);
	}

	/* Row Sections */
	.row-section {
		padding: 20px 0 20px 40px;
		position: relative;
		z-index: 2;
		margin-top: -50px; /* Slight overlap for seamless feel */
	}

	.row-section h2 {
		font-size: 1.5rem;
		margin-bottom: 15px;
		font-weight: 600;
	}

	.netflix-text {
		color: var(--netflix-red);
	}
	.prime-text {
		color: var(--prime-blue);
	}

	.row-container {
		display: flex;
		overflow-x: auto;
		gap: 15px;
		padding-right: 40px;
		padding-bottom: 20px; /* For scrollbar */
	}

	/* Hide Scrollbar */
	.row-container::-webkit-scrollbar {
		height: 8px;
		background: transparent;
	}
	.row-container::-webkit-scrollbar-thumb {
		background: #333;
		border-radius: 4px;
	}
	.row-container::-webkit-scrollbar-thumb:hover {
		background: #555;
	}

	.movie-card {
		min-width: 200px;
		height: 300px;
		border-radius: 8px;
		overflow: hidden;
		transition:
			transform 0.3s,
			z-index 0.3s;
		position: relative;
		cursor: pointer;
		background: #222; /* Fallback color */
	}

	.movie-card img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.card-overlay {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		padding: 10px;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
		color: white;
		font-weight: bold;
		text-align: center;
		opacity: 0;
		transition: opacity 0.3s;
	}

	.movie-card:hover .card-overlay {
		opacity: 1;
	}

	.movie-card:hover {
		transform: scale(1.1);
		z-index: 10;
		box-shadow: 0 10px 20px rgba(0, 0, 0, 0.8);
	}

	/* Testimonials */
	.testimonials-section {
		padding: 40px;
		background: #111;
		text-align: center;
	}

	.testimonials-section h2 {
		font-size: 2rem;
		margin-bottom: 30px;
	}

	.testimonials-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 20px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.testimonial-card {
		background: #1a1a1a;
		padding: 20px;
		border-radius: 10px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
		text-align: left;
	}

	.stars {
		color: #ffcc00;
		margin-bottom: 10px;
	}

	.testimonial-card p {
		font-style: italic;
		color: #ddd;
		margin-bottom: 15px;
	}

	.author {
		font-weight: bold;
		color: #fff;
		text-align: right;
	}

	/* FAQ */
	.faq-section {
		padding: 60px 40px;
		background: #0a0a0a;
	}

	.faq-section h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 40px;
	}

	.faq-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
		gap: 30px;
		max-width: 1000px;
		margin: 0 auto;
	}

	.faq-item h3 {
		color: var(--netflix-red);
		margin-bottom: 10px;
	}

	.faq-item p {
		color: #ccc;
		line-height: 1.6;
	}

	/* ===== MOBILE RESPONSIVE ===== */
	@media (max-width: 768px) {
		/* Hero - fully contained, readable */
		.hero {
			height: 55vh;
			padding: 70px 20px 30px 20px;
			background-position: center top;
		}

		.hero-overlay {
			background:
				linear-gradient(to right, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 100%),
				linear-gradient(to top, #0a0a0a 10%, transparent 50%);
		}

		.hero-content {
			max-width: 100%;
		}

		.hero h1 {
			font-size: 1.8rem;
			line-height: 1.1;
			margin-bottom: 10px;
		}

		.hero-desc {
			font-size: 0.85rem;
			margin-bottom: 15px;
			line-height: 1.4;
		}

		.hero-buttons {
			flex-direction: column;
			gap: 8px;
		}

		.btn-primary,
		.btn-secondary {
			padding: 10px 20px;
			font-size: 0.9rem;
			justify-content: center;
			width: 100%;
			border: none;
		}

		.hero-badge {
			font-size: 0.65rem;
			padding: 4px 8px;
			margin-bottom: 10px;
		}

		/* Content Rows - prevent overflow */
		.row-section {
			padding: 15px 0 10px 15px;
			margin-top: -15px;
			max-width: 100vw;
			overflow: hidden;
		}

		.row-section h2 {
			font-size: 1.1rem;
			margin-bottom: 10px;
			padding-right: 15px;
		}

		.row-container {
			padding-right: 15px;
			gap: 10px;
			-webkit-overflow-scrolling: touch;
			scroll-snap-type: x mandatory;
			max-width: 100%;
		}

		.movie-card {
			min-width: 120px;
			max-width: 120px;
			height: 180px;
			border-radius: 6px;
			scroll-snap-align: start;
			flex-shrink: 0;
		}

		.movie-card img {
			border-radius: 6px;
		}

		.card-overlay {
			opacity: 1;
			font-size: 0.7rem;
			padding: 6px;
		}

		.movie-card:hover {
			transform: none;
			box-shadow: none;
		}

		/* Testimonials - clean single column */
		.testimonials-section {
			padding: 30px 15px;
		}

		.testimonials-section h2 {
			font-size: 1.3rem;
			margin-bottom: 20px;
		}

		.testimonials-grid {
			grid-template-columns: 1fr;
			gap: 12px;
		}

		.testimonial-card {
			padding: 15px;
		}

		.testimonial-card p {
			font-size: 0.85rem;
		}

		.stars {
			font-size: 0.9rem;
		}

		.author {
			font-size: 0.85rem;
		}

		/* FAQ - single column, no overflow */
		.faq-section {
			padding: 30px 15px;
		}

		.faq-section h2 {
			font-size: 1.3rem;
			margin-bottom: 20px;
		}

		.faq-grid {
			grid-template-columns: 1fr;
			gap: 15px;
		}

		.faq-item h3 {
			font-size: 0.95rem;
		}

		.faq-item p {
			font-size: 0.85rem;
		}
	}
</style>
