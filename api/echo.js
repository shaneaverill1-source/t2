export default async function handler(req, res) {
  const { method, query } = req;
  let body = {};
  if (method !== 'GET' && req.body) {
    body = req.body;
  }
  res.status(200).json({ method, query, body });
}
