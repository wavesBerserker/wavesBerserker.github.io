// 共享留言板接口（Vercel Serverless Function）
// 存储：Upstash Redis（免费层），通过 REST 访问。
// 需要在 Vercel 环境变量里配置：
//   KV_REST_API_URL   例：https://xxx.upstash.io
//   KV_REST_API_TOKEN 例：xxxxxxxx
const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;
const KEY = 'messages';

async function kv(command, args) {
  if (!KV_URL || !KV_TOKEN) throw new Error('数据库未配置');
  const url = `${KV_URL.replace(/\/$/, '')}/${command}/${args.join('/')}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${KV_TOKEN}` }
  });
  if (!res.ok) throw new Error('数据库请求失败');
  return res.json();
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  try {
    if (req.method === 'GET') {
      const out = await kv('lrange', [KEY, '0', '99']);
      const list = (out.result || [])
        .map((raw) => {
          try { return JSON.parse(decodeURIComponent(raw)); } catch (e) { return null; }
        })
        .filter(Boolean)
        .reverse();
      return res.status(200).json({ ok: true, list });
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body || '{}'); } catch (e) { body = {}; }
      }
      const text = String((body && body.text) || '').trim().slice(0, 200);
      if (!text) return res.status(400).json({ ok: false, error: '内容为空' });

      const msg = { id: Date.now(), text, time: new Date().toISOString() };
      await kv('rpush', [KEY, encodeURIComponent(JSON.stringify(msg))]);
      return res.status(200).json({ ok: true, msg });
    }

    return res.status(405).json({ ok: false, error: '方法不允许' });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String((e && e.message) || e) });
  }
};
