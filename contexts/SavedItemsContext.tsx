import React, { createContext, useContext, useState, ReactNode } from 'react';

type SavedItemsContextType = {
  savedItems: string[];
  addSavedItem: (item: string) => void;
  removeSavedItem: (item: string) => void;
  isItemSaved: (item: string) => boolean;
};

const SavedItemsContext = createContext<SavedItemsContextType | undefined>(undefined);

export function SavedItemsProvider({ children }: { children: ReactNode }) {
  const [savedItems, setSavedItems] = useState<string[]>([]);

  const addSavedItem = (item: string) => {
    setSavedItems((prev) => {
      if (prev.includes(item)) return prev;
      return [...prev, item];
    });
  };

  const removeSavedItem = (item: string) => {
    setSavedItems((prev) => prev.filter((saved) => saved !== item));
  };

  const isItemSaved = (item: string) => {
    return savedItems.includes(item);
  };

  return (
    <SavedItemsContext.Provider
      value={{ savedItems, addSavedItem, removeSavedItem, isItemSaved }}
    >
      {children}
    </SavedItemsContext.Provider>
  );
}

export function useSavedItems() {
  const context = useContext(SavedItemsContext);
  if (!context) {
    throw new Error('useSavedItems must be used within a SavedItemsProvider');
  }
  return context;
}