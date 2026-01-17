import React from 'react';

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  deadline?: string;
  groupId?: number;
  priority?: string;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number, completed: boolean) => void;
  onDeleteTask: (id: number) => void;
  onEditTask?: (task: Task) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask, onEditTask }) => {
  const formatDeadline = (deadline?: string) => {
    if (!deadline) return '';
    const date = new Date(deadline);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getPriorityIcon = (priority?: string) => {
    switch (priority) {
      case 'high':
        return '🔴';
      case 'low':
        return '🟢';
      default:
        return '🟡';
    }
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
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''} priority-${task.priority || 'medium'}`}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => onToggleTask(task.id, e.target.checked)}
              className="task-checkbox"
              title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
            />
            <div className="task-content">
              <div className="task-title">{task.title}</div>
              {task.description && <div className="task-description">{task.description}</div>}
              <div className="task-meta">
                {task.deadline && (
                  <span className="task-due">
                    📅 {new Date(task.deadline).toLocaleDateString()} {new Date(task.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
                <span className={`priority-badge ${task.priority || 'medium'}`}>
                  {task.priority === 'high' ? '⚡ High' : task.priority === 'low' ? '🌱 Low' : '⚙️ Medium'}
                </span>
              </div>
            </div>
            <div className="task-actions">
              {onEditTask && (
                <button
                  className="edit-btn"
                  onClick={() => onEditTask(task)}
                  title="Edit task"
                >
                  ✏️
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => onDeleteTask(task.id)}
                title="Delete task"
              >
                ✕
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
