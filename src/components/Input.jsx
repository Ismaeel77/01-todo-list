import { useState } from "react";

const Input = ({taskList, setTaskList}) => {

  const [input, setInput] = useState("")

  const handleTaskList = (e) => {
    e.preventDefault();
    setTaskList([...taskList, input])
    setInput("")
  }


  return (
    <div className="input-container">
      <h2 className="text-xl pt-10">Add a Task</h2>
      <div>
        <form className="py-10">
          <input 
            className="border rounded p-2 "
            type="text"
            placeholder="Add a Task"
            value={input}
            onChange={(e) => {setInput(e.target.value)}}
          />
          <button 
            className="rounded border-indigo-500 bg-indigo-500 p-2 text-white"
            onClick={handleTaskList}>
            Add task
          </button>
        </form>
      </div>
    </div>
  )
}

export default Input;