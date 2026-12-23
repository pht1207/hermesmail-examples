// Next.js App Router: app/api/mail-test/route.ts
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== 'development') {
    return new Response(null, { status: 404 });
  }
  if (request.headers.get('X-Sandbox-Test') !== 'yes') {
    return Response.json({ error: 'Missing test header' }, { status: 403 });
  }
  const key = process.env.HERMESMAIL_API_KEY;
  if (!key) return Response.json({ error: 'Set HERMESMAIL_API_KEY' }, { status: 503 });

  try {
    const response = await fetch('https://api.hermesmail.app/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'onboarding@sandbox.hermesmail.app',
        to: ['delivered@test.hermesmail.app'],
        subject: 'Your order is confirmed',
        text: 'Thanks for trying the Next.js sandbox.',
      }),
    });
    if (!response.ok) {
      return Response.json({ upstream: response.status }, { status: 502 });
    }
    const { id } = await response.json();
    if (typeof id === 'string' && id) return Response.json({ id });
  } catch {
    // Keep upstream details and credentials out of the response.
  }
  return Response.json({ error: 'No message ID received' }, { status: 502 });
}
