// Troque pelo IP da sua máquina na rede local (ex: 192.168.1.100)
const API_URL = 'http://192.168.1.8:3000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensagem || 'Erro na requisição');
  }

  return data;
}

export function listarHerois() {
  return request('/herois');
}

export function criarHeroi(heroi) {
  return request('/herois', {
    method: 'POST',
    body: JSON.stringify(heroi),
  });
}

export function atualizarHeroi(id, heroi) {
  return request(`/herois/${id}`, {
    method: 'PUT',
    body: JSON.stringify(heroi),
  });
}

export function deletarHeroi(id) {
  return request(`/herois/${id}`, {
    method: 'DELETE',
  });
}
