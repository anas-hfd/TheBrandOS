import { z } from "zod";

export const subscribeRoles = [
  "founder",
  "designer",
  "developer",
  "investor",
  "other",
] as const;

export type SubscribeRole = (typeof subscribeRoles)[number];

export const roleLabels: Record<SubscribeRole, string> = {
  founder: "Founder / agency lead",
  designer: "Designer / creative technologist",
  developer: "Developer / technical judge",
  investor: "Investor / grant panel",
  other: "Other",
};

export const subscribeSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(5, "Enter a valid email address.")
      .max(254, "That email address is too long.")
      .transform((value) => value.toLowerCase())
      .pipe(z.email("Enter a valid email address.")),
    role: z.enum(subscribeRoles),
    consent: z.literal(true),
    companyWebsite: z.string().max(200).optional().default(""),
  })
  .strict();

export type SubscribeInput = z.infer<typeof subscribeSchema>;
