import type { APIRoute } from 'astro';
import { sendFacebookEvent } from '../../lib/facebook-capi';
import { logRequest } from '../../lib/tracking-logger';

function getCookieValue(cookieHeader: string | null, key: string): string | undefined {
  if (!cookieHeader) return undefined;

  const parts = cookieHeader.split(';').map((part) => part.trim());
  for (const part of parts) {
    const [cookieKey, ...rest] = part.split('=');
    if (cookieKey === key) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

function getClientIp(headers: Headers): string | undefined {
  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) return cfIp;

  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0]?.trim();

  const realIp = headers.get('x-real-ip');
  if (realIp) return realIp;

  return undefined;
}

export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as {
      eventName?: string;
      eventId?: string;
      email?: string;
      pageUrl?: string;
      fbp?: string;
      fbc?: string;
    };

    const eventName = body.eventName ?? 'PageView';
    const eventId = body.eventId ?? crypto.randomUUID();
    const clientIpAddress = getClientIp(request.headers);
    const userAgent = request.headers.get('user-agent') ?? undefined;
    const cookieHeader = request.headers.get('cookie');
    const fbp = body.fbp ?? getCookieValue(cookieHeader, '_fbp');
    const fbc = body.fbc ?? getCookieValue(cookieHeader, '_fbc');

    const fbResult = await sendFacebookEvent(locals.runtime?.env, {
      eventName,
      eventId,
      email: body.email,
      pageUrl: body.pageUrl,
      clientIpAddress,
      userAgent,
      fbp,
      fbc,
    });

    await logRequest(locals, {
      type: 'track',
      status: 'success',
      payload: { eventName, eventId, fbp: Boolean(fbp), fbc: Boolean(fbc), fbResult },
    });

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown-error';
    await logRequest(locals, {
      type: 'track',
      status: 'error',
      error: message,
    });

    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
