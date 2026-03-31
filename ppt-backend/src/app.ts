import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRouter from './routes/auth.route';
import pptRouter from './routes/ppt.route';
import { initDB } from './db/init';

initDB();

const fileEnv = process.env.NODE_ENV === 'production' ? 'production' : 'development';
dotenv.config({ path: `./src//config/env/.env.${fileEnv}` });


const app = express();

app.use(express.json());
app.use(cors());

app.use('/auth', authRouter);
app.use('/ppt', pptRouter);

app.listen(Number(process.env.PORT), process.env.HOST!, (error) => {
    if (error) {
        console.log('【Important】Failed to start the service! ! ! error: ', error);
        return;
    }
    console.log('【Congratulations】The service has started successfully!!!');
});
