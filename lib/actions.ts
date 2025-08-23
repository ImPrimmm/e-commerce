"use server"

import { ContactSchema } from "@/lib/zod"
import {prisma} from "@/lib/prisma"
import { redirect } from "next/navigation"
// import { del } from '@vercel/blob';
// import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
// import { differenceInCalendarDays } from "date-fns";


export const ContactMessage = async (prevState:unknown, formData: FormData) => {
    const validateFields = ContactSchema.safeParse(Object.fromEntries(formData.entries()))

    if (!validateFields.success) {
        return {error: validateFields.error.flatten().fieldErrors}  ;
    }

    const { name, email, subject, message } = validateFields.data;

    try {
        await prisma.contact.create({
            data: {
                name,
                email,
                subject,
                message
            }
        })
        return {message: "Thanks for contact us."}

    } catch (error) {
        console.log(error)
    }
}



