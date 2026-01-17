import React from 'react';

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  deadline?: string;
  groupId?: number;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number, completed: boolean) => void;
  onDeleteTask: (id: number) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask }) => {
  const formatDeadline = (deadline?: string) => {
    if (!deadline) return '';
    const date = new Date(deadline);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTasksWithoutDeadline = () => tasks.filter(t => !t.deadline);
  const getTasksWithDeadline = () => tasks.filter(t => t.deadline).sort((a, b) => new Date(a.deadline || 0).getTime() - new Date(b.deadline || 0).getTime());

  const allTasks = [...getTasksWithDeadline(), ...getTasksWithoutDeadline()];

  return (
    <div className="task-list">
      {allTasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Create one to get started!</p>
      ) : (
        allTasks.map((task) => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-header">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={(e) => onToggleTask(task.id, e.target.checked)}
                className="task-checkbox"
              />
              <div className="task-content">
                <h3>{task.title}</h3>
                {task.description && <p>{task.description}</p>}
                {task.deadline && (
                  <span className="deadline">Due: {formatDeadline(task.deadline)}</span>
                )}
              </div>
            </div>
            <button
              className="delete-btn"
              onClick={() => onDeleteTask(task.id)}
              title="Delete task"
            >
              ✕
            </button>
          </div>
        ))
      )}
    </div>
  );
};
