const mongoose = require('mongoose');

// Define a subdocument schema for shifts
const companyInfoSchema = new mongoose.Schema({
    companyName: String,
    officePhoneNo: String,
    companyAddress1: String,
    companyAddress2: String,
    city: String,
    state: String,
    zipCode: String,
    timeZone: String,
});

const mainContactSchema = new mongoose.Schema({
    mainContactPerson: String,
    mainContactPhoneNo: String,
    mainContactEmail: String,

});

const timeAndAttendaceSchema = new mongoose.Schema({
    actualHoursPolicy: {
        workersCanSeeTheirActualHours: Boolean,
        workersCannotSeeTheirActualHours: Boolean
    },
    locationGeoFenceEnforcementPolicy: {
        workersCanSelfClockIn: Boolean,
        workersCannotSelfClockIn: Boolean        
    },
    NonEventShiftsSelfClockInPolicy: {
        workersCanSelfClockIn: Boolean,
        workersCannotSelfClockIn: Boolean
    },
    UnscheduledShiftsThroughTabletTimeclockPolicy: {
        workersCanClockIn: Boolean,
        workersCannotClockIn: Boolean
    },
    UnscheduledShiftsThroughGPSselfClockInPolicy: {
        workersCanClockIn: Boolean,
        workersCannotClockIn: Boolean
    },
    earlyArrivalPolicy: {
        enabled: Boolean,
        policy: {
            anytime: Boolean,
            t5minsbefore: Boolean,
            t10minsbefore: Boolean,
            t15minsbefore: Boolean,
            t30minsbefore: Boolean,
            t1hourbefore: Boolean,
            t2hourbefore: Boolean
        }        
    },
    autoClockOutPolicy: {
        enabled: Boolean,
        startAutoClockOutDailyAt: Date,
        forShiftsOpenLongerThanHours: Number
    },

});

const payrollAndBreakPolicySchema = new mongoose.Schema({
    companyPayCode: String,
    minimumHoursPolicy: {
        minimumHoursCountAsWorkedHours: Boolean,
        minimumHoursDoNotCountAsWorkedHours: Boolean
    },
    breakPolicy: {
        breakTimesArePaid: Boolean,
        breakTimesAreNotPaid: Boolean
    },

});

const overtimeRulesSchema = new mongoose.Schema({
    startDayOfWorkWeek: String,
    startTimeOfWorkWeek: String,
    weeklyOvertimeThreshold: Number,
    warningThresholdForHoursScheduledInaWeek: Number,
    dailyOvertime: {
        donotCalculateDailyOvertime: Boolean,
        calculateJustDailyOvertime: Boolean,
        calculateDailyAndDoubleDailyOvertime: Boolean
    },
    spreadOfHours: {
        donotAwardSpreadOfHoursBonus: Boolean,
        awardSpreadOfHoursBonus: Boolean
    },
    overtimeCalculationMethod: {
        calculateOvertimeRatesAsHoursAreIncurred: Boolean,
        calculateOvertimeRatesUsingBlendOfWeeksHourlyRates: Boolean,
        calculateOvertimeRatesUsingMaximumHourlyRateWorkedInWeek: Boolean
    },

});

const viewSettingsSchema = new mongoose.Schema({
    calendarStartDay: String,
    criticalFlagThresholdMinutes: Number,
    calendarPageAddEventFunctionality: {
        addEventWhenClickingAnywhereOnDay: Boolean,
        onlyAddEventIfPlusButtonIsClicked: Boolean
    },

});

const notificationPreferencesSchema = new mongoose.Schema({
    emailSendingPolicy: {
        sendEmailsAlongWithMessages: Boolean,
        donotSendEmails: Boolean
    },
    emailReceivingPolicy: {
        receiveEmailsWhenWorkersConfirmOrDeclineJobRequests: Boolean,
        donotReceiveEmails: Boolean
    },
    replyToEmail: String,
    shiftReminder1: {
        t1HourBefore: Boolean,
        t2HoursBefore: Boolean,
        t3HoursBefore: Boolean,
        t4HoursBefore: Boolean,
        t5HoursBefore: Boolean,
        t6HoursBefore: Boolean,
        t1DayBefore: Boolean,
        t2DayBefore: Boolean,
        t3DayBefore: Boolean,
        t1WeekBefore: Boolean,
        t2WeeksBefore: Boolean
    },
    shiftReminder2: {
        t1HourBefore: Boolean,
        t2HoursBefore: Boolean,
        t3HoursBefore: Boolean,
        t4HoursBefore: Boolean,
        t5HoursBefore: Boolean,
        t6HoursBefore: Boolean,
        t1DayBefore: Boolean,
        t2DayBefore: Boolean,
        t3DayBefore: Boolean,
        t1WeekBefore: Boolean,
        t2WeeksBefore: Boolean
    },
    clockInReminder: {
        sendWorkersClockInReminders: Boolean,
        donotSendWorkersClockInReminders: Boolean
    },
    clockOutReminder: {
        sendWorkersClockOutReminders: Boolean,
        donotSendWorkersClockOutReminders: Boolean
    },

});

const workerPrivacySchema = new mongoose.Schema({
    eventTimecardSupervisorsContactPolicy: {
        canSeeWorkersPhoneNumbers: Boolean,
        cannotSeeWorkersPhoneNumbers: Boolean
    },
    workerPayRatePolicy: {
        canSeeTheirOwnShiftPayRates: Boolean,
        cannotSeeTheirOwnShiftPayRate: Boolean,
        workerTipPolicy: {
            canSeeTheTipPolicy: Boolean,
            cannotSeeTheTipPolicy: Boolean
        }
    },
    eventWorkersRosterPolicy: String,
    eventWorkersContactsPolicy: String,
    eventWorkersShiftsPolicy: String,

});

const timesheetPDFSchema = new mongoose.Schema({
    workerPhoneNumbersPolicy: String,
    workerPhotosPolicy: String,
    invoiceStyleFormatPolicy: String,
    unconfirmedWorkersAndUnfilledShits: String,
    timesheetFooterNote: String,
});

const schedulingSchema = new mongoose.Schema({
    ConfirmationRequestDeclinePolicy: String,
    AutoremoveOnDeclineResponsePolicy: String,
});

const eventDefaultsSchema = new mongoose.Schema({
    showEventTimeToWorkersDefault: String,
    startTimeVisibilityDefault: String,
    endTimeVisibilityDefault: String,
    uniformDefault: String,
    clockInAccessDefault: String,
    WorkerInstructionsDefault: String,
});

const subscriptionSettingsSchema = new mongoose.Schema({
    workerMissedClockInEmail: String,
    tagExpirationMonthlyEmail: String,
    userRemovalEmail: String,        
});


const settingSchema = new mongoose.Schema({
        companyInfo: companyInfoSchema,
        logo: Object,
        mainContact: mainContactSchema,
        timeAndAttendace: timeAndAttendaceSchema,
        payrollAndBreakPolicy: payrollAndBreakPolicySchema,
        overtimeRules: overtimeRulesSchema,
        viewSettings: viewSettingsSchema,
        notificationPreferences: notificationPreferencesSchema,
        workerPrivacy: workerPrivacySchema,
        timesheetPDF: timeAndAttendaceSchema,
        scheduling: schedulingSchema,
        eventDefaults: eventDefaultsSchema,
        subscriptionSettings: subscriptionSettingsSchema,



});

//@ts-ignore

const Settings = mongoose.model('settings', settingSchema);
export default Settings



