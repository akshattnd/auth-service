"use client";

import { DataTable } from "@/components/shared/dataTable";
import { columns } from "./userColumns";
import { useUsers } from "@/hooks/useUsers";

export default function UsersPage() {
  const { data, isPending, isError, error } = useUsers();

  if (isPending) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="mb-5 text-2xl font-bold">User Directory</h1>
        <p>Loading users...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="mb-5 text-2xl font-bold">User Directory</h1>
        <p className="text-destructive">
          {error.message || "Failed to load users."}
        </p>
      </div>
    );
  }
  return (
    <div className="container mx-auto py-10">
      <h1 className="mb-5 text-2xl font-bold">User Directory</h1>

      <DataTable columns={columns} data={data.data} searchKey="name" />
    </div>
  );
}
