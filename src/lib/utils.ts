import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = '17807880985';

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ?? "Hello Virello Flooring! I'm interested in your flooring services. Could you provide more information?"
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
