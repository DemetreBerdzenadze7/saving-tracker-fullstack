import axios from "axios";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { option } from "@/app/api/auth/[...nextauth]/option";
import type { Deposit, Goal } from "@/types/goal";

// these functions work only in server components, because of getServerSession

const API = process.env.NEXT_PUBLIC_API_URL;

// all goals of the logged in user
export async function getGoals(): Promise<Goal[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/goals`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}

// one goal, for the details page
export async function getGoal(id: string): Promise<Goal> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/goals/${id}`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}

// deposits of one goal, for the details page
export async function getGoalDeposits(id: string): Promise<Deposit[]> {
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/deposits/${id}`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  return response.data;
}
