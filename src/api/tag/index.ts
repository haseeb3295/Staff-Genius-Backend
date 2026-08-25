import { checkToken } from '../../auth/authService';
import * as controller from './tag-controller';
import express from 'express';
const router = express.Router();
router.post('/addTag',checkToken, controller.createNewTag);
router.get('/:id/getTags',checkToken, controller.getAllTags);
router.get('/:id/getTagByTagId',checkToken, controller.getTagByTagId);
router.put('/:id/updateTagbyId', checkToken, controller.updateTagById);
router.put('/:id/archiveStatus',checkToken, controller.archivedInarchiedTag);


export = router