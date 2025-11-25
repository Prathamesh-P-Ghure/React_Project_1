import React, { useState } from 'react'
import { useEffect } from 'react';
const UseEffectGitHub = () => {
    var[results,setResults] = useState([]);
    useEffect(()=>{loaddata();})

    var loaddata = async()=>{
        var response = await fetch('https://api.github.com/users');
        var data = await response.json();
        setResults(data)
    }
  return (
    <div>
      <table>
        <thead>
            <tr>
                <th>User Id</th>
                <th>User Name</th>
                <th>User Image</th>
                <th>User Profile</th>
            </tr>
        </thead>
        <tbody>
            {results.map((user) =>{
                var{id,login,avatar_url,html_url} = user
            return <tr>
                <td>{id}</td>
                <td>{login}</td>
                <td><img src={avatar_url} alt='NA' width="100px" height="100px"></img></td>
                <td><a href={html_url}>Click here to visit profile</a></td>
            </tr>
            
            })}
            
        </tbody>
      </table>
    </div>
  )
}

export default UseEffectGitHub
