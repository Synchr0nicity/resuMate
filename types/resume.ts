import { ObjectId } from "mongodb";

export interface Resume {
  _id: ObjectId | string;
  userId: ObjectId | string;
  title: string;
  createdAt: Date;
  updatedAt: Date;

  personalInfo: {
    name: string;
    address?: string;
    email?: string;
    phone?: string;
    links?: string[];
    aboutMe?: string;
  };

  sections: Section[];
  templateId?: string;
}

export interface Section {
  type: "education" | "work" | "accomplishments" | "skills" | "custom";
  title?: string;
  content: any[];
}
