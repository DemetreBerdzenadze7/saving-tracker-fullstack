import { Suspense } from "react";
import HomeContent from "@/components/home/HomeContent";
import HomeLoading from "@/components/home/HomeLoading";
import Navbar from "@/components/ui/Navbar";
import { getServerSession } from "next-auth";
import { option } from "./api/auth/[...nextauth]/option";
import { redirect } from "next/navigation";
import axios from "axios";
import type { Deposit, Goal } from "@/types/goal";

const API = process.env.NEXT_PUBLIC_API_URL;

async function getGoals(): Promise<Goal[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/goals`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}

async function getDeposits(): Promise<Deposit[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/deposits`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}

// waits for the data, so it must be inside <Suspense>
async function HomeData() {
  const goals = await getGoals();
  const deposits = await getDeposits();

  return <HomeContent goals={goals} deposits={deposits} />;
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<HomeLoading />}>
        <HomeData />
      </Suspense>
    </>
  );
}
