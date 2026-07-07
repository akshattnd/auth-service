"use client";

import { useParams } from "next/navigation";

import { useSingleUser } from "@/hooks/users/userSingleUser";
import { UserProfile } from "./UserProfile";

export default function UserPage() {
  const params = useParams();

  const userId = params.userId as string;

  const { data, isPending, isError, error } = useSingleUser(userId);

  if (isPending) {
    return (
      <div className="container py-10">
        <p>Loading user...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-10">
        <p className="text-destructive">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <UserProfile user={data} />
    </div>
  );
}
