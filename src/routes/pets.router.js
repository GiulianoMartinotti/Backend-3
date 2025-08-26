import { Router } from 'express';
import PetModel from '../models/Pet.model.js';

const router = Router();


router.get('/', async (req, res) => {
    try {
        const pets = await PetModel.find().lean();
        return res.status(200).json({
            status: 'success',
            count: pets.length,
            payload: pets
        });
    } catch (err) {
        console.error('pets GET error:', err);
        return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});

export default router;
