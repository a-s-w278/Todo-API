import connectDB from './config/db.js';
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();
connectDB();

app.listen(process.env.PORT,()=>
{
    console.log(`server running on port ${process.env.PORT}`);
});