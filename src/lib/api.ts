export interface ProductOverride {
  price?: number;
  discountPrice?: number;
  discountPercent?: number;
  updatedAt?: string;
}

export interface SiteSettings {
  companyName?: string;
  phone?: string;
  email?: string;
  address?: string;
  telegramUrl?: string;
  whatsappUrl?: string;
}

export interface ApiCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  image: string;
}

export interface CustomerUser {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: "customer" | "admin";
}

export interface AdminOrder {
  id: string;
  status: "new" | "confirmed" | "shipping" | "delivered" | "cancelled";
  total: number;
  customer?: { fullName?: string; phone?: string; email?: string };
  createdAt: string;
}

export interface AdminUser {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: string;
  createdAt: string;
}

const API_URL = import.meta.env.VITE_API_URL || "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    const fallback = `API error: ${response.status}`;
    let errorMessage = fallback;
    try {
      const parsed = await response.json();
      errorMessage =
        typeof parsed?.message === "string" && parsed.message.trim()
          ? parsed.message
          : fallback;
    } catch {
      const text = await response.text().catch(() => "");
      errorMessage = text || fallback;
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<T>;
}

export async function fetchSettings(): Promise<SiteSettings> {
  return request<SiteSettings>("/settings");
}

export async function fetchCategories(): Promise<ApiCategory[]> {
  return request<ApiCategory[]>("/categories");
}

export async function fetchProductOverrides(): Promise<Record<string, ProductOverride>> {
  return request<Record<string, ProductOverride>>("/products/overrides");
}

export async function adminLogin(email: string, password: string): Promise<{ token: string }> {
  return request<{ token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerCustomer(payload: {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}): Promise<{ token: string; user: CustomerUser }> {
  return request<{ token: string; user: CustomerUser }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function loginCustomer(email: string, password: string): Promise<{ token: string; user: CustomerUser }> {
  return request<{ token: string; user: CustomerUser }>("/auth/customer-login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchMe(token: string): Promise<CustomerUser | { email: string; role: "admin" }> {
  return request<CustomerUser | { email: string; role: "admin" }>("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function updateProductOverride(
  token: string,
  productId: string,
  payload: ProductOverride
): Promise<void> {
  await request(`/admin/products/${productId}/override`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function createOrder(payload: {
  items: Array<{ productId: string; name: string; quantity: number; unitPrice: number }>;
  total: number;
  customer?: { name?: string; phone?: string };
  note?: string;
  token: string;
}): Promise<{ id: string }> {
  return request<{ id: string }>("/orders", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${payload.token}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function fetchCustomProducts(): Promise<unknown[]> {
  return request<unknown[]>("/products");
}

export async function createAdminProduct(token: string, payload: Record<string, unknown>): Promise<unknown> {
  return request("/admin/products", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProduct(token: string, productId: string, payload: Record<string, unknown>): Promise<unknown> {
  return request(`/admin/products/${productId}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminProduct(token: string, productId: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`/admin/products/${productId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAdminOrders(token: string): Promise<AdminOrder[]> {
  return request<AdminOrder[]>("/admin/orders", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateOrderStatus(
  token: string,
  orderId: string,
  status: AdminOrder["status"]
): Promise<AdminOrder> {
  return request<AdminOrder>(`/admin/orders/${orderId}/status`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status }),
  });
}

export async function fetchAdminUsers(token: string): Promise<AdminUser[]> {
  return request<AdminUser[]>("/admin/users", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateAdminSettings(token: string, payload: SiteSettings): Promise<SiteSettings> {
  return request<SiteSettings>("/admin/settings", {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function createAdminCategory(token: string, payload: ApiCategory): Promise<ApiCategory> {
  return request<ApiCategory>("/admin/categories", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminCategory(token: string, categoryId: string, payload: Partial<ApiCategory>): Promise<ApiCategory> {
  return request<ApiCategory>(`/admin/categories/${categoryId}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminCategory(token: string, categoryId: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`/admin/categories/${categoryId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function uploadAdminImage(token: string, file: File): Promise<{ url: string; filename: string }> {
  const formData = new FormData();
  formData.append("image", file);
  const response = await fetch(`${API_URL}/admin/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  if (!response.ok) {
    throw new Error("Rasm yuklashda xatolik");
  }
  return response.json() as Promise<{ url: string; filename: string }>;
}

export async function uploadAdminVideo(token: string, file: File): Promise<{ url: string; filename: string }> {
  const formData = new FormData();
  formData.append("video", file);
  const response = await fetch(`${API_URL}/admin/upload-video`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  if (!response.ok) {
    throw new Error("Video yuklashda xatolik");
  }
  return response.json() as Promise<{ url: string; filename: string }>;
}
