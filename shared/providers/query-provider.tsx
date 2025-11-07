"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

interface QueryProviderProps {
    children: React.ReactNode;
}

/**
 * Provides React Query client context with optimized configuration
 * @author Lucas Gonzalez
 */
export function QueryProvider({ children }: QueryProviderProps): React.ReactElement {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 1000 * 60,
                        refetchOnWindowFocus: false,
                        retry: (failureCount, error: unknown) => {
                            const httpError = error as { response?: { status?: number } };
                            if (httpError?.response?.status && httpError.response.status >= 400 && httpError.response.status < 500) {
                                return false;
                            }
                            return failureCount < 3;
                        },
                    },
                    mutations: {
                        retry: false,
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}