import Image from "next/image";
import { formatDate, formatMoney } from "@/lib/format";
import type { Deposit } from "@/types/goal";

type DepositHistoryProps = {
  deposits: Deposit[];
};

export default function DepositHistory({ deposits }: DepositHistoryProps) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-title font-semibold">Deposit history</h2>
        <p className="text-small font-medium text-muted">
          {deposits.length} {deposits.length === 1 ? "deposit" : "deposits"}
        </p>
      </div>

      {deposits.length === 0 ? (
        <p className="border-t border-surface py-4 text-small font-medium text-muted">
          No deposits yet
        </p>
      ) : (
        <ul>
          {deposits.map((deposit) => (
            <li
              key={deposit._id}
              className="flex items-center gap-2.5 border-t border-surface py-4"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface">
                <Image
                  src="/images/icon-arrow-down.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-small font-medium">
                <p className="wrap-break-word">{deposit.note || "Deposit"}</p>
                <p className="text-muted">{formatDate(deposit.createdAt)}</p>
              </div>
              <p className="text-body font-semibold text-success">
                +{formatMoney(deposit.amount, 2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
