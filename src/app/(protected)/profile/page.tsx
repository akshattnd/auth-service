"use client";

import { authClient } from "@/lib/auth-client";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileUpdateForm } from "./ProfileUpdateForm";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="container mx-auto max-w-4xl py-10">
        <Card>
          <CardContent className="flex h-64 items-center justify-center">
            <p className="text-muted-foreground">Loading profile...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="container mx-auto max-w-4xl py-10">
        <Card>
          <CardContent className="flex h-64 items-center justify-center">
            <p className="text-destructive">
              You must be signed in to view this page.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-10 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Profile Settings
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage your personal information and profile picture.
        </p>
      </div>

      <ProfileUpdateForm user={session.user} />
    </div>
  );
}