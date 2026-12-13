<script>
	import { resolve } from '$app/paths';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import './layout.css';
	import { navigating, page } from '$app/state';
	import BottomNav from '../lib/components/BottomNav.svelte';
	import Icon from '../lib/components/Icon.svelte';
	import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';

	// data.user and data.flash come from +layout.server.js
	let { data, children } = $props();

	const path = $derived(page.url.pathname);
	const tabs = ['/app/homepage', '/app/search', '/app/scan', '/app/diary', '/app/profile'];
	// Onboarding and Sign In fill the whole phone and have no navigation
	const fullScreen = $derived(
		!data.user || path === '/' || path === '/app/login' || path === '/app/register'
	);
	const showNav = $derived(tabs.includes(path));

	// Green message at the top after an action ("Banana added to Lunch")
	let toast = $state('');
	$effect(() => {
		if (!data.flash) return;
		toast = data.flash.text;
		const timer = setTimeout(() => (toast = ''), 2200);
		return () => clearTimeout(timer);
	});

	// Clock and battery: white text in the dark theme, black text in the light theme
	$effect(() => {
		if (!Capacitor.isNativePlatform()) return;
		const style = data.user?.theme === 'dark' ? SystemBarsStyle.Dark : SystemBarsStyle.Light;
		SystemBars.setStyle({ style });
	});
</script>

<svelte:head>
	<title>EatWise</title>
</svelte:head>

<div class="stage">
	<div class="phone" class:dark={data.user?.theme === 'dark'}>
		<!-- Thin green bar at the top while the next page loads -->
		{#if navigating.to}<div class="loading-bar"></div>{/if}
		{#key data.locale}
			{#if fullScreen}
				{@render children()}
			{:else}
				<div class="app-scroll" class:no-nav={!showNav}>{@render children()}</div>

				{#if showNav}
					<BottomNav {path} />
				{/if}
			{/if}
		{/key}
		{#if toast}
			<div class="toast" role="status"><Icon name="check" />{toast}</div>
		{/if}
	</div>
</div>

<div style="display:none">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }))}>{locale}</a>
	{/each}
</div>
