

const getAllReadListFromLocalDB = ()=>{
    const allReadList = localStorage.getItem("readList");

    if(allReadList) return JSON.parse(allReadList);

    return [];

}

const addReadListToLocalDB = (book)=>{
    const allBooks = getAllReadListFromLocalDB();
    const isAlreadyExist = allBooks.find((item) => item.bookId === book.bookId);
    if(!isAlreadyExist){
        allBooks.push(book);
        localStorage.setItem("readList", JSON.stringify(allBooks));

    }

}

const getAllWishListToLocalDB = ()=>{
    const allWishList = localStorage.getItem("wishList");
    if(allWishList) return JSON.parse(allWishList);

    return [];
}

const addWishListToLocalDB = (book)=>{
    const allBooksWish = getAllWishListToLocalDB();
    const isAlreadyExistWish = allBooksWish.find((item) => item.bookId === book.bookId);
    if(!isAlreadyExistWish){
        allBooksWish.push(book);
        localStorage.setItem("wishList", JSON.stringify(allBooksWish));

    }
    
}


export {getAllReadListFromLocalDB, addReadListToLocalDB, getAllWishListToLocalDB, addWishListToLocalDB};