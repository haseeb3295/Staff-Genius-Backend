import { checkToken } from '../../auth/authService';
import * as controller from './dvs-controller';
import express from 'express';
const router = express.Router();


router.get('/',checkToken, controller.fetchViewSettings);
router.put('/update',checkToken, controller.saveViewSettings);



export = router

