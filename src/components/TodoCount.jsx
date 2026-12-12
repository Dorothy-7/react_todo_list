import React from 'react'

export const TodoCount = ({ todos }) => {
  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = totalCount - completedCount

  return (
    <p className="todo-count">
      全てのタスク：{totalCount}
      完了済み：{completedCount}
      未完了：{activeCount}
    </p>
  )
}
