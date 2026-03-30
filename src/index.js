import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";

import App from "./App";
import Root from "./Componants/Root/Root";
import AuthLayout from "./Layouts/AuthLayout/AuthLayout";
import Home from "./Layouts/Home/Home";
import About from "./Pages/About/About";
import CatagoryNewse from "./Pages/CatagoryNewse/CatagoryNewse";
import ErrorPage from "./Pages/Errorpage/ErrorPage";
import Login from "./Pages/Login/Login";
import NewsDetails from "./Pages/NewsDetails/NewsDetails";
import Register from "./Pages/Register/Register";
import PrivateRoute from "./PrivateRoute/PrivateRoute";
import AuthProvider from "./Provider/AuthProvider";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        children: [
          {
            path: "",
            element: <Navigate to={"/category/01"}></Navigate>,
          },
          {
            path: "/category/:id",
            element: <CatagoryNewse />,
            loader: ({ params }) =>
              fetch(
                `https://openapi.programming-hero.com/api/news/category/${params.id}`
              ),
          },
        ],
      },
      {
        path: "/about",
        element: <About></About>,
      },
    ],
  },
  {
    path: "/news/:id",
    element: (
      <PrivateRoute>
        <NewsDetails></NewsDetails>
      </PrivateRoute>
    ),
    loader: ({ params }) =>
      fetch(`https://openapi.programming-hero.com/api/news/${params.id}`),
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
]);

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
    </AuthProvider>
  </StrictMode>
);
