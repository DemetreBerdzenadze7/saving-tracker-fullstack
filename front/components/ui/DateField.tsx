import Image from "next/image";

type DateFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function DateField({
  label,
  name,
  value,
  onChange,
}: DateFieldProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={name} className="text-body font-medium">
        {label}
      </label>
      <div className="relative">
        {/* the browser's own calendar button is invisible and covers the whole field, so a click anywhere opens it */}
        <input
          id={name}
          name={name}
          type="date"
          value={value}
          onChange={onChange}
          className={`peer h-field w-full appearance-none rounded-field border border-field-border bg-field pr-4 pl-12 text-left text-body font-medium outline-none focus:border-primary [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 ${
            value ? "" : "not-focus:text-transparent"
          }`}
        />
        <Image
          src="/images/icon-calendar.svg"
          alt=""
          width={20}
          height={20}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        {!value && (
          <span className="pointer-events-none absolute top-1/2 left-12 -translate-y-1/2 text-body font-medium text-muted peer-focus:hidden">
            Select a date
          </span>
        )}
      </div>
    </div>
  );
}
