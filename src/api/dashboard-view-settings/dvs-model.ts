const mongoose = require('mongoose');




const viewSettingsSchema = new mongoose.Schema(
    {
        isViewSettingsHidden: Boolean,
        showClientName: Boolean,
        showStartTime: Boolean,
        showEndTime: Boolean,
        showCity: Boolean,
        showState: Boolean,
        showShiftSlots: Boolean,   
        isStaffingProgressHidden: Boolean,
        isTypeHidden: Boolean,
        isClientHidden: Boolean,
        
        
    },
    { timestamps: true } // Automatically adds `createdAt` and `updatedAt`
);

//@ts-ignore

const ViewSettings = mongoose.model('view-settings', viewSettingsSchema);
export default ViewSettings

