export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export function mailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/** Formats a Colombian mobile (+57) for display; falls back to +digits. */
export function formatPhoneDisplay(phone: string): string {
  const raw = phone.replace(/\D/g, '');
  if (raw.startsWith('57') && raw.length === 12) {
    return `+57 ${raw.slice(2, 5)} ${raw.slice(5, 8)} ${raw.slice(8)}`;
  }
  return `+${raw}`;
}

export function whatsappHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}`;
}

/** Strips protocol/www for compact link labels in UI. */
export function displayUrlLabel(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '');
}

export function readContactForm(form: HTMLFormElement): ContactMessage {
  const data = new FormData(form);
  return {
    name: String(data.get('name') ?? '').trim(),
    email: String(data.get('email') ?? '').trim(),
    message: String(data.get('message') ?? '').trim(),
  };
}
