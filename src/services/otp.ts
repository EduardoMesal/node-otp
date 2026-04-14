import { fa } from "zod/v4/locales";
import { prisma } from "../libs/prisma";
import {v4 as uuid} from "uuid";
export const generateOTP = async (userId: number) => {
    let otpArray: number[] = [];

    for(let q = 0; q < 6; q++) {
        otpArray.push(Math.floor(Math.random() * 9));
    }

    let code = otpArray.join(""); //juntar array para uma string sem espaços
    let expiresAt = new Date(); 
    expiresAt.setMinutes(expiresAt.getMinutes() + 30);

    const otp = await prisma.otp.create({
        data: {
            id: uuid(),
            code, 
            userId,
            expiresAt
        }}
    );
    
    return otp;
}

export const validateOTP = async (id: string, code: string) => {
    const otp = await prisma.otp.findUnique({
        where: {
            id, 
            code, 
            expiresAt: { gt: new Date() }, //expireAt maior q a data atual
            used: false
        },
        select: {
            user: true
        }
    });

    if(otp && otp.user){
        await prisma.otp.update({
            where: {
                id
            },
            data: {
                used: true
            }
        });

        return otp.user;
    }

    return false;
}