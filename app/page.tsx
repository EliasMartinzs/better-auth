"use client";

import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/auth-client";
import Link from "next/link";

export default function Home() {
  const { data: session, isPending: loading } = authClient.useSession();

  if (loading) return <div>Loading...</div>;

  console.log(session);

  return (
    <div className="my-6 px-4 max-w-md mx-auto">
      <div className="text-center space-y-6">
        {session === null ? (
          <>
            <h1 className="text-3xl font-bold">Better Auth</h1>
            <Button asChild>
              <Link href="/auth/login">Sign in / Sign up</Link>
            </Button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold">Welcome {session.user.name}</h1>
            <Button asChild size={"lg"}>
              <Link href="profile">Profile</Link>
            </Button>
            <BetterAuthActionButton
              size={"lg"}
              variant={"destructive"}
              action={() => authClient.signOut()}
              successMessage="Signed out successfully!"
            >
              Sign Out
            </BetterAuthActionButton>
          </>
        )}
      </div>
    </div>
  );
}

// https://youtu.be/WPiqNDapQrk?t=3982
