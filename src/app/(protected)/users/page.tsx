"use client";

import { DataTable } from "@/components/shared/dataTable";
import { useServerTable } from "@/hooks/useServerTable";
import { useUsers } from "@/hooks/users/useUsers";

import { columns } from "./userColumns";

export default function UsersPage() {
  const table = useServerTable({
    defaultPage: 1,
    defaultLimit: 10,
    defaultSortBy: "name",
    defaultSortOrder: "asc",
    searchDebounceMs: 500,
  });

  const { data, isPending, isError, error } = useUsers(table.query);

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

      <DataTable
        columns={columns}
        data={data.data}
        pagination={data.pagination}
        {...table.tableProps}
      />
    </div>
  );
}
