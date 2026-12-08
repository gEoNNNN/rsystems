<?php
/**
 * save.php — endpoint de publicare pentru CMS-ul RSistems.
 * Primește POST JSON { token, file, data } din panoul de administrare
 * și scrie content.json / products.json în rădăcina site-ului.
 *
 * Ex. POST https://rsistems.ro/save.php
 *     {"token":"...","file":"content.json","data":{"hero-title":"..."}}
 */

require __DIR__ . '/cms-auth.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// 1. Doar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Metodă nepermisă (folosește POST)']);
    exit;
}

// 2. Token de sesiune valid (obținut la login)
$raw = file_get_contents('php://input');
$req = json_decode($raw, true);
$session = is_array($req) ? cms_session((string) ($req['token'] ?? '')) : null;
if ($session === null || !isset($req['file'], $req['data'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Sesiune expirată. Autentifică-te din nou.']);
    exit;
}

// 3. Doar fișierele permise (blochează orice altă scriere pe server)
$allowed = ['content.json', 'products.json'];
$file = (string) $req['file'];
if (!in_array($file, $allowed, true)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Fișier nepermis']);
    exit;
}

$data = $req['data'];
if ($file === 'products.json') {
    // { deleted: string[], added: [...] }
    $valid = is_array($data)
        && isset($data['deleted'], $data['added'])
        && is_array($data['deleted'])
        && is_array($data['added']);
} else {
    // obiect cu chei → text
    $valid = is_array($data);
}
if (!$valid) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Structura datelor este invalidă']);
    exit;
}

$json = json_encode(
    $data,
    JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
);
if ($json === false) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Nu s-a putut serializa JSON-ul']);
    exit;
}

// 4. Scriere atomică: scriem într-un fișier temporar apoi îl redenumim,
//    ca vizitatorii să nu prindă vreodată un fișier jumătate-scris.
$target = __DIR__ . '/' . $file;
$tmp = $target . '.tmp-' . bin2hex(random_bytes(4));
if (@file_put_contents($tmp, $json . "\n") === false || !@rename($tmp, $target)) {
    @unlink($tmp);
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Nu s-a putut scrie fișierul pe server (permisiuni folder?)']);
    exit;
}

if ($file === 'products.json') {
    cms_log(
        $session['user'],
        'publish',
        'Produse: ' . count($data['added']) . ' adăugate, ' . count($data['deleted']) . ' șterse'
    );
} else {
    cms_log($session['user'], 'publish', 'Texte: ' . count($data) . ' câmpuri');
}

echo json_encode(['ok' => true, 'file' => $file, 'bytes' => strlen($json) + 1]);
