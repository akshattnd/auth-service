import z from "zod";
export const profileUpdateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email(),
  image: z.url("Enter a valid image URL").or(z.literal("")),
  bio: z.string().max(200, "Bio must be under 200 characters").optional(),
});
export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  bio: string | null;
  createdAt: string;
  updatedAt: string;
};
export type UsersResponse = {
  data: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export type UseUsersOptions = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type ProfileUpdateValues = z.infer<typeof profileUpdateSchema>;
