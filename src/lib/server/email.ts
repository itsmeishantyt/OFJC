/**
 * Transactional email via Resend. If RESEND_API_KEY or MAIL_FROM is missing,
 * emails are skipped with a warning; submissions are still saved.
 */
import { MAIL_FROM, NOTIFY_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

let resend: Resend | undefined;

export const emailConfigured = () => Boolean(RESEND_API_KEY && MAIL_FROM);
export const notifyAddress = () => NOTIFY_EMAIL;

export async function sendMail(mail: Mail): Promise<boolean> {
  if (!RESEND_API_KEY || !MAIL_FROM) {
    console.warn(`[email] Not configured; skipped "${mail.subject}" to ${mail.to}`);
    return false;
  }
  resend ??= new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({ from: MAIL_FROM, ...mail });
  if (error) {
    console.error('[email] Resend error:', error.message);
    return false;
  }
  return true;
}
