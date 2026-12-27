import Image from "next/image";

type IconButtonProps = {
  icon: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  expanded?: boolean;
  onClick?: () => void;
};

const variants = {
  primary: "bg-primary text-background",
  secondary: "border border-border bg-surface text-foreground",
};

export default function IconButton({
  icon,
  children,
  variant = "secondary",
  className = "",
  expanded,
  onClick,
}: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className={`flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 text-body font-medium whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${variants[variant]} ${className}`}
    >
      <Image src={icon} alt="" width={20} height={20} />
      {children}
    </button>
  );
}
