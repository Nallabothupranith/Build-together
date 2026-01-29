import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LandingLayout } from "./Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingLayout />,
  },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
