// Route-level crashes
import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export function RouteError() {
    const error = useRouteError();

    if (isRouteErrorResponse(error)) {
        return (
            <div className="h-screen flex flex-col items-center justify-center text-center bg-background">
                <h1 className="text-3xl font-bold text-foreground">{error.status}</h1>
                <p className="mt-2 text-foreground-muted">{error.statusText}</p>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col items-center justify-center text-center bg-background">
            <h1 className="text-2xl font-bold text-error-500">Something went wrong</h1>
            <p className="mt-2 text-foreground-muted">
                {(error as Error)?.message ?? "Unknown error"}
            </p>
        </div>
    );
}
