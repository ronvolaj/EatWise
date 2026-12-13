import { getUser, readFlash } from '../lib/server/auth.js';
import { getLocale } from '../lib/paraglide/runtime.js';

// Runs for every page: who is logged in? (null = nobody)
export async function load({ cookies }) {
	return { locale: getLocale(), user: await getUser(cookies), flash: readFlash(cookies) };
}