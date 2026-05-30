import User from '../models/userModel.js';
import { loginValidation as validation } from '../validator/validation.js';
import generateToken from '../helper/token.js';
import bcrypt from 'bcrypt';

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await validation.parseAsync({
            username,
            password,
        });
        const existing = await User.findOne({ username: user.username });
        if (!existing) {
            return res.status(400).json({
                status: 'fail',
                message: 'Username atau Password salah',           
            });
        }
        const hash = await bcrypt.compare(password, existing.password);
        if (!hash) {
            return res.status(400).json({
                status: 'fail',
                message: 'Username atau Password salah',
            });
        }
        const token = generateToken(existing);
        return res.status(200).json({
            status: 'success',
            message: 'Login berhasil',
            data: {token},
        });
    } catch (err) {
        return res.status(500).json({
            status: 'fail',
            message: err.errors?.[0]?.message || err.message,
        });
    }
};
export default loginUser;