import { readFileSync } from 'fs';
import { join } from 'path';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  try {
    const data = readFileSync(join(process.cwd(), 'data', 'overview.json'), 'utf-8');
    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).json({ error: 'Data not available' });
  }
}
