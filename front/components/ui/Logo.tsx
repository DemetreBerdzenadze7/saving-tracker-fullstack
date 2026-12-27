import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/images/logo-large.svg"
      alt="Savings Tracker"
      width={230}
      height={40}
      className="self-start"
    />
  );
}
