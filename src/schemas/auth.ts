import { RequestHandler } from "express"
import { authSigninSchema } from "../schemas/auth-signin";
import { getUserByEmail } from "../services/user";
import { generateOTP } from "../services/otp";
import { sendEmail } from "../libs/mailtrap";

export const signin: RequestHandler =  async(req, res) => {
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

export const signup: RequestHandler = (req, res) => {
    
}