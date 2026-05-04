import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "../prisma";
import { AuthRequest } from "../middleware/auth.middleware";
import { RegisterBody, LoginBody } from "../types/auth.types";

export const register = async (req: Request, res: Response) => {
    try {
        const { username, displayName, email, password } = req.body as RegisterBody;

        if (!username || !displayName || !email || !password) {
            return res.status(400).json({
                message: "Заполните username, displayName, email и password"
            });
        }

        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{ username}, {email}]
            }
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Пользователь с таким username или email уже существует"
            });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const token = crypto.randomUUID();
    
        const file = req.file as Express.Multer.File | undefined;
        const avatar = file ? file.filename : null;
    
        const user = await prisma.user.create({
            data: {
                username,
                displayName,
                email,
                password: hashedPassword,
                avatar,
                token
            },

            select: {
                id: true,
                username: true,
                displayName: true,
                email: true,
                avatar: true,
                role: true,
                token: true
            }
        });

        return res.status(201).json(user);
    } catch (error) {
        return res.status(500).json({messge: "Ошибка Регистрации!"});
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body as LoginBody;
        
        if ((!username && !email) || !password) {
            return res.status(400).json({
                message: "Введите username/email и password"
            });
        }

        const user = await prisma.user.findFirst({
            
            where: {
                OR: [
                    username ? { username } : {},
                    email ? { email } : {}
                ]
            }
        });
        
        if (!user) {
            return res.status(400).json({ message: "Пользователь не найден" });
        }
        
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(400).json({ message: "Неверный пароль" });
        }
        
        const token = crypto.randomUUID();
        
        
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: { token },
            select: {
                id: true,
                username: true,
                displayName: true,
                email: true,
                avatar: true,
                role: true,
                token: true
            }
        });
        
        return res.json(updatedUser);
    
    } catch (error) {
        return res.status(500).json({ message: "Ошибка логина" });
  }
};

export const logout = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }
        
        await prisma.user.update({
            where: { id: req.user.id },
            data: { token: null }
        });
        
        return res.json({ message: "Вы вышли из аккаунта" });
    } catch (error) {
        
        return res.status(500).json({ message: "Ошибка logout" });
    }
};

export const getMe = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Пользователь не авторизован" });
        }
        
        return res.json(req.user);
    } catch (error) {
        return res.status(500).json({ message: "Ошибка проверки пользователя" });
    }
};