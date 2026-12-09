import { createPasswordReset } from '../../../lib/server/auth.js';
import { sendResetMail } from '../../../lib/server/mail.js';

export const actions = {
	default: async ({ request, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const link = await createPasswordReset(email, url.origin);
		// The link is shown in the terminal instead of an e-mail
		if (link) await sendResetMail(email, link);
		// Always the same answer, so nobody can find out which e-mails exist
		return { sent: true };
	}
};