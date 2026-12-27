import Image from "next/image";

type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  hint?: string;
  placeholder?: string;
  icon?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  hint,
  placeholder,
  icon,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={name} className="text-body font-medium">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <Image
            src={icon}
            alt=""
            width={20}
            height={20}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />
        )}
        <input
          id={name}
          name={name}
          type={type}
          // number inputs also accept cents
          step={type === "number" ? "0.01" : undefined}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          className={`h-field w-full [appearance:textfield] rounded-field border border-field-border bg-field pr-4 text-body font-medium outline-none placeholder:text-muted focus:border-primary [&::-webkit-inner-spin-button]:appearance-none ${
            icon ? "pl-12" : "pl-4"
          }`}
          aria-describedby={hint ? `${name}-hint` : undefined}
        />
      </div>
      {hint && (
        <p id={`${name}-hint`} className="text-small font-medium text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
