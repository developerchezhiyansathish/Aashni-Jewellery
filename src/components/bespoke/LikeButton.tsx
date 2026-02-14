

"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

export default function LikeButton({ productId, liked }: any) {
  const { data: session } = useSession();
  const [isLiked, setIsLiked] = useState(liked);

  const toggleLike = async () => {
    if (!session) {
      toast({
        title: "Login required",
        description: "Please sign in to like products",
        variant: "destructive",
      });
      return;
    }

    setIsLiked(!isLiked);
    await fetch("/api/wishlist/toggle", {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  };

  return (
    <motion.button
      whileTap={{ scale: 1.4 }}
      onClick={toggleLike}
      className="bg-white/90 p-2 rounded-full"
    >
      <Heart
        size={16}
        className={`transition-colors ${
          isLiked ? "fill-amber-500 text-amber-500" : "text-slate-700"
        }`}
      />
    </motion.button>
  );
}
