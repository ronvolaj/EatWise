<script>
	import { tick } from 'svelte';
	import { refreshAll } from '$app/navigation';
	import { m } from '../paraglide/messages.js';
	import { getLocale, setLocale } from '../paraglide/runtime.js';

	const languages = [
		{ code: 'en', label: 'EN' },
		{ code: 'de', label: 'DE' },
		{ code: 'sq', label: 'SQ' }
	];
	const current = getLocale();

	// "Reloads" only the content with a short animation, so the screen never turns black or white
	async function changeLanguage(code) {
		const phone = document.querySelector('.phone');
		if (code === current || phone.classList.contains('lang-out')) return;
		const top = document.querySelector('.app-scroll')?.scrollTop ?? 0;
		document.documentElement.classList.add('lang-changing'); // no extra fade-in animation
		phone.classList.add('lang-out'); // blur and show the spinner

		try {
			await new Promise((done) => setTimeout(done, 350));
			setLocale(code, { reload: false }); // saves the language in a cookie
			await refreshAll(); // loads the data again in the new language
			document.documentElement.lang = code;
			await tick();
			const scroller = document.querySelector('.app-scroll');
			if (scroller) scroller.scrollTop = top; // stay at the same place
		} finally {
			phone.classList.remove('lang-out'); // sharp again, with the new texts
			setTimeout(() => document.documentElement.classList.remove('lang-changing'), 500);
		}
	}
</script>

<div class="lang-switch" role="group" aria-label={m.lang_switch_label()}>
	{#each languages as language}
		<button
			type="button"
			class:active={current === language.code}
			aria-pressed={current === language.code}
			onclick={() => changeLanguage(language.code)}
		>
			{language.label}
		</button>
	{/each}
</div>
