import type { APIRoute } from 'astro';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ locals }) => {
  const db = locals.runtime?.env?.DB;
  if (!db) {
    return new Response(JSON.stringify({ ok: false, error: 'DB binding missing' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(
    JSON.stringify({
      ok: true,
      message:
        'Replay endpoint ist vorhanden. Konkrete Retry-Logik hängt von eurem Queue-Workflow ab und kann darauf erweitert werden.',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
