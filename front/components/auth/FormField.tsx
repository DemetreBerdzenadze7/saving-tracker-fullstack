type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  hint?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  hint,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={name} className="text-body font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        className="h-field w-full rounded-field border border-field-border bg-field px-4 text-body font-medium outline-none focus:border-primary"
        aria-describedby={hint ? `${name}-hint` : undefined}
      />
      {hint && (
        <p id={`${name}-hint`} className="text-small font-medium text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
