<script>
	import { enhance } from '$app/forms';
	import PageHeader from '../../../lib/components/PageHeader.svelte';
	import { m } from '../../../lib/paraglide/messages.js';

	let { form } = $props();
</script>

<form class="onboarding signin" method="POST" use:enhance>
	<PageHeader title={m.forgot_title()} subtitle={m.forgot_subtitle()} back="/app/login" />

	{#if form?.sent}
		<p role="status">{m.forgot_sent()}</p>
		<a class="text-link" href="/app/login"><strong>{m.forgot_back()}</strong></a>
	{:else}
		<label class="field">
			<span>{m.common_email()}</span>
			<input
				name="email"
				type="email"
				autocomplete="email"
				placeholder="alex@example.com"
				required
			/>
		</label>
		<button class="button primary">{m.forgot_button()}</button>
	{/if}
</form>