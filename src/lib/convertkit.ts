export type SubscribeInput = {
  email: string;
  firstName?: string;
  tags?: string[];
};

export async function subscribeConvertKit(env: RuntimeEnv | undefined, input: SubscribeInput) {
  if (!env?.CONVERTKIT_API_KEY || !env.CONVERTKIT_FORM_ID) {
    return { skipped: true, reason: 'convertkit-env-missing' };
  }

  const response = await fetch(
    `https://api.convertkit.com/v3/forms/${env.CONVERTKIT_FORM_ID}/subscribe`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: env.CONVERTKIT_API_KEY,
        email: input.email,
        first_name: input.firstName,
        tags: input.tags,
      }),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`ConvertKit subscribe failed (${response.status}): ${text}`);
  }

  return { skipped: false, data: await response.json() };
}
