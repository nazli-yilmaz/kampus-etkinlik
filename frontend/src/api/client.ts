import axios from "axios";

export const TOKEN_STORAGE_KEY = "token";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Sunucuya ulaşılamadı.";
    }

    switch (error.response.status) {
      case 401:
        return "Giriş yapmalısınız.";
      case 403:
        return "Bu etkinlik size ait değil.";
      case 404:
        return "Kayıt bulunamadı.";
      default: {
        const backendMessage = (
          error.response.data as { error?: { message?: string } } | undefined
        )?.error?.message;
        return backendMessage || "Bir hata oluştu.";
      }
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Bir hata oluştu.";
}

export default apiClient;
