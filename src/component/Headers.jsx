import React from 'react'

// import './App.css'
function Header() {
  return (
    <>
      <div>
       
        <h1>Header</h1>
        <div className='headsection'>
          <nav className='navdiv'>
            <a href=''>Menu</a>
            <a href=''>location</a>
             <a href=''>About</a>
            <a href=''>contect</a>
           
              <button className="login w-100" >
                login
              </button>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Header;
