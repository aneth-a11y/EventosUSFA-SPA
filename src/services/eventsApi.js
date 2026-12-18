
const API_URL = 'https://eventosusfa-api-r4ha.onrender.com/api/events';

// Listar eventos
export async function getEvents() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error al consultar eventos: ${response.status}`);
  }

  return await response.json();
}

// Registrar un evento
export async function createEvent(eventData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(eventData)
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Error al registrar el evento');
    error.status = response.status;
    error.errors = data.errors || {};
    throw error;
  }

  return data;
}

// Actualizar un evento
export async function updateEvent(id, eventData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(eventData)
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Error al actualizar el evento');
    error.status = response.status;
    error.errors = data.errors || {};
    throw error;
  }

  return data;
}
