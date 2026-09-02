const API_URL = import.meta.env.VITE_API_URL

export async function getCurrentUser() {
  const res = await fetch(`${API_URL}/profile/me`, {
    method: 'GET',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  })
  if (!res.ok) throw new Error('No se pudo obtener el perfil')
  return res.json()
}

export async function updateProfile(data: { name?: string; email?: string }) {
  const res = await fetch(`${API_URL}/profile/me`, {
    method: 'PUT',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('No se pudo actualizar el perfil')
  return res.json()
}

export async function deleteAccount() {
  const res = await fetch(`${API_URL}/profile/me`, {
    method: 'DELETE',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  })
  if (!res.ok) throw new Error('No se pudo eliminar la cuenta')
  return res.json()
}