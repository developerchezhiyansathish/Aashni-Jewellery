"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Lock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { LiaGooglePlus } from "react-icons/lia";

export default function CustomerLoginPage() {
  const router = useRouter();

  // Customer login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // CUSTOMER EMAIL + PASSWORD LOGIN
  // -----------------------------
  const handleCustomerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        toast({
          title: "Login failed",
          description: "Invalid email or password",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Welcome back",
          description: "Login successful",
        });

        router.push("/account"); // or "/"
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // GOOGLE LOGIN
  // -----------------------------
  const handleGoogleLogin = async () => {
    await signIn("google", {
      callbackUrl: "/account", // or "/"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4">
      <Card className="w-full max-w-md p-8 bg-white/10 backdrop-blur-lg border-white/20">
        
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to AASHNI</h1>
          <p className="text-white/60">Sign in to your account</p>
        </div>

        {/* CUSTOMER LOGIN FORM */}
        <form onSubmit={handleCustomerLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-white/80 font-medium">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/40"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/80 font-medium">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/40"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/20" />
          <span className="text-xs text-white/40">OR</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>

        {/* GOOGLE LOGIN */}
        <Button
          type="button"
          onClick={handleGoogleLogin}
          variant="outline"
          className="w-full bg-white text-black hover:bg-gray-100 font-medium flex items-center justify-center"
        >
          <LiaGooglePlus size={28} className="mr-2" />
          Continue with Google
        </Button>

        {/* FOOTER */}
        <p className="mt-6 text-xs text-center text-white/40">
          By continuing, you agree to Aashni’s Terms & Privacy Policy
        </p>
      </Card>
    </div>
  );
}
