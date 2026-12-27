import Image from "next/image";

type QuoteSectionProps = {
  quote: string;
  author: string;
};

// orange card with a quote, visible only on desktop
export default function QuoteSection({ quote, author }: QuoteSectionProps) {
  return (
    <section className="relative hidden min-w-0 grow basis-150 flex-col justify-center overflow-hidden rounded-card border border-border-light bg-linear-to-l from-primary to-primary-dark px-10 py-5 desktop:flex">
      <Image
        src="/images/quote-star.svg"
        alt=""
        width={464}
        height={464}
        className="absolute -right-[99px] -bottom-[122px] max-w-none"
      />
      {/* whitespace-pre-line: \n in the quote starts a new line */}
      <p className="relative font-display text-display-sm font-semibold whitespace-pre-line xl:text-display">
        &quot;{quote}&quot;
      </p>
      <p className="absolute bottom-10 left-10 text-title font-semibold opacity-80">
        — {author}
      </p>
    </section>
  );
}
