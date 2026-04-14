import jwt from 'jsonwebtoken'
export const createJWT = (id: number) => {
    return jwt.sign({id}, process.env.JWT_SECRET as string);
}

// export const verifyJWT = (req: ExtendedRequest, res: Response, next: NextFunction) => {
//     const authHeader = req.headers.authorization;
//     if(!authHeader){
//         res.status(401).json({error: "Unauthorized"});
//         return;
//     }

//     const token = authHeader.split(' ')[1];
//     jwt.verify(
//         token,
//         process.env.JWT_SECRET as string,
//         (err, payload: any) => {
//             if(err){
//                 res.status(500).json({error: "Unauthorized"});
//                 return;
//             }
//             req.userId = payload.id;
//             next();
//         }
//     )
// }

export const readJWT = (hash: string) => {
    try {
       return jwt.verify(hash, process.env.JWT_SECRET as string);
    } catch (error) {
       return false;
    }
}   