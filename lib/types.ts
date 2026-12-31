import { z } from "zod";

export const HELP_TYPES = [
  { value: "operations-software", label: "Operations software" },
  { value: "web-development", label: "Website" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  helpType: z.enum(["operations-software", "web-development", "not-sure"], {
    message: "Choose what you need help with",
  }),
  message: z.string().trim().min(10, "Tell us a bit more about your project"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
