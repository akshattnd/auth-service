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
    const handleLogin = async () => router.push("/sign-in")

    return (
        <header className="border-b">
            <div className="mx-auto flex h-14 max-w-6xl font-semibold items-center justify-between px-4">
                <Link href="/" className="text-lg  hover:underline">
                    Blog
                </Link>
                
                <div className="flex items-center gap-4 ">
                    {data ?
                        (<Button variant="destructive"  onClick={handleLogout}>
                            Logout
                        </Button>
                        ) :
                        (<Button variant="outline" className='text-blue-500' onClick={handleLogin}>Login</Button>)
                    }
                    {
                        data && (
                    <Link href="/profile" className="text-md hover:underline">
                        Profile
                    </Link>)
                    }

                </div>

            </div>
        </header>
    );
}