const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('authToken');
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }

  getToken(): string | null {
    return this.token;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Auth
  async register(name: string, email: string, password: string, company?: string) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, company }),
    });
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  }

  async login(email: string, password: string) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  logout() {
    this.setToken(null);
  }

  // Projects
  async getProjects() {
    return this.request('/projects');
  }

  async getProject(id: number) {
    return this.request(`/projects/${id}`);
  }

  async createProject(name: string, address?: string, outdoor_temp?: number) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify({ name, address, outdoor_temp }),
    });
  }

  async updateProject(id: number, data: any) {
    return this.request(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteProject(id: number) {
    return this.request(`/projects/${id}`, {
      method: 'DELETE',
    });
  }

  // Rooms
  async getRooms(projectId: number) {
    return this.request(`/rooms/${projectId}`);
  }

  async createRoom(projectId: number, roomData: any) {
    return this.request(`/rooms/${projectId}`, {
      method: 'POST',
      body: JSON.stringify(roomData),
    });
  }

  async updateRoom(id: number, roomData: any) {
    return this.request(`/rooms/${id}`, {
      method: 'PUT',
      body: JSON.stringify(roomData),
    });
  }

  async deleteRoom(id: number) {
    return this.request(`/rooms/${id}`, {
      method: 'DELETE',
    });
  }

  // Systems
  async getSystems(projectId: number) {
    return this.request(`/systems/${projectId}`);
  }

  async updateSystem(id: number, systemData: any) {
    return this.request(`/systems/${id}`, {
      method: 'PUT',
      body: JSON.stringify(systemData),
    });
  }

  async deleteSystem(id: number) {
    return this.request(`/systems/${id}`, {
      method: 'DELETE',
    });
  }

  // PDF Parsing
  async parsePDF(file: File, projectId?: number) {
    const formData = new FormData();
    formData.append('pdf', file);
    if (projectId) {
      formData.append('project_id', projectId.toString());
    }

    const headers: HeadersInit = {};
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseURL}/parse-pdf`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Export
  getExcelExportURL(projectId: number): string {
    return `${this.baseURL}/export/excel/${projectId}?token=${this.token}`;
  }

  getPDFExportURL(projectId: number): string {
    return `${this.baseURL}/export/pdf/${projectId}?token=${this.token}`;
  }

  async downloadExcel(projectId: number) {
    const headers: HeadersInit = {};
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseURL}/export/excel/${projectId}`, {
      headers,
    });

    if (!response.ok) {
      throw new Error('Export failed');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AirFlow_Project_${projectId}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  async downloadPDF(projectId: number) {
    const headers: HeadersInit = {};
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseURL}/export/pdf/${projectId}`, {
      headers,
    });

    if (!response.ok) {
      throw new Error('Export failed');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AirFlow_Project_${projectId}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}

export const api = new APIClient(API_BASE_URL);
