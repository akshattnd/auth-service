"use client";

import { User } from "@/types/user.types";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { Separator } from "@/components/ui/separator";

interface UserProfileProps {
  user: User;
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader className="flex flex-col items-center space-y-4">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user.image ?? ""} />

          <AvatarFallback>
            {user.name
              ?.split(" ")
              .map((word) => word[0])
              .join("")
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="text-center">
          <CardTitle>{user.name}</CardTitle>

          <CardDescription>{user.email}</CardDescription>
        </div>

        {/* <Badge variant={user.emailVerified ? "default" : "secondary"}>
          {user.emailVerified ? "Verified" : "Not Verified"}
        </Badge> */}
      </CardHeader>

      <Separator />

      <CardContent className="space-y-6 pt-6">
        <div>
          <h3 className="font-semibold mb-1">Bio</h3>

          <p className="text-muted-foreground">
            {user.bio || "No bio available."}
          </p>
        </div>

        <Separator />

        <div className="grid md:grid-cols-2 gap-6">
          {/* <div>
            <p className="text-sm text-muted-foreground">User ID</p>

            <p className="font-medium break-all">{user.id}</p>
          </div> */}

          <div>
            <p className="text-sm text-muted-foreground">Created</p>

            <p className="font-medium">
              {new Date(user.createdAt).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Last Updated</p>

            <p className="font-medium">
              {new Date(user.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
