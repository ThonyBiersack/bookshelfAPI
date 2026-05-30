import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
    email: {type: String, unique: true, required: true},
    username: {type: String, unique: true, required: true},
    password: {type: String, required: true},
    books: [{
        bookId: { type: Schema.Types.ObjectId, ref: 'Book' },
        readPage: { type: Number, default: 0 },
        status: { type: String, enum: ['belum dibaca', 'masih dibaca', 'selesai dibaca'] },
    }],
})

export default mongoose.model('User', UserSchema);