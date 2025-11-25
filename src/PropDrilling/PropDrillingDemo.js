import React, { useState } from 'react'
import {bookinfo} from '../bookinfo';
const PropDrillingDemo = () => {
    var[books,setBooks] = useState(bookinfo);
    
    var removebook = (author) =>{
        var remain_books = books.filter((book)=>{
            return book.author !== author
        })
        setBooks(remain_books);
    }
  return (
    <div>
      <List books = {books} removebook = {removebook}></List>
    </div>
  )
}
const List = ({books,removebook}) =>{
    return(
        <div>
            {
                books.map((book) =>{
                    return (
                        <div>
                            <SingleBook book = {book} removebook = {removebook}></SingleBook>
                        </div>
                    )
                })
            }
        </div>
    )
}
const SingleBook = ({book,removebook}) =>{
    return (
        <div>
            <h3>{book.title}---{book.author}</h3>
            <button onClick={()=>{removebook(book.author)}}>Remove Book</button>
        </div>
    )
}
export default PropDrillingDemo
