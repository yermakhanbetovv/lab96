import { Request, Response, NextFunction } from "express";
import { Role   } from "@prisma/client";
import { prisma } from "../prisma";

export interface AuthRequest extends Request {
    user?: {
        id: number;
        username: string;
        displayName: string;
        email: string;
        avatar: string | null;
        role: Role;
        token: string | null;
    };
}

export const authMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const header = req.headers.authorization;
        
        if (!header) {
            return res.status(401).json({ message: "Нет токена" });
        }
        
        
        const [bearer, token] = header.split(" ");
        
        if (bearer !== "Bearer" || !token) {
            return res.status(401).json({ message: "Неверный формат токена" });
        }
        
        
        const user = await prisma.user.findFirst({
            where: { token }
        });
        
        if (!user) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }
        
        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({ message: "Ошибка авторизации" });
    }
};