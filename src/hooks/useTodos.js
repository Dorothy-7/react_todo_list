import { useState } from 'react'

export const useTodos = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: '掃除', completed: false },
    { id: 2, text: '洗濯', completed: true },
    { id: 3, text: '買い物', completed: false },
  ])

  const addTodo = (text) => {
    const newTodo = { id: crypto.randomUUID(), text: text, completed: false }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const updateTodo = (id, text) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: text } : todo)),
    )
  }

  return { todos, addTodo, toggleTodo, deleteTodo, updateTodo }
}
