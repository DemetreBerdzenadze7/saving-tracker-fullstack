"use client";

import { signOut } from "next-auth/react";

export default function LogOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/sign-in" })}
      className="h-12 cursor-pointer rounded-full px-3 text-body font-medium whitespace-nowrap text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground tablet:px-5"
    >
      Log out
    </button>
  );
}
