import { type Request, type Response } from "express";
import { CocktailService } from "../services/cocktail.service";
import { type AuthRequest } from "../middleware/auth.middleware";

const cocktailService = new CocktailService();

export const createCocktail = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) {
        return res.status(401).json({ message: "Пользователь не авторизован" });
        }
        
        const { title, recipe, ingredients } = req.body;
        
        if (!title || !recipe || !ingredients) {
            return res.status(400).json({
                message: "Заполните title, recipe и ingredients",
        });
    }

    const parsedIngredients =
    typeof ingredients === "string" ? JSON.parse(ingredients) : ingredients;

    if (!Array.isArray(parsedIngredients)) {
        return res.status(400).json({
            message: "ingredients должен быть массивом",
        });
    }

    const file = req.file as Express.Multer.File | undefined;
    const image = file ? file.filename : undefined;

    const cocktail = await cocktailService.create({
        title,
        recipe,
        image,
        ingredients: parsedIngredients,
        userId: req.user.id,
    });

    return res.status(201).json({
        message: "Ваш коктейль находится на рассмотрении модератора",
        cocktail,
    });

} catch (error) {
    
    return res.status(500).json({ message: "Ошибка создания коктейля" });
  }
};

export const getPublishedCocktails = async (req: Request, res: Response) => {
    try {
        const cocktails = await cocktailService.getPublishedCocktails();
        return res.json(cocktails);
    } catch (error) {
        return res.status(500).json({ message: "Ошибка получения коктейлей" });
    }
};

export const getMyCocktails = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }

        const cocktails = await cocktailService.getMyCocktails(req.user.id);
        return res.json(cocktails);
    } catch (error) {
        return res.status(500).json({ message: "Ошибка получения моих коктейлей" });
  }
};

export const getAllCocktailsForAdmin = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const cocktails = await cocktailService.getAllForAdmin();
        return res.json(cocktails);
    } catch (error) {
        return res.status(500).json({ message: "Ошибка получения всех коктейлей" });
  }
};

export const getOneCocktail = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id);
        
        const cocktail = await cocktailService.getOne(
            id,
            req.user?.id,
            req.user?.role === "admin"
        );
        
        return res.json(cocktail);
    } catch (error) {
        return res.status(404).json({ message: "Коктейль не найден или нет доступа" });
  }
};

export const publishCocktail = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id);

        const cocktail = await cocktailService.publish(id);

        return res.json({
            message: "Коктейль опубликован",
            cocktail,
        });
    } catch (error) {
        return res.status(500).json({ message: "Ошибка публикации коктейля" });
  }
};

export const deleteCocktail = async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);

    await cocktailService.delete(id);

    return res.json({ message: "Коктейль удалён" });
  } catch (error) {
    return res.status(500).json({ message: "Ошибка удаления коктейля" });
  }
};

export const rateCocktail = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }


        const cocktailId = Number(req.params.id);
        
        const { value } = req.body
        
        const rating = await cocktailService.rate(
            cocktailId,
            req.user.id,
            Number(value)
        );
        
        return res.json({
            message: "Оценка сохранена",
            rating,
        });
    } catch (error) {
        return res.status(400).json({ message: "Ошибка оценки коктейля" });
    }
};