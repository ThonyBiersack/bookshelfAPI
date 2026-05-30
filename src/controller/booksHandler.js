import { booksValidation as validation } from '../validator/validation.js';
import Book from '../models/booksModel.js';
import User from '../models/userModel.js';

const getBooks = async (req, res) => {
    try{
        const { name } = req.query;
        const filter = {};

        if (name) filter.title = new RegExp(name, 'i');

        const buku = await Book.find(filter);
        const books = buku.map((book) => {
            return {
                id: book._id,
                name: book.title,
                publisher: book.publisher,
            }
        });
        res.status(200).json({
            status: 'success',
            data: {
                books: books,
            },
        });
    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: err.message,
        });
    }
};

const addBooks = async (req, res) => {
    try {
        const { title, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

        if(readPage > pageCount){
            return res.status(400).json({
                status: 'fail', 
                message: 'jumlah halaman yang dibaca tidak valid dengan jumlah halaman'
            })
        }

        const validateData = await validation.parseAsync({
            title,
            year,
            author,
            summary,
            publisher,
            pageCount,
            readPage,
            reading,
        });

        const newBooks = await Book.create({
            ...validateData,
            finished: validateData.readPage === validateData.pageCount,
        });

        return res.status(201).json({
            status: 'success',
            message: 'Buku berhasil ditambahkan',
            data: { bookId: newBooks._id },
        });

    } catch (err) {
        return res.status(500).json({
            status: 'error',
            message: err.message,
        });
    }
};

const getBooksById = async (req, res) => {
    try{
        const { id } = req.params;
        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                status: 'fail',
                message: 'Buku tidak ada',
            });
        };

        res.status(200).json({
            status: 'success',
            data: book,
        });
    } catch (err) {
        if (err.name === 'CastError') {
        return res.status(404).json({
            status: 'fail',
            message: 'Buku tidak ada',
        });
    }
        res.status(500).json({
            status: 'error',
            message: err.message,
        })
    }
};

const editBooksById = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

        if (!title){
            return res.status(400).json({
                status: 'fail',
                message: 'Perhatikan lagi title buku bodoh, pake title bukan name',
            })
        }

        if(readPage > pageCount){
            return res.status(400).json({
                status: 'fail',
                message: 'jumlah halaman baca tidak valid'
            })
        }


        const putBooks = await validation.parseAsync({
            title,
            year,
            author,
            summary,
            publisher,
            pageCount,
            readPage,
            reading,
        });

       const book = await Book.findByIdAndUpdate(id, putBooks, {new: true, runValidators: true});

       if (!book) {
        return res.status(404).json({
            status: 'fail',
            message: 'Buku tidak ada',
        });
       } else {
            return res.status(200).json({
                status: 'success',
                message: 'Buku berhasil diubah',
            })
        }
    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: err.message,
        })
    }

};

const deleteBooksById = async (req, res) => {
    try{
        const { id } = req.params;
        const buku = await Book.findByIdAndDelete(id);

        if (!buku) {
            return res.status(404).json({
                status: 'fail',
                message: 'Buku tidak ada',
            });
        } else {
            return res.status(200).json({
                status: 'success',
                message: 'Buku berhasil dihapus',
            })
        }

    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: err.message,
        })
    }
};

export { getBooks, addBooks, getBooksById, editBooksById, deleteBooksById };
