import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { CartProvider } from "@/components/Context";
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>

      <Slot />
      </CartProvider>
    </QueryClientProvider>
  );
}
