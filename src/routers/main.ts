import { Router } from 'express';
import * as pingController from '../controllers/ping';
import * as authController from '../controllers/auth';
import * as privateController from '../controllers/private'
import { privateRoute } from '../middlewares/private-routes';

export const mainRouter = Router();

mainRouter.get('/ping', pingController.ping);
mainRouter.post('/auth/signin', authController.signin);
mainRouter.post('/auth/signup', authController.signup);
mainRouter.post('/auth/validateotp', authController.validateOtp);

//privado
mainRouter.get('/private', privateRoute, privateController.teste);