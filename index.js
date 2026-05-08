import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './services/authRouter.js';
import { connectDB } from './DbConnect/DB.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

// auth router //
app.use('/api/auth',router);


app.get('/',(req,res)=>{
    console.log('hello world ')
    res.send('server is running !!!')
})
app.listen(port,()=>{
    connectDB();
    console.log ('server is running on this port ',port);
})