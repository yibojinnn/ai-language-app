import { Slot } from 'expo-router';
import { SavedItemsProvider } from '../contexts/SavedItemsContext';

export default function RootLayout() {
  return (
    <SavedItemsProvider>
      <Slot />
    </SavedItemsProvider>
  );
}
