import { Router } from 'express';
import { getBooks, addBooks, getBooksById, editBooksById, deleteBooksById } from '../controller/booksHandler.js';
import loginUser from '../controller/loginHandler.js';
import authLogin from '../middleware/authLogin.js';
import createUser from '../controller/registerHandler.js';
import { getUserBooks, addUserBooks } from '../controller/userBooksHandler.js';

const router = Router();

router.get('/', (req, res) => {
    res.send('Bookshelf API')
})
router.post('/login', loginUser);
router.post('/register', createUser);

router.get('/books', authLogin,getBooks);
router.post('/books', authLogin, addBooks);
router.get('/books/:id', authLogin, getBooksById);
router.put('/books/:id', authLogin, editBooksById);
router.delete('/books/:id', authLogin, deleteBooksById);

// User Books
router.get('/user/books', authLogin, getUserBooks);
router.post('/user/books/:id', authLogin, addUserBooks);
export default router;