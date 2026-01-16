const Board = ({task, index, taskList, setTaskList}) => {

  const handleDelete = () => {
    let removedItem = taskList.indexOf(task)
    taskList.splice(removedItem, 1)
    setTaskList((currentTask => currentTask.filter(todo => index === removedItem)))
  }

  return (
    <div className="board-container border rounded p-5">
      <h3 className="text-2xl">{task}</h3>
      <button 
        className="bg-red-500 p-2 text-white my-3"
        onClick={handleDelete}
        >
        Delete
      </button>
    </div>
  )
}

export default Board;