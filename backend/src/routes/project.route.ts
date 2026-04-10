import express from 'express';
import {
  createProject,
  getAllProjects,
  getProjectById,
  getProjectByUser,
  updateProject,
  deleteProject
} from '../controllers/project.controller';
import { protect } from '../middlewares/auth.middleware';

const router = express.Router();

// Yêu cầu xác thực (đăng nhập) cho tất cả các API liên quan đến dự án
router.use(protect);

router.post('/', createProject);
router.get('/', getAllProjects);
router.get('/user', getProjectByUser);
router.get('/:id', getProjectById);
router.put('/:id', updateProject);
router.patch('/:id', updateProject); // Hỗ trợ cả 2 phương thức update
router.delete('/:id', deleteProject);

export default router;
