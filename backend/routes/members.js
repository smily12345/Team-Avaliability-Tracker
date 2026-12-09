import { Router } from 'express';
import { listMembers,getMember,updateMember } from '../controllers/members.js';
const router=Router();
router.get('/',listMembers); router.get('/:id',getMember); router.patch('/:id',updateMember);
export default router;
