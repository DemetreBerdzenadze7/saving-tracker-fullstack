import Spinner from "@/components/ui/Spinner";

// shown while the goals and deposits are loading
export default function HomeLoading() {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="flex flex-1 items-center justify-center py-20 text-primary"
    >
      <Spinner />
    </main>
  );
}
