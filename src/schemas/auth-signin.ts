import {z} from "zod";

export const authSigninSchema = z.object({
    email: z.string('E-mail obrigatório').email("E-mail inválido"),
});