import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./layouts";
import { RouteError } from "./pages/RouteError";
import { ErrorBoundary } from "./ErrorBoundary";

const DashboardPage = lazy(() => import("./pages/dashboard"));
const TaskPage = lazy(() => import("./pages/task"));
const SettingsPage = lazy(() => import("./pages/settings"));
const NotFoundPage = lazy(() => import("./pages/NotFound"));

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <RouteError />, //Route-level crashes
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: "task",
                element: <TaskPage />
            },
            {
                path: "settings",
                element: <SettingsPage />
            },
            // {
            //     path: "about",
            //     element: <About />
            // },
            // {
            //     path: "contact",
            //     element: <Contact />
            // }
        ]
    },

    {
        path: "*",
        element: <NotFoundPage />
    }
])
export function AppRouter() {
    return (
        <ErrorBoundary> {/*App-level crashes*/}
            <RouterProvider router={router} />
        </ErrorBoundary>
    )
}
