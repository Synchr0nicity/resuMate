"use client";

import DashNav from "@/components/dashboard/DashNav";
import { signIn, signOut, useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import React from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();

  // WAIT for session to load:
  if (status === "loading") return <p>Loading...</p>;

  // After loading, if no session → redirect
  // if (!session) redirect("/");

  return (
    <div className="min-h-screen flex flex-col w-full">
      <DashNav />
    </div>
  );
}
