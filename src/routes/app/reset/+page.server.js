import { fail, redirect } from '@sveltejs/kit';
import { checkResetToken, flash, resetPassword } from '../../../lib/server/auth.js';
import { m } from '../../../lib/paraglide/messages.js';

export async function load({ url }) {
	const token = url.searchParams.get('token') ?? '';
	return { token, valid: token !== '' && (await checkResetToken(token)) };
}

export const actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const token = String(form.get('token') ?? '');
		const password = String(form.get('password') ?? '');
		const confirm = String(form.get('confirm') ?? '');
		const result = await resetPassword(token, password, confirm);
		if (result.error) return fail(400, { error: result.error });
		flash(cookies, m.reset_done());
		redirect(303, '/app/login');
	}
};