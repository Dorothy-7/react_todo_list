import './App.css'
import { useTodos } from './hooks/useTodos'
import { TodoForm } from './components/TodoForm'
import { TodoCount } from './components/TodoCount'
import { TodoList } from './components/TodoList'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, updateTodo } = useTodos()

  const handleDelete = (id) => {
    if (window.confirm('本当によろしいですか？')) {
      deleteTodo(id)
    }
  }

  return (
    <div className="app">
      <h1>Todo List</h1>

      <TodoForm onAdd={addTodo} />
      <TodoCount todos={todos} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={handleDelete}
        onUpdate={updateTodo}
      />
    </div>
  )
}

export default App
