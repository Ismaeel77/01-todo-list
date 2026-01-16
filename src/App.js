import { useState } from 'react';
import Input from './components/Input';
import './App.css';
import Board from './components/Board';

function App() {
  const [taskList, setTaskList] = useState([])

  console.log(taskList)
  
  return (
    <div className="App container mx-auto">
      <Input taskList={taskList} setTaskList={setTaskList} />
      <div className='grid grid-cols-3 gap-4'>
        {
          taskList.map((task,index) => (
            <Board 
              key={index}
              task={task}
              index={index}
              taskList={taskList} // to update the task list
              setTaskList={setTaskList} // to update the task list
            />
          ))
        }
      </div>
    </div>
  )
}

export default App;
