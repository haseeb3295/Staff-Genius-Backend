import { checkToken } from '../../auth/authService';
import * as controller from './event-controller';
import express from 'express';
const router = express.Router();


router.post('/totalEvents',checkToken, controller.getTotalEventsInMonth);
router.get('/eventCountsPerClient',checkToken, controller.getEventCountsPerClient);
router.post('/addEvent',checkToken, controller.createNewEvent);
router.post('/addEventAvailability',checkToken, controller.createNewEventAvailability);
router.post('/updateEventAvailability',checkToken, controller.updateEventAvailability);
router.post('/duplicateEvent',checkToken, controller.duplicateEvent);
router.get('/worker-pending-requests', checkToken, controller.getWorkerPendingRequests);
router.get('/:id',checkToken, controller.getEventById);
router.put('/:id/workerInstructions',checkToken, controller.getEventById_andUpdateWorkerInstructions);
router.put('/:id/adminNotes',checkToken, controller.getEventById_andUpdateAdminNotes);
router.post('/',checkToken, controller.getEventsByDate);
router.post('/eventsAndShifts',checkToken, controller.getEventsByDateee);
router.delete('/:id',checkToken, controller.archiveEventById);
router.put('/:id/restoreEvent',checkToken, controller.restoreArchivedEventById);
router.post('/search',checkToken, controller.searchClientsByName);
router.delete('/deleteAvailability/:id',checkToken, controller.deleteEventById);


router.post('/:id/addShift',checkToken, controller.addOneEmptyShiftToEventShifts); // no activity is saved on this route that's why commented
router.post('/:id/addShifts',checkToken, controller.addShiftsToEvent);
router.put('/:id/addShift',checkToken, controller.updateShiftInEvent);
router.put('/:id/addShifts',checkToken, controller.updateShiftsInEvent);
router.put('/:id/removeWorker',checkToken, controller.removeWorkerFromShiftInEvent);
router.post('/:id/delShifts',checkToken, controller.deleteShiftsInEvent);


export = router

