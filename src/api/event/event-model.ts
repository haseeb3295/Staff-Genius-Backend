const mongoose = require('mongoose');


// Define a subdocument schema for shifts
const shiftSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, default: () => new mongoose.Types.ObjectId() }, // Unique ID for each shift
    position: { type: mongoose.Schema.Types.ObjectId, ref: 'positions' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    assignedWorkerDetails: [ {
        assignedWorker: { type: mongoose.Schema.Types.ObjectId, ref: 'workers' },
        workerStatus: { 
            type: String, 
            enum: ['assigned', 'requested', 'confirmed', 'manuallyConfirmed', 'declined'], 
            required: true 
        }, // assigned, requested, confirmed, manuallyConfirmed, declined
        assignedAt: { type: Date },
        requestedAt: { type: Date },
        confirmedAt: { type: Date },
        manuallyConfirmedAt: { type: Date },
        declinedAt: { type: Date },
        manuallyDeclinedAt: { type: Date },
    }],
    instructions: { type: String },
});


const eventSchema = new mongoose.Schema(
    {
        client: { type: mongoose.Schema.Types.ObjectId, ref: 'clients'},
        user:{ type: mongoose.Schema.Types.ObjectId, ref: 'users'},
        startTime: { type: Date, required: true },
        endTime: { type: Date, required: true },
        type: {type: String, required: true, default: 'event'},
        selectedWorkers: [ {
            worker:   { type: mongoose.Schema.Types.ObjectId, ref: 'workers' },
            response: {
                type: String,
                default: 'pending',
                enum: ['available', 'pending', 'unavailable']
            },
            responseReceivedAt: Date,
        }],
        shifts: [shiftSchema],
        workerInstructions: String,
        adminNotes: String,
        archived: { type: Boolean, required: true, default: false },
        activityFeed: [
            {
                date:  { type: Date, required: true },
                user: { type: mongoose.Schema.Types.ObjectId, ref: 'workers', required: true },
                type: { type: String, required: true },  // newEventCreated, newShiftCreated, eventModified_WI, eventModified_AN, shiftModified, workerAssigned, workerRequested, workerConfirmed, workerManuallyConfirmed, workerDeclined, workerManuallyDeclined, workerCallOut, workerRemoved, workerUnrequested
                position: { type: mongoose.Schema.Types.ObjectId, ref: 'positions' },
                oldPosition: { type: mongoose.Schema.Types.ObjectId, ref: 'positions' },
                worker: { type: mongoose.Schema.Types.ObjectId, ref: 'workers' },
                qty: Number,
                details: { type: Object, default: {} },

            }
        ],
        
    },
    { timestamps: true } // Automatically adds `createdAt` and `updatedAt`
);

//@ts-ignore

const Events = mongoose.model('events', eventSchema);
export default Events

