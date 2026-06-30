import express from 'express';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const app=express();
app.use(express.json());
app.use('/auth',authRoutes);
app.use('/todo',todoRoutes);

export default app;