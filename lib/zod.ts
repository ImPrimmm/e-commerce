import { object,string, coerce, array,} from 'zod';



export const ContactSchema = object({
    name:string().min(6, 'Name at least 6 character'),
    email:string().email('Invalid email address').min(6, 'Email at least 6 character'),
    subject:string().min(6, 'Subject at least 6 character'),
    message:string().min(6, 'Message at least 6 character').max(200, 'Message at most 500 character'),
})