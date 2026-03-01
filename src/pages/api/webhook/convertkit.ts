import type { APIRoute } from 'astro';
import { sendFacebookEvent } from '../../../lib/facebook-capi';
import { logRequest } from '../../../lib/tracking-logger';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request, locals }) => {
  const env = locals.runtime?.env;
  const secret = env?.CONVERTKIT_WEBHOOK_SECRET;
  const incoming = request.headers.get('x-convertkit-signature');

  if (secret && incoming !== secret) {
    await logRequest(locals, {
      type: 'convertkit-webhook',
      status: 'error',
      error: 'unauthorized-webhook',
    });
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const payload = await request.json();
    const email = typeof payload?.subscriber?.email_address === 'string'
      ? payload.subscriber.email_address
      : undefined;

    const fbResult = await sendFacebookEvent(env, {
      eventName: 'CompleteRegistration',
      eventId: crypto.randomUUID(),
      email,
      pageUrl: env?.SITE_BASE_URL,
    });

    await logRequest(locals, {
      type: 'convertkit-webhook',
      status: 'success',
      payload: { payload, fbResult },
    });

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown-error';
    await logRequest(locals, {
      type: 'convertkit-webhook',
      status: 'error',
      error: message,
    });

    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
