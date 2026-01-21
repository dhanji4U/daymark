import { Link } from "@daymark/ui";

export default function NotFound() {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-background text-foreground">
            <h1 className="text-9xl font-bold text-foreground-subtle mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-foreground mb-2">Page not found</h2>
            <p className="text-foreground-muted mb-8 max-w-md text-center">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <Link href="/" >
                Return Home
            </Link>
        </div>
    );
};
