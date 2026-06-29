import type { ContactRep } from "@/types";

export const contactReps: ContactRep[] = [
  { city: "Bangalore", name: "Priyadarshini", phone: "+919663144722" },
  { city: "Kolkata", name: "Aparajita", phone: "+919748449305" },
  { city: "Patna", name: "Anupama", phone: "+919934844214" },
];

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    const local = digits.slice(2);
    if (local.length === 10) {
      return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
    }
  }
  return phone;
}
