import React from 'react'
import NikeIcon from './NikeIcon'



function Maincontent() {
  return (
    <>
    <div  className='maincontetdiv'>
      {/* <h1>Maincontent</h1> */}
  <NikeIcon/>
    <div className='textdiv'>
      <h1>YOUR FEET DESERVE THE BEST</h1>
      <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
       <span className=''>
      <button>shop now</button>
      <button>Categury</button>
    </span>
    </div>
    <div className='imgcontainer'>
       <img src="src/component/shose.jpg" alt="shose" />
    </div>
     
   
    </div>
     
    </>
  )
}

export default Maincontent