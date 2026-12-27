import type { Metadata } from "next";
import { Suspense } from "react";
import DetailsContent from "@/components/details/DetailsContent";
import HomeLoading from "@/components/home/HomeLoading";
import Navbar from "@/components/ui/Navbar";
import { getGoal, getGoalDeposits } from "@/lib/api";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const goal = await getGoal(id);

  return {
    title: goal?.name,
    description: `${goal?.name}`,
  };
}

async function DetailsData({ params }: Props) {
  const { id } = await params;
  const goal = await getGoal(id);
  const deposits = await getGoalDeposits(id);

  return <DetailsContent goal={goal} deposits={deposits} />;
}

export default function DetailsPage({ params }: Props) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<HomeLoading />}>
        <DetailsData params={params} />
      </Suspense>
    </>
  );
}
