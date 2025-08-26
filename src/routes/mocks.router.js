import { Router } from 'express';
import UserModel from '../models/User.model.js';
import PetModel from '../models/Pet.model.js';
import { generateUsers, generatePets } from '../utils/mocking.js';

const router = Router();


router.get('/mockingusers', async (req, res) => {
    try {
        const count = Number(req.query.count) || 50;
        const users = await generateUsers(count);
        return res.status(200).json({
            status: 'success',
            count: users.length,
            payload: users
        });
    } catch (err) {
        console.error('mockingusers error:', err);
        return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});


router.get('/mockingpets', (req, res) => {
    try {
        const count = Number(req.query.count) || 50;
        const pets = generatePets(count);
        return res.status(200).json({
            status: 'success',
            count: pets.length,
            payload: pets
        });
    } catch (err) {
        console.error('mockingpets error:', err);
        return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});


router.post('/generateData', async (req, res) => {
    try {
        const usersQty = Number(req.body?.users) || 0;
        const petsQty = Number(req.body?.pets) || 0;

        if (usersQty < 0 || petsQty < 0) {
            return res.status(400).json({ status: 'error', error: 'users/pets must be >= 0' });
        }

        const [users, pets] = await Promise.all([
            usersQty > 0 ? generateUsers(usersQty) : [],
            petsQty > 0 ? generatePets(petsQty) : []
        ]);

        // Para insertar, dejamos que Mongo asigne _id (sacamos el _id de los mocks)
        const usersToInsert = users.map(({ first_name, last_name, email, password, role }) => ({
            first_name, last_name, email, password, role, pets: []
        }));

        const petsToInsert = pets.map(({ name, species, birthDate, adopted }) => ({
            name, species, birthDate, adopted
        }));

        const [insUsers, insPets] = await Promise.all([
            usersToInsert.length ? UserModel.insertMany(usersToInsert, { ordered: false }) : [],
            petsToInsert.length ? PetModel.insertMany(petsToInsert, { ordered: false }) : []
        ]);

        return res.status(201).json({
            status: 'success',
            inserted: { users: insUsers.length || 0, pets: insPets.length || 0 }
        });
    } catch (err) {
        console.error('generateData error:', err);
        if (err?.code === 11000) {
            return res.status(409).json({
                status: 'error',
                error: 'Duplicate key (email). Probá con menos usuarios o limpiá duplicados.'
            });
        }
        return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
    }
});

export default router;
