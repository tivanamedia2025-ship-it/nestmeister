import { buildIcs } from "../../lib/ics.js";
export const GET = ({ site }) => new Response(buildIcs("en", site), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
