import React from 'react'
import deletepng from '../assets/images/Delete.png'
import edit from '../assets/images/Edit.png'

const Task = ({todo, todos, onDelete, onEdit, onHandleCheck}) => {
  return (
    <>
      {todos.map((item) => (
        <div key={item.id}
          className='pl-2 sm:pl-3 bg-(--gray) text-white min-h-12.5 sm:min-h-17.5 my-3 mx-4 rounded-md flex justify-between items-center'
        >
          <div className={item.isCompleted?'line-through ml-3 my-2.5 sm:text-base text-xs':'ml-3 my-2.5 sm:text-base text-xs select-none'}>
            {item.todo}
          </div>

          <div className='select-none buttonArea flex justify-center items-center mx-5 my-2 gap-1.5 sm:gap-3'>
            <img
              onClick={() => onEdit(item.id)}
              className='w-4 h-4 sm:w-5 sm:h-5 cursor-pointer'
              src={edit}
              alt=''
            />
            <img
              onClick={() => onDelete(item.id)}
              className='w-4 h-4 sm:w-5 sm:h-5.25 cursor-pointer'
              src={deletepng}
              alt=''
            />
            <input type="checkbox" checked={item.isCompleted} onChange={() => onHandleCheck(item.id)} className='w-3 h-3 sm:w-4 sm:h-4 cursor-pointer '/>
          </div>
        </div>
      ))}
    </>
  )
}

export default Task
