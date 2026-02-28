import type { ReactNode } from "react";

interface ReactQueryProviderProps {
  children: ReactNode;
}

// TODO: обернуть в настоящий TanStack QueryClientProvider
export function ReactQueryProvider({ children }: ReactQueryProviderProps) {
  return <>{children}</>;
}

