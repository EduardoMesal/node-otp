import { Response, NextFunction } from "express";
import { ExtendedRequest } from '../types/extended-request';
import { getUserById } from "../services/user";
import { TokenPayload } from "../types/token-payload";
import { readJWT } from "../libs/jwt";
export const privateRoute = async (req: ExtendedRequest, res: Response, next: NextFunction) => {
    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authorization.split("Bearer ")[1];
    if (!token) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const payload = readJWT(token);
    if (!payload) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const user = await getUserById((payload as TokenPayload).id);
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    req.userId = user.id;
    next();
};