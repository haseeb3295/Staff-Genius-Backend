import { Schema, model } from 'mongoose';

const workerPosition = new Schema({
        _id: { type: String, required: false },
        positionName: { type: String, required: false },
        positionRate: { type: String, required: false },
        positionId: {type: Number,required: false},
        isActive: { type: Boolean, required: false },
        clientNo: { type: Number, required: false },
});
let workerSchema: Schema<any> = new Schema({
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        nickName: { type: String, required: false },
        pronouns: { type: String, required: false },
        email: { type: String, required: true, unique:true },
        phoneNumber: { type: String, required: true },
        address1: { type: String, required: false },
        address2: { type: String, required: false },
        city: { type: String, required: false },
        state: { type: String, required: false },
        zip: { type: String, required: false },
        dateOfBirth: { type: String, required: false },
        startDate: { type: String, required: false },
        payrollId: { type: String, required: false },
        level: { type: String, required: false },
        taxStatus: { type: String, required: false },
        password: { type: String, required: false, default:'' },
        emergencyContactName: { type: String, required: false },
        emergencyContactNumber: { type: String, required: false },
        notes: { type: String, required: false },
        userRole: { type: String, required: false },
        userId:{ type: String, required: true},
        selectedClient1Id:{ type: String, required: false},
        selectedClient2Id:{ type: String, required: false},
        selectedClientRoleManager:{ type: String, required: false},
        archived:{ type: Boolean, required: false},
        profilePicture:{ type: Object, required: false},
        workerPositions: [workerPosition],
        isActive: { type: Boolean, required: false },
});

//@ts-ignore

const Workers = model('workers',workerSchema);
export default Workers  
