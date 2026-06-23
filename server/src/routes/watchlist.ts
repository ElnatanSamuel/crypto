import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/watchlist
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const watchlist = await db.getWatchlist(req.userId!);
    res.json(watchlist);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/watchlist - add coin
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { coin_id, symbol, name } = req.body;
    if (!coin_id || !symbol || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const item = await db.addToWatchlist(req.userId!, { coin_id, symbol, name });
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/watchlist/:coinId - remove coin
router.delete('/:coinId', async (req: AuthRequest, res: Response) => {
  try {
    await db.removeFromWatchlist(req.userId!, req.params.coinId);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
