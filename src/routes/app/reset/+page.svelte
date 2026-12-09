<script>
	import { enhance } from '$app/forms';
	import PageHeader from '../../../lib/components/PageHeader.svelte';
	import { m } from '../../../lib/paraglide/messages.js';

	let { data, form } = $props();
</script>

<form class="onboarding signin" method="POST" use:enhance>
	<PageHeader title={m.reset_title()} subtitle={m.reset_subtitle()} back="/app/login" />

	{#if data.valid}
		<input type="hidden" name="token" value={data.token} />
		<label class="field">
			<span>{m.reset_password()}</span>
			<input name="password" type="password" autocomplete="new-password" required />
		</label>
		<label class="field">
			<span>{m.reset_confirm()}</span>
			<input name="confirm" type="password" autocomplete="new-password" required />
		</label>

		{#if form?.error}<p class="form-error" role="alert">{form.error}</p>{/if}

		<button class="button primary">{m.reset_button()}</button>
	{:else}
		<p class="form-error" role="alert">{m.reset_error_invalid()}</p>
		<a class="text-link" href="/app/forgot"><strong>{m.login_forgot()}</strong></a>
	{/if}
</form>