import { Button } from "@daymark/ui";
import { Link } from "react-router-dom";

export const NotFound = () => {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-foreground">
            <h1 className="text-9xl font-bold text-surface-raised mb-4">404</h1>
            <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
            <p className="text-foreground-muted mb-8 max-w-md text-center">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <Button asChild variant="primary" size="lg">
                <Link to="/">
                    Return Home
                </Link>
            </Button>
        </div>
    );
};
