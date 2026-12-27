import Image from "next/image";

type DateFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  isEmpty: boolean;
  error?: string;
};

export default function DateField({
  label,
  name,
  isEmpty,
  error,
  ...inputProps
}: DateFieldProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={name} className="text-body font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          id={name}
          name={name}
          type="date"
          className={`peer h-field w-full appearance-none rounded-field border bg-field pr-4 pl-12 text-left text-body font-medium outline-none [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 ${
            isEmpty ? "not-focus:text-transparent" : ""
          } ${error ? "border-error" : "border-field-border focus:border-primary"}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-message` : undefined}
        />
        <Image
          src="/images/icon-calendar.svg"
          alt=""
          width={20}
          height={20}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        {isEmpty && (
          <span className="pointer-events-none absolute top-1/2 left-12 -translate-y-1/2 text-body font-medium text-muted peer-focus:hidden">
            Select a date
          </span>
        )}
      </div>
      {error && (
        <p id={`${name}-message`} className="text-small font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
