import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { AuthPage } from './AuthPage';
import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { GroupForm } from './GroupForm';
import { api } from './api';

const AppContent: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { tasks, groups, loading, fetchTasks, fetchGroups, addTask, updateTask, deleteTask, addGroup } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'today' | 'pending' | 'groups'>('all');

  useEffect(() => {
    fetchTasks();
    fetchGroups();
  }, []);

  const handleToggleTask = async (id: number, completed: boolean) => {
    await updateTask(id, { completed });
  };

  const handleDeleteTask = async (id: number) => {
    await deleteTask(id);
  };

  const getFilteredTasks = () => {
    if (activeTab === 'today') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tasks.filter(t => t.deadline && new Date(t.deadline) >= today && new Date(t.deadline) < tomorrow);
    }
    if (activeTab === 'pending') {
      return tasks.filter(t => !t.completed);
    }
    return tasks;
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 TODO App</h1>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="content">
        <div className="sidebar">
          <nav className="tabs">
            <button className={`tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
              All Tasks
            </button>
            <button className={`tab ${activeTab === 'today' ? 'active' : ''}`} onClick={() => setActiveTab('today')}>
              Today
            </button>
            <button className={`tab ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
              Pending
            </button>
            <button className={`tab ${activeTab === 'groups' ? 'active' : ''}`} onClick={() => setActiveTab('groups')}>
              Groups ({groups.length})
            </button>
          </nav>

          {activeTab === 'groups' && (
            <div className="groups-section">
              <h3>Task Groups</h3>
              <GroupForm onAddGroup={addGroup} />
              <div className="groups-list">
                {groups.map(g => (
                  <div key={g.id} className="group-item">
                    <span className="group-name">{g.name}</span>
                    <span className="group-count">{g.tasks.length}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <main className="main-content">
          {activeTab !== 'groups' && (
            <>
              <TaskForm onAddTask={addTask} groups={groups} />
              {loading && <p className="loading">Loading...</p>}
              {!loading && <TaskList tasks={getFilteredTasks()} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [userId, setUserId] = useState<number | null>(null);

  const handleLogin = (newToken: string, newUserId: number) => {
    setToken(newToken);
    setUserId(newUserId);
  };

  const handleLogout = () => {
    api.clearToken();
    setToken(null);
    setUserId(null);
  };

  return (
    <>
      {token ? (
        <AppProvider>
          <AppContent onLogout={handleLogout} />
        </AppProvider>
      ) : (
        <AuthPage onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;
