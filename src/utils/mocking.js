import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const ROLES = ['user', 'admin'];


const getHashedCoder123 = (() => {
    let cache = null;
    return async () => {
        if (cache) return cache;
        cache = await bcrypt.hash('coder123', 10);
        return cache;
    };
})();

export const buildMockUser = async () => {
    const password = await getHashedCoder123();
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();

    return {
        _id: new mongoose.Types.ObjectId(),   
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        role: faker.helpers.arrayElement(ROLES),
        pets: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        __v: 0
    };
};

export const generateUsers = async (count = 50) => {
    const qty = Number(count) || 50;
    const users = [];
    for (let i = 0; i < qty; i++) users.push(await buildMockUser());
    return users;
};

export const buildMockPet = () => ({
    _id: new mongoose.Types.ObjectId(),
    name: faker.person.firstName(),
    species: faker.helpers.arrayElement(['dog', 'cat', 'hamster', 'bird']),
    birthDate: faker.date.past({ years: 10 }),
    adopted: faker.datatype.boolean(),
    createdAt: new Date(),
    updatedAt: new Date(),
    __v: 0
});

export const generatePets = (count = 50) =>
    Array.from({ length: Number(count) || 50 }, () => buildMockPet());
