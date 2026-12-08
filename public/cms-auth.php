<?php
/**
 * cms-auth.php — conturi, token-uri de sesiune și jurnal de activitate.
 * Este inclus de api.php și save.php. Nu se accesează direct.
 */

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) {
    http_response_code(403);
    exit;
}

// ── Conturi (10). Fiecare are parolă proprie. Schimbă-le aici dacă e nevoie. ──
const CMS_ACCOUNTS = [
    'admin1'  => ['pass' => 'nimUzGJCcF', 'name' => 'Admin 1'],
    'admin2'  => ['pass' => '5mU2NYv6dn', 'name' => 'Admin 2'],
    'admin3'  => ['pass' => 'YJfTX974Dr', 'name' => 'Admin 3'],
    'admin4'  => ['pass' => 'MN6XB4Svxg', 'name' => 'Admin 4'],
    'admin5'  => ['pass' => '5NfkwCYF4B', 'name' => 'Admin 5'],
    'admin6'  => ['pass' => 'prcJogzs3L', 'name' => 'Admin 6'],
    'admin7'  => ['pass' => 'j9iNQSKbLr', 'name' => 'Admin 7'],
    'admin8'  => ['pass' => 'bhbXzh2suJ', 'name' => 'Admin 8'],
    'admin9'  => ['pass' => 'uoK8mosM74', 'name' => 'Admin 9'],
    'admin10' => ['pass' => 'jcMhZ5iGTe', 'name' => 'Admin 10'],
];

const CMS_SECRET = 'rsistems-2026-9f4c1e7a2b6d8f03-secret';
const CMS_TOKEN_HOURS = 12;

function cms_b64(string $s): string
{
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function cms_b64d(string $s): string
{
    return base64_decode(strtr($s, '-_', '+/')) ?: '';
}

function cms_token(string $user): string
{
    $payload = cms_b64(json_encode(['u' => $user, 'exp' => time() + CMS_TOKEN_HOURS * 3600]));
    $sig = cms_b64(hash_hmac('sha256', $payload, CMS_SECRET, true));
    return $payload . '.' . $sig;
}

/** Returnează utilizatorul din token sau null dacă token-ul e invalid/expirat. */
function cms_session(string $token): ?array
{
    $parts = explode('.', $token);
    if (count($parts) !== 2) {
        return null;
    }
    [$payload, $sig] = $parts;
    $expected = cms_b64(hash_hmac('sha256', $payload, CMS_SECRET, true));
    if (!hash_equals($expected, $sig)) {
        return null;
    }
    $data = json_decode(cms_b64d($payload), true);
    if (!is_array($data) || ($data['exp'] ?? 0) < time()) {
        return null;
    }
    $user = (string) ($data['u'] ?? '');
    if (!isset(CMS_ACCOUNTS[$user])) {
        return null;
    }
    return ['user' => $user, 'name' => CMS_ACCOUNTS[$user]['name']];
}

/**
 * Folder pentru date interne (loguri, blocări).
 * Preferă folderul de deasupra site-ului (nu e accesibil din browser),
 * cu fallback pe .data din rădăcină, protejat prin .htaccess.
 */
function cms_data_dir(): ?string
{
    static $dir = null;
    if ($dir !== null) {
        return $dir === '' ? null : $dir;
    }
    $outside = dirname(__DIR__) . '/rsistems-data';
    $inside = __DIR__ . '/.data';
    foreach ([$outside, $inside] as $candidate) {
        if (!is_dir($candidate)) {
            @mkdir($candidate, 0755, true);
        }
        if (!is_dir($candidate) || !is_writable($candidate)) {
            continue;
        }
        if ($candidate === $inside) {
            @file_put_contents($candidate . '/.htaccess', "Require all denied\nDeny from all\n");
        }
        return $dir = $candidate;
    }
    return $dir = '';
}

/** Scrie o intrare în jurnalul de activitate (logs.jsonl). */
function cms_log(string $user, string $action, string $details = ''): void
{
    $dir = cms_data_dir();
    if ($dir === null) {
        return;
    }
    $clamp = static fn(string $s, int $n): string =>
        function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n);
    $file = $dir . '/logs.jsonl';
    $entry = [
        'time' => date('c'),
        'user' => $clamp($user, 40),
        'action' => $action,
        'details' => $clamp($details, 300),
        'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    ];
    @file_put_contents(
        $file,
        json_encode($entry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n",
        FILE_APPEND | LOCK_EX
    );

    // Limită de dimensiune: păstrăm ultimele 1000 de intrări.
    if (@filesize($file) > 2 * 1024 * 1024) {
        $lines = @file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];
        @file_put_contents($file, implode("\n", array_slice($lines, -1000)) . "\n", LOCK_EX);
    }
}

/** Ultimele $limit intrări, cele mai noi primele. */
function cms_read_logs(int $limit = 300): array
{
    $dir = cms_data_dir();
    if ($dir === null) {
        return [];
    }
    $lines = @file($dir . '/logs.jsonl', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];
    $entries = [];
    foreach (array_slice($lines, -$limit) as $line) {
        $entry = json_decode($line, true);
        if (is_array($entry)) {
            $entries[] = $entry;
        }
    }
    return array_reverse($entries);
}

// ── Protecție la încercări repetate de login (max 5 / 10 minute / IP) ──

function cms_fails_file(): ?string
{
    $dir = cms_data_dir();
    return $dir === null ? null : $dir . '/login-fails.json';
}

function cms_read_fails(): array
{
    $file = cms_fails_file();
    if ($file === null) {
        return [];
    }
    $all = json_decode(@file_get_contents($file) ?: '[]', true);
    if (!is_array($all)) {
        return [];
    }
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $recent = array_values(array_filter(
        (array) ($all[$ip] ?? []),
        fn($t) => is_int($t) && $t > time() - 600
    ));
    return $recent;
}

function cms_write_fails(array $times): void
{
    $file = cms_fails_file();
    if ($file === null) {
        return;
    }
    $all = json_decode(@file_get_contents($file) ?: '[]', true);
    if (!is_array($all)) {
        $all = [];
    }
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if ($times === []) {
        unset($all[$ip]);
    } else {
        $all[$ip] = $times;
    }
    @file_put_contents($file, json_encode($all), LOCK_EX);
}
