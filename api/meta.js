export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { adAccountId, token, datePreset } = req.query;
  if (!adAccountId || !token) {
    return res.status(400).json({ error: 'Missing adAccountId or token' });
  }

  const fields = 'campaign_name,spend,impressions,clicks,ctr,cpc,cpm,reach';
  const preset = datePreset || 'last_7_days';
  const url = `https://graph.facebook.com/v19.0/${adAccountId}/insights`
    + `?fields=${fields}&date_preset=${preset}&level=campaign&access_token=${token}`;

  const metaRes = await fetch(url);
  const data = await metaRes.json();
  return res.status(200).json(data);
}
