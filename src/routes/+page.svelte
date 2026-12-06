<script>
	import { onMount } from 'svelte';
	import { goto, preloadData } from '$app/navigation';
	import logoMark from '../lib/assets/logo-mark.png';
	import { m } from '../lib/paraglide/messages.js';

	// data.next comes from +page.server.js: Sign up for new users, Home when logged in
	let { data } = $props();

	// Food that bursts out of the logo after the "scan"
	const foods = ['🥑', '🍎', '🥦', '🍌', '🥕', '🍓', '🥚', '🍇'].map((icon, i, all) => {
		const angle = (i / all.length) * 2 * Math.PI - Math.PI / 2;
		const distance = i % 2 ? 125 : 150;
		return {
			icon,
			x: Math.round(Math.cos(angle) * distance),
			y: Math.round(Math.sin(angle) * distance),
			delay: 1150 + i * 35
		};
	});
	const letters = 'EatWise'.split('');

	// true shortly before the next page opens: white circle covers the screen
	let leaving = $state(false);

	onMount(() => {
		preloadData(data.next); // load the next page in the background meanwhile

		// Full animation only on the first start; when the app is opened again, go on quickly
		let seen = false;
		try {
			seen = sessionStorage.getItem('splash-seen') === '1';
			sessionStorage.setItem('splash-seen', '1');
		} catch {
			// Storage not available (e.g. private mode): always show the full animation
		}
		const fast = seen || matchMedia('(prefers-reduced-motion: reduce)').matches;
		const leaveTimer = setTimeout(() => (leaving = true), fast ? 600 : 2500);
		const goTimer = setTimeout(() => goto(data.next, { replaceState: true }), fast ? 800 : 2900);
		return () => {
			clearTimeout(leaveTimer);
			clearTimeout(goTimer);
		};
	});
</script>

<div class="splash" class:leaving>
	<span class="splash-blob one"></span>
	<span class="splash-blob two"></span>

	<div class="splash-scan">
		<!-- Scanner frame: four corners fly in, a laser line checks the "food" -->
		<span class="corner top-left"></span>
		<span class="corner top-right"></span>
		<span class="corner bottom-left"></span>
		<span class="corner bottom-right"></span>
		<span class="laser"></span>

		<div class="splash-logo"><img src={logoMark} alt="" /></div>
		<span class="pulse"></span>

		{#each foods as food (food.icon)}
			<span
				class="food"
				style="--x: {food.x}px; --y: {food.y}px; animation-delay: {food.delay}ms"
				aria-hidden="true">{food.icon}</span
			>
		{/each}
	</div>

	<h1 aria-label="EatWise">
		{#each letters as letter, i (i)}
			<span style="animation-delay: {1300 + i * 55}ms" aria-hidden="true">{letter}</span>
		{/each}
	</h1>
	<p>{m.register_welcome_title_1()} {m.register_welcome_title_2()}</p>

	<div class="splash-bar" aria-hidden="true"><span></span></div>
	<span class="splash-wipe"></span>
</div>
