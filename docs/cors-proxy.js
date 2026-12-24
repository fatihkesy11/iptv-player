// Cloudflare Worker: tarayıcının sağlayıcı API'lerine erişebilmesi için aracı sunucu.
// Kurulum: Cloudflare > Workers & Pages > Create > Hello World şablonunu seçin,
// kodu bu dosyayla değiştirip "Deploy" edin. Çıkan adresi uygulamadaki
// "Aracı sunucu" alanına yazın.
const ALLOWED_ORIGIN = 'https://fatihkesy11.github.io';

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors });

    const target = new URL(request.url).searchParams.get('url');
    if (!target || !/^https?:\/\//i.test(target)) {
      return new Response('Geçersiz adres', { status: 400, headers: cors });
    }
    const upstream = await fetch(target, { headers: { 'User-Agent': 'VLC/3.0.18 LibVLC/3.0.18' } });
    const headers = new Headers(cors);
    headers.set('Content-Type', upstream.headers.get('Content-Type') || 'application/octet-stream');
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
