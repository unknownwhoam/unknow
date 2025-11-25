const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000";

type RequestOptions = {
  path: string;
  config?: RequestInit;
};

async function request<T>({ path, config }: RequestOptions): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...config,
  });

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json() as Promise<T>;
}

export function getRequest<T>(path: string) {
  return request<T>({ path, config: { method: "GET" } });
}

export function postRequest<TInput, TOutput>(path: string, body: TInput) {
  return request<TOutput>({
    path,
    config: {
      method: "POST",
      body: JSON.stringify(body),
    },
  });
}

