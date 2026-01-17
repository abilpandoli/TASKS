import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { AuthPage } from './AuthPage';
import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { GroupForm } from './GroupForm';
import { CalendarView } from './CalendarView';
import { api } from './api';

const AppContent: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { tasks, groups, loading, fetchTasks, fetchGroups, addTask, updateTask, deleteTask, addGroup, deleteGroup } = useApp();
  const [selectedDate, setSelectedDate] = useState(() => {
    const saved = localStorage.getItem('lastViewedDate');
    const date = saved ? new Date(saved) : new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  });
  const [editingTask, setEditingTask] = useState<any>(null);
  const [sidePanel, setSidePanel] = useState<'tasks' | 'groups'>('tasks');

  // Save last viewed date whenever it changes
  useEffect(() => {
    localStorage.setItem('lastViewedDate', selectedDate.toISOString());
  }, [selectedDate]);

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

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    setSidePanel('tasks');
    window.scrollTo(0, 0);
  };

  const handleUpdateTask = async (id: number, updates: any) => {
    await updateTask(id, updates);
    setEditingTask(null);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const getTasksForSelectedDate = () => {
    return tasks.filter(task => {
      if (!task.deadline) return false;
      const taskDate = new Date(task.deadline);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === selectedDate.getTime();
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isToday = selectedDate.getTime() === today.getTime();

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>📝 TODO App</h1>
        <div className="header-actions">
          {!isToday && (
            <button className="today-nav-btn" onClick={() => setSelectedDate(new Date())}>
              📅 Back to Today
            </button>
          )}
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <div className="layout-container">
        {/* LEFT PANEL - NAVIGATION & GROUPS */}
        <aside className="left-panel">
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${sidePanel === 'tasks' ? 'active' : ''}`}
              onClick={() => setSidePanel('tasks')}
            >
              📋 Tasks
            </button>
            <button
              className={`nav-tab ${sidePanel === 'groups' ? 'active' : ''}`}
              onClick={() => setSidePanel('groups')}
            >
              📁 Groups ({groups.length})
            </button>
          </nav>

          {sidePanel === 'groups' && (
            <div className="groups-section">
              <GroupForm onAddGroup={addGroup} />
              <div className="groups-list">
                {groups.length === 0 ? (
                  <p className="empty-groups">No groups yet. Create one!</p>
                ) : (
                  groups.map(g => (
                    <div key={g.id} className="group-item">
                      <span className="group-name">📦 {g.name}</span>
                      <span className="group-count">{g.tasks.length}</span>
                      <button
                        className="delete-group-btn"
                        onClick={() => deleteGroup(g.id)}
                        title="Delete group"
                      >
                        🗑️
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </aside>

        {/* CENTER PANEL - CALENDAR VIEW */}
        <main className="center-panel">
          <CalendarView
            tasks={tasks}
            onSelectDate={setSelectedDate}
            selectedDate={selectedDate}
          />

          {/* TASKS FOR SELECTED DATE */}
          <div className="selected-date-tasks">
            <div className="date-header">
              <h3>
                {isToday ? '🌟 Today' : selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              <span className="task-count">{getTasksForSelectedDate().length} tasks</span>
            </div>
            {loading ? (
              <p className="loading">Loading...</p>
            ) : getTasksForSelectedDate().length === 0 ? (
              <p className="no-tasks-today">No tasks for this date</p>
            ) : (
              <TaskList
                tasks={getTasksForSelectedDate()}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            )}
          </div>
        </main>

        {/* RIGHT PANEL - CREATE/EDIT TASK */}
        <aside className="right-panel">
          <TaskForm
            onAddTask={addTask}
            groups={groups}
            editingTask={editingTask}
            onEditTask={handleUpdateTask}
            onCancelEdit={handleCancelEdit}
          />
        </aside>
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
    localStorage.removeItem('lastViewedDate');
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
