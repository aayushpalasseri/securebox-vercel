// api/status/[token].js
export default async function handler(req, res) {
  const { token } = req.query;

  globalThis.securebox = globalThis.securebox || {};
  const t = globalThis.securebox[token];
  if (!t) return res.status(404).json({ error: 'not found' });

  return res.status(200).json({ token, status: t.status, createdAt: t.createdAt });
}

