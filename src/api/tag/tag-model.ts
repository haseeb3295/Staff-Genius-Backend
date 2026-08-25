import { Schema, model } from 'mongoose';


let tagSchema: Schema<any> = new Schema({
        tagName: { type: String, required: true },
        userId:{ type: String, required: true},
        isActive: { type: Boolean, required: false },
        archived:{ type: Boolean, required: false},
        workersLength:{ type: Number, required: false},
        
},{strict:false});

//@ts-ignore

const Tags = model('tags',tagSchema);
export default Tags  
