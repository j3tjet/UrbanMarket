import { VALIDATION_MESSAGES } from "../messages";
import { object, string, number,mixed} from 'yup';

export const registroProducto = object({
    name: string().matches(/^[A-Za-z]+$/,VALIDATION_MESSAGES.name).required(VALIDATION_MESSAGES.required),
    code: string(),
    description : string().required(VALIDATION_MESSAGES.required),
    price: number(VALIDATION_MESSAGES.numero).positive(VALIDATION_MESSAGES.positivo).required(VALIDATION_MESSAGES.required),
    stock: number(VALIDATION_MESSAGES.numero).integer(VALIDATION_MESSAGES.entero).positive(VALIDATION_MESSAGES.positivo).required(VALIDATION_MESSAGES.required),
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