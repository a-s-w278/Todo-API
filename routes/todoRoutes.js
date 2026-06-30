import express from 'express';
import
{
    createTodo,
    getTodos,
    getTodo,
    updateTodo,
    deleteTodo
} from '../controllers/todoController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router=express.Router();

router.post('/',authMiddleware,createTodo);
router.get('/',authMiddleware,getTodos);
router.get('/:id',authMiddleware,getTodo);
router.put('/:id',authMiddleware,updateTodo);
router.delete('/:id',authMiddleware,deleteTodo);

export default router;
