import { Router } from 'express';
import UserModel from '../models/User.model.js';

const router = Router();


router.get('/', async (req, res) => {
    try {
        const users = await UserModel.find().lean();
        return res.status(200).json({
            status: 'success',
            count: users.length,
            payload: users
        });
    } catch (err) {
        console.error('users GET error:', err);
        return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});

export default router;
