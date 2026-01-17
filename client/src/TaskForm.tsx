import React, { useState } from 'react';
import { useApp } from './AppContext';

interface TaskFormProps {
  onAddTask: (title: string, description?: string, deadline?: string, groupId?: number) => Promise<void>;
  groups: any[];
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, groups }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [groupId, setGroupId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      await onAddTask(title, description, deadline, groupId);
      setTitle('');
      setDescription('');
      setDeadline('');
      setGroupId(undefined);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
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
      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <select value={groupId || ''} onChange={(e) => setGroupId(e.target.value ? Number(e.target.value) : undefined)}>
        <option value="">No group</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};
