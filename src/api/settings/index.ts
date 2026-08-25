import { checkToken } from '../../auth/authService';
import * as controller from './settings-controller';
import express from 'express';
const router = express.Router();


router.get('/',checkToken, controller.getSettings);
router.put('/companyInfo',checkToken, controller.updateSettings__companyInfo);
router.put('/logo',checkToken, controller.updateSettings__companyInfo);
router.put('/mainContact',checkToken, controller.updateSettings__mainContact);
router.put('/timeAndAttendance',checkToken, controller.updateSettings__timeAndAttendance);
router.put('/payrollAndBreakPolicy',checkToken, controller.updateSettings__payrollAndBreakPolicy);
router.put('/overtimeRules',checkToken, controller.updateSettings__overtimeRules);
router.put('/viewSettings',checkToken, controller.updateSettings__viewSettings);
router.put('/notificationPreferences',checkToken, controller.updateSettings__notificationPreferences);
router.put('/workerPrivacy',checkToken, controller.updateSettings__workerPrivacy);
router.put('/timesheetPDF',checkToken, controller.updateSettings__timesheetPDF);
router.put('/scheduling',checkToken, controller.updateSettings__scheduling);
router.put('/eventDefaults',checkToken, controller.updateSettings__eventDefaults);
router.put('/subscriptionSettings',checkToken, controller.updateSettings__subscriptionSettings);



export = router