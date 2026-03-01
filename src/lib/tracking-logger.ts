export type LogInput = {
  type: string;
  status: 'success' | 'error' | 'skipped';
  payload?: unknown;
  error?: string;
};

function getDb(locals?: App.Locals) {
  return locals?.runtime?.env?.DB;
}

export async function logRequest(locals: App.Locals | undefined, input: LogInput): Promise<void> {
  const db = getDb(locals);
  if (!db) return;

  try {
    await db
      .prepare(
        'INSERT INTO request_logs (request_type, status, payload, error_message) VALUES (?, ?, ?, ?)'
      )
      .bind(
        input.type,
        input.status,
        input.payload ? JSON.stringify(input.payload) : null,
        input.error ?? null
      )
      .run();
  } catch {
    // Logging must never break the user-facing flow.
  }
}
