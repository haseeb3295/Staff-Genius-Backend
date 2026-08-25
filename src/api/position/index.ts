import { checkToken } from '../../auth/authService';
import * as controller from './position-controller';
import express from 'express';
const router = express.Router();

router.post('/addNewPosition',checkToken, controller.addNewPosition);
router.get('/:id/getPositions',checkToken, controller.getAllPositions);
router.get('/:id/getPositionsById',checkToken, controller.getPositionById);
router.put('/:id/updatePositionById', checkToken, controller.updatePositionById);
router.put('/:id/archiveStatus',checkToken, controller.archivedInarchiedPosition);

export = router