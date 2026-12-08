// Cloudflare Pages Function: GET /api/kick/:slug
// Looks up a Kick channel's chatroom ID so the browser can join its public chat.
// Kick's website blocks browsers from calling this directly, so the site asks here instead.
const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', ...extra },
  });

export async function onRequestGet({ params }) {
  const slug = String(params.slug || '').toLowerCase();
  if (!/^[a-z0-9_-]{2,30}$/.test(slug)) return json({ error: 'bad_name' }, 400);
  try {
    const r = await fetch(`https://kick.com/api/v2/channels/${slug}`, {
      headers: {
        accept: 'application/json',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      },
      cf: { cacheTtl: 3600, cacheEverything: true },
    });
    if (r.status === 404) return json({ error: 'not_found' }, 404);
    if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
    const j = await r.json();
    const id = j && j.chatroom && j.chatroom.id;
    if (!id) return json({ error: 'no_chatroom' }, 404);
    return json(
      { chatroom_id: id, slug: j.slug || slug, username: (j.user && j.user.username) || slug, live: !!j.livestream },
      200,
      { 'cache-control': 'public, max-age=3600' },
    );
  } catch (e) {
    return json({ error: 'lookup_failed' }, 502);
  }
}
