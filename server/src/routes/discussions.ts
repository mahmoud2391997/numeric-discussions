
import { Router } from 'express';
import { createDiscussion, getDiscussions, joinDiscussion } from '../controllers/discussionController';
import { auth } from '../middleware/auth';

const router = Router();

router.post('/', auth, createDiscussion);
router.get('/', getDiscussions);
router.post('/join', auth, joinDiscussion);

export default router;
