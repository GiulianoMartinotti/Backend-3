import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
    {
        first_name: { type: String, required: true },
        last_name: { type: String, required: true },
        email: { type: String, required: true, unique: true, index: true },
        password: { type: String, required: true },           // "coder123" encriptado
        role: { type: String, enum: ['user', 'admin'], default: 'user' },
        pets: { type: [mongoose.Schema.Types.ObjectId], ref: 'Pet', default: [] }
    },
    { timestamps: true }
);

export default mongoose.model('User', UserSchema);