"use client";

import { resumes } from "@/utils/resumeHelper";
import ResumeCard from "./ResumeViewCard";
import { Resume } from "@/types/resume";

const ResumeContent = () => {
  return (
    <div className="flex justify-center gap-2">
      {resumes.map((resume, index) => (
        <ResumeCard key={resume._id.toString()} resume={resume} />
      ))}
    </div>
  );
};

export default ResumeContent;
