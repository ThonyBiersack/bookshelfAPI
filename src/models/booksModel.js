import mongoose from 'mongoose';

const { Schema } = mongoose;

const BookSchema = new Schema({
    title: {type: String, required: true},
    author: String,
    year: Date,
    summary: String,
    publisher: String,
    pageCount: Number,
    
}, {
    timestamps: true
});

const Book = mongoose.model('Book', BookSchema);
export default Book;