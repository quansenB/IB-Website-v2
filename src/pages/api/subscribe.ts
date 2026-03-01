import type { APIRoute } from 'astro';
import { subscribeConvertKit } from '../../lib/convertkit';
import { sendFacebookEvent } from '../../lib/facebook-capi';
import { logRequest } from '../../lib/tracking-logger';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request, redirect, url, locals }) => {
  const formData = await request.formData();
  const email = String(formData.get('email') ?? '').trim();

  if (!email || !email.includes('@')) {
    await logRequest(locals, {
      type: 'subscribe',
      status: 'error',
      payload: { email },
      error: 'invalid-email',
    });
    return new Response(JSON.stringify({ ok: false, error: 'Ungültige E-Mail-Adresse.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const env = locals.runtime?.env;
    const convertKitResult = await subscribeConvertKit(env, {
      email,
      tags: ['videoserie-7-tage'],
    });

    const facebookResult = await sendFacebookEvent(env, {
      eventName: 'Lead',
      eventId: crypto.randomUUID(),
      email,
      pageUrl: url.origin,
    });

    await logRequest(locals, {
      type: 'subscribe',
      status: 'success',
      payload: { email, convertKitResult, facebookResult },
    });

    if (request.headers.get('accept')?.includes('text/html')) {
      return redirect('/?subscribed=1', 303);
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown-error';

    await logRequest(locals, {
      type: 'subscribe',
      status: 'error',
      payload: { email },
      error: message,
    });

    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
