import type { MoneyfexResponse } from "./types";

interface ClientToken {
  accessToken: string;
  expiresAt: number;
}

const TOKEN_EXPIRY_BUFFER_MS = 60_000;

const BASE_URL = (process.env.NEXT_PUBLIC_MONEYFEX_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);
const CLIENT_ID = process.env.NEXT_PUBLIC_MONEYFEX_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.NEXT_PUBLIC_MONEYFEX_CLIENT_SECRET ?? "";
const CLIENT_SCOPE = process.env.NEXT_PUBLIC_MONEYFEX_CLIENT_SCOPE ?? "";

let cachedToken: ClientToken | null = null;
let pendingToken: Promise<ClientToken> | null = null;

export class MoneyfexApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "MoneyfexApiError";
  }
}

async function requestClientToken(): Promise<ClientToken> {
  if (!BASE_URL || !CLIENT_ID || !CLIENT_SECRET) {
    throw new MoneyfexApiError("MoneyFex API is not configured.", 500);
  }

  const response = await fetch(`${BASE_URL}/IdentityServer/ClientToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      scope: CLIENT_SCOPE,
    }),
  });

  const body = (await response.json().catch(() => null)) as MoneyfexResponse<{
    access_token?: string;
    expires_in?: string | number;
  }> | null;

  const accessToken = body?.data?.access_token;
  if (!response.ok || !accessToken) {
    throw new MoneyfexApiError(
      "Unable to authenticate with MoneyFex.",
      response.status,
    );
  }

  const expiresInSeconds = Number(body.data.expires_in) || 3600;

  return {
    accessToken,
    expiresAt: Date.now() + expiresInSeconds * 1000 - TOKEN_EXPIRY_BUFFER_MS,
  };
}

async function getClientToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.accessToken;
  }

  pendingToken ??= requestClientToken().finally(() => {
    pendingToken = null;
  });

  cachedToken = await pendingToken;
  return cachedToken.accessToken;
}

export async function moneyfexRequest<T>(
  path: string,
  init: { method?: "GET" | "POST"; body?: string; signal?: AbortSignal } = {},
): Promise<T> {
  const send = async (token: string) =>
    fetch(`${BASE_URL}/${path.replace(/^\/+/, "")}`, {
      method: init.method ?? "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init.body !== undefined && { "Content-Type": "application/json" }),
      },
      body: init.body,
      signal: init.signal,
    });

  let response = await send(await getClientToken());

  if (response.status === 401) {
    response = await send(await getClientToken(true));
  }

  const body = (await response
    .json()
    .catch(() => null)) as MoneyfexResponse<T> | null;

  if (!response.ok || !body || body.status !== 200) {
    throw new MoneyfexApiError(
      body?.message || "MoneyFex request failed.",
      response.status,
    );
  }

  return body.data;
}
