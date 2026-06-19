export interface User {
  id: string
  name: string
  email: string
  role: 'Admin' | 'User' | 'Editor'
  status: 'Activo' | 'Inactivo' | 'Pendiente'
  lastLogin: string
}