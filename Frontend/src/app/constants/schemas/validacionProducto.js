import { VALIDATION_MESSAGES } from "../messages";
import { object, string, number, integer,mixed,text} from 'yup';

export const registroProducto = object({
    name: string(VALIDATION_MESSAGES.name).required(VALIDATION_MESSAGES.required),
    code: string(),
    description : string().required(VALIDATION_MESSAGES.required),
    price: number().positive(VALIDATION_MESSAGES.positivo).required(VALIDATION_MESSAGES.required),
    stock: number().integer(VALIDATION_MESSAGES.entero).positive(VALIDATION_MESSAGES.positivo).required(VALIDATION_MESSAGES.required),
    brand: string().required(VALIDATION_MESSAGES.required),
    provider : string(),
    image : mixed().test('fileType', 'La imagen debe ser un archivo JPG', (value) => {
        if (!value) return true;
        
        return value && value.type === 'image/jpg';
      }).required(VALIDATION_MESSAGES.required)

    
    /*
    email: string().email(VALIDATION_MESSAGES.email).required(VALIDATION_MESSAGES.required),
    password: string().min(8, VALIDATION_MESSAGES.password).required(VALIDATION_MESSAGES.required),
    repeatPassword: string().oneOf([ref('password')], VALIDATION_MESSAGES.repeatPassword).required(VALIDATION_MESSAGES.required),
    */
});