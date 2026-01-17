import React, { useState } from 'react';

interface GroupFormProps {
  onAddGroup: (name: string) => Promise<void>;
}

export const GroupForm: React.FC<GroupFormProps> = ({ onAddGroup }) => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await onAddGroup(name);
      setName('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="group-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="New group name (e.g., Work, Personal)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Group'}
      </button>
    </form>
  );
};
