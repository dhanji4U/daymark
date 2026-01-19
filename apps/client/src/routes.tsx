import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./layouts";

const DashboardPage = lazy(() => import("./pages/dashboard"));
const TaskPage = lazy(() => import("./pages/task"));

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { path: "/", element: <DashboardPage /> },
            { path: "/task", element: <TaskPage /> },
        ]
    },
]);

export function AppRouter() {
    return <RouterProvider router={router} />
}