export type Item = {
  id: string;
  name: string;
  type: "Lost" | "Found";
  location: string;
  description: string;
};