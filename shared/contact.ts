import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(80),
  lastName: z.string().trim().max(80).default(""),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().regex(/^[+\d\s().-]{7,24}$/, "Please enter a valid phone number."),
  message: z.string().trim().min(1, "Please enter your message.").max(4000, "Please keep your message under 4,000 characters."),
});

export interface ContactResponse {
  success: boolean;
  message: string;
  delivery?: { email: boolean };
}
