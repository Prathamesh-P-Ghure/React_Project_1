import React, { useState } from 'react'

const Task1 = () => {
    var[value,setvalue] = useState(0)/* here we are reducing 3 lines of code vaiable declaration */
    function changevalue(){
        setvalue(value+1)
    }
    function changevalues(){
        setvalue(value-1)
    }
  return (
    <div>
        <h1>{value}</h1>
      <button onClick={changevalue}>Increment</button>
       <button onClick={changevalues}>decrement</button>
    </div>
  )
}

export default Task1
