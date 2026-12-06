import { redirect } from '@sveltejs/kit';
import { getUser } from '../lib/server/auth.js';

// The start page shows the splash screen, then opens Sign up or Home
export async function load({ parent }) {
	const { user } = await parent();
	return { next: user ? '/app/homepage' : '/app/register' };
}
