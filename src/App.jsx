import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setshowfinished] = useState()

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }

  }, [])


  const savetoLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const togglefinished = (e) => {
    setshowfinished(!showfinished)
  
  }


  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    console.log(todos)
    savetoLS()

  }
  const handleEdit = (e, id) => {
    const t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    savetoLS()

  }
  const handleDelete = (e, id) => {

    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    savetoLS()

  }


  const handleChange = (e) => {
    setTodo(e.target.value)

  }
  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;

    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    savetoLS()

  }




  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-indigo-100 min-h-[80vh]">
        <div className="addtodo my-5">
          <h2 className='font-bold text-xl'>Add Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-1/2 bg-white' />
          <button onClick={handleAdd} disabled= {todo.length<3} className='bg-indigo-600 hover:bg-slate-800 px-5 text-white py-0.5 rounded-md mx-3' >Save</button>
        </div>
        <input onChange={togglefinished} className='m-5' type="checkbox" checked={showfinished} id=""  />Showfinished

        <h2 className='font-bold text-xl'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div>No Todos to display</div>}
          {todos.map(item => {
            return (showfinished|| !item.isCompleted) && <div key={item.id} className="todo flex w-1/2 justify-between my-3">
              <input onChange={handlecheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
              <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-indigo-600 hover:bg-slate-800 px-5 text-white py-1 rounded-md mx-1'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-indigo-600 hover:bg-slate-800 px-5 text-white py-1 rounded-md mx-1'>Delete</button>
              </div>

            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default App
