import { VALIDATION_MESSAGES } from "../messages";
import { object, string, number,mixed } from 'yup';

export const registerCategory = object().shape({
    name: string().matches('/^[a-zA-Z]+$/',VALIDATION_MESSAGES.letras).required(VALIDATION_MESSAGES.required),
    detail: string(),
    //icon: required(VALIDATION_MESSAGES.required),
    //categoria_id : number(VALIDATION_MESSAGES.numero).integer(VALIDATION_MESSAGES.entero).required(VALIDATION_MESSAGES.required)
});