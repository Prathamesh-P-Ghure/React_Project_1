import React, { createContext, useContext, useState } from 'react'
import { bookinfo } from '../bookinfo';



var BookContiner = createContext();
const UseContextDemo = () => {
    var[books,setBooks] = useState(bookinfo)
    var removebook = (author) =>{
        var remain_books = books.filter((book) =>{
            return book.author !== author
        })
        setBooks(remain_books);
    }
  return (
    <div>
      <BookContiner.Provider value={{books,removebook}}>
        <List></List>
      </BookContiner.Provider>
    </div>
  )
}
const List =() =>{
    var {books} = useContext(BookContiner);
    return (
        <div>
            {books.map((book) =>{
                return (
                    <div>
                        <SingleBook book = {book}></SingleBook>
                    </div>
                )
            })}
        </div>
    )
}
const SingleBook = ({book}) =>{
    var {removebook} = useContext(BookContiner);
    return(
        <div>
            <h3>{book.title}---{book.author}</h3>
            <button onClick={()=>{removebook(book.author)}}>Remove</button>
        </div>
    )
}

export default UseContextDemo
