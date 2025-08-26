import mongoose from 'mongoose';

export const connectToMongo = async () => {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/mocks-api';
    try {
        await mongoose.connect(mongoUrl);
        console.log('✅ MongoDB conectado');
    } catch (err) {
        console.error('❌ Error de conexión MongoDB:', err);
        process.exit(1);
    }
};
