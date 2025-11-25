import React, { useReducer } from 'react'

const ReducerCounter = () => {
  var reducer = (count,action) =>{
    console.log(count,'count')
    console.log(action,'action');
  switch(action)
  {
    case"Add":return count += 1;
    case"Sub":return count -= 1;
    default:return 0;
  }
  }
  var[count,dispatchCount] = useReducer(reducer,0)
  console.log(useReducer);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{dispatchCount("Add")}}>Add</button>
      <button onClick={() =>{dispatchCount("Sub")}}>Subtract</button>
    </div>
  )
}
export default ReducerCounter
