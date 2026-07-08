import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/browser";

const SORTABLE_FIELDS = ["name", "email", "createdAt"] as const;

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page") ?? "1"), 1);

    const limit = Math.min(
      Math.max(Number(searchParams.get("limit") ?? "10"), 1),
      100,
    );

    const search = searchParams.get("search")?.trim() ?? "";

    const sortBy = searchParams.get("sortBy") ?? "createdAt";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";

    let orderBy: Prisma.userOrderByWithRelationInput;

    switch (sortBy) {
      case "name":
        orderBy = { name: sortOrder };
        break;

      case "email":
        orderBy = { email: sortOrder };
        break;

      case "createdAt":
        orderBy = { createdAt: sortOrder };
        break;

      default:
        orderBy = { createdAt: "desc" };
    }

    const where = search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
            {
              email: {
                contains: search,
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {};

    const [users, total] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          emailVerified: true,
          image: true,
          bio: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.user.count({
        where,
      }),
    ]);

    return NextResponse.json({
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
