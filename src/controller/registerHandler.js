import User from '../models/userModel.js';
import { registerValidation as validation } from '../validator/validation.js';
import bcrypt from 'bcrypt';

const createUser = async (req, res) => {
    try {
        const { email, username, password } = req.body;

        const user = await validation.parseAsync({
            email,
            username,
            password,
        });

        const exisiting = await User.findOne({ $or: [{ email: user.email }, { username: user.username }] });

        if(exisiting){
            return res.status(400).json({
                status: 'fail',
                message: 'Email atau Username sudah digunakan',
            })
        }

        const hash = await bcrypt.hash(user.password, 10);
        await User.create({
            ...user,
            password: hash,
        })

        return res.status(201).json({
            status: 'success',
            message: 'Akun berhasil dibuat',
        })
    } catch (err) {
        return res.status(500).json({
            status: 'fail',
            message: err.errors?.[0]?.message || err.message,
        });
    }
};

export default createUser;