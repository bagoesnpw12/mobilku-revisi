<?php

namespace App\Services;

use App\Models\PinjamMobilModel;
use App\Models\User;
use App\Repositories\PengaturanRepo;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WhatsAppService
{
    public static function normalizePhone(?string $phone): ?string
    {
        if (empty($phone)) {
            return null;
        }

        $trimmed = trim($phone);
        // Personal only: strictly reject WhatsApp group JIDs
        if (str_contains(strtolower($trimmed), '@g.us')) {
            Log::warning('WhatsAppService blocked group target (personal only mode)', ['target' => $trimmed]);
            return null;
        }

        $digits = preg_replace('/\D+/', '', $trimmed);
        if (!$digits || strlen($digits) < 9) {
            return null;
        }

        if (str_starts_with($digits, '0')) {
            $digits = '62' . substr($digits, 1);
        } elseif (str_starts_with($digits, '8')) {
            $digits = '62' . $digits;
        }

        return $digits;
    }

    public static function parsePhones(?string $csv): array
    {
        if (empty($csv)) {
            return [];
        }

        $items = preg_split('/[\s,;]+/', $csv) ?: [];
        $normalized = [];
        foreach ($items as $item) {
            $clean = self::normalizePhone($item);
            if ($clean) {
                $normalized[] = $clean;
            }
        }

        return array_values(array_unique($normalized));
    }

    public static function getSettings(): array
    {
        $db = [];
        try {
            $db = PengaturanRepo::gets();
        } catch (\Throwable $e) {
            Log::warning('Failed loading pengaturans for WA', ['error' => $e->getMessage()]);
        }

        $env = config('services.wablas', []);

        $testModeRaw = $db['wa_test_mode'] ?? ($env['test_mode'] ?? 'true');
        $testMode = in_array(strtolower((string) $testModeRaw), ['1', 'true', 'yes', 'on'], true);

        return [
            'base_url' => rtrim((string) (!empty($db['wa_base_url']) ? $db['wa_base_url'] : ($env['base_url'] ?? 'https://smg.wablas.com')), '/'),
            'token' => (string) (!empty($db['wa_token']) ? $db['wa_token'] : ($env['token'] ?? '')),
            'secret_key' => (string) (!empty($db['wa_secret_key']) ? $db['wa_secret_key'] : ($env['secret_key'] ?? '')),
            'device_id' => (string) (!empty($db['wa_device_id']) ? $db['wa_device_id'] : ($env['device_id'] ?? '')),
            'sender' => (string) (!empty($db['wa_sender']) ? $db['wa_sender'] : ($env['sender'] ?? '')),
            'admin_numbers' => self::parsePhones((string) (!empty($db['wa_admin_numbers']) ? $db['wa_admin_numbers'] : ($env['admin_numbers'] ?? ''))),
            'test_mode' => $testMode,
            'test_numbers' => self::parsePhones((string) (!empty($db['wa_test_numbers']) ? $db['wa_test_numbers'] : ($env['test_numbers'] ?? ''))),
            'templates' => [
                'submit' => (string) (!empty($db['wa_tpl_submit']) ? $db['wa_tpl_submit'] : self::defaultTemplates()['submit']),
                'approve' => (string) (!empty($db['wa_tpl_approve']) ? $db['wa_tpl_approve'] : self::defaultTemplates()['approve']),
                'reject' => (string) (!empty($db['wa_tpl_reject']) ? $db['wa_tpl_reject'] : self::defaultTemplates()['reject']),
                'finish' => (string) (!empty($db['wa_tpl_finish']) ? $db['wa_tpl_finish'] : self::defaultTemplates()['finish']),
            ],
        ];
    }

    public static function defaultTemplates(): array
    {
        return [
            'submit' => "*[Mobilku UNS] PERMOHONAN PEMINJAMAN BARU*\n\n"
                . "ID: #{id}\n"
                . "Peminjam: {nama_peminjam}\n"
                . "Kegiatan: {kegiatan}\n"
                . "Jadwal: {tgl_pinjam} ({jam_mulai} - {jam_selesai} WIB)\n"
                . "Status: Menunggu Verifikasi Admin\n\n"
                . "Pantau status di: {link_sistem}",

            'approve' => "*[Mobilku UNS] PEMINJAMAN DISETUJUI / AKTIF*\n\n"
                . "Yth. {nama_peminjam},\n"
                . "Permohonan mobil dinas #{id} Anda telah DISETUJUI.\n"
                . "Kendaraan: {nama_kendaraan}\n"
                . "Kegiatan: {kegiatan}\n"
                . "Jadwal: {tgl_pinjam} ({jam_mulai} - {jam_selesai} WIB)\n"
                . "KM Awal: {km_awal}\n\n"
                . "Mohon jaga kondisi & kebersihan armada. Detail: {link_sistem}",

            'reject' => "*[Mobilku UNS] PEMINJAMAN DITOLAK*\n\n"
                . "Yth. {nama_peminjam},\n"
                . "Permohonan mobil dinas #{id} untuk kegiatan \"{kegiatan}\" ({tgl_pinjam}) belum dapat disetujui.\n"
                . "Silakan hubungi admin atau ajukan ulang pada jadwal lain.\n"
                . "Portal: {link_sistem}",

            'finish' => "*[Mobilku UNS] PEMINJAMAN SELESAI*\n\n"
                . "Yth. {nama_peminjam},\n"
                . "Terima kasih, pengembalian mobil dinas #{id} telah selesai dicatat.\n"
                . "Kendaraan: {nama_kendaraan}\n"
                . "KM: {km_awal} -> {km_akhir} ({jarak} km)\n"
                . "Estimasi BBM: {estimasi_bbm} liter\n"
                . "Koordinat Kembali: {koordinat_akhir}\n"
                . "Portal: {link_sistem}",
        ];
    }

    public static function renderTemplate(string $key, array $vars): string
    {
        $settings = self::getSettings();
        $tpl = $settings['templates'][$key] ?? (self::defaultTemplates()[$key] ?? '');
        foreach ($vars as $k => $v) {
            $tpl = str_replace('{' . $k . '}', (string) ($v ?? '-'), $tpl);
        }
        return $tpl;
    }

    public static function sendPersonal(string $phone, string $message): array
    {
        $settings = self::getSettings();
        $normalized = self::normalizePhone($phone);

        if (!$normalized) {
            return [
                'sent' => false,
                'phone' => $phone,
                'reason' => 'Nomor WA tidak valid atau berupa grup (hanya personal yang diizinkan).',
            ];
        }

        if (empty($settings['base_url']) || empty($settings['token'])) {
            Log::info('Wablas notification skipped (credentials not configured)', ['phone' => $normalized]);
            return [
                'sent' => false,
                'phone' => $normalized,
                'reason' => 'Wablas Base URL atau Token belum dikonfigurasi.',
            ];
        }

        $authHeader = !empty($settings['secret_key'])
            ? $settings['token'] . '.' . $settings['secret_key']
            : $settings['token'];

        $endpoint = $settings['base_url'] . '/api/send-message';

        try {
            $response = Http::withHeaders([
                'Authorization' => $authHeader,
            ])->timeout(15)->post($endpoint, [
                'phone' => $normalized,
                'message' => $message,
            ]);

            $body = $response->json();
            $ok = $response->successful() && (($body['status'] ?? true) !== false);

            if (!$ok) {
                Log::warning('Wablas send failed', [
                    'phone' => $normalized,
                    'status' => $response->status(),
                    'body' => $body ?? $response->body(),
                ]);
            }

            return [
                'sent' => $ok,
                'phone' => $normalized,
                'status' => $response->status(),
                'response' => $body ?? $response->body(),
            ];
        } catch (\Throwable $e) {
            Log::error('Wablas send exception', ['phone' => $normalized, 'error' => $e->getMessage()]);
            return [
                'sent' => false,
                'phone' => $normalized,
                'reason' => $e->getMessage(),
            ];
        }
    }

    public static function sendToNumbers(array $phones, string $message): array
    {
        $cleanList = [];
        foreach ($phones as $p) {
            $c = self::normalizePhone($p);
            if ($c) {
                $cleanList[] = $c;
            }
        }
        $cleanList = array_values(array_unique($cleanList));

        if (empty($cleanList)) {
            return [
                'sent' => false,
                'reason' => 'Tidak ada nomor tujuan WA personal yang valid.',
                'results' => [],
            ];
        }

        $results = [];
        $anySent = false;
        foreach ($cleanList as $phone) {
            $res = self::sendPersonal($phone, $message);
            $results[] = $res;
            if ($res['sent']) {
                $anySent = true;
            }
        }

        return [
            'sent' => $anySent,
            'total_targets' => count($cleanList),
            'results' => $results,
        ];
    }

    public static function sendToAdmin(string $message): array
    {
        $settings = self::getSettings();

        if ($settings['test_mode']) {
            $targets = !empty($settings['test_numbers']) ? $settings['test_numbers'] : $settings['admin_numbers'];
            return self::sendToNumbers($targets, "[MODE TEST]\n" . $message);
        }

        $targets = $settings['admin_numbers'];
        try {
            $adminPhones = User::where('role', 'admin')
                ->whereNotNull('no_wa')
                ->where('no_wa', '!=', '')
                ->pluck('no_wa')
                ->toArray();
            foreach ($adminPhones as $ap) {
                $targets[] = $ap;
            }
        } catch (\Throwable $e) {
            Log::warning('Failed fetching admin WA numbers', ['error' => $e->getMessage()]);
        }

        return self::sendToNumbers($targets, $message);
    }

    public static function sendToBorrower(PinjamMobilModel $pinjam, string $message): array
    {
        $settings = self::getSettings();
        $pinjam->loadMissing('user');

        if ($settings['test_mode']) {
            $targets = !empty($settings['test_numbers']) ? $settings['test_numbers'] : $settings['admin_numbers'];
            $borrowerWa = $pinjam->user->no_wa ?? '-';
            return self::sendToNumbers($targets, "[MODE TEST - Target asli: {$borrowerWa}]\n" . $message);
        }

        $borrowerWa = self::normalizePhone($pinjam->user->no_wa ?? null);
        if (!$borrowerWa) {
            return [
                'sent' => false,
                'reason' => 'Akun peminjam belum memiliki nomor WA yang valid.',
            ];
        }

        return self::sendPersonal($borrowerWa, $message);
    }
}
