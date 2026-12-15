function requiredStoreUrl(value: string | undefined, variableName: string) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${variableName}`);
  }

  return value;
}

export const APP_STORE_URL = requiredStoreUrl(
  process.env.NEXT_PUBLIC_APP_STORE_URL,
  "NEXT_PUBLIC_APP_STORE_URL",
);

export const GOOGLE_PLAY_URL = requiredStoreUrl(
  process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
  "NEXT_PUBLIC_GOOGLE_PLAY_URL",
);
