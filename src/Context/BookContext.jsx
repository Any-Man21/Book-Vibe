import React, { createContext, useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import {
  addReadListToLocalDB,
  getAllReadListFromLocalDB,
} from "../Utils/LocalDB";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [storedBooks, setStoredBooks] = useState(() =>
    getAllReadListFromLocalDB(),
  );
  const [wishList, setWishList] = useState([]);

  useEffect(() => {
    const getReadListFromLocalDB = getAllReadListFromLocalDB();
    setStoredBooks(getReadListFromLocalDB);
  }, []);

  const handleMarkAsRead = (currentBook) => {
    addReadListToLocalDB(currentBook);
    const isExistingBook = storedBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistingBook) {
      toast.error("You have already read this book");
    } else {
      setStoredBooks([...storedBooks, currentBook]);
      toast.success(`You have read ${currentBook.bookName}`);
    }
  };

  const handleWishList = (currentBook) => {
    const isExistingInReadList = storedBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistingInReadList) {
      toast.error(`You have already read ${currentBook.bookName}`);
      return;
    }
    const isExistingBook = wishList.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistingBook) {
      toast.error(
        `You have already added ${currentBook.bookName} to your wishlist`,
      );
    } else {
      setWishList([...wishList, currentBook]);
      toast.success(`You have added ${currentBook.bookName} to your wishlist`);
    }
  };

  const data = {
    storedBooks,
    handleMarkAsRead,
    setStoredBooks,
    wishList,
    handleWishList,
    setWishList,
  };
  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
