export default function handler(req, res) {
  try {
    const now = new Date();
    const utc = now.toISOString();
    const adelaide = new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Adelaide',
      dateStyle: 'full',
      timeStyle: 'long'
    }).format(now);
    res.status(200).json({ utc, adelaide });
  } catch (e) {
    res.status(200).json({ utc: new Date().toISOString() });
  }
}
