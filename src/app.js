import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import { connectToMongo } from './config/db.js';

import mocksRouter from './routes/mocks.router.js';
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';

dotenv.config();

const app = express();
app.use(express.static('public')); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(cors());

await connectToMongo();

app.get('/health', (_req, res) => res.json({ status: 'ok' }));


app.use('/api/mocks', mocksRouter);


app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server escuchando en http://localhost:${PORT}`);
});
