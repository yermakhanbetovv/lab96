import { Cocktail, Ingredient, Rating, User } from '../types';

interface CreateCocktailPayload {
  name: string;
  recipe: string;
  image: string;
  ingredients: Ingredient[];
  authorId: string;
}

const users: User[] = [
  { id: 'u1', username: 'alice', displayName: 'Alice', email: 'alice@mail.com', avatar: 'https://i.pravatar.cc/48?img=1', role: 'user' },
  { id: 'u2', username: 'moderator', displayName: 'Moderator', email: 'admin@mail.com', avatar: 'https://i.pravatar.cc/48?img=3', role: 'admin' },
];

let cocktails: Cocktail[] = [
  {
    id: 'c1',
    name: 'Negroni',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800',
    recipe: 'Mix all ingredients with ice, stir, strain into a rocks glass.',
    isPublished: true,
    ingredients: [
      { name: 'Gin', amount: '30ml' },
      { name: 'Campari', amount: '30ml' },
      { name: 'Sweet Vermouth', amount: '30ml' },
    ],
    ratings: [
      { userId: 'u1', value: 4 },
      { userId: 'u2', value: 5 },
    ],
    authorId: 'u1',
  },
];

export const mockApi = {
  getCurrentUser: async (): Promise<User> => users[0],
  getUsers: async (): Promise<User[]> => users,
  getCocktails: async (): Promise<Cocktail[]> => cocktails,
  createCocktail: async (payload: CreateCocktailPayload): Promise<Cocktail> => {
    const newCocktail: Cocktail = {
      id: `c${Date.now()}`,
      name: payload.name,
      image: payload.image,
      recipe: payload.recipe,
      isPublished: false,
      ingredients: payload.ingredients,
      ratings: [],
      authorId: payload.authorId,
    };
    cocktails = [newCocktail, ...cocktails];
    return newCocktail;
  },
  rateCocktail: async (cocktailId: string, userId: string, value: Rating['value']): Promise<Cocktail> => {
    cocktails = cocktails.map((cocktail) => {
      if (cocktail.id !== cocktailId) return cocktail;
      const existing = cocktail.ratings.find((rating) => rating.userId === userId);
      const updatedRatings = existing
        ? cocktail.ratings.map((rating) => (rating.userId === userId ? { ...rating, value } : rating))
        : [...cocktail.ratings, { userId, value }];
      return { ...cocktail, ratings: updatedRatings };
    });
    return cocktails.find((cocktail) => cocktail.id === cocktailId)!;
  },
  publishCocktail: async (cocktailId: string): Promise<void> => {
    cocktails = cocktails.map((cocktail) => (cocktail.id === cocktailId ? { ...cocktail, isPublished: true } : cocktail));
  },
  deleteCocktail: async (cocktailId: string): Promise<void> => {
    cocktails = cocktails.filter((cocktail) => cocktail.id !== cocktailId);
  },
};
