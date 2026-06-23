import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/alerts
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const alerts = await db.getAlerts(req.userId!);
    res.json(alerts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/alerts
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { coin_id, symbol, target_price, direction } = req.body;
    if (!coin_id || !symbol || !target_price || !direction) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (!['above', 'below'].includes(direction)) {
      return res.status(400).json({ error: 'Direction must be above or below' });
    }
    const alert = await db.createAlert(req.userId!, { coin_id, symbol, target_price, direction });
    res.json(alert);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/alerts/:alertId
router.delete('/:alertId', async (req: AuthRequest, res: Response) => {
  try {
    await db.deleteAlert(req.userId!, req.params.alertId);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
