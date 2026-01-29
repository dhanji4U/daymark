import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "@daymark/ui";
import { AxiosError } from "axios";

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error) => {
            const axiosError = error as AxiosError<{ message: string }>;
            // Only show toast for network errors on queries to avoid spamming 
            // the user for every background fetch failure unless it's critical (connection lost).
            if (axiosError.code === "ERR_NETWORK" || !axiosError.response) {
                toast.error("Unable to connect to the server.");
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

            if (axiosError.response?.data?.message) {
                // Server returned a specific error message
                message = axiosError.response.data.message;
            } else if (axiosError.code === "ERR_NETWORK" || !axiosError.response) {
                // Network error or server unreachable
                message = "Unable to connect to the server. Please check your internet connection.";
            } else if (axiosError.message) {
                // Fallback to axios error message
                message = axiosError.message;
            }

            toast.error(message);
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
