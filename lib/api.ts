import type { ContactFormValues } from "@/lib/contact-schema"

// URL base da API Java (Spring Boot). Configure em .env.local:
// NEXT_PUBLIC_API_URL=http://localhost:8080
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"

export interface ApiResponse {
  success: boolean
  message: string
}

export class ApiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ApiError"
  }
}

/**
 * Envia os dados do formulário de contato para o backend, que por sua vez
 * dispara o email via Resend. Lança ApiError com uma mensagem amigável
 * em caso de falha (rede, validação do servidor ou erro no envio).
 */
export async function sendContactMessage(data: ContactFormValues): Promise<ApiResponse> {
  let response: Response

  try {
    response = await fetch(`${API_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
  } catch {
    throw new ApiError("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.")
  }

  let body: Partial<ApiResponse> | null = null
  try {
    body = await response.json()
  } catch {
    // resposta sem corpo JSON
  }

  if (!response.ok) {
    throw new ApiError(body?.message ?? "Não foi possível enviar sua mensagem. Tente novamente mais tarde.")
  }

  return {
    success: body?.success ?? true,
    message: body?.message ?? "Mensagem enviada com sucesso!",
  }
}
