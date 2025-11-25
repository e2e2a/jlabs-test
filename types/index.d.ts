export interface IUser {
  _id?: string;
  email: string;
}

export interface IUserPassword {
  password: string;
}

export type IUserWithPassword = IUser & IUserPassword;
