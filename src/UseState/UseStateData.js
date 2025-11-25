import React from 'react'

const UseStateData = () => {
    var name = 'prathamesh'
    var changename = () =>{
        console.log(name);
        name = 'Devendra';
        console.log(name)
    }
   /* function changename(){
    console.log(name)
    name = 'namrata'
    console.log(name)
   } insetad of arrow we can use this normal function  */
  return (
    <div>
      <h1>{name}</h1>
      <button onClick={changename}>Change Name</button>
    </div>
  )
}

export default UseStateData
