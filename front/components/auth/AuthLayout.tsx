import Logo from "@/components/ui/Logo";
import QuoteSection from "./QuoteSection";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  quote: string;
  author: string;
  divider?: boolean;
  children: React.ReactNode;
};

export default function AuthLayout({
  title,
  subtitle,
  quote,
  author,
  divider = false,
  children,
}: AuthLayoutProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10 tablet:px-16 desktop:items-stretch desktop:gap-20 desktop:pr-20 desktop:pl-10">
      <QuoteSection quote={quote} author={author} />

      <section className="flex w-full max-w-160 min-w-0 flex-col gap-8 desktop:basis-160 desktop:justify-center">
        <Logo />

        <header
          className={`flex flex-col ${divider ? "mt-2 gap-2 border-b border-field pb-8" : "gap-4"}`}
        >
          <h1 className="text-heading font-bold">{title}</h1>
          <p className="text-body font-medium whitespace-pre-line text-muted">
            {subtitle}
          </p>
        </header>

        {children}
      </section>
    </main>
  );
}
