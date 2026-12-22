import axios from "axios";

// Usa a mensagem em português da API quando o erro é esperado (403, 404 ou 409)
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (
    axios.isAxiosError<{ message?: string }>(error) &&
    error.response &&
    [403, 404, 409].includes(error.response.status)
  ) {
    return error.response.data.message ?? fallback;
  }
  return fallback;
}
