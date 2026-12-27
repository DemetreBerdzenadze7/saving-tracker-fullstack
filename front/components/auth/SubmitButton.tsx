import Spinner from "@/components/ui/Spinner";

type SubmitButtonProps = {
  children: React.ReactNode;
  loading?: boolean;
};

export default function SubmitButton({
  children,
  loading = false,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-3 flex h-field w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-5 text-body font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-wait disabled:opacity-70"
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
