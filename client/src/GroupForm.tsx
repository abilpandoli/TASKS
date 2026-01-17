import React, { useState } from 'react';

interface GroupFormProps {
  onAddGroup: (name: string) => Promise<void>;
}

export const GroupForm: React.FC<GroupFormProps> = ({ onAddGroup }) => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError('');
    try {
      await onAddGroup(name);
      setName('');
    } catch (err) {
      setError('Failed to add group. Please try again.');
      console.error('Error adding group:', err);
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
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};
