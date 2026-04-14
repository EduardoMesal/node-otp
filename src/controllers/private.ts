import { RequestHandler, Response } from "express"
import { ExtendedRequest } from "../types/extended-request";
import { getUserById } from "../services/user";

export const teste: RequestHandler = async (req: ExtendedRequest, res: Response) => {
    
    if(!req.userId){
       res.status(401).json({error: "Unauthorized"});
       return
    }

    const user = await getUserById(req.userId);

    if(!user){
        res.status(401).json({error: "Unauthorized"});
        return
    }

    res.json({user});

};