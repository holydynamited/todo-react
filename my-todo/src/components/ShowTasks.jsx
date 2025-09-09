export function ShowTasks({ taskList,setTaskList }) {
  
   function deleteTask(index) {
     const newTaskList = taskList.filter(( _,i) => i !== index);
     setTaskList(newTaskList);
   }

  return (
    <div className='task-list'>
      {taskList.map((task, index) => (
        <div key={index} className="task-item">
          {task}
          <button className="delete-button"
          onClick={() => deleteTask(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}