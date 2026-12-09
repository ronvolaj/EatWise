import { createPasswordReset } from '../../../lib/server/auth.js';

export const actions = {
	default: async ({ request, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const link = await createPasswordReset(email, url.origin);
		// The link is shown in the terminal instead of an e-mail
		if (link) console.log(`\n[EatWise] Password reset link for ${email}:\n${link}\n`);
		// Always the same answer, so nobody can find out which e-mails exist
		return { sent: true };
	}
};