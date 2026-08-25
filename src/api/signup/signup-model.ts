import { Schema, model } from 'mongoose';

let signUpSchema: Schema<any> = new Schema({
        userName: { type: String, required: true },
        userPhoneNumber: { type: String, required: false},
        userEmail:{ type: String, required: true},
        userPassword:{ type: String, required: true},
        userId:{ type: String, required: false},
});

//@ts-ignore
export = model<ISignUpModel>('users', signUpSchema);
