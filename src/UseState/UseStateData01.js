import React, { useState } from 'react'

const UseStateData01 = () => {
    // var name = 'Prathamesh'
    var[name,setName] = useState('Prathamesh')
    var changeName = () =>{
        console.log(name);
        setName('Devendra')
        console.log(name);
    }
  return (
    <div>
      <h1>{name}</h1>
      <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default UseStateData01
