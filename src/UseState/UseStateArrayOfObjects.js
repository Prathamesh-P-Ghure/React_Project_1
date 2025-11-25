import React from 'react'
import { useState } from 'react'
import {bookinfo} from '../bookinfo'
const UseStateArrayOfObjects = () => {
    var[books,setbook] = useState(bookinfo)
    var removeBooks = () =>{
      setbook([]);
    }
    var addallbooks = () =>{
      setbook(bookinfo);
    }
    var removesinglebook=(title)=>{
      setbook(books.filter((book)=>book.title !== title));
    }
  return (
    <div>
      if(books.length!=0){
        <button onClick={removeBooks}>Remove All Books</button>
      }else{
        <button onClick={addallbooks}>Add All Books</button>
      }
      <table>
        <thead>
            <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Remove</th>
            </tr>
        </thead>
        <tbody>
            {books.map((book)=>{
                var{title,author} = book;
                return(
                    <tr>
                        <td>{title}</td>
                        <td>{author}</td>
                        <td><button onClick={()=> removesinglebook(book.title)}>Delete</button></td>
                    </tr>
                )
            })}
        </tbody>
      </table>
    </div>
  )
}

export default UseStateArrayOfObjects
