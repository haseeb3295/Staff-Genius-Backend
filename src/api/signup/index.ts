import * as controller from './signup-controller';
import { checkToken } from '../../auth/authService';
import express from 'express';
const router = express.Router();

router.post('/signup', controller.signupNewAccount);
router.post('/login',controller.loginToAccount);
router.post('/mobile-login', controller.mobileLoginToAccount);
router.get('/getUserDetail',controller.getUserDetailToSignup);



export = router