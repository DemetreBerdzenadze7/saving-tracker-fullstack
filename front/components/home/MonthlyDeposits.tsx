import { formatMoney } from "@/lib/format";
import type { MonthlyDeposit } from "@/types/goal";

type MonthlyDepositsProps = {
  deposits: MonthlyDeposit[];
};

export default function MonthlyDeposits({ deposits }: MonthlyDepositsProps) {
  const maxAmount = Math.max(...deposits.map((deposit) => deposit.amount), 1);
  const hasDeposits = deposits.some((deposit) => deposit.amount > 0);

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border bg-surface p-4 tablet:p-5">
      <h2 className="text-title font-semibold">Monthly deposits</h2>

      {hasDeposits ? (
        <ul className="flex gap-2 tablet:gap-4 desktop:gap-5">
          {deposits.map(({ month, amount }, index) => (
            <li
              key={month}
              className={`min-w-0 flex-1 flex-col gap-2.5 text-center ${
                index < deposits.length - 6 ? "hidden desktop:flex" : "flex"
              }`}
            >
              <div className="flex h-36 items-end">
                {amount > 0 && (
                  <div
                    className="w-full rounded-field border border-border-light bg-primary"
                    style={{ height: `${(amount / maxAmount) * 100}%` }}
                  />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-tiny font-semibold text-muted tablet:text-small tablet:font-medium">
                  {formatMoney(amount)}
                </p>
                <p className="text-tiny font-semibold tablet:text-body tablet:font-medium">
                  {month}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex min-h-25 items-center justify-center text-center text-body font-medium text-muted tablet:min-h-30">
          Your deposits will appear here each month
        </p>
      )}
    </section>
  );
}
