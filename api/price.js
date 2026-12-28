export default async function handler(req, res) {
  const s = String(req.query.s || '');
  if (!/^[A-Z0-9.=-]{1,15}$/.test(s)) return res.status(400).json({ error: 'bad symbol' });
  try {
    const r = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(s), { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const m = (await r.json()).chart.result[0].meta;
    res.setHeader('Cache-Control', 's-maxage=300');
    res.json({ price: m.regularMarketPrice, currency: m.currency });
  } catch (e) {
    res.status(502).json({ error: 'no price' });
  }
}
