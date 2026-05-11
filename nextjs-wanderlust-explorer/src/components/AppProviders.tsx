"use client";

import { FavoritesProvider } from "@/context/favorites-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <FavoritesProvider>{children}</FavoritesProvider>;
}
