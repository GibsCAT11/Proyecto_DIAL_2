import { verifyToken } from '../middlewares/authentication.js';
import {Router} from "express";
import * as ProductController from '../controllers/productController.js'

const productRouter = Router();

productRouter.get('/product/', ProductController.getAll);
productRouter.get('/product/:id', ProductController.getById);
productRouter.get('/product/store/:id', ProductController.getById);
productRouter.post('/product/', verifyToken, ProductController.create);
productRouter.put('/product/:id',verifyToken, ProductController.update);
productRouter.delete('/product/:id', verifyToken, ProductController.deleted);

export default productRouter;