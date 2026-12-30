// The Afintrix email layout. Every email goes through designEmail() just before it is sent.
const FRAME =
  '<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">[[PREHEADER]]</div><div style="background-color:#EDF0FC;padding:24px 0;"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;margin:0 auto;background-color:#FFFFFF;"><tr><td style="padding:0;line-height:0;font-size:0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="25%" height="6" bgcolor="#D5AA55" style="height:6px;background-color:#D5AA55;font-size:0;line-height:0;">&nbsp;</td><td width="75%" height="6" bgcolor="#1E39D6" style="height:6px;background-color:#1E39D6;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr><tr><td style="padding:32px 48px 8px 48px;"><a href="https://afintrix.com" target="_blank" style="text-decoration:none;border:0;"><img src="https://academy.afintrix.com/files/afintrix-logo-signature.png" width="200" height="137" alt="Afintrix Advisory Analytics" style="display:block;width:200px;height:137px;border:0;"></a></td></tr><tr><td style="padding:16px 48px 8px 48px;font-family:Poppins,Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#1B1E2B;"><p style="margin:0 0 10px 0;font-family:Poppins,Arial,Helvetica,sans-serif;font-size:12px;line-height:16px;letter-spacing:2px;font-weight:700;color:#1E39D6;">[[EYEBROW]]</p><h1 style="margin:0;font-family:Montserrat,Arial,Helvetica,sans-serif;font-size:30px;line-height:38px;font-weight:700;color:#1E39D6;">[[HEADING]]</h1><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0 22px 0;"><tr><td width="64" height="4" bgcolor="#D5AA55" style="width:64px;height:4px;background-color:#D5AA55;font-size:0;line-height:0;">&nbsp;</td><td valign="middle" style="font-size:0;line-height:0;"><div style="height:2px;background-color:#C8D1F5;font-size:0;line-height:0;">&nbsp;</div></td></tr></table>[[BODY]]<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 8px 0;"><tr><td width="6" valign="top" bgcolor="#1E39D6" style="width:6px;background-color:#1E39D6;font-size:0;line-height:0;"><table role="presentation" width="6" cellpadding="0" cellspacing="0" border="0"><tr><td width="6" height="44" bgcolor="#D5AA55" style="width:6px;height:44px;background-color:#D5AA55;font-size:0;line-height:0;">&nbsp;</td></tr></table></td><td style="padding:0 0 0 20px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="150" valign="middle" style="width:150px;padding:8px 0;"><a href="https://afintrix.com" target="_blank" style="text-decoration:none;border:0;"><img src="https://academy.afintrix.com/files/afintrix-logo-signature.png" width="140" height="96" alt="Afintrix Advisory Analytics" style="display:block;width:140px;height:96px;border:0;"></a></td><td valign="middle" style="padding:8px 0;"><div style="margin:0;font-family:Montserrat,Arial,Helvetica,sans-serif;font-size:22px;line-height:28px;font-weight:700;color:#1E39D6;">Afintrix Advisory Analytics</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:10px 0;"><tr><td width="40" height="4" bgcolor="#D5AA55" style="width:40px;height:4px;background-color:#D5AA55;font-size:0;line-height:0;">&nbsp;</td><td valign="middle" style="font-size:0;line-height:0;"><div style="height:1px;background-color:#C8D1F5;font-size:0;line-height:0;">&nbsp;</div></td></tr></table><div style="margin:0 0 8px 0;font-family:Poppins,Arial,Helvetica,sans-serif;font-size:12px;line-height:17px;color:#1B1E2B;">Financial Oversight, Governance, and Business Advisory Support</div><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="top" style="padding:0 16px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="top" style="padding:0 8px 0 0;"><img src="https://academy.afintrix.com/files/icon-phone.png" width="22" height="22" alt="Phone" style="display:block;width:22px;height:22px;border:0;"></td><td valign="top" style="font-family:Poppins,Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;"><a href="tel:+18777892636" style="color:#1B1E2B;text-decoration:none;">877-789-2636</a></td></tr></table></td><td valign="top" style="padding:0 16px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="top" style="padding:0 8px 0 0;"><img src="https://academy.afintrix.com/files/icon-email.png" width="22" height="22" alt="Email" style="display:block;width:22px;height:22px;border:0;"></td><td valign="top" style="font-family:Poppins,Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;"><a href="mailto:[[CONTACT]]" style="color:#1B1E2B;text-decoration:none;">[[CONTACT]]</a></td></tr></table></td></tr><tr><td valign="top" style="padding:0 16px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="top" style="padding:0 8px 0 0;"><img src="https://academy.afintrix.com/files/icon-web.png" width="22" height="22" alt="Website" style="display:block;width:22px;height:22px;border:0;"></td><td valign="top" style="font-family:Poppins,Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;"><a href="https://afintrix.com" target="_blank" style="color:#1B1E2B;text-decoration:none;">afintrix.com</a></td></tr></table></td><td valign="top" style="padding:0 16px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="top" style="padding:0 8px 0 0;"><img src="https://academy.afintrix.com/files/icon-address.png" width="22" height="22" alt="Address" style="display:block;width:22px;height:22px;border:0;"></td><td valign="top" style="font-family:Poppins,Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;"><a href="https://maps.google.com/?q=11175+Cicero+Drive+Building+200+Suite+100+Alpharetta+GA+30022" target="_blank" style="color:#1B1E2B;text-decoration:none;">11175 Cicero Drive<br>Building 200, Suite 100<br>Alpharetta, GA 30022</a></td></tr></table></td></tr></table></td></tr></table></td></tr></table></td></tr><tr><td style="padding:24px 48px 32px 48px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid #C8D1F5;"><tr><td style="padding:16px 0 0 0;font-family:Poppins,Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#555A6E;">Official Afintrix email addresses end in @afintrix.com. Afintrix never requests funds by wire transfer, gift card, or cryptocurrency outside its designated payment channels.<br><br>For informational purposes only. Consult Afintrix for advice specific to your entity and circumstances.<br><br>This email was sent by Afintrix Advisory Analytics.<br><br>&copy; Afintrix Advisory Analytics LLC. All rights reserved.</td></tr></table></td></tr></table></div>';

const TEXT =
  'font-family:Poppins,Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#1B1E2B;';
const SUBHEADING =
  'margin:24px 0 12px 0;font-family:Montserrat,Arial,Helvetica,sans-serif;font-size:20px;line-height:26px;font-weight:700;color:#1E39D6;';
const STYLES: Record<string, string> = {
  a: 'color:#1E39D6;text-decoration:underline;word-break:break-word;',
  p: `margin:0 0 16px 0;${TEXT}`,
  ul: `margin:0 0 16px 0;padding:0 0 0 24px;${TEXT}`,
  ol: `margin:0 0 16px 0;padding:0 0 0 24px;${TEXT}`,
  h1: SUBHEADING,
  h2: SUBHEADING,
  h3: SUBHEADING,
  h4: SUBHEADING,
};
const MOBILE =
  'a[href^="tel:"]{white-space:nowrap}@media only screen and (max-width:620px){table[width="600"]{width:100%!important}' +
  'td[style*=" 48px "]{padding-left:20px!important;padding-right:20px!important}' +
  'td[width="150"],td[width="150"]+td{display:block!important;width:auto!important}' +
  'a[href*="maps.google"]{white-space:nowrap}h1{font-size:24px!important;line-height:32px!important}}';

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const emailButton = (label: string, href: string) =>
  `<table role='presentation' cellpadding='0' cellspacing='0' border='0' style='margin:12px 0 24px 0;'><tr><td bgcolor='#1E39D6' style='background-color:#1E39D6;border-radius:4px;'><a href='${href}' target='_blank' style='display:inline-block;padding:14px 28px;font-family:Montserrat,Arial,Helvetica,sans-serif;font-size:15px;line-height:18px;font-weight:700;color:#FFFFFF;text-decoration:none;'>${label}</a></td></tr></table>`;

// Addresses written as plain text become links.
const linked = (html: string) =>
  html
    .split(/(<a\b[\s\S]*?<\/a>)/i)
    .map((part, index) =>
      index % 2
        ? part
        : part.replace(
            /(^|[\s>(])(https?:\/\/[^\s<"']+?)(?=[.,)]*(?:[\s<]|$))/g,
            '$1<a href="$2">$2</a>'
          )
    )
    .join('');

const styled = (html: string) =>
  linked(html)
    // A link that is alone in its paragraph becomes a button.
    .replace(
      /<p[^>]*>\s*<a\b[^>]*?href=(["'])(.*?)\1[^>]*>((?:(?!<\/a>).)*)<\/a>\s*<\/p>/gi,
      (match: string, quote: string, href: string, label: string) => {
        const text = label.replace(/<[^>]+>/g, '').trim();
        return !text || /^https?:/i.test(text) || /<img/i.test(label) ? match : emailButton(text, href.replace(/'/g, '&#39;'));
      }
    )
    .replace(
      /<(a|p|ul|ol|h[1-4])\b((?:(?!\bstyle\s*=)[^>])*)>/gi,
      (match: string, tag: string, rest: string) => `<${tag}${rest} style="${STYLES[tag.toLowerCase()]}">`
    );

const EMOJI = new RegExp('\\s*(?:\\p{Extended_Pictographic}(?!\\p{Emoji_Modifier})[\\u200d\\ufe0f]*)+', 'gu');
const noEmoji = (text: string) => text.replace(EMOJI, (match) => (/[\u00a9\u00ae\u2122]/.test(match) ? match : ''));

const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);
// Title case for a heading. Names, times, addresses and codes keep their own spelling.
const headingCase = (text: string) =>
  text
    .split(' ')
    .map((word, index) =>
      !/^[a-z][a-z'’-]*[:,.!?]?$/.test(word) || (index > 0 && SMALL.has(word)) ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ');

// Texts written for the page keep no layout of their own. What must stay as written is marked data-keep.
const plain = (html: string) =>
  html.replace(/<(p|div|span|a|ul|ol|li)\b([^>]*)>/gi, (match: string, tag: string, rest: string) =>
    / data-keep/.test(rest)
      ? match
      : `<${tag}${rest
          .replace(/ class="[^"]*"/gi, '')
          .replace(/ style="([^"]*)"/gi, (_all: string, css: string) =>
            css.includes('line-through') ? ' style="text-decoration:line-through"' : ''
          )}>`
  );

// The body may hold one <h1>, which replaces the subject as the heading.
export function designEmail(html: string, subject: string, account = false) {
  let heading = '';
  const fromApp = html.includes('data-afintrix=');
  let body = html
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<head\b[\s\S]*?<\/head>/gi, '')
    .replace(/<\/?(?:html|body)\b[^>]*>/gi, '')
    .replace(/<h1>([\s\S]*?)<\/h1>/i, (_match: string, text: string) => {
      heading = text;
      return '';
    })
    .trim();
  if (fromApp) body = plain(body);
  heading = headingCase(noEmoji(heading || escapeHtml(subject)).trim().replace(/(\w)\.$/, '$1'));
  const values: Record<string, string> = {
    PREHEADER: heading,
    EYEBROW: 'APPOINTMENT SCHEDULING AND BOOKING MANAGEMENT',
    HEADING: heading,
    BODY: `<div style="${TEXT}">${styled(noEmoji(body)).replace(/ data-keep="[^"]*"/g, '')}</div>`,
    CONTACT: account ? 'support@afintrix.com' : 'info@afintrix.com',
  };
  const content = FRAME.replace(/\[\[(\w+)\]\]/g, (_match, key) => values[key]);
  return `<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${heading}</title><style>${MOBILE}</style></head><body style="margin:0;padding:0;background-color:#EDF0FC;">${content}</body></html>`;
}

// The plain text part, for mail programs that do not show HTML.
export function emailText(html: string) {
  return html
    .replace(/<head\b[\s\S]*?<\/head>/gi, '')
    .replace(/<div style="display:none[\s\S]*?<\/div>/i, '')
    .replace(/<br\b[^>]*>/gi, '\n')
    .replace(/<a\b[^>]*?href=(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi, (match: string, quote: string, href: string, label: string) => {
      const text = label.replace(/<[^>]+>/g, '').trim();
      const plain = text === href || `https://${text}` === href || /^(?:mailto:|tel:|https:\/\/maps\.google)/.test(href);
      return plain ? text : text ? `${text}: ${href}` : '';
    })
    .replace(/<li\b[^>]*>/gi, '- ')
    .replace(/<\/td>\s*<td\b[^>]*>/gi, ' ')
    .replace(/<\/(?:tr|li)>/gi, '\n')
    .replace(/<\/(?:p|div|h[1-6]|table|ul|ol)>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&copy;/g, '©')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Messages about a person's own account name the support address.
const ACCOUNT = /VERIFY_EMAIL|PASSWORD_RESET/;

// Every message leaves in the Afintrix layout and under the one Afintrix sender name.
export function afintrixMessage(payload: Record<string, unknown>, name: string, sender: string) {
  if (typeof payload.html !== 'string' || !payload.html) return payload;
  const subject = noEmoji(typeof payload.subject === 'string' ? payload.subject : '').trim();
  const html = designEmail(payload.html, subject, ACCOUNT.test(name));
  const address = String(payload.from ?? '').match(/<([^<>]+)>\s*$/)?.[1] ?? payload.from;
  return { ...payload, subject, html, text: emailText(html), ...(address ? { from: `${sender} <${address}>` } : {}) };
}
