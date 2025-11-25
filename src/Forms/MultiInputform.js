import React, { useState } from 'react'

const MultiInputform = () => {
    var[person,setPerson] = useState({uname:'',upass:'',uemail:'',uage:''})
    var [people,setPeople] = useState([]);
    var changedata = (event) =>{
      console.log(event.target.id)
      console.log(event.target.value)
      var key = event.target.id
      var value = event.target.value
      setPerson({...person,[key]:value});
    }
    var handleSubmit = (event)=>{
      event.preventDefault();
      if(person.uname && person.uemail && person.upass && person.uage)
      {
        setPeople((p) =>{return [...p,person]})
      }
      setPerson({uname:'',upass:'',uemail:'',uage:''});
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3>Form</h3>
        <label>Enter Name:-</label>
      <input type='text' id='uname' onChange={changedata} value={person.uname}></input>
        <label>Enter Email:-</label>
      <input type='email' id='uemail' onChange={changedata} value={person.uemail}></input>
        <label>Enter Pasword:-</label>
      <input type='password' id='upass' onChange={changedata} value={person.upass}></input>
        <label>Enter Age:-</label>
      <input type='number' id='uage' onChange={changedata} value={person.uage}></input>

      <input type='submit' value='Submit'></input>
    </form>
    <h3>{person.uname}----{person.upass}----{person.uemail}-----{person.uage}</h3>
    {people.map((person) =>{
      return(<div>
        <h2>{person.uname}---{person.upass}---{person.uemail}---{person.uage}</h2>
        </div>
      )
    })}
    </div>
  )
}

export default MultiInputform
