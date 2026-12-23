<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;

class SendSandbox extends Command
{
    protected $signature = 'mail:sandbox {--send}';
    protected $description = 'Test Hermesmail with a simulated recipient';

    public function handle(): int
    {
        if (!$this->option('send')) {
            $this->info('Dry run. Add --send to make a sandbox request.');
            return self::SUCCESS;
        }

        $key = config('services.hermesmail.key');
        if (!$key) {
            $this->error('Configure services.hermesmail.key first.');
            return self::FAILURE;
        }

        try {
            $response = Http::withToken($key)->timeout(10)->withoutRedirecting()
                ->post('https://api.hermesmail.app/emails', [
                    'from' => 'onboarding@sandbox.hermesmail.app',
                    'to' => ['delivered@test.hermesmail.app'],
                    'subject' => 'Invoice ready',
                    'text' => 'This is a Laravel sandbox test.',
                ]);
        } catch (ConnectionException) {
            $this->error('Connection failed. Check the email log before retrying.');
            return self::FAILURE;
        }

        $id = $response->json('id');
        if (!$response->successful() || !is_string($id) || $id === '') {
            $this->error('No message ID. HTTP '.$response->status());
            return self::FAILURE;
        }
        $this->line($id);
        return self::SUCCESS;
    }
}
