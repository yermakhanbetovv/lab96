import { prisma } from "../prisma";

interface IngredientDto {
    name: string;
    amount: string;
}

interface CreateCocktailDto {
    title: string;
    recipe: string;
    image?: string;
    ingredients: IngredientDto[];
    userId: number;
}

export class CocktailService {
    async create(data: CreateCocktailDto) {
        return prisma.cocktail.create({
            data: {
                title: data.title,
                recipe: data.recipe,
                image: data.image,
                published: false,
                userId: data.userId,
                ingredients: {
                    create: data.ingredients.map((item) => ({
                        name: item.name,
                        amount: item.amount,
                })),
            },
        },
        
        include: {
            ingredients: true,
            
            user: {
                select: {
                    id: true,
                    username: true,
                    displayName: true,
                    avatar: true,
                },
            },
        },
    });
  }

  async getPublishedCocktails() {
    return prisma.cocktail.findMany({
        where: { published: true },
        include: {
            ingredients: true,
            user: {
                select: {
                    id: true,
                    username: true,
                    displayName: true,
                    avatar: true,
                },
            },
            ratings: true,
        },
        
        orderBy: { createdAt: "desc" },
    });
  }

  async getMyCocktails(userId: number) {
    return prisma.cocktail.findMany({
        where: { userId },
        include: {
            ingredients: true,
            ratings: true,
        },
        orderBy: { createdAt: "desc" },
    });
  }

  async getAllForAdmin() {
    return prisma.cocktail.findMany({
        include: {
            ingredients: true,
            user: {
                select: {
                    id: true,
                    username: true,
                    displayName: true,
                    avatar: true,
                },
            },
            
            ratings: true,
        },
        orderBy: { createdAt: "desc" },
    });
  }

  async getOne(id: number, userId?: number, isAdmin?: boolean) {
    const cocktail = await prisma.cocktail.findUnique({
        where: { id },
        include: {
            ingredients: true,
            user: {
                select: {
                    id: true,
                    username: true,
                    displayName: true,
                    avatar: true,
                },
            },
            ratings: true,
        },
    });
    
    if (!cocktail) {
        throw new Error("Коктейль не найден");
    }

    if (!cocktail.published && cocktail.userId !== userId && !isAdmin) {
        throw new Error("Нет доступа");
    }

    const ratingsCount = cocktail.ratings.length;

    const averageRating =
       ratingsCount === 0
       ? 0
       : cocktail.ratings.reduce((sum, item) => sum + item.value, 0) /
       ratingsCount;

    const myRating = userId
      ? cocktail.ratings.find((item) => item.userId === userId)?.value || null
      : null;

    return {
        ...cocktail,
        ratingsCount,
        averageRating,
        myRating,
    };
  }

  async publish(id: number) {
    return prisma.cocktail.update({
        where: { id },
        data: { published: true },
    });
  }
  
  async delete(id: number) {
    return prisma.cocktail.delete({
        where: { id },
    });
  }

  async rate(cocktailId: number, userId: number, value: number) {
    if (value < 1 || value > 5) {
        throw new Error("Оценка должна быть от 1 до 5");
    }

    return prisma.rating.upsert({
        where: {
          userId_cocktailId: {
            userId,
            cocktailId,
          },
        },
        
        update: {
            value,
        },
        
        create: {
            userId,
            cocktailId,
            value,
        },
    });
  }
}