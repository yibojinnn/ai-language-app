export let savedItems: string[] = [];

export const addSavedItem = (item: string) => {
  if (!savedItems.includes(item)) {
    savedItems.push(item);
  }
};

export const removeSavedItem = (item: string) => {
  savedItems = savedItems.filter((saved) => saved !== item);
};

export const isItemSaved = (item: string) => {
  return savedItems.includes(item);
};
