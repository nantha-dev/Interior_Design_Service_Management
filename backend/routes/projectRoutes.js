import express from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  updateProjectStatus,
  deleteProject,
} from '../controllers/projectController.js';
import { protect, admin } from '../middleware/auth.js';
const router = express.Router();
router.route('/').get(protect, admin, getProjects).post(protect, admin, createProject);
router
  .route('/:id')
  .get(protect, admin, getProjectById)
  .put(protect, admin, updateProject)
  .delete(protect, admin, deleteProject);
router.route('/:id/status').put(protect, admin, updateProjectStatus);
export default router;
