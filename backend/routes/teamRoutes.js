
// teamRoutes.js
import express from 'express';
import {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../controllers/teamController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.route('/').get(protect, admin, getTeamMembers).post(protect, admin, createTeamMember);
router
  .route('/:id')
  .put(protect, admin, updateTeamMember)
  .delete(protect, admin, deleteTeamMember);
export default router;