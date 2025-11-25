import User from '@/models/user';
import { IUser, IUserWithPassword } from '@/types';

export const userRepository = {
  create: (data: IUserWithPassword) => new User(data).save(),

  getUser: async (data: IUser, excludePassword: boolean): Promise<IUserWithPassword | null> => {
    let query = User.findOne(data);

    if (excludePassword) {
      query = query.select('-password'); // only works before execution
    }

    const user = await query.exec();
    return user;
  },

  findUserById: async (id: string, excludePassword: boolean = true): Promise<IUserWithPassword | null> => {
    const query = await User.findById(id);
    if (excludePassword) query.select('-hashedPassword');
    return query.exec();
  },
};
