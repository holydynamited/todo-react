import React from 'react';
import { useState } from 'react';
import { ShowTasks } from './ShowTasks';

export function ToDo() {


  const [taskInput, setTaskInput] = useState("");
  const [taskList, setTaskList] = useState([]);


  function saveInput(event) {
    setTaskInput(event.target.value)
  }

  function saveTask() {
    if (taskInput !== "") {
      const newTaskList = [...taskList, taskInput];
      setTaskList(newTaskList);
      setTaskInput("");
    
    }

    

    

   
  }

 

  return (
    <>
      <div className="todo-container">
        <input
          type="text"
          placeholder="Add a new task"
          value={taskInput}
          className="todo-input"
          onChange={saveInput}
        />
        <button onClick={saveTask} className="todo-button">
          Add
        </button>
      </div>

      <div className='task-list'>
       <ShowTasks taskList={taskList} setTaskList={setTaskList}/>

      </div>
    </>
  );
}

