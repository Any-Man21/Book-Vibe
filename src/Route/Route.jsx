import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Books from "../pages/Homepage/books/Books";
import Homepage from "../pages/Homepage/Homepage";
import ErrorPage from "../pages/Homepage/Errorpage/Errorpage";
import BookDetails from "../pages/Homepage/BookDetails/BookDetails";
import PagesToRead from "../pages/Homepage/PagesToRead/PagesToRead";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "books",
        element: <Books />,
      },
      {
        path: "/read",
        element: <PagesToRead />,
      },
      {
        path: "/bookDetails/:id",
        element: <BookDetails />,
        loader: () => fetch("/booksData.json"),
      },
    ],
    errorElement: <ErrorPage />,
  },
]);
