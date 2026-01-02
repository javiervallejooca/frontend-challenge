
import { Router } from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/user.controller.js';

const router = Router();

router.get('/', getUsers);
router.post('/', createUser);
router.put('/:currentUsername', updateUser);
router.delete('/:username', deleteUser);

export default router;
