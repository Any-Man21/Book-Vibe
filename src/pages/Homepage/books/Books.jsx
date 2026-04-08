import React, { useContext, useState } from "react";
import { BookContext } from "../../../Context/BookContext";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadList from "../../../Context/listedBooks/ListedReadList";
import ListedWishList from "../../../Context/listedBooks/ListedWishList";

const Books = () => {
  const { storedBooks, wishList } = useContext(BookContext);
  console.log(storedBooks, wishList);
  const [sortingType, setSortingType] = useState("");

  return (
    <div className="container mx-auto my-6">
      <div className="dropdown dropdown-start">
        <div tabIndex={0} role="button" className="btn m-1">
          Sort By: {sortingType} ⬇️
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li onClick={() => setSortingType("Pages")}>
            <a>Pages</a>
          </li>
          <li onClick={() => setSortingType("Rating")}>
            <a>Rating</a>
          </li>
        </ul>
      </div>
      <div className="text-center">
        <Tabs>
          <TabList>
            <Tab>Read List</Tab>
            <Tab>Wish List</Tab>
          </TabList>

          <TabPanel>
            <ListedReadList sortingType={sortingType}></ListedReadList>
          </TabPanel>
          <TabPanel>
            <ListedWishList sortingType={sortingType}></ListedWishList>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};

export default Books;
