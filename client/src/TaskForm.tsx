import React, { useState } from 'react';
import { useApp } from './AppContext';

interface TaskFormProps {
  onAddTask: (title: string, description?: string, deadline?: string, groupId?: number, priority?: string) => Promise<void>;
  groups: any[];
  editingTask?: any;
  onEditTask?: (id: number, updates: any) => Promise<void>;
  onCancelEdit?: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, groups, editingTask, onEditTask, onCancelEdit }) => {
  const [title, setTitle] = useState(editingTask?.title || '');
  const [description, setDescription] = useState(editingTask?.description || '');
  const [deadline, setDeadline] = useState(editingTask?.deadline ? editingTask.deadline.slice(0, 16) : '');
  const [groupId, setGroupId] = useState<number | undefined>(editingTask?.groupId || undefined);
  const [priority, setPriority] = useState(editingTask?.priority || 'medium');
  const [loading, setLoading] = useState(false);

  // Update form when editingTask changes
  React.useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setDeadline(editingTask.deadline ? editingTask.deadline.slice(0, 16) : '');
      setGroupId(editingTask.groupId || undefined);
      setPriority(editingTask.priority || 'medium');
    } else {
      setTitle('');
      setDescription('');
      setDeadline('');
      setGroupId(undefined);
      setPriority('medium');
    }
  }, [editingTask]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      if (editingTask) {
        if (onEditTask) {
          await onEditTask(editingTask.id, {
            title,
            description,
            deadline,
            groupId: groupId || null,
            priority
          });
        }
        onCancelEdit?.();
      } else {
        await onAddTask(title, description, deadline, groupId, priority);
      }
      setTitle('');
      setDescription('');
      setDeadline('');
      setGroupId(undefined);
      setPriority('medium');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-title">
        <h3>{editingTask ? '✏️ Edit Task' : '➕ New Task'}</h3>
        {editingTask && (
          <button type="button" className="cancel-edit-btn" onClick={onCancelEdit}>
            ✕
          </button>
        )}
      </div>
      
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      
      <div className="form-row">
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
      </div>
      
      <select value={groupId || ''} onChange={(e) => setGroupId(e.target.value ? Number(e.target.value) : undefined)}>
        <option value="">📁 No group</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : editingTask ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  );
};
