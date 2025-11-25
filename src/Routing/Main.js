import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Main = () => {
  return (
    <div>
      {/* <h1>This is home component</h1> */}
      <Link to="/" className='navbar'>Main</Link>
      <Link to="/about" className='navbar'>About</Link>
      <Link to="/feedback" className='navbar'>Feedback</Link>
      <Link to="/product" className='navbar'>Product</Link>
      <Outlet></Outlet>
    </div>
  )
}

export default Main
