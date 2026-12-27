import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <Image src="/images/logo.svg" alt="" width={40} height={38} />
      <span className="font-display text-logo font-semibold">
        Savings Tracker
      </span>
    </div>
  );
}
