const API_URL = 'http://localhost:5000/api';

// Usuarios
export const fetchUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) {
    throw new Error('Error al cargar usuarios');
  }
  return response.json();
};

export const createUser = async (userData: any) => {
  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    throw new Error('Error al crear usuario');
  }
  return response.json();
};

export const updateUser = async (id: string, userData: any) => {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    throw new Error('Error al actualizar usuario');
  }
  return response.json();
};

export const deleteUser = async (id: string) => {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Error al eliminar usuario');
  }
  return response.json();
};

// Estadísticas y gráficos
export const fetchSalesStats = async () => {
  const response = await fetch(`${API_URL}/stats/sales`);
  if (!response.ok) {
    throw new Error('Error al cargar estadísticas de ventas');
  }
  return response.json();
};

export const fetchDashboardSummary = async () => {
  const response = await fetch(`${API_URL}/stats/summary`);
  if (!response.ok) {
    throw new Error('Error al cargar resumen del dashboard');
  }
  return response.json();
};