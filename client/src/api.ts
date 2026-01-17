import axios, { AxiosInstance } from 'axios';

const API_URL = 'http://localhost:3000';

class APIClient {
  client: AxiosInstance;
  token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Load token from localStorage
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      this.setToken(savedToken);
    }

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Auth
  signup(email: string, password: string) {
    return this.client.post('/auth/signup', { email, password });
  }

  login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  // Tasks
  getTasks() {
    return this.client.get('/tasks');
  }

  createTask(title: string, description?: string, deadline?: string, groupId?: number, priority?: string) {
    return this.client.post('/tasks', { title, description, deadline, groupId, priority });
  }

  updateTask(id: number, updates: any) {
    return this.client.patch(`/tasks/${id}`, updates);
  }

  deleteTask(id: number) {
    return this.client.delete(`/tasks/${id}`);
  }

  // Groups
  getGroups() {
    return this.client.get('/tasks/groups');
  }

  createGroup(name: string) {
    return this.client.post('/tasks/groups', { name });
  }

  deleteGroup(id: number) {
    return this.client.delete(`/tasks/groups/${id}`);
  }
}

export const api = new APIClient();
