"use client";

import ResumeEditor from "@/components/Editor/ResumeEditor";
import { useParams, useRouter } from "next/navigation";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();

  const normalize = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;

  const entityType = normalize(params.entityType);
  const id = normalize(params.id);

  const capitalizeFirst = (str: string | undefined) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  console.log(
    "converted entity type",
    capitalizeFirst(entityType),
    "entity type",
    entityType
  );
  return (
    <div className="flex text-[32px] p-2 items-center flex-col gap-4">
      <h1>{capitalizeFirst(entityType)} Editor</h1>
      {entityType === "resume" && <ResumeEditor itemId={id ?? ""} />}
      <button onClick={() => router.push("/dashboard")}>Back</button>
    </div>
  );
}
