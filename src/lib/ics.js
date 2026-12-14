import { TASKS, MONTH_NAMES, MONTHS, TEXT } from "./calendar.js";

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
// Fold lines at 74 octets as required by RFC 5545
const fold = (line) => {
  const bytes = Buffer.from(line, "utf8");
  if (bytes.length <= 74) return line;
  const out = []; let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch, "utf8") > (out.length ? 73 : 74)) { out.push(cur); cur = ""; }
    cur += ch;
  }
  out.push(cur);
  return out.join("\r\n ");
};

export function buildIcs(lang, site) {
  const t = TEXT[lang];
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Nestmeister//Home Calendar//" + lang.toUpperCase(),
    "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:Nestmeister – ${t.title}`,
    "X-WR-TIMEZONE:Europe/Berlin", "REFRESH-INTERVAL;VALUE=DURATION:P7D", "X-PUBLISHED-TTL:P7D",
  ];
  TASKS.forEach((tasks, m) => {
    const mm = String(m + 1).padStart(2, "0");
    const url = new URL(`/${lang}/${t.hub}/${MONTHS[lang][m]}/`, site).href;
    const desc = tasks.map((x) => `${x.icon} ${x[lang][0]}`).join("\n") + `\n\n${url}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:nestmeister-${lang}-${mm}@nestmeister.de`,
      "DTSTAMP:20261101T000000Z",
      `DTSTART;VALUE=DATE:2026${mm}01`,
      `DTEND;VALUE=DATE:2026${mm}02`,
      "RRULE:FREQ=YEARLY",
      `SUMMARY:${esc(`🏡 ${t.nowIn} ${MONTH_NAMES[lang][m]} – Nestmeister`)}`,
      `DESCRIPTION:${esc(desc)}`,
      `URL:${url}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
