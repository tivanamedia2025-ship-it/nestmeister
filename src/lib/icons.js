// Line icons (lucide-static, ISC licence) instead of emoji in the interface.
// Data files may still carry an emoji as a short code; iconSvg() maps it to an icon.
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "node_modules/lucide-static/icons");
const EMOJI = {
  "☀️": "sun", "☀": "sun", "🌞": "sun-medium", "💧": "droplets", "💦": "droplet", "🌡️": "thermometer", "🌡": "thermometer",
  "🔌": "plug-zap", "🪵": "ruler", "🧮": "calculator", "🌱": "sprout", "📅": "calendar-days", "🪟": "app-window",
  "🧱": "brick-wall", "🔋": "battery-charging", "🏡": "house", "🏠": "house", "🔧": "wrench", "🔎": "search", "🔍": "search",
  "📟": "gauge", "📝": "notebook-pen", "🍅": "apple", "🍂": "leaf", "🪴": "flower-2", "🪚": "axe", "🧾": "receipt-text",
  "🧽": "spray-can", "🧺": "shirt", "🧹": "brush", "🧤": "hand", "🧊": "snowflake", "❄️": "snowflake", "❄": "snowflake",
  "🥬": "leafy-green", "🥕": "carrot", "🥒": "salad", "🛠️": "hammer", "🛠": "hammer", "🛁": "bath", "🚙": "car",
  "🚗": "car-front", "🔥": "flame", "🔗": "link", "📚": "book-open", "📖": "book-open", "📋": "clipboard-list",
  "💶": "euro", "💬": "message-circle-question", "🐦": "bird", "🎄": "trees", "🍓": "cherry", "🍎": "apple",
  "🍃": "leaf", "🌿": "leaf", "🌻": "flower-2", "🌧️": "cloud-rain", "🌧": "cloud-rain", "✂️": "scissors", "✂": "scissors",
  "⚡": "zap", "✓": "check",
};
const cache = {};
export function iconSvg(nameOrEmoji, cls = "ic") {
  const name = EMOJI[nameOrEmoji] || nameOrEmoji || "circle";
  if (!cache[name]) {
    let s = "";
    try { s = fs.readFileSync(path.join(DIR, `${name}.svg`), "utf8"); } catch { s = fs.readFileSync(path.join(DIR, "circle.svg"), "utf8"); }
    cache[name] = s.replace(/<!--[\s\S]*?-->/, "").replace(/\s+/g, " ").replace(/> </g, "><").trim()
      .replace(/ class="[^"]*"/, "").replace(/ width="24" height="24"/, "").replace(/stroke-width="2"/, 'stroke-width="1.8"');
  }
  return cache[name].replace("<svg ", `<svg class="${cls}" aria-hidden="true" focusable="false" `);
}
export const stripEmoji = (s) => String(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\u{FE0F}?\s*/gu, "").trim();
