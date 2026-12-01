/** Plain, accessible email bodies (HTML + text). Brand colours from the design tokens. */
import type { Application } from '@/lib/schemas/application';
import type { ContactMessage } from '@/lib/schemas/contact';
import { site } from '@/lib/site';

const NAVY = '#0b0d3b';
const YELLOW = '#f7d117';

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

const layout = (title: string, body: string) => `<!doctype html>
<html lang="en"><body style="margin:0;background:#f4f5f8;font-family:Arial,Helvetica,sans-serif;color:${NAVY}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden">
<tr><td style="background:${NAVY};padding:24px 32px;color:#fff;font-size:18px;font-weight:bold">${site.name}</td></tr>
<tr><td style="height:4px;background:${YELLOW}"></td></tr>
<tr><td style="padding:32px;font-size:16px;line-height:1.6">
<h1 style="margin:0 0 16px;font-size:22px">${title}</h1>${body}</td></tr>
<tr><td style="padding:20px 32px;background:#f4f5f8;font-size:13px;color:#474e7a">
${site.contact.shortAddress} · ${site.contact.phones[0].display} · ${site.contact.email}</td></tr>
</table></td></tr></table></body></html>`;

const rows = (pairs: [string, string | undefined][]) =>
  `<table role="presentation" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:15px">${pairs
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="color:#474e7a;padding-right:16px;vertical-align:top">${escape(k)}</td><td><strong>${escape(v!)}</strong></td></tr>`,
    )
    .join('')}</table>`;

const course = (a: Application) =>
  a.classApplied === 'XI'
    ? `Class XI, ${a.stream?.replace(/^./, (c) => c.toUpperCase())}`
    : `Class ${a.classApplied}`;

export function applicantConfirmation(a: Application, reference: string, session: string) {
  const subject = `Application received: ${reference}`;
  const html = layout(
    'We have received your application',
    `<p>Dear ${escape(a.fullName)},</p>
<p>Thank you for applying to ${site.name} for the ${escape(session)} session.</p>
${rows([
  ['Reference', reference],
  ['Course', course(a)],
  [
    'Subjects',
    a.classApplied === 'XI'
      ? ['English', a.mil, ...a.electives].filter(Boolean).join(', ')
      : undefined,
  ],
])}
<p style="margin-top:24px"><strong>Next step:</strong> visit the college office with self-attested photocopies of your documents and this reference number. Your seat is confirmed when the first fee instalment is paid.</p>
<p>Questions? Call ${site.contact.phones[0].display}.</p>`,
  );
  const text = `Dear ${a.fullName},

Thank you for applying to ${site.name} for the ${session} session.
Reference: ${reference}
Course: ${course(a)}

Next step: visit the college office with self-attested photocopies of your documents and this reference number. Your seat is confirmed when the first fee instalment is paid.

Questions? Call ${site.contact.phones[0].display}.`;
  return { subject, html, text };
}

export function applicationNotification(a: Application, reference: string, uploads: string[]) {
  const subject = `New application ${reference}: ${a.fullName} (${course(a)})`;
  const pairs: [string, string | undefined][] = [
    ['Reference', reference],
    ['Course', course(a)],
    ['Medium', a.medium],
    ['Subjects', ['English', a.mil, ...a.electives].filter(Boolean).join(', ')],
    ['Hostel', a.hostel],
    ['Student', a.fullName],
    ['Date of birth', a.dateOfBirth],
    ['Email', a.email],
    ['Student phone', a.studentPhone],
    ['Father', `${a.fatherName}${a.fatherPhone ? `, ${a.fatherPhone}` : ''}`],
    ['Mother', `${a.motherName}${a.motherPhone ? `, ${a.motherPhone}` : ''}`],
    [
      'Guardian',
      a.guardianName
        ? `${a.guardianName}${a.guardianPhone ? `, ${a.guardianPhone}` : ''}`
        : undefined,
    ],
    ['Address', `${a.village}, ${a.postOffice}, ${a.district}, ${a.state} ${a.pin}`],
    ['School', `${a.schoolName}, ${a.schoolAddress}`],
    ['Board', a.board === 'other' ? a.boardOther : a.board.toUpperCase()],
    [
      'HSLC',
      `${a.passingYear}, roll ${a.rollCode}-${a.rollNumber}, ${a.totalMarks} marks, ${a.percentage}%, ${a.division} division`,
    ],
    ['Uploads', uploads.length ? uploads.join(', ') : 'None'],
  ];
  const html = layout('New admission application', rows(pairs));
  const text = pairs
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  return { subject, html, text };
}

export function contactNotification(m: ContactMessage) {
  const name = [m.firstName, m.lastName].filter(Boolean).join(' ');
  const subject = `Website enquiry from ${name}`;
  const html = layout(
    'New message from the website',
    `${rows([
      ['Name', name],
      ['Email', m.email],
      ['Phone', m.phone],
    ])}<p style="white-space:pre-wrap;margin-top:16px">${escape(m.message)}</p>`,
  );
  const text = `Name: ${name}\nEmail: ${m.email}\nPhone: ${m.phone ?? '-'}\n\n${m.message}`;
  return { subject, html, text };
}

export function contactAcknowledgement(m: ContactMessage) {
  const subject = `We received your message: ${site.name}`;
  const html = layout(
    'Thanks for getting in touch',
    `<p>Dear ${escape(m.firstName)},</p><p>We have received your message and will reply within two working days. For anything urgent, call ${site.contact.phones[0].display}.</p>`,
  );
  const text = `Dear ${m.firstName},\n\nWe have received your message and will reply within two working days. For anything urgent, call ${site.contact.phones[0].display}.`;
  return { subject, html, text };
}
