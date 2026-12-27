type ProgressBarProps = {
  percent: number;
  trackColor?: string;
  barColor?: string;
};

export default function ProgressBar({
  percent,
  trackColor = "bg-field",
  barColor = "bg-primary",
}: ProgressBarProps) {
  return (
    <div className={`h-3 overflow-hidden rounded-full ${trackColor}`}>
      {percent > 0 && (
        <div
          className={`h-full rounded-field border border-border-light bg-stripes ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      )}
    </div>
  );
}
