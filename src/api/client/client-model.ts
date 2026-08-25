import { Schema, model } from 'mongoose';

const positionRates: Schema<any> = new Schema({
    _id: { type: String, required: false },
    positionName: { type: String, required: false },
    payRate: { type: String, required: false },
    billRate: { type: Number, required: false },
    isActive: { type: Boolean, required: false },

});
const WorkerStatus: Schema<any> = new Schema({
    _id: { type: String, required: false },
    firstName: { type: String, required: false },
    lastName:  { type: String, required: false },
    email:  { type: String, required: false },
    status:  { type: String, required: false },

});


let ClientSchema: Schema<any> = new Schema({
    clientName: { type: String, required: true },
    mainContact: { type: String, required: false },
    phoneNumber: { type: String, required: false },
    mainContactEmail: { type: String, required: false },
    workerNote: { type: String, required: false },
    coordinatorNote: { type: String, required: false },
    userId:{ type: String, required: true},
    address: { type: String, required: false },
    address2: { type: String, required: false },
    city: { type: String, required: false },
    state: { type: String, required: false },
    zipCode: { type: String, required: false },
    parkingType: { type: String, required: false },
    payCode: { type: String, required: false },
    mapRadious:  { type: String, required: false },
    mainContactFullName: { type: String, required: false },
    locationContactEmail: { type: String, required: false },
    locationWorkerNote: { type: String, required: false },
    locationAdminNote: { type: String, required: false },
    timeZone: { type: String, required: false },
    positionsRate: [positionRates],
    resPrefWorker: [WorkerStatus],
    archived:{ type: Boolean, required: false},
});

//@ts-ignore

const Clients = model('clients',ClientSchema);
export default Clients  
