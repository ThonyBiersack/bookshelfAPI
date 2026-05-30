import User from '../models/userModel.js';
import Book from '../models/booksModel.js';

export const getUserBooks = async (req, res) => {
    try {

        const userBook = await User.findById(req.user.id).populate('books.bookId');
        if (!userBook) {
            return res.status(404).json({
                status: 'fail',
                message: 'Anda belum menambahkan buku',
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                books: userBook.books
            }
        });

    } catch (err) {

        return res.status(500).json({
            status: 'error',
            message: err.message,
        });
    }
}

export const addUserBooks = async (req, res) => {
    try {

        const { bookId } = req.params;
        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(404).json({
                status: 'fail',
                message: 'Buku tidak ditemukan',
            });
        }

        const user = await User.findByIdAndUpdate(req.user.id,
            { $push: { books: { bookId: book._id } } },
            { new: true }
        ).populate('books.bookId');
        
        if (!user) {
            return res.status(404).json({
                status: 'fail',
                message: 'buku tidak ada',
            });
        };

        return res.status(201).json({
            status: 'success',
            message: 'Buku berhasil ditambahkan',
            data: {
                books: user.books,
            },
        }
        );

    } catch (err) {

        return res.status(500).json({
            status: 'error',
            message: err.message,
        });
    };
};

export const updateUserBooks = async (req, res) => {
    try {
        const { bookId } = req.params;
        const { readPage } = req.body;
        const userBooks = await User.findOneAndUpdate(
            { 
                _id: req.user.id,
                'books.bookId': bookId,

             }, 
            { 
                $set: { 
                    'books.$.readPage':  readPage,
                    'books.$.status': readPage === (await Book.findById(bookId)).pageCount,
                } 
            },
            { new: true }
        );

        if (!userBooks) {
            return res.status(404).json({
                status: 'fail',
                message: 'buku tidak ada',
            });
        }

    } catch (err) {

        return res.status(500).json({
            status: 'error',
            message: err.message,
        });
    };
};


export const deleteUserBooks = async (req, res) => {
    try {

        const { bookId } = req.params;
        const userBooks = await User.findByIdAndUpdate(req.user.id, 
            { $pull: { books: { bookId } } }, 
            { new: true });

        if (!userBooks) {
            return res.status(404).json({
                status: 'fail',
                message: 'Login dulu untuk menghapus buku',
            });
        };

        return res.status(200).json({
            status: 'success',
            message: 'Buku berhasil dihapus',
            data: {
                books: userBooks.books,
            },
        });

    } catch (err) {

        return res.status(500).json({
            status: 'error',
            message: err.message,
        });
    };
};