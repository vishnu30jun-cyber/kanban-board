export interface Task {
  _id: string;
  title: string;
  description: string;
  status: "todo" | "inprogress" | "done";
  order: number;
  version: number;
  updatedBy?: string;
}