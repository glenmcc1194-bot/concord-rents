import { getCategories, saveCategories } from '../lib/store.js';
import { isAuthed } from '../lib/auth.js';

export default async function handler(req, res) {
  // Public read — the site renders its categories from this.
  if (req.method === 'GET') {
    try {
      const categories = await getCategories();
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      return res.status(200).json({ categories });
    } catch (e) {
      return res.status(500).json({ error: String(e.message || e), categories: [] });
    }
  }

  // Admin write.
  if (!isAuthed(req)) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'POST' || req.method === 'PUT') {
    const b = req.body || {};
    const list = Array.isArray(b.categories) ? b.categories : null;
    if (!list) return res.status(400).json({ error: 'Send { categories: [...] }.' });
    try {
      const categories = await saveCategories(list);
      return res.status(200).json({ ok: true, categories });
    } catch (e) {
      return res.status(500).json({ error: String(e.message || e) });
    }
  }

  res.setHeader('Allow', 'GET, POST, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
