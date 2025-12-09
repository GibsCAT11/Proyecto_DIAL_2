import { Router } from "express";
import * as orderDetailController from '../controllers/orderDetailController.js';

const orderDetailRouter = Router({ mergeParams: true });

orderDetailRouter.get('/detail/order/', orderDetailController.getOrderDetails);
orderDetailRouter.post('/detail/order/:id', orderDetailController.addOrderItem);

export default orderDetailRouter;