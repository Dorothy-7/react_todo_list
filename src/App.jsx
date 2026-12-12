import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '掃除', completed: false },
    { id: 2, text: '洗濯', completed: true },
    { id: 3, text: '買い物', completed: false },
  ])

  const [inputText, setInputText] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    const text = inputText.trim()
    if (text === '') return

    const newToDo = { id: crypto.randomUUID(), text: text, completed: false }
    setTodos([...todos, newToDo])
    setInputText('')
  }
  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }
  const handleDelete = (id) => {
    if (window.confirm('本当によろしいですか？')) {
      setTodos(todos.filter((todo) => todo.id !== id))
    }
  }

  const handleEditStart = (todo) => {
    setEditingId(todo.id)
    setEditingText(todo.text)
  }

  const handleEditSave = (e) => {
    e.preventDefault()
    if (editingText.trim() === '') return

    setTodos(
      todos.map((todo) =>
        todo.id === editingId ? { ...todo, text: editingText } : todo,
      ),
    )
    setEditingId(null)
    setEditingText('')
  }

  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = totalCount - completedCount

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

      <p>
        全てのタスク：{totalCount} 完了済み：{completedCount} 未完了：
        {activeCount}
      </p>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {editingId === todo.id ? (
              <form onSubmit={handleEditSave}>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button type="submit">保存</button>
              </form>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                <span>{todo.text}</span>
                <button type="button" onClick={() => handleEditStart(todo)}>
                  編集
                </button>
                <button type="button" onClick={() => handleDelete(todo.id)}>
                  削除
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App