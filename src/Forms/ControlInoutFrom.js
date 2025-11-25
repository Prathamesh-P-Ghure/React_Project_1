import React from 'react'
import { useState } from 'react'

const ControlInoutFrom = () => {
    var[uname,setUname] = useState("");
    var[uemail,setUemail] = useState("");
    var[uage,setUage] = useState("");
    var[user,setUser] = useState([])
    var changename=(event)=>{
        setUname(event.target.value)
    }
    var changeemail=(event)=>{
        setUemail(event.target.value)
    }
    var changeage=(event)=>{
        setUage(event.target.value)
    }
    var handleSubmit=(event)=>{
        event.preventDefault();
        if(uname&&uage&&uemail)
        {
            var person = {uname,uemail,uage}
            setUser((p) =>{return [...p,person]});
            setUname("")
            setUage("")
            setUemail("")
        }
    }
  return (
    <div>
    <form onSubmit={handleSubmit}>
        <h3>Form</h3>
        <label>Enter Name:-</label>
      <input type='text' id='unmae' onChange={changename} value={uname}></input>
        <label>Enter Email:-</label>
      <input type='email' id='uemail' onChange={changeemail} value={uemail}></input>
        <label>Enter Age:-</label>
      <input type='number' id='uage' onChange={changeage} value={uage}></input>
      <input type='submit' value='Submit'></input>
    </form>
    <h1>{uname}----{uemail}-----{uage}</h1>
    {user.map((user)=>{
            return(<h4>{user.uname}----{user.uemail}----{user.uage}</h4>)
    })}
    </div>
  )
}

export default ControlInoutFrom
