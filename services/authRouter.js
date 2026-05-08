
import express from 'express';
import register from '../controllers/Register.js';
import login from '../controllers/Login.js';

const router = express.Router();
//api/auth/register ---> route //
router.post('/register',register);

//api/auth/login ---> route //
router.post('/login',login);


export default router;
