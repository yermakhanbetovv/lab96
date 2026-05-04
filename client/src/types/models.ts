export type Role = 'user' | 'admin';

export interface User {
  id: number;
  username: string;
  displayName: string;
  email: string;
  avatar: string | null;
  role: Role;
  token?: string;
}

export interface Ingredient { id?: number; name: string; amount: string; }
export interface Rating { id?: number; userId: number; cocktailId?: number; value: number; }

export interface Cocktail {
  id: number;
  title: string;
  image: string | null;
  recipe: string;
  published: boolean;
  userId?: number;
  user?: Partial<User>;
  ingredients: Ingredient[];
  ratings: Rating[];
  ratingsCount?: number;
  averageRating?: number;
  myRating?: number | null;
}
