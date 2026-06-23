import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../services/supabase';

export interface AuthRequest extends Request {
  userId?: string;
  user?: any;
  headers: any;
  query: any;
  params: any;
  body: any;
}

export async function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid authorization header' });
  }

  const token = authHeader.split(' ')[1];
  const user = await verifyToken(token);

  if (!user) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.userId = user.id;
  req.user = user;
  next();
}
