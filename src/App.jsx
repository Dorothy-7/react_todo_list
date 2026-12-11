import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '掃除', completed: false },
    { id: 2, text: '洗濯', completed: true },
    { id: 3, text: '買い物', completed: false },
  ])

  const [inputText, setInputText] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    const text = inputText.trim()
    if (text === '') return

    const newToDo = { id: crypto.randomUUID(), text: text, completed: false }
    setTodos([...todos, newToDo])
    setInputText('')
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit">保存</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  )
}
export default App
