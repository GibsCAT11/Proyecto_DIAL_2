import express from 'express';
import { register, login, loginAdmin, registerAdmin } from '../controllers/authController.js';

const autRouter = express.Router();

autRouter.post('/register', register);
autRouter.post('/login', login);
autRouter.post(`/login/admin`,loginAdmin);
autRouter.post('/register/admin', registerAdmin);



export default autRouter;
