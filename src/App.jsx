import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '掃除', complited: false },
    { id: 2, text: '洗濯', complited: true },
    { id: 3, text: '買い物', complited: false },
  ])

  return (
    <div>
      <h1>Todo List</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  )
}
export default App
