import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
 fullname: string;
  email: string;
  password: string;
  
}

const UserSchema = new Schema<IUser>({
  fullname: { type: String, required: true},
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed password

});

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
