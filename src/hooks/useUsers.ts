import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { User } from "@/types/user.types"; // Adjust path to where your User type lives
import { UsersResponse, UseUsersOptions } from "@/types/user.types";
// Simulated mock fetch function. Replace this with your actual fetch/axios network call.
async function fetchUsers(options: UseUsersOptions): Promise<UsersResponse> {
  const queryParams = new URLSearchParams();

  if (options.page) queryParams.set("page", options.page.toString());
  if (options.limit) queryParams.set("limit", options.limit.toString());
  if (options.search) queryParams.set("search", options.search);
  if (options.sortBy) queryParams.set("sortBy", options.sortBy);
  if (options.sortOrder) queryParams.set("sortOrder", options.sortOrder);

  const response = await fetch(`/api/users?${queryParams.toString()}`);

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
}

export function useUsers(options: UseUsersOptions = {}) {
  // Safe defaults to ensure predictable hook states
  const {
    page = 1,
    limit = 10,
    search = "",
    sortBy = "id",
    sortOrder = "asc",
  } = options;

  return useQuery<UsersResponse, Error>({
    // Every query option maps straight into the cache key array
    queryKey: ["users", { page, limit, search, sortBy, sortOrder }],
    queryFn: () => fetchUsers({ page, limit, search, sortBy, sortOrder }),

    // Keeps old data visible during background refetching (avoids jarring layout shifts)
    placeholderData: keepPreviousData,

    // Adjust stale time configuration to fit your app's refresh needs
    staleTime: 5000,
  });
}
