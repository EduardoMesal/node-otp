import { RequestHandler } from "express"
import { authSigninSchema } from "../schemas/auth-signin";
import { createUser, getUserByEmail } from "../services/user";
import { generateOTP, validateOTP } from "../services/otp";
import { sendEmail } from "../libs/mailtrap";
import { authSignUpSchema } from "../schemas/auth-signup";
import { authValidateOtpSchema } from "../schemas/auth-validateotp";
import { createJWT } from "../libs/jwt";

export const signin: RequestHandler =  async (req, res) => {
    //validar dados recebidos
    const data = authSigninSchema.safeParse(req.body);
    
    if (!data.success) {
        res.json({ error: data.error.flatten().fieldErrors });
        return;
    }

    const user = await getUserByEmail(data.data.email);
    
    if (!user) {
        res.json({ error: "Credentials are not valid" });
        return;
    }

    const otp = await generateOTP(user.id);

    //enviar para o email
    await sendEmail(
        user.email,
        "Código de verificação",
        `O código de verificação é: ${otp.code}`
    );

    //retornar o id para acessar via url
    res.json({ id: otp.id });
}

export const signup: RequestHandler = async (req, res) => {
    const data = authSignUpSchema.safeParse(req.body);
    
    if (!data.success) {
        res.json({ error: data.error.flatten().fieldErrors });
        return;
    }

    const user = await getUserByEmail(data.data.email);
    
    if (user) {
        res.json({ error: "User already exists" });
        return;
    }

    const newUser = await createUser(data.data.name, data.data.email);

    res.status(201).json({
        user: newUser
    });
}

export const validateOtp: RequestHandler = async (req, res) => {
    const data = authValidateOtpSchema .safeParse(req.body);
    
    if (!data.success) {
        res.json({ error: data.error.flatten().fieldErrors });
        return;
    }

    const user = await validateOTP(data.data.id, data.data.code);

    if(!user){
        res.json({ error: "Invalid code or expired" });
        return;
    }

    //criar jwt
    const token = createJWT(user.id);

    res.json({ token, user });
}