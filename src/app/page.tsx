"use client"
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
   const router = useRouter();
      const { data } = authClient.useSession()
     if(!data) router.push("/sign-in")
  return (
    <div>
      Home Page
    </div>
  );
}
