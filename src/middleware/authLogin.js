import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const authLogin = async(req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({
                status: 'fail',
                message: 'Unauthorized',
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            status: 'fail',
            message: 'Unauthorized',
        });
    }
};

export default authLogin;