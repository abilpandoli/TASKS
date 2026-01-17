import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from './api';

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  deadline?: string;
  groupId?: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

interface TaskGroup {
  id: number;
  name: string;
  userId: number;
  tasks: Task[];
  createdAt: string;
  updatedAt: string;
}

interface AppContextType {
  tasks: Task[];
  groups: TaskGroup[];
  loading: boolean;
  fetchTasks: () => Promise<void>;
  fetchGroups: () => Promise<void>;
  addTask: (title: string, description?: string, deadline?: string, groupId?: number) => Promise<void>;
  updateTask: (id: number, updates: any) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  addGroup: (name: string) => Promise<void>;
  deleteGroup: (id: number) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [groups, setGroups] = useState<TaskGroup[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.getTasks();
      setTasks(response.data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchGroups = async () => {
    try {
      setLoading(true);
      const response = await api.getGroups();
      setGroups(response.data);
    } catch (err) {
      console.error('Failed to fetch groups:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title: string, description?: string, deadline?: string, groupId?: number, priority?: string) => {
    try {
      const response = await api.createTask(title, description, deadline, groupId, priority);
      setTasks([...tasks, response.data]);
    } catch (err) {
      console.error('Failed to create task:', err);
      throw err;
    }
  };

  const updateTask = async (id: number, updates: any) => {
    try {
      const response = await api.updateTask(id, updates);
      setTasks(tasks.map(t => t.id === id ? response.data : t));
    } catch (err) {
      console.error('Failed to update task:', err);
      throw err;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      throw err;
    }
  };

  const addGroup = async (name: string) => {
    try {
      const response = await api.createGroup(name);
      setGroups([...groups, response.data]);
    } catch (err) {
      console.error('Failed to create group:', err);
      throw err;
    }
  };

  const deleteGroup = async (id: number) => {
    try {
      await api.deleteGroup(id);
      setGroups(groups.filter(g => g.id !== id));
    } catch (err) {
      console.error('Failed to delete group:', err);
      throw err;
    }
  };

  return (
    <AppContext.Provider value={{ tasks, groups, loading, fetchTasks, fetchGroups, addTask, updateTask, deleteTask, addGroup, deleteGroup }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
