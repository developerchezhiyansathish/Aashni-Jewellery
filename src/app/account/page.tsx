"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UserCircle, Mail, LogOut } from "lucide-react";

export default function AccountPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  // Redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-white/60">Loading your account...</p>
      </div>
    );
  }

  if (!session?.user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4 flex items-center justify-center">
      <Card className="w-full max-w-lg p-8 bg-white/10 backdrop-blur-lg border-white/20 text-white">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-8">
          {session.user.image ? (
            <img
              src={session.user.image}
              alt="Profile"
              className="w-24 h-24 rounded-full mb-4 border border-white/20"
            />
          ) : (
            <UserCircle size={96} className="text-white/40 mb-4" />
          )}

          <h1 className="text-2xl font-semibold">
            {session.user.name || "Aashni Customer"}
          </h1>
          <p className="text-white/60 text-sm">
            Welcome to your account
          </p>
        </div>

        {/* ACCOUNT DETAILS */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3 bg-white/5 p-4 rounded-md border border-white/10">
            <Mail className="w-5 h-5 text-white/40" />
            <span className="text-sm">{session.user.email}</span>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col gap-4">
          <Button
            onClick={() => router.push("/")}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold hover:from-yellow-500 hover:to-yellow-700"
          >
            Continue Shopping
          </Button>

          <Button
            variant="outline"
            onClick={() =>
              signOut({
                callbackUrl: "/login",
              })
            }
            className="w-full border-white/30 text-white hover:bg-white/10 flex items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </Card>
    </div>
  );
}
