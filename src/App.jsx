import { useState,useEffect } from 'react'
import Task from './components/Task'
import Header from './components/Header'
import Footer from './components/Footer'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [editId, setEditId] = useState(null)
  const [showAll, setShowAll] = useState(true)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const editHandle = (id) => {
    const itemToEdit = todos.find(item => item.id === id)
    if (!itemToEdit) return
    setTodo(itemToEdit.todo)
    setEditId(id)
  }

  const addHandle = () => {
    if (todo.trim() === "") return

    if (editId) {
      setTodos(prev =>
        prev.map(item =>
          item.id === editId
            ? { ...item, todo }
            : item
        )
      )
      setEditId(null)
      setTodo("")
      return
    }

    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const deleteHandle = (id) => {
    setTodos(prevTodos => prevTodos.filter(item => item.id !== id))
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const taskDone = (id) => {
    setTodos(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isCompleted: !item.isCompleted }
          : item
      )
    )
    if (!showAll) setTodos(prev => prev.filter(item => !item.isCompleted))
  }


  return (
    <>
      <div id="main" className='bg-(--gray) h-screen flex items-center justify-center' >
        <div id="content" className='bg-black h-screen sm:h-[90vh] w-150 flex-col overflow-hidden sm:rounded-md overflow-y-auto no-scrollbar relative'>
          <Header
            todo={todo}
            onAdd={addHandle}
            handleChg={handleChange}
          />
          <Task
            todo={todo}
            todos={showAll ? todos : todos.filter(item => !item.isCompleted)}
            onDelete={deleteHandle}
            onEdit={editHandle}
            onHandleCheck={taskDone}
          />
          <Footer
            showAll={showAll}
            setShowAll={setShowAll}
          />
        </div>
      </div>
    </>
  )
}

export default App