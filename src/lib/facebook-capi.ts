export type FacebookLeadEvent = {
  eventName: string;
  eventId: string;
  email?: string;
  pageUrl?: string;
  clientIpAddress?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
};

async function sha256(input: string) {
  const data = new TextEncoder().encode(input.trim().toLowerCase());
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sendFacebookEvent(env: RuntimeEnv | undefined, input: FacebookLeadEvent) {
  if (!env?.FACEBOOK_PIXEL_ID || !env?.FACEBOOK_ACCESS_TOKEN) {
    return { skipped: true, reason: 'facebook-env-missing' };
  }

  const hashedEmail = input.email ? await sha256(input.email) : undefined;
  const hashedIpAddress = input.clientIpAddress ? await sha256(input.clientIpAddress) : undefined;
  const hashedUserAgent = input.userAgent ? await sha256(input.userAgent) : undefined;

  const userData: Record<string, unknown> = {};
  if (hashedEmail) userData.em = [hashedEmail];
  if (input.clientIpAddress) userData.client_ip_address = input.clientIpAddress;
  if (input.userAgent) userData.client_user_agent = input.userAgent;
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  const customData: Record<string, string> = {};
  if (hashedIpAddress) customData.ip_address_sha256 = hashedIpAddress;
  if (hashedUserAgent) customData.user_agent_sha256 = hashedUserAgent;

  const eventPayload: Record<string, unknown> = {
    event_name: input.eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: 'website',
    event_source_url: input.pageUrl,
    user_data: userData,
  };
  if (Object.keys(customData).length > 0) eventPayload.custom_data = customData;

  const body = {
    data: [eventPayload],
  };

  const response = await fetch(
    `https://graph.facebook.com/v20.0/${env.FACEBOOK_PIXEL_ID}/events?access_token=${env.FACEBOOK_ACCESS_TOKEN}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Facebook CAPI failed (${response.status}): ${text}`);
  }

  return { skipped: false, data: await response.json() };
}
