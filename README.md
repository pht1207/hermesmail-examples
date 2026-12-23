# Hermesmail email examples

Test an email integration before verifying a sending domain. Each starter calls the [Hermesmail HTTPS API](https://hermesmail.app/docs/quickstart) with a fixed sandbox sender and delivery simulator. Only Python needs no framework. Copy the other files into an existing application.

## Try it without credentials

```sh
git clone https://github.com/pht1207/hermesmail-examples.git
cd hermesmail-examples
python send.py
```

The dry run confirms your interpreter can load the script. A real sandbox request needs a sending key and uses the API. Keep `HERMESMAIL_API_KEY` in your server environment. Never put it in a public client or commit it.

| Tutorial | Source | Run |
| --- | --- | --- |
| [Python](https://hermesmail.app/docs/examples/python) | [send.py](send.py) | Use Python 3.10 or later. Run `python send.py --send` to test the API. |
| [Next.js](https://hermesmail.app/docs/examples/nextjs) | [route.ts](route.ts) | Copy to `app/api/mail-test/route.ts`. Start `npm run dev` and run `curl -i -X POST http://localhost:3000/api/mail-test -H "X-Sandbox-Test: yes"`. |
| [Laravel](https://hermesmail.app/docs/examples/laravel) | [SendSandbox.php](SendSandbox.php) | Copy to `app/Console/Commands`. Add `'hermesmail' => ['key' => env('HERMESMAIL_API_KEY')],` in `config/services.php`. Run `php artisan mail:sandbox` and then add `--send`. |
| [Supabase](https://hermesmail.app/docs/examples/supabase) | [index.ts](index.ts) | Copy to `supabase/functions/mail-test/index.ts`. Configure a separate random `HERMESMAIL_DEMO_TOKEN` alongside the API key. Run `supabase functions serve mail-test` with your private env file. |

For the Edge Function, set `LOCAL_USER_JWT` to a local user's access token and use the same demo token in your shell as in the function.

```sh
curl -i -X POST http://localhost:54321/functions/v1/mail-test \
  -H "Authorization: Bearer $LOCAL_USER_JWT" \
  -H "X-Demo-Token: $HERMESMAIL_DEMO_TOKEN"
```

## Check the result

On success, look up the returned message ID in your Hermesmail dashboard. An ID indicates acceptance. Check the event log for the [simulated outcome](https://hermesmail.app/docs/testing). Check the log before retrying a timeout.

These examples are for development. Authenticate real callers, restrict destinations, deduplicate events and [verify your sending domain](https://hermesmail.app/docs/domains) before using them for production email. Use the free [DNS checkers](https://hermesmail.app/tools) to review SPF, DKIM and DMARC records.

The [MIT license](LICENSE) covers these examples.
