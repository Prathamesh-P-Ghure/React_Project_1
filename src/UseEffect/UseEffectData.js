import React, { useEffect } from 'react'
import { useState } from 'react'

const UseEffectData = () => {
    useEffect(() => {alert('Refreshing')},[])
    var [name,setName] = useState('Chirag')
    var changename=()=>{
        setName('Prathamesh')
    }
  return (
    <div>
        <h2>{name}</h2>
        <button onClick={changename}>Change Name</button>
      <h1>This is use state effect</h1>
    </div>
  )
}

export default UseEffectData
