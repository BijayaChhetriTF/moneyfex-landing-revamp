export interface Currency {
  code: string;
  name: string;
  flag: string;
  symbol: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸", symbol: "$" },
  { code: "NPR", name: "Nepalese Rupee", flag: "🇳🇵", symbol: "रू" },
  { code: "EUR", name: "Euro", flag: "🇪🇺", symbol: "€" },
  { code: "GBP", name: "British pound", flag: "🇬🇧", symbol: "£" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
  { code: "AED", name: "United Arab Emirates dirham", flag: "🇦🇪", symbol: "د.إ" },
  { code: "AUD", name: "Australian dollar", flag: "🇦🇺", symbol: "$" },
  { code: "BRL", name: "Brazilian real", flag: "🇧🇷", symbol: "R$" },
  { code: "CAD", name: "Canadian dollar", flag: "🇨🇦", symbol: "$" },
  { code: "CHF", name: "Swiss franc", flag: "🇨🇭", symbol: "CHF" },
  { code: "CNY", name: "Chinese yuan", flag: "🇨🇳", symbol: "¥" },
  { code: "JPY", name: "Japanese yen", flag: "🇯🇵", symbol: "¥" },
  { code: "KRW", name: "South Korean won", flag: "🇰🇷", symbol: "₩" },
  { code: "NZD", name: "New Zealand dollar", flag: "🇳🇿", symbol: "$" },
  { code: "SGD", name: "Singapore dollar", flag: "🇸🇬", symbol: "$" },
  { code: "ZAR", name: "South African rand", flag: "🇿🇦", symbol: "R" },
];

export const POPULAR_CURRENCIES = ["EUR", "GBP", "USD", "NPR", "INR"];