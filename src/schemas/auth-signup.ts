import {z} from "zod";

export const authSignUpSchema = z.object({
    name: z.string('Nome obrigatório'),
    email: z.string('E-mail obrigatório').email("E-mail inválido"),
});