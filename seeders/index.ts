import mongoose from 'mongoose';
import User from '../models/user';
import { hashPassword } from '../lib/hash-password';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/testdb';

const users = [
  { email: 'alice@example.com', password: 'password123' },
  { email: 'bob@example.com', password: 'secret123' },
  { email: 'charlie@example.com', password: 'mypassword' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing users
    await User.deleteMany({});
    console.log('Existing users removed');

    // Hash passwords and insert
    const hashedUsers = await Promise.all(
      users.map(async (u) => ({
        email: u.email,
        password: await hashPassword(u.password),
      }))
    );

    await User.insertMany(hashedUsers);
    console.log('Users seeded successfully');

    mongoose.disconnect();
  } catch (err) {
    console.error('Seeding failed:', err);
    mongoose.disconnect();
  }
}

seed();
