import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

import { Item } from "@/constants/types";

type ItemContextType = {
  items: Item[];
  addItem: (item: Item) => void;
};

const ItemContext = createContext<ItemContextType | undefined>(
  undefined
);

export function ItemProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<Item[]>([]);

  const addItem = (item: Item) => {
    setItems((currentItems) => [
      ...currentItems,
      item,
    ]);
  };

  return (
    <ItemContext.Provider
      value={{
        items,
        addItem,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
}

export function useItems() {
  const context = useContext(ItemContext);

  if (!context) {
    throw new Error(
      "useItems must be used inside ItemProvider"
    );
  }

  return context;
}