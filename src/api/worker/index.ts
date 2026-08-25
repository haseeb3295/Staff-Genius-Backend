
import { checkToken } from '../../auth/authService';
import * as controller from './worker-controller';
import express from 'express';
const router = express.Router();

router.post('/addWorker', checkToken, controller.createNewWorker);
router.get('/:id/getWorkers', checkToken, controller.getAllWorkersById);
router.get('/getAllWorkers', checkToken, controller.getAllWorkers);
router.get('/:id/getWorkerById', checkToken, controller.getWorkerById);
router.post('/sendEmail', checkToken, controller.sendMail);
router.put('/:id/archiveStatus', checkToken, controller.archivedInarchiedWorker);
router.put('/:id/updateWorkerById', checkToken, controller.updateWorkerById);
router.get('/:id/getWorkersRoleManagerList', checkToken, controller.getAllWorkersRoleManagerList);



router.get('/getLoggedinUser', checkToken, controller.getLoggedInUser);

router.get('/getPositionsWithWorkerCount', checkToken, controller.getPositionsWithWorkerCount);


export = router

