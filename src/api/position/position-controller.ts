import Positions from "./position-model";
const Mongoose = require("mongoose");
const ObjectId = Mongoose.Types.ObjectId;

export const addNewPosition = async function (req, res) {
    try {
        const createdPosition = await Positions.create(req.body);
        if (createdPosition) {
            return res.status(200).json({
                status: 'success',
                message: 'New position created successfully',
                data: createdPosition
            });
        } else {
            res.status().json({
                status: 'Error',
                message: 'Error in creating Position'
            })
        }
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.name,
            });
        }
        throw new Error("Error creating new Position");
    }
};

export const getAllPositions = async function (req, res) {
    try {
        const positions = await Positions.find().sort({ positionName: 1 });
        if (positions) {

            return res.status(200).json({
                status: 'success',
                message: 'get position successfully',
                data: positions
            });
        } else {
            return res.status().json({
                status: 'success',
                message: 'getting error to fetch position',
            });
        }
    } catch (err) {
        console.log('err: ', err);
        throw new Error("Error geting worker");

    }
}

export const getPositionById = async function (req, res) {
    try{
        const position = await Positions.findById({ _id: req.params.id });
        if (position) {

            return res.status(200).json({
                status: 'success',
                message: 'get position by id successfully',
                data: position
            });
        } else {
            return res.status().json({
                status: 'success',
                message: 'getting error to fetch position',
            });
        }
    } catch (err){

    }
}

export const updatePositionById = async function (req, res) {
    try{
        const position = await Positions.findByIdAndUpdate(new ObjectId(`${req.params.id}`), req.body);
        if (position) {

            return res.status(200).json({
              status: 'success',
              message: 'position updated successfully',
              data: position
            });
          } else {
            return res.status().json({
              status: 'Error',
              message: 'Failed to update position'
            })
          }
    } catch (err){
        console.log('err: ', err);

    }
    
}

export const archivedInarchiedPosition = async function (req,res) {
    try{
        const position = await Positions.findById(req.params.id);
        if (!position) {
          return res.status(404).json({ message: 'position not found' });
        }
    
        position.archived = !position.archived;
        await position.save();
        if(position){
        return res.status(200).json({
            status: 'success',
            message: 'successfully archive status updated',
        });
    } else {
        return res.status().json({
            status: 'failed',
            message: 'error updating archive',
        });
    }
    } catch {
        throw new Error("Error geting position");

    }

}