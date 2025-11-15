import { Resume } from "@/types/resume";
import { ObjectId } from "mongodb";

export const resumes: Resume[] = [
  {
    _id: "6730a4c1f1c2a1b2c3d4e5f1",
    userId: "672ff3b2a1c2d3e4f5a6b7c8",
    title: "Software Engineer Resume",
    createdAt: new Date("2024-01-15T10:00:00.000Z"),
    updatedAt: new Date("2024-03-01T12:30:00.000Z"),
    templateId: "modern-tech-01",
    personalInfo: {
      name: "Alex Johnson",
      address: "123 Main Street, San Francisco, CA",
      email: "alex.johnson@example.com",
      phone: "+1 (555) 123-4567",
      links: [
        "https://github.com/alexjohnson",
        "https://www.linkedin.com/in/alexjohnson",
      ],
      aboutMe:
        "Full-stack software engineer with 4+ years of experience building scalable web applications using React, TypeScript, and Node.js.",
    },
    sections: [
      {
        type: "work",
        title: "Work Experience",
        content: [
          {
            company: "TechCorp Inc.",
            role: "Senior Software Engineer",
            location: "Remote",
            startDate: "2022-06",
            endDate: "Present",
            bullets: [
              "Led development of a micro-frontend architecture for the main dashboard, reducing deployment time by 40%.",
              "Collaborated with a cross-functional team of 8 engineers, designers, and PMs to deliver features used by 50k+ users.",
              "Implemented performance optimizations that decreased page load times by 25%.",
            ],
            techStack: [
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "PostgreSQL",
            ],
          },
          {
            company: "StartupX",
            role: "Full-Stack Developer",
            location: "San Francisco, CA",
            startDate: "2020-01",
            endDate: "2022-05",
            bullets: [
              "Developed and maintained core product features in a fast-paced startup environment.",
              "Built reusable UI components and design system used across 3 internal tools.",
              "Integrated third-party APIs and improved error handling and logging.",
            ],
            techStack: ["React", "Express", "MongoDB", "AWS"],
          },
        ],
      },
      {
        type: "education",
        title: "Education",
        content: [
          {
            school: "State University",
            degree: "B.Sc. in Computer Science",
            location: "Los Angeles, CA",
            startDate: "2016-09",
            endDate: "2020-06",
            details: [
              "Graduated with Honors (GPA: 3.7/4.0).",
              "Relevant coursework: Data Structures, Algorithms, Databases, Web Development.",
            ],
          },
        ],
      },
      {
        type: "skills",
        title: "Skills",
        content: [
          {
            categories: [
              {
                label: "Frontend",
                items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
              },
              {
                label: "Backend",
                items: ["Node.js", "Express", "REST APIs", "GraphQL"],
              },
              {
                label: "Databases & Tools",
                items: ["PostgreSQL", "MongoDB", "Docker", "Git", "AWS"],
              },
            ],
          },
        ],
      },
      {
        type: "accomplishments",
        title: "Accomplishments",
        content: [
          {
            name: "Employee of the Quarter",
            issuer: "TechCorp Inc.",
            date: "2023-03",
            description:
              "Recognized for leading a successful refactor of the core billing system with zero downtime.",
          },
          {
            name: "Open Source Contributor",
            issuer: "Various",
            date: "Ongoing",
            description:
              "Contributed to multiple open-source React and TypeScript libraries.",
          },
        ],
      },
    ],
  },
  {
    _id: "6730a4c1f1c2a1b2c3d4e5f2",
    userId: "672ff3b2a1c2d3e4f5a6b7c8",
    title: "Product Manager Resume",
    createdAt: new Date("2024-02-10T09:15:00.000Z"),
    updatedAt: new Date("2024-02-20T16:45:00.000Z"),
    templateId: "clean-business-02",
    personalInfo: {
      name: "Taylor Smith",
      address: "45 Market Street, New York, NY",
      email: "taylor.smith@example.com",
      phone: "+1 (555) 987-6543",
      links: [
        "https://www.linkedin.com/in/taylorsmith",
        "https://taylorsmith.me",
      ],
      aboutMe:
        "Product manager with 5+ years of experience shipping B2B SaaS products, focusing on user-centered design and data-informed decision making.",
    },
    sections: [
      {
        type: "work",
        title: "Professional Experience",
        content: [
          {
            company: "SaaSFlow",
            role: "Senior Product Manager",
            location: "New York, NY",
            startDate: "2021-04",
            endDate: "Present",
            bullets: [
              "Owned roadmap and strategy for a core analytics product generating $3M+ in annual recurring revenue.",
              "Led discovery and delivery of features that increased user retention by 15%.",
              "Collaborated with engineering, design, and sales to prioritize and ship high-impact features.",
            ],
          },
          {
            company: "BizTools",
            role: "Product Manager",
            location: "Boston, MA",
            startDate: "2018-08",
            endDate: "2021-03",
            bullets: [
              "Managed end-to-end product lifecycle for a suite of workflow automation tools.",
              "Introduced A/B testing framework that improved onboarding completion rates by 20%.",
              "Worked closely with customer success to translate user feedback into actionable enhancements.",
            ],
          },
        ],
      },
      {
        type: "education",
        title: "Education",
        content: [
          {
            school: "Business School University",
            degree: "M.Sc. in Product Management",
            location: "Boston, MA",
            startDate: "2016-09",
            endDate: "2018-06",
            details: [
              "Capstone project focused on SaaS pricing strategy.",
              "Coursework: Product Strategy, UX Research, Data Analytics.",
            ],
          },
        ],
      },
      {
        type: "skills",
        title: "Skills",
        content: [
          {
            categories: [
              {
                label: "Product",
                items: [
                  "Roadmapping",
                  "User Research",
                  "A/B Testing",
                  "Stakeholder Management",
                ],
              },
              {
                label: "Tools",
                items: ["Jira", "Figma", "Notion", "Amplitude", "Mixpanel"],
              },
              {
                label: "Soft Skills",
                items: ["Communication", "Leadership", "Prioritization"],
              },
            ],
          },
        ],
      },
      {
        type: "custom",
        title: "Certifications",
        content: [
          {
            name: "Certified Scrum Product Owner (CSPO)",
            issuer: "Scrum Alliance",
            date: "2020-05",
          },
          {
            name: "Product Analytics Micro-Certification",
            issuer: "Reforge",
            date: "2022-11",
          },
        ],
      },
    ],
  },
];
