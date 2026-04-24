function TaskItem({ task, onToggle, onDelete }) {
  const isDone = task.status === 'done';
  
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className={`task-item ${isDone ? 'done' : ''}`}>
      <div className="task-content">
        <button 
          className="btn-icon" 
          onClick={() => onToggle(task._id, task.status)}
          aria-label={isDone ? "Mark as pending" : "Mark as done"}
        >
          {isDone ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-check">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-uncheck">
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
          )}
        </button>
        
        <div>
          <div className="task-title">{task.title}</div>
          {task.dueDate && (
            <div className="task-date">Due: {formatDate(task.dueDate)}</div>
          )}
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="btn-icon" 
          onClick={() => onDelete(task._id)}
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-delete">
            <path d="M3 6h18"></path>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
