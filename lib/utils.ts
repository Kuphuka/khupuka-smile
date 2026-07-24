export const WHATSAPP_NUMBER = "27733874514"; // +27 73 387 4514, international format, no leading zero/plus

export function formatZAR(value: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(productName: string, storage: string, price: number): string {
  return `Hi Smile Wati iPhone 👋 I'd like to order the ${productName} (${storage}) at ${formatZAR(
    price
  )}. Is it in stock?`;
}
