"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profileUpdateSchema, type ProfileUpdateValues } from "@/types";
import { toast } from "sonner";

type ProfileUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  bio?: string | null;
};

type ProfileUpdateFormProps = {
  user: ProfileUser;
};

export function ProfileUpdateForm({ user }: ProfileUpdateFormProps) {
  const form = useForm<ProfileUpdateValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      name: user.name ?? "",
      email: user.email ?? "",
      image: user.image ?? "",
      bio: user.bio ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    form.reset({
      name: user.name ?? "",
      email: user.email ?? "",
      image: user.image ?? "",
      bio: user.bio ?? "",
    });
  }, [user, form]);

  const imagePreview = form.watch("image");
  const watchedName = form.watch("name");
  const watchedBio = form.watch("bio");

  const onSubmit = async (values: ProfileUpdateValues) => {
    const result = await authClient.updateUser({
      name: values.name,
      image: values.image || undefined,
      bio: values.bio || undefined,
    });

    if (result.error) {
      toast.error(result.error.message || "Failed to update profile");
      return;
    }

    toast.success("Profile updated successfully");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your details</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 overflow-hidden rounded-full border bg-muted">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt={watchedName || "Profile image"}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xl font-medium text-muted-foreground">
                {watchedName?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}
          </div>

          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Name</FieldLabel>
                  <FieldContent>
                    <Input
                      {...field}
                      placeholder="Your name"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </FieldContent>
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Email</FieldLabel>
                  <FieldContent>
                    <Input
                      {...field}
                      type="email"
                      disabled
                      readOnly
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldDescription>
                      Email cannot be changed here.
                    </FieldDescription>
                    <FieldError errors={[fieldState.error]} />
                  </FieldContent>
                </Field>
              )}
            />

            <div className="md:col-span-2">
              <Controller
                control={form.control}
                name="image"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Profile image URL</FieldLabel>
                    <FieldContent>
                      <Input
                        {...field}
                        placeholder="https://example.com/avatar.png"
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldDescription>
                        Paste an image URL for your profile picture.
                      </FieldDescription>
                      <FieldError errors={[fieldState.error]} />
                    </FieldContent>
                  </Field>
                )}
              />
            </div>

            <div className="md:col-span-2">
              <Controller
                control={form.control}
                name="bio"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Bio</FieldLabel>
                    <FieldContent>
                      <Textarea
                        {...field}
                        value={field.value ?? ""}
                        rows={5}
                        placeholder="Write a short bio"
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldDescription>
                        Short intro for your blog profile.
                      </FieldDescription>
                      <FieldError errors={[fieldState.error]} />
                    </FieldContent>
                  </Field>
                )}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              {watchedBio?.length ?? 0}/200 characters
            </p>

            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
