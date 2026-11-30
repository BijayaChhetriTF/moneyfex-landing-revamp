export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flagCode: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$", flagCode: "us" },
  { code: "NPR", name: "Nepalese Rupee", symbol: "रू", flagCode: "np" },
  { code: "EUR", name: "Euro", symbol: "€", flagCode: "eu" },
  { code: "GBP", name: "British pound", symbol: "£", flagCode: "gb" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flagCode: "in" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flagCode: "ae" },
  { code: "AUD", name: "Australian Dollar", symbol: "$", flagCode: "au" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flagCode: "br" },
  { code: "CAD", name: "Canadian Dollar", symbol: "$", flagCode: "ca" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", flagCode: "ch" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flagCode: "cn" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flagCode: "jp" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flagCode: "kr" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "$", flagCode: "nz" },
  { code: "SGD", name: "Singapore Dollar", symbol: "$", flagCode: "sg" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flagCode: "za" },
  { code: "THB", name: "Thai Baht", symbol: "฿", flagCode: "th" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", flagCode: "ph" },
];

export const POPULAR_CURRENCIES = [
  "EUR",
  "GBP",
  "USD",
  "NPR",
  "INR",
];