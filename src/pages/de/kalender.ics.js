import { buildIcs } from "../../lib/ics.js";
export const GET = ({ site }) => new Response(buildIcs("de", site), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
