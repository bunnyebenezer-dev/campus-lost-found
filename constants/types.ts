export type ItemCategory =
  | "Electronics"
  | "ID Card"
  | "Wallet"
  | "Keys"
  | "Bag"
  | "Books"
  | "Clothing"
  | "Other";

export type Item = {
  id: string;
  name: string;
  type: "Lost" | "Found";
  category: ItemCategory;
  location: string;
  description: string;

  dateCreated: string;
  image?: string;
  contact?: string;
};