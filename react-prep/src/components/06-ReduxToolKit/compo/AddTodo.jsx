import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

const AddTodo = () => {
  const [text, setText] = useState("")
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (text.trim() === "") return
    dispatch(addTodo(text))
    setText("")
  }

  return (
    <>
    <h1 className='bg-amber-500 mt-20'>06-ReduxToolKit</h1>
    <div className="max-w-md mx-auto mt-1 p-4 bg-white rounded-2xl shadow-md">

      <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">

        Add a New Task
      </h2>
      <div className="flex items-center gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="text-black flex-1 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 "
          type="text"
          placeholder="Write your task..."
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>
    </div>
    </>
  )
}

export default AddTodo
