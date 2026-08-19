// reportRoutes.js
import express from 'express';
import {
  getProjectStatusReport,
  getCustomerReport,
  getTeamPerformanceReport,
  getProjectStats,
} from '../controllers/reportController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.get('/project-status', protect, admin, getProjectStatusReport);
router.get('/customers', protect, admin, getCustomerReport);
router.get('/team-performance', protect, admin, getTeamPerformanceReport);
router.get('/project-stats', protect, admin, getProjectStats);
export default router;