// app/profile/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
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

const profileSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email"),
    image: z.string().url("Enter a valid image URL").or(z.literal("")),
    bio: z.string().max(200, "Bio must be under 200 characters").optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
    const [serverError, setServerError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const { data: session, isPending } = authClient.useSession();

    const defaultValues = useMemo<ProfileFormValues>(
        () => ({
            name: session?.user?.name ?? "",
            email: session?.user?.email ?? "",
            image: session?.user?.image ?? "",
            bio: "",
        }),
        [session]
    );

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues,
        mode: "onSubmit",
    });

    useEffect(() => {
        if (session?.user) {
            form.reset({
                name: session.user.name ?? "",
                email: session.user.email ?? "",
                image: session.user.image ?? "",
                bio: "",
            });
        }
    }, [session, form]);

    const imagePreview = form.watch("image");

    const onSubmit = async (values: ProfileFormValues) => {
        setServerError("");
        setSuccessMessage("");

        const result = await authClient.updateUser({
            name: values.name,
            image: values.image || undefined,
        });

        if (result.error) {
            setServerError(result.error.message || "Failed to update profile");
            return;
        }

        setSuccessMessage("Profile updated successfully");
    };

    if (isPending) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-10">
                <p className="text-sm text-muted-foreground">Loading profile...</p>
            </div>
        );
    }

    if (!session?.user) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-10">
                <p className="text-sm text-destructive">You are not signed in.</p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold">Profile</h1>
                <p className="text-sm text-muted-foreground">
                    View and update your account details.
                </p>
            </div>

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
                                    alt={form.watch("name") || "Profile image"}
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-xl font-medium text-muted-foreground">
                                    {form.watch("name")?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            )}
                        </div>

                        <div>
                            <p className="font-medium">{session.user.name}</p>
                            <p className="text-sm text-muted-foreground">{session.user.email}</p>
                        </div>
                    </div>
                    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Name */}
                            <Controller
                                control={form.control}
                                name="name"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel>Name</FieldLabel>
                                        <FieldContent>
                                            <Input {...field} placeholder="Your name" aria-invalid={fieldState.invalid} />
                                            <FieldError errors={[fieldState.error]} />
                                        </FieldContent>
                                    </Field>
                                )}
                            />

                            {/* Email */}
                            <Controller
                                control={form.control}
                                name="email"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel>Email</FieldLabel>
                                        <FieldContent>
                                            <Input
                                                {...field}
                                                disabled
                                                readOnly
                                                type="email"
                                                aria-invalid={fieldState.invalid}
                                            />
                                            <FieldDescription>Email cannot be changed here.</FieldDescription>
                                            <FieldError errors={[fieldState.error]} />
                                        </FieldContent>
                                    </Field>
                                )}
                            />

                            {/* Image URL */}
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
                                                    Paste an image URL to update your profile picture.
                                                </FieldDescription>
                                                <FieldError errors={[fieldState.error]} />
                                            </FieldContent>
                                        </Field>
                                    )}
                                />
                            </div>

                            {/* Bio */}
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
                                                    placeholder="Tell something about yourself"
                                                    rows={4}
                                                    aria-invalid={fieldState.invalid}
                                                />
                                                <FieldError errors={[fieldState.error]} />
                                            </FieldContent>
                                        </Field>
                                    )}
                                />
                            </div>
                        </div>

                        {serverError ? (
                            <p className="text-sm text-destructive">{serverError}</p>
                        ) : null}

                        {successMessage ? (
                            <p className="text-sm text-green-600">{successMessage}</p>
                        ) : null}

                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? "Saving..." : "Save changes"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}