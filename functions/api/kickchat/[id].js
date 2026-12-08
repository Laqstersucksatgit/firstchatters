// Cloudflare Pages Function: WebSocket relay for Kick chat at /api/kickchat/:chatroomId
// Kick's chat server (Centrifugo) rejects connections from other websites, so the browser
// connects here and this function joins Kick's public chat on its behalf, read-only.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const FALLBACK_WS = 'wss://realtime.us-east-1.platform.kick.com/connection/websocket';

async function post(url, body) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json', 'user-agent': UA },
    body: JSON.stringify(body),
  });
  return r.ok ? r.text() : '';
}

export async function onRequestGet({ request, params }) {
  if ((request.headers.get('upgrade') || '').toLowerCase() !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
  const id = String(params.id || '');
  if (!/^\d{1,12}$/.test(id)) return new Response('Bad chatroom id', { status: 400 });

  const clientId = crypto.randomUUID();
  let wsUrl = FALLBACK_WS, token = '';
  try {
    const t = await post('https://web.kick.com/api/v1/realtime/connection', {
      client: { id: clientId, type: 'web' },
      capabilities: { accepted_providers: [{ provider: 'centrifugo' }] },
    });
    const m = t.match(/wss:\/\/[^"\s]+/);
    if (m) wsUrl = m[0].replace(/\\\//g, '/');
  } catch (e) {}
  try {
    const a = JSON.parse((await post('https://web.kick.com/api/v1/realtime/auth/connection', { client_id: clientId })) || '{}');
    token = (a.data && a.data.token) || a.token || '';
  } catch (e) {}
  if (!token) return new Response('Kick chat token unavailable', { status: 502 });

  let up;
  try {
    const r = await fetch(wsUrl.replace(/^wss:/, 'https:'), { headers: { upgrade: 'websocket', 'user-agent': UA } });
    up = r.webSocket;
    if (!up) return new Response('Kick chat refused the connection', { status: 502 });
    up.accept();
  } catch (e) {
    return new Response('Kick chat unreachable', { status: 502 });
  }

  const [client, server] = Object.values(new WebSocketPair());
  server.accept();
  const close = () => { try { up.close(1000); } catch (e) {} try { server.close(1000); } catch (e) {} };

  up.addEventListener('message', (ev) => {
    for (const line of String(ev.data).split('\n')) {
      if (!line) continue;
      if (line === '{}') { up.send('{}'); continue; }
      let m;
      try { m = JSON.parse(line); } catch (e) { continue; }
      if (m.id === 1 && m.connect) up.send(JSON.stringify({ subscribe: { channel: `chatrooms.${id}.v2` }, id: 2 }));
      else if (m.id === 2 && m.subscribe) server.send('{"type":"ready"}');
      else if (m.id && m.error) server.send(JSON.stringify({ type: 'error', message: m.error.message || 'error' }));
      else if (m.push && m.push.pub && m.push.pub.data) {
        const d = m.push.pub.data;
        if (d.event === 'App\\Events\\ChatMessageEvent') server.send(typeof d.data === 'string' ? d.data : JSON.stringify(d.data));
      }
    }
  });
  up.addEventListener('close', close);
  up.addEventListener('error', close);
  server.addEventListener('close', close);
  server.addEventListener('error', close);
  up.send(JSON.stringify({ connect: { token, name: 'js' }, id: 1 }));

  return new Response(null, { status: 101, webSocket: client });
}
