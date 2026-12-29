// Free Cloudflare Worker: lets the Lumi web page call NVIDIA's API.
// Your API key is NOT stored here; the page sends it with each request.
const SITE = 'https://sahithreddy271-glitch.github.io';
export default {
  async fetch(req) {
    const cors = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
    if (req.headers.get('Origin') !== SITE) return new Response('Not allowed', { status: 403 });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || new URL(req.url).pathname !== '/v1/chat/completions') return new Response('Not found', { status: 404, headers: cors });
    const r = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST', headers: { Authorization: req.headers.get('Authorization') || '', 'Content-Type': 'application/json' }, body: req.body });
    return new Response(r.body, { status: r.status, headers: { ...cors, 'Content-Type': r.headers.get('Content-Type') || 'application/json' } });
  }
};
