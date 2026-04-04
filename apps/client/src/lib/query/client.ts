import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "@daymark/ui";

let lastErrorToastTime = 0;

function getErrorMessage(error: unknown) {
    if (error instanceof Error && error.message) {
        return error.message;
    }

    if (typeof error === "string" && error.trim()) {
        return error;
    }

    if (typeof error === "object" && error !== null && "message" in error) {
        const message = (error as { message?: unknown }).message;
        if (typeof message === "string" && message.trim()) {
            return message;
        }
    }

    return "An unexpected error occurred";
}

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error) => {
            const now = Date.now();
            if (now - lastErrorToastTime > 2000) {
                toast.error(getErrorMessage(error));
                lastErrorToastTime = now;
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
            toast.error(getErrorMessage(error));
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
