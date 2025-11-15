"use client";

import ResumeEditor from "@/components/Editor/ResumeEditor";
import { useRouter } from "next/navigation";
import React from "react";

export default function EditPageClient({
  entityType,
  id,
}: {
  entityType: string;
  id: string;
}) {
  const router = useRouter();

  const capitalizeFirst = (str: string | undefined) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

  return (
    <div className="flex p-2 flex-col gap-4">
      <h1>{capitalizeFirst(entityType)} Editor</h1>
      {entityType === "resume" && <ResumeEditor itemId={id} />}
      <button onClick={() => router.push("/dashboard")}>Back</button>
    </div>
  );
}
