import { object, string, coerce, array } from "zod";

export const ProductSchema = object({
  name: string().min(1, "Name must be at least 1 character"),
  description: string().min(6, "Description must be at least 6 characters"),
  stock: coerce.number().gt(0, "Stock must be greater than 0"),
  price: coerce.number().gt(0, "Price must be greater than 0"),
  categories: array(string()).nonempty("At least one category is required"),
});

export const ContactSchema = object({
  name: string().min(6, "Name must be at least 6 characters"),
  email: string()
    .email("Invalid email address")
    .min(6, "Email must be at least 6 characters"),
  subject: string().min(6, "Subject must be at least 6 characters"),
  message: string()
    .min(6, "Message must be at least 6 characters")
    .max(200, "Message must be at most 200 characters"),
});
