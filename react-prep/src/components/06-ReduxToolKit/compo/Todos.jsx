import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../features/todo/todoSlice'

const Todos = () => {
  const todos = useSelector(state => state.todos)
  const dispatch = useDispatch()

  // Track which todo is being edited + the text
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState("")

  const handleEdit = (todo) => {
    setEditingId(todo.id)
    setEditText(todo.text) // prefill input with old text
  }

  const handleUpdate = (id) => {
    if (editText.trim() === "") return
    dispatch(updateTodo({ id, text: editText }))
    setEditingId(null) // close edit mode
    setEditText("")
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Todo List
      </h2>
      <ul className="space-y-3">
        {todos.map(todo => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-200 transition"
          >
            {editingId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="flex-1 border text-black border-gray-300 rounded-lg px-2 py-1 mr-2"
              />
            ) : (
              <span className="text-gray-700 font-medium flex-1">{todo.text}</span>
            )}

            <div className="flex gap-2">
              {editingId === todo.id ? (
                <button
                  onClick={() => handleUpdate(todo.id)}
                  className="px-2 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(todo)}
                  className="px-2 py-1 text-sm bg-blue-500 text-amber-50 rounded-lg hover:bg-blue-600 transition"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="px-2 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todos
