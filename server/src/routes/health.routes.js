import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

router.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'yojanamitra-api',
    timestamp: new Date().toISOString(),
    database: DB_STATES[mongoose.connection.readyState] || 'unknown',
  });
});

export default router;
