import axios from "axios";

// Usa a mensagem em português da API quando o erro é esperado (404 ou 409)
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (
    axios.isAxiosError<{ message?: string }>(error) &&
    (error.response?.status === 404 || error.response?.status === 409)
  ) {
    return error.response.data.message ?? fallback;
  }
  return fallback;
}
