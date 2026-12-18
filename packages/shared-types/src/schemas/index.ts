import { z } from "zod";

export const AppSourceSchema = z.enum(["web", "admin", "dev"]);
export type AppSource = z.infer<typeof AppSourceSchema>;

export const RedirectTargetSchema = z.object({
  id: AppSourceSchema,
  label: z.string(),
  description: z.string(),
  href: z.string(),
  badge: z.string().optional(),
});

export type RedirectTarget = z.infer<typeof RedirectTargetSchema>;
