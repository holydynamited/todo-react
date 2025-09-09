export function ShowTasks({ taskList }) {
  return (
    <div className='task-list'>
      {taskList.map((task, index) => (
        <div key={index} className="task-item">
          {task}
        </div>
      ))}
    </div>
  );
}