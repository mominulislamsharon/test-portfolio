import express from 'express';
import multer from 'multer';
import { ProjectController } from './project.controller';
import auth from '../../middlewares/auth';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', ProjectController.getAllProjects);
router.get('/featured', ProjectController.getFeatured);
router.get('/:id', ProjectController.getProjectById);
// Temporarily allow authenticated and unauthenticated access for project operations during local testing.
router.post('/', upload.single('image'), ProjectController.createProject);
router.patch('/:id', upload.single('image'), ProjectController.updateProject);
router.delete('/:id', ProjectController.deleteProject);

export default router;
