export function cn(...inputs: (string | false | null | undefined)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function formatPhoneTel(phone: string): string {
  return phone.startsWith("+") ? phone : `+${phone}`;
}
