<?php
/**
 * api.php — autentificare și loguri pentru panoul de administrare.
 * POST JSON: { action: "login", user, pass }
 *            { action: "logs" | "logout", token }
 */

require __DIR__ . '/cms-auth.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$req = json_decode(file_get_contents('php://input') ?: '[]', true);
if (!is_array($req)) {
    $req = [];
}
$action = (string) ($req['action'] ?? '');

function api_out(array $data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($action === 'login') {
    $user = strtolower(trim((string) ($req['user'] ?? '')));
    $pass = (string) ($req['pass'] ?? '');

    $fails = cms_read_fails();
    if (count($fails) >= 5) {
        $retry = max(1, 600 - (time() - (int) end($fails)));
        api_out([
            'ok' => false,
            'error' => 'Prea multe încercări greșite. Reîncearcă peste ' . max(1, (int) ceil($retry / 60)) . ' min.',
        ], 429);
    }

    $account = CMS_ACCOUNTS[$user] ?? null;
    if ($account !== null && hash_equals($account['pass'], $pass)) {
        cms_write_fails([]);
        cms_log($user, 'login', 'Autentificare reușită');
        api_out([
            'ok' => true,
            'token' => cms_token($user),
            'user' => ['user' => $user, 'name' => $account['name']],
            'exp' => time() + CMS_TOKEN_HOURS * 3600,
        ]);
    }

    $fails[] = time();
    cms_write_fails($fails);
    cms_log($user !== '' ? $user : '(gol)', 'login-fail', 'Utilizator sau parolă greșită');
    api_out(['ok' => false, 'error' => 'Utilizator sau parolă greșită.'], 401);
}

$session = cms_session((string) ($req['token'] ?? ''));
if ($session === null) {
    api_out(['ok' => false, 'error' => 'Sesiune expirată. Autentifică-te din nou.'], 401);
}

if ($action === 'logs') {
    api_out(['ok' => true, 'entries' => cms_read_logs(300)]);
}

if ($action === 'logout') {
    cms_log($session['user'], 'logout', 'Deconectare');
    api_out(['ok' => true]);
}

api_out(['ok' => false, 'error' => 'Acțiune necunoscută'], 400);
