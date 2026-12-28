import axios from "axios";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { option } from "@/app/api/auth/[...nextauth]/option";
import type { Deposit, Goal } from "@/types/goal";

const API = process.env.NEXT_PUBLIC_API_URL;

export async function getGoals(): Promise<Goal[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/goals`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}

export const getGoal = cache(async (id: string): Promise<Goal> => {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  try {
    const response = await axios.get(`${API}/goals/${id}`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status === 404 || status === 400) notFound();
    }

    throw error;
  }
});

export async function getGoalDeposits(id: string): Promise<Deposit[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/deposits/${id}`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}
