import express from 'express';
import { MessageController } from './message.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/', MessageController.createMessage);           // public
router.get('/', MessageController.getAllMessages);            // public for now until auth flow is confirmed
router.patch('/:id/read', MessageController.markAsRead);
router.delete('/:id', MessageController.deleteMessage);

export default router;
