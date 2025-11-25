// backend/utils/hashPassword.ts
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10; // standard recommended

export const hashPassword = async (password: string): Promise<string> => {
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  return hashed;
};

// Compare password for login
export const verifyPassword = async (password: string, hashed: string): Promise<boolean> => {
  return bcrypt.compare(password, hashed);
};
