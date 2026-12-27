import Image from "next/image";
import { formatMoney } from "@/lib/format";

type StatCardsProps = {
  totalSavings: number;
  activeGoals: number;
  completedGoals: number;
};

const cardStyles =
  "relative flex min-h-32.5 flex-col justify-between gap-7 overflow-hidden rounded-card border p-4 tablet:p-5";
const labelStyles = "text-body leading-[1.4] font-semibold";
const valueStyles =
  "font-display text-display-xs font-semibold tablet:text-display";

export default function StatCards({
  totalSavings,
  activeGoals,
  completedGoals,
}: StatCardsProps) {
  return (
    <section className="grid gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-[39fr_19fr_19fr]">
      <div
        className={`${cardStyles} border-border-light bg-linear-to-l from-primary to-primary-dark tablet:col-span-2 tablet:min-h-37 tablet:py-3.5 desktop:col-span-1 desktop:min-h-39.5 desktop:py-5`}
      >
        <h2 className={labelStyles}>Total savings</h2>
        <p className={valueStyles}>{formatMoney(totalSavings, 2)}</p>
      </div>

      <div className={`${cardStyles} border-border bg-surface tablet:min-h-39.5`}>
        <Image
          src="/images/pattern-star.svg"
          alt=""
          width={200}
          height={200}
          className="absolute -right-14 -bottom-24 max-w-none"
        />
        <h2 className={labelStyles}>Active goals</h2>
        <p className={`${valueStyles} text-primary`}>{activeGoals}</p>
      </div>

      <div className={`${cardStyles} border-border bg-surface tablet:min-h-39.5`}>
        <Image
          src="/images/pattern-star.svg"
          alt=""
          width={200}
          height={200}
          className="absolute top-11 -right-13 max-w-none"
        />
        <h2 className={labelStyles}>Goals completed</h2>
        <p className={`${valueStyles} text-success`}>{completedGoals}</p>
      </div>
    </section>
  );
}
