export const formatMoney = (amount: number, decimals = 0) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: 2,
  });

export const formatDate = (value: string) => {
  const date = new Date(value);
  const month = date.toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });

  return `${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`;
};
