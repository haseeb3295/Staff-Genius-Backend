import mongoose from "mongoose";
import ViewSettings from "../dashboard-view-settings/dvs-model";


export const saveViewSettings = async function (req, res) {
    try {
    let id = '678e6cf0d16e0d5f65138187';

    const { showClientName, showStartTime, showEndTime, showCity, showState, showShiftSlots, isViewSettingsHidden, isStaffingProgressHidden, isTypeHidden, isClientHidden } = req.body;
    
    let view_settings = await ViewSettings.findById(id);
    
    if (!view_settings) {
        return res.status(500).json({
            status: 'error',
            message: 'failed to fetch view settings',
        });
    }

    if (showClientName == false || showClientName == true) view_settings.showClientName =  showClientName;
    if (showStartTime == false || showStartTime == true) view_settings.showStartTime =  showStartTime;
    if (showEndTime == false || showEndTime == true) view_settings.showEndTime =  showEndTime;
    if (showCity == false || showCity == true) view_settings.showCity =  showCity;
    if (showState == false || showState == true) view_settings.showState =  showState;
    if (showShiftSlots == false || showShiftSlots == true) view_settings.showShiftSlots =  showShiftSlots;
    
    if (isViewSettingsHidden == false || isViewSettingsHidden == true) view_settings.isViewSettingsHidden =  isViewSettingsHidden;
    if (isStaffingProgressHidden == false || isStaffingProgressHidden == true) view_settings.isStaffingProgressHidden =  isStaffingProgressHidden;
    if (isTypeHidden == false || isTypeHidden == true) view_settings.isTypeHidden =  isTypeHidden;
    if (isClientHidden == false || isClientHidden == true) view_settings.isClientHidden =  isClientHidden;


    await view_settings.save();
    
    return res.status(200).json({
        status: 'success',
        message: 'saved view_settings successfully',
        data: view_settings
    });
        
    } catch (err) {
        console.error(err)
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors,
            });
        }
        throw new Error("Error saving view settings");
    }
};

export const fetchViewSettings = async function (req, res) {
    try {
        let id = '678e6cf0d16e0d5f65138187';

        let view_settings = await ViewSettings.findById(id);

        if (!view_settings) {
            return res.status(500).json({
                status: 'error',
                message: 'failed to fetch view settings',
            });
        }
        
        return res.status(200).json({
            status: 'success',
            message: 'fetched view_settings successfully',
            data: view_settings
        });
        
    } catch (err) {
        console.error(err)
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors,
            });
        }
        throw new Error("Error fetching view settings");
    }
};


