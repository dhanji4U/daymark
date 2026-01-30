import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "@daymark/ui";
import { AxiosError } from "axios";

let lastNetworkErrorToastTime = 0;

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error) => {
            const axiosError = error as AxiosError<{ message: string }>;
            // Only show toast for network errors on queries to avoid spamming 
            // the user for every background fetch failure unless it's critical (connection lost).
            if (axiosError.code === "ERR_NETWORK" || !axiosError.response) {
                const now = Date.now();
                if (now - lastNetworkErrorToastTime > 2000) {
                    toast.error("Unable to connect to the server.");
                    lastNetworkErrorToastTime = now;
                }
            }
        }
    }),
    mutationCache: new MutationCache({
        onSuccess: (data: any) => {
            if (data?.message) {
                toast.success(data.message);
            } else if (data?.success) {
                toast.success("Operation completed successfully.");
            }
        },
        onError: (error) => {
            const axiosError = error as AxiosError<{ message: string }>;

            let message = "An unexpected error occurred";
            let isNetworkError = false;

            if (axiosError.response?.data?.message) {
                // Server returned a specific error message
                message = axiosError.response.data.message;
            } else if (axiosError.code === "ERR_NETWORK" || !axiosError.response) {
                // Network error or server unreachable
                message = "Unable to connect to the server. Please check your internet connection.";
                isNetworkError = true;
            } else if (axiosError.message) {
                // Fallback to axios error message
                message = axiosError.message;
            }

            if (isNetworkError) {
                const now = Date.now();
                if (now - lastNetworkErrorToastTime > 2000) {
                    toast.error(message);
                    lastNetworkErrorToastTime = now;
                }
            } else {
                toast.error(message);
            }
        }
    }),
    defaultOptions: {
        queries: {
            retry: false,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            staleTime: 60_000,
        },
        mutations: {
            retry: false,
        },
    },
});
