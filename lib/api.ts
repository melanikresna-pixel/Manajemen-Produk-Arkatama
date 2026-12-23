import { getToken, type AuthUser } from "@/lib/auth";

export type { AuthUser };

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  brand?: string;
  stock?: number;
  thumbnail?: string;
  images?: string[];
};

type ListResult = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const BASE_URL = "https://dummyjson.com";

function headers(): HeadersInit {
  const token = getToken();
  const h: HeadersInit = { "Content-Type": "application/json" };
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

async function request<T>(input: RequestInfo | URL, init: RequestInit = {}): Promise<T> {
  const res = await fetch(typeof input === "string" ? input : input.toString(), {
    ...init,
    headers: { ...headers(), ...(init.headers || {}) },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Gagal memuat data (${res.status})`);
  }
  return res.json();
}

export const productApi = {
  list: (params?: { q?: string; limit?: number; skip?: number }) => {
    const url = new URL(`${BASE_URL}/products${params?.q ? "/search" : ""}`);
    if (params?.q) url.searchParams.set("q", params.q);
    url.searchParams.set("limit", String(params?.limit ?? 10));
    url.searchParams.set("skip", String(params?.skip ?? 0));
    return request<ListResult>(url);
  },
  get: (id: number | string) => request<Product>(`${BASE_URL}/products/${id}`),
  create: (data: {
    title: string;
    price: number;
    description: string;
    category?: string;
    thumbnail?: string;
  }) =>
    request<Product>(`${BASE_URL}/products/add`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: number | string, data: Partial<Product>) =>
    request<Product>(`${BASE_URL}/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  remove: (id: number | string) =>
    request<{ id: number; isDeleted: boolean }>(
      `${BASE_URL}/products/${id}`,
      { method: "DELETE" }
    ),
};

export const authApi = {
  login: async (username: string, password: string) => {
    const res = await request<{
      id: number;
      username: string;
      email: string;
      accessToken: string;
    }>(
      `${BASE_URL}/auth/login`,
      {
        method: "POST",
        body: JSON.stringify({ username, password }),
      }
    );
    return {
      id: res.id,
      username: res.username,
      email: res.email,
      token: res.accessToken,
    } as AuthUser;
  },
};
