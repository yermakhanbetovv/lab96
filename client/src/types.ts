export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
}

export interface Ingredient {
  name: string;
  amount: string;
}

export interface Rating {
  userId: string;
  value: 1 | 2 | 3 | 4 | 5;
}

export interface Cocktail {
  id: string;
  name: string;
  image: string;
  recipe: string;
  isPublished: boolean;
  ingredients: Ingredient[];
  ratings: Rating[];
  authorId: string;
}
