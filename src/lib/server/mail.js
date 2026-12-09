// Sends the reset link by e-mail (Gmail). Without SMTP_USER in .env it only prints the link.
import nodemailer from 'nodemailer';
import { env } from './db.js';

export async function sendResetMail(to, link) {
	if (!env.SMTP_USER) {
		console.log(`\n[EatWise] Password reset link for ${to}:\n${link}\n`);
		return;
	}
	const transporter = nodemailer.createTransport({
		service: 'gmail',
		auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
	});
	await transporter.sendMail({
		from: `EatWise <${env.SMTP_USER}>`,
		to,
		subject: 'EatWise – Passwort zurücksetzen',
		text: `Hallo!\n\nÖffne diesen Link, um ein neues Passwort zu setzen:\n${link}\n\nDer Link ist 30 Minuten gültig.`
	});
}