const API_URL = 'https://www.tgsmontadordemoveis.com.br/api.php';
const API_SECRET = 'tgs-api-secreto-2024';

export async function getData<T>(resource: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}?resource=${resource}`);
    if (!res.ok) return null;
    const text = await res.text();
    if (!text || text === 'null') return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export async function setData(resource: string, data: unknown): Promise<void> {
  const res = await fetch(`${API_URL}?resource=${resource}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_SECRET}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(err.error ?? `Erro HTTP ${res.status}`);
  }
}
