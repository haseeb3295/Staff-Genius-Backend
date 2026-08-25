import mongoose from "mongoose";
import Settings from "../settings/settings-model";





export const getSettings = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        

        const settings = await Settings.findById(settingid);

        if (settings) {

            return res.status(200).json({
                status: 'success',
                message: 'Settings get successfull',
                data: settings
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__companyInfo = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            companyName,
            officePhoneNo,
            companyAddress1,
            companyAddress2,
            city,
            state,
            zipCode,
            timeZone } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (companyName) settingDocument.companyInfo.companyName = companyName;
            if (officePhoneNo) settingDocument.companyInfo.officePhoneNo = officePhoneNo;
            if (companyAddress1) settingDocument.companyInfo.companyAddress1 = companyAddress1;
            if (companyAddress2) settingDocument.companyInfo.companyAddress2 = companyAddress2;
            if (city) settingDocument.companyInfo.city = city;
            if (state) settingDocument.companyInfo.state = state;
            if (zipCode) settingDocument.companyInfo.zipCode = zipCode;
            if (timeZone) settingDocument.companyInfo.timeZone = timeZone;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'company Info Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__mainContact = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            mainContactPerson,
            mainContactPhoneNo,
            mainContactEmail } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (mainContactPerson) settingDocument.mainContact.mainContactPerson = mainContactPerson;
            if (mainContactPhoneNo) settingDocument.mainContact.mainContactPhoneNo = mainContactPhoneNo;
            if (mainContactEmail) settingDocument.mainContact.mainContactEmail = mainContactEmail;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'main Contact Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__timeAndAttendance = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            actualHoursPolicy,
            locationGeoFenceEnforcementPolicy,
            NonEventShiftsSelfClockInPolicy,
            UnscheduledShiftsThroughTabletTimeclockPolicy,
            UnscheduledShiftsThroughGPSselfClockInPolicy,
            earlyArrivalPolicy,
            autoClockOutPolicy } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (actualHoursPolicy) settingDocument.timeAndAttendace.actualHoursPolicy = actualHoursPolicy;
            if (locationGeoFenceEnforcementPolicy) settingDocument.timeAndAttendace.locationGeoFenceEnforcementPolicy = locationGeoFenceEnforcementPolicy;
            if (NonEventShiftsSelfClockInPolicy) settingDocument.timeAndAttendace.NonEventShiftsSelfClockInPolicy = NonEventShiftsSelfClockInPolicy;
            if (UnscheduledShiftsThroughTabletTimeclockPolicy) settingDocument.timeAndAttendace.UnscheduledShiftsThroughTabletTimeclockPolicy = UnscheduledShiftsThroughTabletTimeclockPolicy;
            if (UnscheduledShiftsThroughGPSselfClockInPolicy) settingDocument.timeAndAttendace.UnscheduledShiftsThroughGPSselfClockInPolicy = UnscheduledShiftsThroughGPSselfClockInPolicy;
            if (earlyArrivalPolicy) settingDocument.timeAndAttendace.earlyArrivalPolicy = earlyArrivalPolicy;
            if (autoClockOutPolicy) settingDocument.timeAndAttendace.autoClockOutPolicy = autoClockOutPolicy;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'time And Attendance Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__payrollAndBreakPolicy = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            companyPayCode,
            minimumHoursPolicy,
            breakPolicy } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (companyPayCode) settingDocument.payrollAndBreakPolicy.companyPayCode = companyPayCode;
            if (minimumHoursPolicy) settingDocument.payrollAndBreakPolicy.minimumHoursPolicy = minimumHoursPolicy;
            if (breakPolicy) settingDocument.payrollAndBreakPolicy.breakPolicy = breakPolicy;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'payroll And Break Policy Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__overtimeRules = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            startDayOfWorkWeek,
            startTimeOfWorkWeek,
            weeklyOvertimeThreshold,
            warningThresholdForHoursScheduledInaWeek,
            dailyOvertime,
            spreadOfHours,
            overtimeCalculationMethod } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (startDayOfWorkWeek) settingDocument.overtimeRules.startDayOfWorkWeek = startDayOfWorkWeek;
            if (startTimeOfWorkWeek) settingDocument.overtimeRules.startTimeOfWorkWeek = startTimeOfWorkWeek;
            if (weeklyOvertimeThreshold) settingDocument.overtimeRules.weeklyOvertimeThreshold = weeklyOvertimeThreshold;
            if (warningThresholdForHoursScheduledInaWeek) settingDocument.overtimeRules.warningThresholdForHoursScheduledInaWeek = warningThresholdForHoursScheduledInaWeek;
            if (dailyOvertime) settingDocument.overtimeRules.dailyOvertime = dailyOvertime;
            if (spreadOfHours) settingDocument.overtimeRules.spreadOfHours = spreadOfHours;
            if (overtimeCalculationMethod) settingDocument.overtimeRules.overtimeCalculationMethod = overtimeCalculationMethod;
            

            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'overtime Rules Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}
            

export const updateSettings__viewSettings = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            calendarStartDay,
            criticalFlagThresholdMinutes,
            calendarPageAddEventFunctionality } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (calendarStartDay) settingDocument.viewSettings.calendarStartDay;
            if (criticalFlagThresholdMinutes) settingDocument.viewSettings.criticalFlagThresholdMinutes;
            if (calendarPageAddEventFunctionality) settingDocument.viewSettings.calendarPageAddEventFunctionality;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'view Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__notificationPreferences = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            emailSendingPolicy,
            emailReceivingPolicy,
            replyToEmail,
            shiftReminder1,
            shiftReminder2,
            clockInReminder,
            clockOutReminder, } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (emailSendingPolicy) settingDocument.notificationPreferences.emailSendingPolicy = emailSendingPolicy;
            if (emailReceivingPolicy) settingDocument.notificationPreferences.emailReceivingPolicy = emailReceivingPolicy;
            if (replyToEmail) settingDocument.notificationPreferences.replyToEmail = replyToEmail;
            if (shiftReminder1) settingDocument.notificationPreferences.shiftReminder1 = shiftReminder1;
            if (shiftReminder2) settingDocument.notificationPreferences.shiftReminder2 = shiftReminder2;
            if (clockInReminder) settingDocument.notificationPreferences.clockInReminder = clockInReminder;
            if (clockOutReminder) settingDocument.notificationPreferences.clockOutReminder = clockOutReminder;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'notification Preferences Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__workerPrivacy = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            eventTimecardSupervisorsContactPolicy,
            workerPayRatePolicy,
            eventWorkersRosterPolicy,
            eventWorkersContactsPolicy,
            eventWorkersShiftsPolicy } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (eventTimecardSupervisorsContactPolicy) settingDocument.workerPrivacy.eventTimecardSupervisorsContactPolicy = eventTimecardSupervisorsContactPolicy;
            if (workerPayRatePolicy) settingDocument.workerPrivacy.workerPayRatePolicy = workerPayRatePolicy;
            if (eventWorkersRosterPolicy) settingDocument.workerPrivacy.eventWorkersRosterPolicy = eventWorkersRosterPolicy;
            if (eventWorkersContactsPolicy) settingDocument.workerPrivacy.eventWorkersContactsPolicy = eventWorkersContactsPolicy;
            if (eventWorkersShiftsPolicy) settingDocument.workerPrivacy.eventWorkersShiftsPolicy = eventWorkersShiftsPolicy;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'worker Privacy Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__timesheetPDF = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            workerPhoneNumbersPolicy,
            workerPhotosPolicy,
            invoiceStyleFormatPolicy,
            unconfirmedWorkersAndUnfilledShits,
            timesheetFooterNote } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (workerPhoneNumbersPolicy) settingDocument.timesheetPDF.workerPhoneNumbersPolicy = workerPhoneNumbersPolicy;
            if (workerPhotosPolicy) settingDocument.timesheetPDF.workerPhotosPolicy = workerPhotosPolicy;
            if (invoiceStyleFormatPolicy) settingDocument.timesheetPDF.invoiceStyleFormatPolicy = invoiceStyleFormatPolicy;
            if (unconfirmedWorkersAndUnfilledShits) settingDocument.timesheetPDF.unconfirmedWorkersAndUnfilledShits = unconfirmedWorkersAndUnfilledShits;
            if (timesheetFooterNote) settingDocument.timesheetPDF.timesheetFooterNote = timesheetFooterNote;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'timesheetPDF Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__scheduling = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            ConfirmationRequestDeclinePolicy,
            AutoremoveOnDeclineResponsePolicy } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (ConfirmationRequestDeclinePolicy) settingDocument.scheduling.ConfirmationRequestDeclinePolicy = ConfirmationRequestDeclinePolicy;
            if (AutoremoveOnDeclineResponsePolicy) settingDocument.scheduling.AutoremoveOnDeclineResponsePolicy = AutoremoveOnDeclineResponsePolicy;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'scheduling Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__eventDefaults = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            showEventTimeToWorkersDefault,
            startTimeVisibilityDefault,
            endTimeVisibilityDefault,
            uniformDefault,
            clockInAccessDefault,
            WorkerInstructionsDefault } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (showEventTimeToWorkersDefault) settingDocument.eventDefaults.showEventTimeToWorkersDefault = showEventTimeToWorkersDefault;
            if (startTimeVisibilityDefault) settingDocument.eventDefaults.startTimeVisibilityDefault = startTimeVisibilityDefault;
            if (endTimeVisibilityDefault) settingDocument.eventDefaults.endTimeVisibilityDefault = endTimeVisibilityDefault;
            if (uniformDefault) settingDocument.eventDefaults.uniformDefault = uniformDefault;
            if (clockInAccessDefault) settingDocument.eventDefaults.clockInAccessDefault = clockInAccessDefault;
            if (WorkerInstructionsDefault) settingDocument.eventDefaults.WorkerInstructionsDefault = WorkerInstructionsDefault;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'event Default Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const updateSettings__subscriptionSettings = async function(req, res) {
    try {
        const settingid = "677a6f7a4c9a1f74cf939062";
        
        const {
            workerMissedClockInEmail,
            tagExpirationMonthlyEmail,
            userRemovalEmail } = req.body;

        const settingDocument = await Settings.findById(settingid);

        if (settingDocument) {

            if (workerMissedClockInEmail) settingDocument.subscriptionSettings.workerMissedClockInEmail = workerMissedClockInEmail;
            if (tagExpirationMonthlyEmail) settingDocument.subscriptionSettings.tagExpirationMonthlyEmail = tagExpirationMonthlyEmail;
            if (userRemovalEmail) settingDocument.subscriptionSettings.userRemovalEmail = userRemovalEmail;


            await settingDocument.save();

            return res.status(200).json({
                status: 'success',
                message: 'event Default Settings updated successfull',
            });
        } else {
            return res.status(500).json({
                status: 'error',
                message: 'error while fetching settings document',
            });
        }
    } catch (err) {
        res.send(err);
    }
}