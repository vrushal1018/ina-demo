/* Christmas greeting email template for Ina TechFM. */

export const XMAS_EMAIL_SETTINGS = {
  SITE: "https://www.inatechfm.com",
  BRAND: "Ina TechFM",
  CTA_TEXT: "Visit Ina TechFM",
};

const FREE_PROVIDERS = new Set([
  "gmail",
  "googlemail",
  "yahoo",
  "ymail",
  "outlook",
  "hotmail",
  "live",
  "msn",
  "icloud",
  "me",
  "rediffmail",
  "rediff",
  "proton",
  "protonmail",
  "aol",
  "zoho",
  "gmx",
  "mail",
]);

const SECOND_LEVEL_DOMAINS = new Set(["co", "com", "org", "net", "gov", "ac", "edu", "nic"]);

const GENERIC_LOCALS = new Set([
  "info",
  "admin",
  "hello",
  "contact",
  "support",
  "sales",
  "hr",
  "office",
  "team",
  "mail",
  "noreply",
  "accounts",
  "enquiry",
  "careers",
]);

function cap(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

function esc(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[c] || c;
  });
}

export interface RecipientIdentity {
  name: string;
  company: string;
}

/** Derives a friendly recipient name and company name from an email address. */
export function personalise(email: string): RecipientIdentity {
  const parts = String(email).toLowerCase().split("@");
  const local = parts[0] || "";
  const labels = (parts[1] || "").split(".");
  const n = labels.length;

  let sld = "";
  if (n >= 2) {
    sld = n > 2 && SECOND_LEVEL_DOMAINS.has(labels[n - 2]) ? labels[n - 3] : labels[n - 2];
  }

  const company =
    sld && sld.length > 1 && !FREE_PROVIDERS.has(sld)
      ? sld.length <= 3
        ? sld.toUpperCase()
        : sld.replace(/-/g, " ").split(" ").map(cap).join(" ")
      : "";

  const first = local.split(/[^a-z]+/).filter((x) => x.length > 1)[0];
  const name =
    first && !GENERIC_LOCALS.has(first)
      ? cap(first)
      : company
      ? `Team ${company}`
      : "Friend";

  return { name, company };
}

export function buildXmasEmail(who: RecipientIdentity): {
  subject: string;
  html: string;
  text: string;
} {
  const S = XMAS_EMAIL_SETTINGS;
  const name = esc(who.name);
  const co = esc(who.company || "");
  const isTeam = /^Team /.test(who.name);

  const wish =
    "Wishing you" +
    (co && !isTeam ? ` and everyone at <b>${co}</b>` : "") +
    " a joyful Christmas filled with warmth, laughter, peace, and cherished moments with the people who matter most.";
  const wishText = wish.replace(/<[^>]+>/g, "");

  const wish2 =
    "May the coming New Year bring good health, new milestones, and lasting prosperity to your teams, partners, and families.";

  const body3 = `At ${S.BRAND}, our 3,000+ professionals across 55+ cities work 24&times;7 so that your buildings, systems, and people keep running smoothly—today, through the festive season, and all year ahead.`;

  const festiveNote =
    '<tr><td style="padding:4px 32px 10px"><table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f9fd;border-left:4px solid #1A95D1;border-radius:10px"><tr><td style="padding:14px 18px;font:14px/1.6 Arial,sans-serif;color:#12304a"><i>&ldquo;Here&rsquo;s to brighter spaces, seamless operations, and a wonderful New Year together.&rdquo;</i></td></tr></table></td></tr>';

  const html =
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>Merry Christmas from ' +
    S.BRAND +
    "</title></head>" +
    '<body style="margin:0;padding:0;background:#e9f3fa"><table width="100%" cellpadding="0" cellspacing="0" bgcolor="#e9f3fa"><tr><td align="center" style="padding:24px 10px">' +
    '<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden">' +
    '<tr><td align="center" bgcolor="#b3122b" style="background:#b3122b;padding:30px 20px 22px;color:#fff"><div style="font:14px Arial,sans-serif;letter-spacing:8px;opacity:.85">&#10052; &#10022; &#10052; &#10022; &#10052;</div><div style="font:bold 40px/1.2 Georgia,serif;margin:10px 0 4px">Merry Christmas</div><div style="font:15px Arial,sans-serif;opacity:.92">&#127876; Season&rsquo;s greetings from ' +
    S.BRAND +
    " &#127876;</div></td></tr>" +
    '<tr><td height="6" bgcolor="#1f7a4d" style="background:#1f7a4d;font-size:0;line-height:0">&nbsp;</td></tr>' +
    '<tr><td style="padding:30px 32px 10px;font:16px/1.65 Arial,sans-serif;color:#12304a"><p style="margin:0 0 14px;font-size:20px;font-weight:bold;color:#b3122b">Dear ' +
    name +
    ',</p><p style="margin:0 0 14px">' +
    wish +
    '</p><p style="margin:0 0 14px">' +
    wish2 +
    '</p><p style="margin:0 0 6px">' +
    body3 +
    "</p></td></tr>" +
    festiveNote +
    '<tr><td align="center" style="padding:18px 32px 8px"><a href="' +
    S.SITE +
    '" style="display:inline-block;background:#1A95D1;color:#ffffff;text-decoration:none;font:bold 15px Arial,sans-serif;padding:13px 30px;border-radius:26px">' +
    esc(S.CTA_TEXT) +
    "</a></td></tr>" +
    '<tr><td style="padding:18px 32px 30px;font:16px/1.6 Arial,sans-serif;color:#12304a">With warm wishes,<br><b>Team ' +
    S.BRAND +
    "</b></td></tr>" +
    '<tr><td align="center" bgcolor="#0b4f78" style="background:#0b4f78;padding:18px 20px;font:12px/1.6 Arial,sans-serif;color:#cfe6f5"><b>' +
    S.BRAND +
    '</b> &middot; Integrated Facility Management<br><a href="' +
    S.SITE +
    '" style="color:#cfe6f5">' +
    S.SITE.replace("https://", "") +
    '</a><br><span style="opacity:.8">You received this one-time greeting because you requested it on our website. You have not been added to any mailing list.</span></td></tr>' +
    "</table></td></tr></table></body></html>";

  const text =
    `Dear ${who.name},\n\n` +
    `${wishText}\n\n` +
    `${wish2}\n\n` +
    `At ${S.BRAND}, our 3,000+ professionals across 55+ cities work 24x7 so that your buildings, systems, and people keep running smoothly—today, through the festive season, and all year ahead.\n\n` +
    `"Here's to brighter spaces, seamless operations, and a wonderful New Year together."\n\n` +
    `${S.CTA_TEXT}: ${S.SITE}\n\n` +
    `With warm wishes,\nTeam ${S.BRAND}\n\n` +
    `You received this one-time greeting because you requested it on our website.`;

  return {
    subject: `\uD83C\uDF84 Merry Christmas, ${who.name}! From ${S.BRAND}`,
    html,
    text,
  };
}
