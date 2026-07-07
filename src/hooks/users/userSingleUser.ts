"use client";

import { useQuery } from "@tanstack/react-query";
import { User } from "@/types/user.types";

async function fetchUser(userId: string): Promise<User> {
  const response = await fetch(`/api/users/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user.");
  }

  return response.json();
}

export function useSingleUser(userId: string) {
  return useQuery<User, Error>({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
  });
}
