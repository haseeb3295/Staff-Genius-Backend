import { Schema, model } from 'mongoose';
const qualifiedWorkers: Schema<any> = new Schema({
    _id: { type: String, required: false },
    firstName: { type: String, required: false },
    lastName: { type: String, required: false },
    isActive: { type: Boolean, required: false },

})
let positionSchema: Schema<any> = new Schema({
    userId:{ type: String, required: true},
    positionName: { type: String, required: true },
    positionDiscription: { type: String, required: false },
    supervisorAccess: { type: Boolean, required: false },
    overTimeCheck: { type: Boolean, required: false },
    specialPayCodeCheck: { type: Boolean, required: false },
    minPaidHours: { type: String, required: false },
    isActive: { type: Boolean, required: false },
    qualifiedWorkers:[qualifiedWorkers],
    archived:{ type: Boolean, required: false},

});

//@ts-ignore

const Positions = model('positions',positionSchema);
export default Positions  
