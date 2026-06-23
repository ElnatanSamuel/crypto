import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/profile
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const profile = await db.getProfile(req.userId!);
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/profile
router.patch('/', async (req: AuthRequest, res: Response) => {
  try {
    const { full_name, phone, location, currency, network, pin_hash, two_factor_enabled } = req.body;
    const updates: Record<string, any> = {};
    if (full_name !== undefined) updates.full_name = full_name;
    if (phone !== undefined) updates.phone = phone;
    if (location !== undefined) updates.location = location;
    if (currency !== undefined) updates.currency = currency;
    if (network !== undefined) updates.network = network;
    if (pin_hash !== undefined) updates.pin_hash = pin_hash;
    if (two_factor_enabled !== undefined) updates.two_factor_enabled = two_factor_enabled;

    const profile = await db.updateProfile(req.userId!, updates);
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
