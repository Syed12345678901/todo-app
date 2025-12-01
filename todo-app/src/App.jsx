import { useState } from 'react';

function App () {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState("")

//   const addTask = () => { 
//     if (input === '') return;
//     setTasks([...tasks, input]);
//     setInput("");
// }
const addTask = () => {
  if (input === "") return;

  setTasks([...tasks, {text: input, completed: false}])
  setInput("")
  }
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }
  const toggleTask = (index) => {
    setTasks(tasks.map((task, i) => i === index ? {...task, completed: !task.completed} : task))
  }

  return(
    <div style={{padding: '20px'}}>
      <h2 style={{padding: '20px'}}>Todo-app</h2>
      <input 
      value={input}
      onChange= {(e) => (setInput(e.target.value))}
      placeholder='enter task'
      />
      <button onClick={addTask}>Add button</button>
      
      <ul>
        {tasks.map((task, index) => (
          <li key={index}
              style={{textDecoration: task.completed ? "line-through":"none"}}>
          {task.text} 
          <button onClick={() => deleteTask(index)}>Delete</button>
          <button onClick={() => toggleTask(index)}>Toggle</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;