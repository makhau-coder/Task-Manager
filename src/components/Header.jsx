import React from 'react'
import add from '../assets/images/Add.png'

const Header = ({onAdd,handleChg,todo}) => {
  return (
    <div id='header' className='h-16 sm:h-20 bg-(--cyan) flex items-center justify-between sticky top-0 z-50 select-none'>
      <div id="logo" className='cursor-pointer w-35 text-xs sm:text-xl font-bold mx-2 sm:mx-3'>Task Manager</div>
      <div id="search" className='flex mr-2 sm:mr-10 items-center'>
        <input type="text" onChange={handleChg} value={todo} className='w-45 sm:w-100 h-8 sm:h-10 rounded-l-md bg-white focus:border-0 focus:outline-0 px-3' />
        <div id="addImg" onClick={onAdd} className='sm:w-9 w-8 h-8 sm:h-10 flex items-center justify-start bg-white rounded-r-md cursor-pointer '>
          <img src={add} className='invert w-8' alt="" />
        </div>
      </div>
    </div>
  )
}

export default Header