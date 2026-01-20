import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./layouts";

const DashboardPage = lazy(() => import("./pages/dashboard"));
const TaskPage = lazy(() => import("./pages/task"));
const NotFoundPage = lazy(() => import("./pages/NotFound").then(module => ({ default: module.NotFound })));

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { path: "/", element: <DashboardPage /> },
            { path: "/tasks", element: <TaskPage /> },
        ]
    },
    { path: "*", element: <NotFoundPage /> }
]);

export function AppRouter() {
    return <RouterProvider router={router} />
}