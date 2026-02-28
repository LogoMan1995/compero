// Лёгкий wrapper вокруг fetch, позже можно заменить на axios

export interface ApiOptions extends RequestInit {
  query?: Record<string, string | number | boolean | undefined>;
}

export async function apiRequest<TResponse>(
  path: string,
  { query, headers, ...init }: ApiOptions = {}
): Promise<TResponse> {
  const url = new URL(path, typeof window === "undefined" ? "http://localhost" : window.location.origin);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const response = await fetch(url.toString(), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as TResponse;
}

