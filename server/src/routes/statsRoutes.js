import express from 'express';
import { getSalesStats, getDashboardSummary } from '../controllers/statsController.js';

const router = express.Router();

router.get('/sales', getSalesStats);
router.get('/summary', getDashboardSummary);

export default router;