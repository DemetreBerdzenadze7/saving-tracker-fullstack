import Spinner from "./Spinner";

type ModalActionsProps = {
  children: React.ReactNode;
  loading?: boolean;
  danger?: boolean;
  onCancel: () => void;
};

const buttonStyles =
  "flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 text-body font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-wait disabled:opacity-70";

// Cancel and submit buttons at the bottom of a modal form
export default function ModalActions({
  children,
  loading = false,
  danger = false,
  onCancel,
}: ModalActionsProps) {
  return (
    <div className="flex justify-end gap-4">
      <button
        type="button"
        onClick={onCancel}
        className={`${buttonStyles} border border-border bg-field`}
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={loading}
        className={`${buttonStyles} text-background ${danger ? "bg-error" : "bg-primary"}`}
      >
        {loading && <Spinner />}
        {children}
      </button>
    </div>
  );
}
