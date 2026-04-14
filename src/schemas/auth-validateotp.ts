import {z} from "zod";

export const authValidateOtpSchema = z.object({
    id: z.string('Id obrigatório'),
    code: z.string('Código obrigatório').length(6, 'Código precisa ter 6 dígitos'),
});