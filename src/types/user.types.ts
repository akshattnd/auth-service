import z from "zod";
export const profileUpdateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email(),
  image: z.url("Enter a valid image URL").or(z.literal("")),
  bio: z.string().max(200, "Bio must be under 200 characters").optional(),
});

export type ProfileUpdateValues = z.infer<typeof profileUpdateSchema>;
