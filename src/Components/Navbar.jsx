import React from 'react'

const Navbar = (props) => {
  return (
    <div style={{backgroundColor:props.color}} className=' bg-pink-600 flex gap-10 items-center justify-between mb-1'>
        <div className='flex'>
            <h1>{props.title}</h1>
        </div>
        <div className='flex gap-10'>
            {props.links.map(function(elem){
                return <h3>{elem}</h3>
            })}
            
        </div>
    </div>
  )
}

export default Navbar