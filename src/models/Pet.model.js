import mongoose from 'mongoose';

const PetSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        species: { type: String, required: true },
        birthDate: { type: Date },
        adopted: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export default mongoose.model('Pet', PetSchema);
