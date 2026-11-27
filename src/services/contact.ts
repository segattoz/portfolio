import { site } from '@/config/site';
import { profile } from '@/data/profile';
import type { ContactMessage } from '@/types';
export async function sendContact(message: ContactMessage): Promise<'webhook' | 'email'> {
  if (
    message.name.trim().length < 2 ||
    message.subject.trim().length < 3 ||
    message.message.trim().length < 10
  ) {
    throw new Error(
      'Preencha nome e assunto, e escreva uma mensagem com pelo menos 10 caracteres.',
    );
  }
  if (site.webhookUrl) {
    // O endpoint deve validar dados, limitar requisições e permitir CORS na origem do site.
    const response = await fetch(site.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok)
      throw new Error('Não foi possível enviar agora. Tente novamente ou use o e-mail direto.');
    return 'webhook';
  }
  if (!profile.email) throw new Error('O contato por e-mail ainda não está configurado.');
  const body = `Nome: ${message.name}\nE-mail: ${message.email}\n\n${message.message}`;
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(body)}`;
  return 'email';
}
