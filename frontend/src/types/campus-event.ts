export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
  owner: string;
  createdAt?: string;
  updatedAt?: string;
}

export type EventPayload = Omit<
  CampusEvent,
  "_id" | "owner" | "createdAt" | "updatedAt"
>;
