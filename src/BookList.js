import React from 'react'
var title = "Ideas and opinion"
var imgpath = "https://m.media-amazon.com/images/I/71XEsXS5RlL._AC_UL480_FMwebp_QL65_.jpg"
var author = "Ideas and opinion"
//instead of stroing varibles do one thing create one object and store in it
var info = {name:'prathamesh',age:22,occupation:'Python Developer',photo:''}
var my_car = ['volvo','audi']
const BookList = () => {
  return (
    <div>
      <Book name ='Prathanesh' age='22' occupation = 'Python' gnore = '22 LPA'/ >
      <Book name ='Devendra' age='22' occupation = 'All rounder'/>
    </div>
  )
}
var Book =(everything) =>{
  var{gnore,children} = everything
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
    </div>)
} 
export default BookList

