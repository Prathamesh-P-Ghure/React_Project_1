import React from 'react'

var bookinfo = [{title:'Aniket',author:'XYZ'},
    {
        title:'Sai',author:'XYZ1'
    },
    {
        title:'Yash',author:'XYZ2'
    },
    {
        title:'Namrata',author:'XYZ3'
    }
]/* i have created my own array */
const BookList2 = () => {
  return (
    <div>
        {
            bookinfo.map((book) =>{
                var{title,author,gnore,children} = book
                return (
                    <>
                    {/* <Book2 title={title} author = {author}></Book2> still we can minimize code by using*/}
                    <Book2 {...book}></Book2>
                    {/* now same thing i can do it  by creating seperate files */}
                    </>
                )
            })
        }
        {/* insted of going following way use map for more convienvce */}
      {/* <Book2 title = {bookinfo[0].title} author = {bookinfo[0].author}></Book2>
      <Book2 title = {bookinfo[1].title} author = {bookinfo[1].author}></Book2>
      <Book2 title = {bookinfo[2].title} author = {bookinfo[2].author}></Book2> */}
    </div>
  )
}
var Book2 =(everything) =>{
  var{title,author,gnore,children} = everything
  return(
    <div>
      {/* <h1>{title}</h1>
      <img src={imgpath} alt='not found'></img>
  
    <h3>{author}</h3>
    <p>{info.name}   {info.age}   {info.occupation}</p>
    <h4>My Dream Cars Are {my_car[0]} {my_car[1]}</h4> */}
    <h1>{everything.name}</h1>
    <h2>{everything.age}</h2>
    <h3>{everything.occupation}</h3>
    <h4>{gnore}</h4>
    <img>{everything.photo}</img>
    <h5>{everything.title}</h5>
    <p>{everything.author}</p>
    </div>)
}
export default BookList2