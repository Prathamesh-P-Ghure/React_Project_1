import React from 'react'
import { useRef } from 'react'

const UseRefDemo = () => {
    var my_div = useRef(null);
    var h1container = useRef(null);
    var my_form = useRef(null)
    var changediv = () =>{
        my_div.current.style.border = "5px solid black"
    }
    var changeh1 = () =>{
        h1container.current.style.backgroundColor = 'orange'
    }
    var change_something = () =>{
        my_form.current.children[0].value = "Prathu";
        my_form.current.children[1].value = "br";
        my_form.current.children[2].value = "Chirag";
        my_form.current.children[3].value = "br";
        my_form.current.children[4].value = "Bharti Mam";
        // my_form.current.children[5].value = "br";

    }
  return (
    <div ref={my_div} onClick={changediv}>
      <h1 ref={h1container} onClick={changeh1}>Welcome to programmming world !</h1>
      <form ref={my_form}>
        <input type='text' id='first'></input><br></br>
        <input type='text' id='second'></input><br></br>
        <input type='text' id='third'></input>
      </form>
      <button onClick={change_something}>Add</button>
    </div>
  )
}

export default UseRefDemo
