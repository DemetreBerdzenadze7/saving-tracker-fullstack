import Image from "next/image";
import Link from "next/link";
import LogOutButton from "@/components/auth/LogOutButton";
import NewGoalButton from "@/components/goals/NewGoalButton";

export default function Navbar() {
  return (
    <header className="border-b border-surface">
      <div className="mx-auto flex h-18 w-full max-w-360 items-center justify-between px-4 tablet:h-20 tablet:px-6 xl:px-20">
        <Link href="/" aria-label="Savings Tracker home">
          <Image
            src="/images/logo-small.svg"
            alt=""
            width={40}
            height={40}
            className="tablet:hidden"
          />
          <Image
            src="/images/logo-large.svg"
            alt=""
            width={230}
            height={40}
            className="hidden tablet:block"
          />
        </Link>

        <div className="flex items-center gap-1 tablet:gap-2">
          <LogOutButton />
          <NewGoalButton />
        </div>
      </div>
    </header>
  );
}
