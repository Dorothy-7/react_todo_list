import React from 'react'
import { useState } from 'react'

export const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editingText, setEditingText] = useState('')

  const handleEditStart = () => {
    setEditingText(todo.text)
    setIsEditing(true)
  }

  const handleEditSave = (e) => {
    e.preventDefault()
    const text = editingText.trim()
    if (text === '') return

    onUpdate(todo.id, text)
    setIsEditing(false)
  }

  return (
    <li className="todo-item">
      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleEditSave}>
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
            onChange={() => onToggle(todo.id)}
          />
          <span className="todo-text">{todo.text}</span>

          <button type="button" onClick={handleEditStart}>
            編集
          </button>

          <button type="button" onClick={() => onDelete(todo.id)}>
            削除
          </button>
        </>
      )}
    </li>
  )
}
