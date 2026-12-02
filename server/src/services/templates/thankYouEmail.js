/**
 * Thank-you email sent to a visitor after they submit the enquiry form.
 *
 * Design: a private letter from an advisor rather than a marketing blast. One memorable
 * element (the category photo, mounted like a print in a brochure); everything else quiet.
 *
 * Built for email clients: table layout, inline styles, Manrope with Arial fallback.
 * Every image is an inline (cid) attachment from emailImages.generated.js, so nothing is
 * fetched from a URL: it renders even with remote images blocked or the website down.
 */
import { EMAIL_IMAGES } from './emailImages.generated.js';

const INK = '#111412';
const BODY = '#3B3F3A';
const MUTED = '#74776E';
const GOLD = '#A68C65';
const MAT = '#F6F4EF';
const RULE = '#E6E0D4';
const CANVAS = '#ECE7DD';
const FONT = "Manrope, 'Helvetica Neue', Helvetica, Arial, sans-serif";

const ADDRESS = '55-56, 3rd Floor, Sushma Infinium, Zirakpur, SAS Nagar, Punjab 140603';
const PHONE_DISPLAY = '+91 99885 29555';
const PHONE_TEL = '+919988529555';

// Enquiry category -> key in EMAIL_IMAGES
const CATEGORY_PHOTO = {
  'Residential Property': 'residential',
  'Commercial Property': 'commercial',
  'Industrial Property': 'industrial',
  'Land / Plots': 'land',
  'Hotels / Hospitality': 'hotels',
  Leasing: 'leasing',
  'Exchange Property': 'exchange',
  'Sick Property': 'sick'
};

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

/**
 * @param {object} p
 * @param {string} p.name        - visitor's name (already HTML-escaped)
 * @param {string} p.category    - raw enquiry category (enum value; escaped here)
 * @param {string} p.city        - their city (already HTML-escaped)
 * @param {string} p.siteUrl     - public site origin, e.g. https://sushitaventures.com
 * @param {string} p.contactEmail
 * @param {string} [p.reference] - short enquiry reference, e.g. SV-7F3A21
 * @param {Date|string} [p.receivedAt]
 * @returns {{ html: string, attachments: object[] }} pass attachments to nodemailer as-is
 */
export const buildThankYouEmail = ({ name, category, city, siteUrl, contactEmail, reference, receivedAt }) => {
  const photoKey = CATEGORY_PHOTO[category] || 'hotels';
  const firstName = name.split(' ')[0];
  const year = new Date().getFullYear();
  const safeCategory = String(category).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const interest = city ? `${safeCategory} in ${city}` : safeCategory;
  const meta = [`Received ${fmtDate(receivedAt || Date.now())}`, reference && `reference ${reference}`].filter(Boolean).join(', ');

  const step = (n, text, last) => `
    <tr>
      <td valign="top" width="28" style="padding:0 0 ${last ? 0 : 10}px;font-family:${FONT};font-size:14px;font-weight:700;color:${GOLD};line-height:22px;">${n}</td>
      <td valign="top" style="padding:0 0 ${last ? 0 : 10}px;font-family:${FONT};font-size:14px;color:${BODY};line-height:22px;">${text}</td>
    </tr>`;

  const html = `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Thank you for contacting Sushita Ventures</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  a { color: ${INK}; }
  .sv-btn a:hover { background: #2A2E2B !important; }
  @media only screen and (max-width: 620px) {
    .sv-container { width: 100% !important; border-radius: 0 !important; }
    .sv-pad { padding-left: 22px !important; padding-right: 22px !important; }
    .sv-h1 { font-size: 30px !important; line-height: 36px !important; }
    .sv-photo { width: 100% !important; height: auto !important; }
    .sv-stack { display: block !important; width: 100% !important; padding: 0 0 18px !important; border-left: 0 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${CANVAS};-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">We have your enquiry about ${interest}. An advisor will call you shortly.&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CANVAS};">
    <tr>
      <td align="center" style="padding:28px 12px;">
        <table role="presentation" class="sv-container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:4px;">

          <!-- Letterhead -->
          <tr>
            <td class="sv-pad" style="padding:30px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td valign="middle" width="40"><img src="cid:sv-logo" width="30" height="32" alt="" style="display:block;border:0;width:30px;height:auto;"></td>
                <td valign="middle" style="font-family:${FONT};font-size:14px;font-weight:700;letter-spacing:0.5px;color:${INK};">Sushita Ventures</td>
              </tr></table>
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td class="sv-pad" style="padding:34px 32px 0;">
              <h1 class="sv-h1" style="margin:0;font-family:${FONT};font-size:38px;line-height:44px;font-weight:800;letter-spacing:-1px;color:${INK};">Thank you, ${firstName}.</h1>
              <p style="margin:14px 0 0;font-family:${FONT};font-size:15px;line-height:24px;color:${BODY};max-width:470px;">
                We have your enquiry. One of our advisors will read it personally and call you to talk it through.
              </p>
            </td>
          </tr>

          <!-- The mounted photo -->
          <tr>
            <td class="sv-pad" style="padding:28px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${MAT};border:1px solid ${GOLD};">
                <tr><td style="padding:10px;">
                  <img class="sv-photo" src="cid:sv-photo" width="514" height="240" alt="" style="display:block;border:0;width:514px;height:240px;">
                </td></tr>
              </table>
            </td>
          </tr>

          <!-- Enquiry + next steps, side by side on desktop -->
          <tr>
            <td class="sv-pad" style="padding:26px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td class="sv-stack" valign="top" width="46%" style="padding-right:24px;">
                  <div style="font-family:${FONT};font-size:12px;font-weight:600;color:${MUTED};">Your enquiry</div>
                  <div style="font-family:${FONT};font-size:18px;line-height:24px;font-weight:700;color:${INK};padding-top:6px;">${interest}</div>
                  <div style="font-family:${FONT};font-size:12px;line-height:18px;color:${MUTED};padding-top:6px;">${meta}</div>
                </td>
                <td class="sv-stack" valign="top" style="border-left:1px solid ${RULE};padding-left:24px;">
                  <div style="font-family:${FONT};font-size:12px;font-weight:600;color:${MUTED};padding-bottom:8px;">What happens next</div>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    ${step(1, 'We review your requirement, location and budget.')}
                    ${step(2, 'An advisor calls you to understand your goals.')}
                    ${step(3, 'You receive verified options chosen for you.', true)}
                  </table>
                </td>
              </tr></table>
            </td>
          </tr>

          <!-- Action -->
          <tr>
            <td class="sv-pad" style="padding:30px 32px 0;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
                <td class="sv-btn" style="background:${INK};border-radius:3px;">
                  <a href="tel:${PHONE_TEL}" style="display:inline-block;padding:13px 22px;font-family:${FONT};font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:3px;">Call ${PHONE_DISPLAY}</a>
                </td>
                <td style="padding-left:18px;font-family:${FONT};font-size:14px;">
                  <a href="${siteUrl}" style="color:${INK};font-weight:600;text-decoration:underline;text-decoration-color:${GOLD};text-underline-offset:3px;">Visit our website</a>
                </td>
              </tr></table>
            </td>
          </tr>

          <!-- Sign-off -->
          <tr>
            <td class="sv-pad" style="padding:28px 32px 30px;font-family:${FONT};font-size:14px;line-height:22px;color:${BODY};">
              To add anything, reply to this email.<br><br>
              Warm regards,<br>
              <strong style="color:${INK};">Team Sushita Ventures</strong>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="sv-pad" style="padding:18px 32px 22px;border-top:1px solid ${RULE};font-family:${FONT};font-size:11px;line-height:18px;color:${MUTED};">
              Sushita Ventures Private Limited, ${ADDRESS}<br>
              <a href="mailto:${contactEmail}" style="color:${MUTED};">${contactEmail}</a>&nbsp;&nbsp;
              <a href="${siteUrl}" style="color:${MUTED};">${siteUrl.replace(/^https?:\/\//, '')}</a><br>
              You received this because you sent an enquiry through our website. &copy; ${year}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const inline = (cid, key, type, filename) => ({
    filename,
    content: Buffer.from(EMAIL_IMAGES[key], 'base64'),
    contentType: type,
    cid,
    contentDisposition: 'inline'
  });

  return {
    html,
    attachments: [
      inline('sv-logo', 'logo', 'image/png', 'sushita-ventures.png'),
      inline('sv-photo', photoKey, 'image/jpeg', `${photoKey}.jpg`)
    ]
  };
};
