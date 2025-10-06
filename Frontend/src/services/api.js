const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async createRoom(roomId, password) {
    return this.request('/rooms', {
      method: 'POST',
      body: JSON.stringify({ roomId, password }),
    });
  }

  async joinRoom(roomId, password) {
    return this.request('/rooms/join', {
      method: 'POST',
      body: JSON.stringify({ roomId, password }),
    });
  }
  
  async getRoomState(roomId) {
    return this.request(`/rooms/${roomId}`, {
      method: 'GET',
    });
  }

  // NOTE: runCode correctly passes 'input' (stdin)
  async runCode(code, language, input) {
    return this.request('/compiler/compile', {
      method: 'POST',
      body: JSON.stringify({ code, language, stdin: input }),
    });
  }
}

export default new ApiService();