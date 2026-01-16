import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Register from "./RegisterPage";

// Crée un QueryClient unique pour cette page
const queryClient = new QueryClient();

export default function RegisterPageWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <Register />
    </QueryClientProvider>
  );
}
