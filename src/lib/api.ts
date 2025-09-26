const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
}

export interface CreateUserData {
  email: string;
  password: string;
  name?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface CreateNoteData {
  title: string;
  content?: string;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
}

// API Response types
export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface NotesResponse {
  notes: Note[];
  count: number;
}

export interface NoteResponse {
  note: Note;
}

export interface CreateNoteResponse {
  message: string;
  note: Note;
}

export interface UpdateNoteResponse {
  message: string;
  note: Note;
}

export interface DeleteNoteResponse {
  message: string;
}

// API Client class
class ApiClient {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }
    return response.json();
  }

  // Auth endpoints
  async register(data: CreateUserData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return this.handleResponse<AuthResponse>(response);
  }

  async login(data: LoginData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return this.handleResponse<AuthResponse>(response);
  }

  // Notes endpoints
  async getNotes(): Promise<NotesResponse> {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse<NotesResponse>(response);
  }

  async getNote(id: string): Promise<NoteResponse> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse<NoteResponse>(response);
  }

  async createNote(data: CreateNoteData): Promise<CreateNoteResponse> {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<CreateNoteResponse>(response);
  }

  async updateNote(id: string, data: UpdateNoteData): Promise<UpdateNoteResponse> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'PATCH',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<UpdateNoteResponse>(response);
  }

  async deleteNote(id: string): Promise<DeleteNoteResponse> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse<DeleteNoteResponse>(response);
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; environment: string }> {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/health`);
    return this.handleResponse(response);
  }
}

export const api = new ApiClient();
