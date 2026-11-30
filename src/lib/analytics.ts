"use client";

import { track } from "@vercel/analytics";

type EventPayload = Record<string, string | number | boolean>;

/**
 * Envía un evento de conversión a Vercel Web Analytics sin romper la UX
 * si el bloqueador de anuncios o el entorno local lo desactiva.
 */
export function trackEvent(name: string, payload?: EventPayload) {
  try {
    track(name, payload);
  } catch {
    // Silencioso en entornos sin analytics
  }
}
