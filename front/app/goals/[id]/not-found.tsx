import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";

export default function GoalNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <Image src="/images/icon-target.svg" alt="" width={40} height={40} />
        <div className="flex flex-col gap-2.5">
          <h1 className="text-heading font-bold">Goal not found</h1>
          <p className="text-body font-medium text-muted">
            This goal was deleted or the link is wrong.
          </p>
        </div>
        <Link
          href="/"
          className="flex h-12 items-center rounded-full bg-primary px-5 text-body font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Back to goals
        </Link>
      </main>
    </>
  );
}
