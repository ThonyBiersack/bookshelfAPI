import dotenv from 'dotenv';
import router from './src/routes/router.js';
import express from 'express';
import mongoose from 'mongoose';

dotenv.config();
mongoose.connect(process.env.DB_HOST)
    .then(() => console.log('Connected to DB'))
    .catch((err) => console.log(err));

const app = express();

app.use(express.json());;

const port = process.env.PORT;
const host = process.env.HOST;

app.use('/', router);

app.listen(port, host, () => {
    console.log(`server running on http://${host}:${port}`)
})