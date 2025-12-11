import { Router } from "express";
import * as orderController from '../controllers/orderController.js';
import orderDetailRouter from './orderDetailRoutes.js';

const orderRouter = Router();

orderRouter.get('/order', orderController.getAllOrders);
orderRouter.get('/order/:id', orderController.getOrderById);
orderRouter.get('/order/client/:id', orderController.getOrderByClientId);
orderRouter.get('/order/store/:id', orderController.getOrderByStoreId);
orderRouter.post('/order', orderController.createOrder);
orderRouter.put('/order/:id', orderController.updateOrder);
orderRouter.patch('/order/:id/status', orderController.updateOrderStatus);

orderRouter.use('/:orderId/details', orderDetailRouter);

export default orderRouter;