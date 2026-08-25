import { checkToken } from '../../auth/authService';
import * as controller from './client-controller';

import express from 'express';
const router = express.Router();

router.post('/addClient',checkToken, controller.addNewClient);
router.get('/:id/getAllClients',checkToken, controller.getAllClients);
router.get('/:id/getClientById',checkToken, controller.getClientById);
router.put('/:id/updateClientById', checkToken, controller.updateClientById);
router.put('/:id/archiveStatus',checkToken, controller.archivedInarchiedClient);

export = router