import Image from "next/image";

type FormFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  hint?: string;
  icon?: string;
  error?: string;
};

export default function FormField({
  label,
  name,
  type = "text",
  hint,
  icon,
  error,
  ...inputProps
}: FormFieldProps) {
  const message = error || hint;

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
          {...inputProps}
          id={name}
          name={name}
          type={type}
          step={type === "number" ? "0.01" : undefined}
          className={`h-field w-full [appearance:textfield] rounded-field border bg-field pr-4 text-body font-medium outline-none placeholder:text-muted [&::-webkit-inner-spin-button]:appearance-none ${
            icon ? "pl-12" : "pl-4"
          } ${error ? "border-error" : "border-field-border focus:border-primary"}`}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${name}-message` : undefined}
        />
      </div>
      {message && (
        <p
          id={`${name}-message`}
          className={`text-small font-medium ${error ? "text-error" : "text-muted"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
