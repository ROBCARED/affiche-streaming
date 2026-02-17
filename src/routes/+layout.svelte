<script>
	import '../app.css';
</script>

<div class="app-container">
	<!-- Navbar -->
	<nav class="navbar">
		<div class="logo"><a href="/">STREAMING<span class="highlight">PREMIUM</span></a></div>
		<div class="nav-links">
			<a href="/">Accueil</a>
			<a href="/#netflix">Netflix</a>
			<a href="/#prime">Prime</a>
			<a href="/offres" class="cta-btn">S'abonner</a>
		</div>
	</nav>

	<slot />
	<footer class="footer">
		<div class="footer-content">
			<div class="footer-logo">STREAMING<span class="highlight">PREMIUM</span></div>
			<div class="footer-links">
				<a href="/">Accueil</a>
				<a href="/offres">Nos Offres</a>
				<a href="https://wa.me/22891095420" target="_blank">+228 91 09 54 20</a>
				<a href="https://wa.me/33776200035" target="_blank">+33 7 76 20 00 35</a>
				<a href="/admin">Admin</a>
			</div>
			<div class="footer-copy">
				&copy; {new Date().getFullYear()} StreamingPremium. Tous droits réservés.
			</div>
		</div>
	</footer>
</div>

<style>
	/* Global Layout Wrapper */
	.app-container {
		width: 100%;
		min-height: 100vh;
		overflow-x: hidden;
		display: flex;
		flex-direction: column;
	}

	/* Content Slot Wrapper to push footer down */
	/* We need to ensure the slot text node isn't treated as a flex item usually, but here slot is at root of app-container along with nav and footer. 
       Actually, +layout.svelte wraps the slot. Let's make app-container a flex column. 
       And the slot content needs to take available space.
    */

	/* Navbar */
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		padding: 20px 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		z-index: 1000;
		background: linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, transparent 100%);
		box-sizing: border-box;
		pointer-events: auto;
	}

	.logo a {
		font-size: 1.5rem;
		font-weight: 800;
		text-transform: uppercase;
		cursor: pointer;
		color: white;
		text-decoration: none;
	}

	.highlight {
		color: var(--netflix-red);
	}

	.nav-links {
		display: flex;
		gap: 30px;
		align-items: center;
	}

	.nav-links a {
		color: #ddd;
		text-decoration: none;
		font-weight: 500;
		font-size: 0.9rem;
		transition: color 0.3s;
	}

	.nav-links a:hover {
		color: #fff;
	}

	.cta-btn {
		background-color: var(--netflix-red);
		padding: 8px 16px;
		border-radius: 4px;
		color: white !important;
		font-weight: 600 !important;
	}

	.cta-btn:hover {
		background-color: #c10811;
	}

	/* Footer */
	.footer {
		background: #000;
		padding: 40px 20px;
		margin-top: auto; /* Pushes footer to bottom if flex container */
		border-top: 1px solid #222;
	}

	.footer-content {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
	}

	.footer-logo {
		font-size: 1.2rem;
		font-weight: 800;
		color: #fff;
	}

	.footer-links {
		display: flex;
		gap: 20px;
	}

	.footer-links a {
		color: #888;
		text-decoration: none;
		font-size: 0.9rem;
		transition: color 0.2s;
	}

	.footer-links a:hover {
		color: #fff;
	}

	.footer-copy {
		color: #555;
		font-size: 0.8rem;
	}

	/* ===== MOBILE RESPONSIVE ===== */
	@media (max-width: 768px) {
		.navbar {
			padding: 10px 15px;
			background: rgba(0, 0, 0, 0.95);
		}

		.logo a {
			font-size: 0.9rem;
			letter-spacing: -0.3px;
		}

		.nav-links {
			gap: 8px;
		}

		/* Hide Netflix/Prime links on mobile — they're on the home page anyway */
		.nav-links a:nth-child(2),
		.nav-links a:nth-child(3) {
			display: none;
		}

		.nav-links a {
			font-size: 0.75rem;
		}

		.cta-btn {
			padding: 6px 12px;
			font-size: 0.7rem !important;
		}

		/* Footer */
		.footer {
			padding: 25px 15px;
		}

		.footer-logo {
			font-size: 1rem;
		}

		.footer-links {
			flex-wrap: wrap;
			justify-content: center;
			gap: 10px 15px;
		}

		.footer-links a {
			font-size: 0.75rem;
		}

		.footer-copy {
			font-size: 0.7rem;
		}
	}
</style>
