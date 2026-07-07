"use client";

import { ColumnDef } from "@tanstack/react-table";
import { type User } from "@/types/user.types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export const columns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  //   {
  //     accessorKey: "emailVerified",
  //     header: "Verified",
  //     cell: ({ row }) => (
  //       <span
  //         className={
  //           row.original.emailVerified
  //             ? "text-green-600 font-medium"
  //             : "text-muted-foreground"
  //         }
  //       >
  //         {row.original.emailVerified ? "Yes" : "No"}
  //       </span>
  //     ),
  //   },
  {
    accessorKey: "bio",
    header: "Bio",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.bio ?? "—"}</span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <Button variant="outline" size="sm">
        <Link href={`/users/${row.original.id}`}>
          View Profile
        </Link>
      </Button>
    ),
    enableSorting: false,
  },
];
