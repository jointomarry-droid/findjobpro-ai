import { config } from './config'

interface PocketBaseAuth {
  token: string
  user: {
    id: string
    email: string
    name: string
    role: string
    avatar: string
  }
}

class PocketBaseClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  setToken(token: string | null) {
    this.token = token
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (this.token) {
      headers['Authorization'] = this.token
    }
    return headers
  }

  async authWithPassword(email: string, password: string): Promise<PocketBaseAuth> {
    const response = await fetch(`${this.baseUrl}/api/collections/users/auth-with-password`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ identity: email, password }),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Authentication failed')
    }
    return response.json()
  }

  async createUser(data: {
    email: string
    password: string
    passwordConfirm: string
    name: string
    role: string
  }): Promise<{ record: PocketBaseAuth['user'] }> {
    const response = await fetch(`${this.baseUrl}/api/collections/users/create`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'User creation failed')
    }
    return response.json()
  }

  async authRefresh(): Promise<PocketBaseAuth> {
    const response = await fetch(`${this.baseUrl}/api/collections/users/auth-refresh`, {
      method: 'POST',
      headers: this.getHeaders(),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Auth refresh failed')
    }
    return response.json()
  }

  async getList(collection: string, params?: Record<string, string | number>) {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        searchParams.set(key, String(value))
      })
    }
    const url = `${this.baseUrl}/api/collections/${collection}/records?${searchParams.toString()}`
    const response = await fetch(url, { headers: this.getHeaders() })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch records')
    }
    return response.json()
  }

  async getOne(collection: string, id: string) {
    const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records/${id}`, {
      headers: this.getHeaders(),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch record')
    }
    return response.json()
  }

  async create(collection: string, data: Record<string, unknown>) {
    const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create record')
    }
    return response.json()
  }

  async update(collection: string, id: string, data: Record<string, unknown>) {
    const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records/${id}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to update record')
    }
    return response.json()
  }

  async delete(collection: string, id: string) {
    const response = await fetch(`${this.baseUrl}/api/collections/${collection}/records/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to delete record')
    }
    return response.json()
  }
}

const globalForPocketBase = globalThis as unknown as {
  pocketbase: PocketBaseClient | undefined
}

export const pocketbase = globalForPocketBase.pocketbase ?? new PocketBaseClient(config.pocketbaseUrl)

if (process.env.NODE_ENV !== 'production') globalForPocketBase.pocketbase = pocketbase

export default pocketbase
