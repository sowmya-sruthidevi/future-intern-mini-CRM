const nodemailer = require('nodemailer');

let transporter;
function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST) {
    console.warn('[email] SMTP not configured — emails will be logged only');
    return null;
  }
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  return transporter;
}

exports.sendAdminNewLead = async function (lead) {
  const t = getTransporter();
  const subject = `New lead: ${lead.name} (${lead.source})`;
  const html = `
    <h2>New lead received</h2>
    <p><b>Name:</b> ${lead.name}</p>
    <p><b>Email:</b> ${lead.email}</p>
    <p><b>Phone:</b> ${lead.phone || '-'}</p>
    <p><b>Company:</b> ${lead.company || '-'}</p>
    <p><b>Source:</b> ${lead.source}</p>
    <p><b>Message:</b><br/>${(lead.message || '').replace(/</g, '&lt;')}</p>
  `;
  if (!t) { console.log('[email:would-send]', subject); return; }
  await t.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject, html
  });
};
