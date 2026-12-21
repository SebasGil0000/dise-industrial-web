export interface ContactDraft {
  name: string;
  company?: string;
  email?: string;
  service: string;
  location?: string;
  details: string;
  website?: string;
  page?: string;
}

export function formatContactIdentity(name: string, company?: string): string {
  const cleanName = name.trim();
  const cleanCompany = (company || '').trim();
  return cleanCompany ? `${cleanName} — ${cleanCompany}` : cleanName;
}

export function buildWhatsAppMessage(draft: ContactDraft): string {
  const lines = [
    'Hola DISE Industrial, solicito información o cotización.',
    `Nombre: ${draft.name.trim()}`,
  ];
  if (draft.company && draft.company.trim()) {
    lines.push(`Empresa: ${draft.company.trim()}`);
  }
  lines.push(`Servicio: ${draft.service.trim()}`);
  lines.push(`Necesidad: ${draft.details.trim()}`);
  if (draft.location && draft.location.trim()) {
    lines.push(`Ubicación: ${draft.location.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface SubmitResult {
  ok: boolean;
  code?: string;
  message: string;
}

/**
 * Preserves compatibility with DISE Industrial's existing Hostinger `/contacto.php`
 * CSRF token + JSON POST endpoint.
 */
export async function submitContactForm(
  endpoint: string,
  draft: ContactDraft,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  let diagnosticCode = 'D40';

  try {
    const tokenResponse = await fetchImpl(endpoint, {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!tokenResponse.ok) throw new Error('token');
    const tokenData = (await tokenResponse.json()) as { token?: string };
    if (!tokenData.token) throw new Error('token');

    const response = await fetchImpl(endpoint, {
      method: 'POST',
      credentials: 'same-origin',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'X-DISE-Token': tokenData.token,
      },
      body: JSON.stringify({
        name: formatContactIdentity(draft.name, draft.company),
        company: (draft.company || '').trim(),
        email: (draft.email || '').trim(),
        service: draft.service.trim(),
        location: (draft.location || '').trim(),
        details: draft.details.trim(),
        website: (draft.website || '').trim(),
        page: draft.page || 'inicio',
      }),
    });

    const result = (await response.json()) as {
      ok?: boolean;
      status?: string;
      code?: string;
    };

    if (!response.ok || !result.ok || result.status !== 'smtp_accepted') {
      diagnosticCode = /^D[0-9]{2}$/.test(result.code || '')
        ? (result.code as string)
        : 'D41';
      throw new Error('send');
    }

    return {
      ok: true,
      message:
        'Tu solicitud se envió correctamente a DISE Industrial. Gracias por contactarnos.',
    };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      diagnosticCode = 'D42';
    }
    return {
      ok: false,
      code: diagnosticCode,
      message: `No pudimos confirmar el envío en este momento (código ${diagnosticCode}). Tus datos siguen aquí; intenta nuevamente en unos segundos.`,
    };
  } finally {
    clearTimeout(timer);
  }
}
