export interface IUser {
  id: number;
  username: string;
  email: string;
  avatarUrl: string | null;
  isSuperUser: boolean;
  createdAt?: string;
}
