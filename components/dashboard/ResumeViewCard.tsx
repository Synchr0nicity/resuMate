"use client";
import { Resume } from "@/types/resume";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type ResumeViewCardProps = {
  resume?: Resume;
};

const ResumeViewCard = ({ resume }: ResumeViewCardProps) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className="flex flex-col h-[500px] w-[350px] bg-gray-400 px-4 relative">
      <div className="flex justify-end w-full pt-2" ref={menuRef}>
        <button onClick={() => setOpen(!open)}>
          <i className="fas fa-ellipsis fa-lg"></i>
        </button>
        {open && (
          <div className="absolute right-[-125] top-6 mt-2 w-40 bg-white border rounded shadow-lg z-10">
            <button
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => router.push(`/edit/${"resume"}/${resume?._id}`)}
            >
              Go to Edit
            </button>
            <button
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => console.log("Delete clicked")}
            >
              Delete
            </button>
            <button
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => console.log("Delete clicked")}
            >
              Download
            </button>
            <button
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => console.log("Delete clicked")}
            >
              Export
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-1 justify-center items-center">
        <p className="text-center">{resume ? resume.title : "Coding Resume"}</p>
      </div>
    </div>
  );
};

export default ResumeViewCard;
