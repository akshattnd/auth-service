// components/navbar.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const router = useRouter();
    const { data } = authClient.useSession()
    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/sign-in");
        router.refresh();
    };

    return (
        <header className="border-b">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <Link href="/" className="text-lg font-semibold">
                    Blog
                </Link>
                {data && (<Button variant="outline" onClick={handleLogout}>
                    Logout
                </Button>
                )}
            </div>
        </header>
    );
}