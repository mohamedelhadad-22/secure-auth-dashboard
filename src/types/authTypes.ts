export type AuthTypes = {
  jwt: string;
  user: User;
};

export type User = {
  id: number | string;
  documentId: string;
  username: string;
  email: string;
  provider: boolean;
  confirmed: boolean;
  blocked: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};
