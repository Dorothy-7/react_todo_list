import React from 'react'
import { useState } from 'react'

export const TodoForm = ({ onAdd }) => {
  const [inputText, setInputText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = inputText.trim()
    if (text === '') return

    onAdd(text)
    setInputText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button type="submit">保存</button>
    </form>
  )
}
