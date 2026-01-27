import React from 'react'

const Footer = ({showAll, setShowAll}) => {
  return (
    <div onClick={()=> setShowAll(!showAll)} className='bg-black text-(--cyan) sm:h-15 h-12 sticky bottom-0 z-51 flex justify-between items-center p-2 select-none'>
      <div id="showAll" className='ml-1.5 sm:text-xl sm:ml-4 italic cursor-pointer'>{showAll ? "Hide Completed Tasks" : "Show All Tasks"}</div>
    </div>
  )
}

export default Footer
