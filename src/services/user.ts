import { prisma } from "../libs/prisma";
export const getUserByEmail = async (email: string) => {
    return await prisma.user.findUnique({where: {email}});
}

export const createUser = async (name: string, email: string) => {
    email = email.toLowerCase();
    
    return await prisma.user.create({
        data: {
            name,
            email,
        }
    });
}

export const getUserById = async (id: number) => {
    return await prisma.user.findUnique({where: {id}});
}