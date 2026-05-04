import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    
    const password = await bcrypt.hash("123456", 10);

    const admin = await prisma.user.upsert({
        where: { email: "admin@mail.com" },
        update: {},
        create: {
            username: "admin",
            displayName: "Admin",
            email: "admin@mail.com",
            password,
            role: "admin",
        },
    });
    
    const user = await prisma.user.upsert({
        where: { email: "user@mail.com" },
        update: {},
        create: {
            username: "user",
            displayName: "User",
            email: "user@mail.com",
            password,
            role: "user",
        },
    });
    
    await prisma.cocktail.create({
        data: {
            title: "Mojito",
            recipe: "Смешать ром, мяту, лайм и газированную воду",
            published: true,
            userId: admin.id,
            ingredients: {
                create: [
                    { name: "Ром", amount: "50 мл" },
                    { name: "Мята", amount: "5 листьев" },
                    { name: "Лайм", amount: "1 шт" },
                ],
            },
        },
    });
    
    console.log("Seed данные добавлены");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
});