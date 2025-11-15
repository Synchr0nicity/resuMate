import { useState } from "react";
import ResumeCard from "./ResumeViewCard";
import ResumeContent from "./ResumeContent";

type Tab = {
  id: string;
  label: string;
  color: "indigo" | "orange" | "lime";
};

const tabs: Tab[] = [
  {
    id: "tab1",
    label: "Resumes",
    color: "indigo",
  },
  {
    id: "tab2",
    label: "Cover letters",
    color: "orange",
  },
  {
    id: "tab3",
    label: "Customized",
    color: "lime",
  },
];

export default function DashNav() {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  const activeTabObj = tabs.find((t) => t.id === activeTab)!;

  const getTabClasses = (tabColor: Tab["color"], active: boolean) => {
    const base =
      "px-6 py-4 text-sm font-medium rounded-t-md focus:outline-none relative z-10";
    const inactive = {
      indigo:
        "border border-indigo-200 text-indigo-400 bg-indigo-50 hover:bg-indigo-100 text-white",
      orange:
        "border border-orange-200 text-orange-400 bg-orange-50 hover:bg-orange-100 text-white",
      lime: "border border-lime-200 text-lime-400 bg-lime-50 hover:bg-lime-100 text-white",
    };
    const activeClasses = {
      indigo:
        "border border-indigo-500 border-b-transparent text-indigo-600 bg-white -mb-1",
      orange:
        "border border-orange-500 border-b-transparent text-orange-600 bg-white -mb-1",
      lime: "border border-lime-500 border-b-transparent text-lime-600 bg-white -mb-1",
    };
    return `${base} ${active ? activeClasses[tabColor] : inactive[tabColor]}`;
  };

  // Map active tab color to border class
  const borderColorClasses = {
    indigo: "border-indigo-500",
    orange: "border-orange-500",
    lime: "border-lime-500",
  };

  return (
    <div className="w-full  mx-auto mt-10 relative">
      {/* Tabs with dynamic border color */}
      <div
        className={`flex w-full justify-center relative border-b-2 ${
          borderColorClasses[activeTabObj.color]
        }`}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={getTabClasses(tab.color, activeTab === tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 bg-white">
        {activeTab === "tab1" ? (
          <ResumeContent />
        ) : activeTab === "tab2" ? (
          <p>Cover letters</p>
        ) : (
          <p>Customized</p>
        )}
      </div>
    </div>
  );
}
