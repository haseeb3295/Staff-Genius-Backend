import { Schema,model } from "mongoose";

const mongoose = require('mongoose');
const workerTagSchema: Schema<any> = new Schema({
    tag_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Tag', required: true },
    worker_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker', required: true }
});

const WorkerTag = mongoose.model('WorkerTag', workerTagSchema);
export default WorkerTag 