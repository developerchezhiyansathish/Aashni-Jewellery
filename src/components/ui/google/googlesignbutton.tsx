"use client"

import { signIn } from "next-auth/react"

export default function GoogleSignInButton() {
  return (
    <button
      onClick={() => signIn("google")}
      className="w-full flex items-center justify-center gap-2 rounded-md border px-4 py-2 hover:bg-gray-50"
    >
      Continue with Google
    </button>
  )
}
