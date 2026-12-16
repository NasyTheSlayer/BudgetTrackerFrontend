import {
  ShouldRevalidateFunction,
  createBrowserRouter,
} from "react-router-dom";
import Layout from "../pages/Layout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import Transactions from "../pages/Transactions";
import Categories from "../pages/Categories";
import { transactionAction, transactionLoader } from "./transactions.data";
import { categoriesAction, categoryLoader } from "./categories.data";
import Auth from "../pages/Auth";
import ProtectedRoute from "../components/ProtectedRoute";

const shouldRevalidate: ShouldRevalidateFunction = ({
  actionResult,
  defaultShouldRevalidate,
}) => actionResult?.ok !== false && defaultShouldRevalidate;

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/transactions",
          action: transactionAction,
          loader: transactionLoader,
          shouldRevalidate,
          element: (
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          ),
        },
        {
          path: "/categories",
          action: categoriesAction,
          loader: categoryLoader,
          shouldRevalidate,
          element: (
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          ),
        },
        {
          path: "/auth",
          element: <Auth />,
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
);
