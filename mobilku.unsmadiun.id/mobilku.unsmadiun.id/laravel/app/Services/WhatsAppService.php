<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WhatsAppService
{
    public static function sendToAdmin(string $message): array
    {
        $gatewayUrl = env('WA_GATEWAY_URL');
        $apiToken = env('WA_API_TOKEN');
        $adminNumber = env('WA_ADMIN_NUMBER');

        if (empty($gatewayUrl) || empty($apiToken) || empty($adminNumber)) {
            Log::info('WhatsApp notification skipped (gateway not configured)', [
                'message' => $message,
            ]);

            return [
                'sent' => false,
                'reason' => 'WA_GATEWAY_URL, WA_API_TOKEN, atau WA_ADMIN_NUMBER belum dikonfigurasi di .env',
            ];
        }

        try {
            $response = Http::withHeaders([
                'Authorization' => $apiToken,
            ])->timeout(10)->post($gatewayUrl, [
                'target' => $adminNumber,
                'message' => $message,
            ]);

            return [
                'sent' => $response->successful(),
                'status' => $response->status(),
            ];
        } catch (\Throwable $e) {
            Log::error('WhatsApp notification failed', ['error' => $e->getMessage()]);

            return [
                'sent' => false,
                'reason' => $e->getMessage(),
            ];
        }
    }
}
