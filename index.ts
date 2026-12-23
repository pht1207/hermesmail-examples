// Supabase Edge Function: supabase/functions/mail-test/index.ts
Deno.serve(async (request: Request) => {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  const secret = Deno.env.get('HERMESMAIL_DEMO_TOKEN');
  if (!secret || request.headers.get('X-Demo-Token') !== secret) {
    return new Response(null, { status: 403 });
  }
  const key = Deno.env.get('HERMESMAIL_API_KEY');
  if (!key) return Response.json({ error: 'Missing API key' }, { status: 503 });

  try {
    const response = await fetch('https://api.hermesmail.app/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'onboarding@sandbox.hermesmail.app',
        to: ['delivered@test.hermesmail.app'],
        subject: 'Welcome to the project',
        text: 'This is a Supabase Edge Function sandbox test.',
      }),
    });
    if (!response.ok) {
      return Response.json({ upstream: response.status }, { status: 502 });
    }
    const { id } = await response.json();
    if (typeof id === 'string' && id) return Response.json({ id });
  } catch {
    // Do not log the request or return the provider's error body.
  }
  return Response.json({ error: 'No message ID received' }, { status: 502 });
});
