import { HttpError } from '@/lib/error';
import { hashPassword, verifyPassword } from '@/lib/hash-password';
import { loginSchema } from '@/lib/validators/login';
import { validateRegisterSchema } from '@/lib/validators/register';
import User from '@/models/user';
import { userRepository } from '@/repository/user';
import { IUser, IUserWithPassword } from '@/types';

export const userServices = {
  login: async (data: IUserWithPassword) => {
    const result = loginSchema.safeParse(data);
    if (!result.success) throw new HttpError('Invalid fields.', 400);
    const user = await userRepository.getUser({ email: result.data.email }, false);
    if (!user) throw new HttpError('Email has not been yet registered.', 409);
    const verify = await verifyPassword(result.data.password, user.password);
    if (!verify) throw new HttpError('Invalid Credentials.', 409);
    return user;
  },

  create: async (data: IUserWithPassword) => {
    const result = validateRegisterSchema.safeParse(data);
    if (!result.success) throw new HttpError('Invalid fields.', 400);
    const user = await userRepository.getUser({ email: result.data.email }, false);
    if (user) throw new HttpError('Email already exists in this level.', 409);

    const hashedPassword = await hashPassword(result.data.password);
    const newUser = await userRepository.create({ email: result.data.email, password: hashedPassword });
    if (!newUser) throw new HttpError('Something went wrong.', 500);
    return newUser;
  },
};
