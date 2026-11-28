<?php
/**
 * Endpoint del formulario de cotización (hosting cPanel con PHP).
 * Envía la solicitud al correo del negocio usando mail() de PHP.
 *
 * ⚠️ Configura $DESTINO con el correo real. Se recomienda crear en cPanel
 *    una cuenta de correo del dominio (ej: contacto@tudominio.cl) y usarla
 *    también como $REMITENTE para evitar que los mensajes caigan en spam.
 */
$DESTINO   = 'anllybanqueteriaypasteleria@gmail.com';   // correo que recibe las cotizaciones
$REMITENTE = 'no-reply@anllydelici.zya.me';   // cuenta del mismo dominio del sitio

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
  exit;
}

// Honeypot anti-spam: los humanos no ven este campo.
if (!empty($_POST['website'])) {
  echo json_encode(['ok' => true]);
  exit;
}

// Límite simple: 1 envío cada 30 segundos por sesión.
session_start();
if (isset($_SESSION['ultimo_envio']) && time() - $_SESSION['ultimo_envio'] < 30) {
  http_response_code(429);
  echo json_encode(['ok' => false, 'error' => 'Espera unos segundos antes de reenviar.']);
  exit;
}

function limpiar($v, $max = 5000) {
  $v = trim((string)($v ?? ''));
  $v = str_replace(["\r\n", "\r"], "\n", $v);
  return mb_substr(strip_tags($v), 0, $max);
}
function sinSaltos($v) { return preg_replace('/[\r\n]+/', ' ', $v); }

$nombre   = sinSaltos(limpiar($_POST['nombre'] ?? '', 120));
$telefono = sinSaltos(limpiar($_POST['telefono'] ?? '', 40));
$email    = sinSaltos(limpiar($_POST['email'] ?? '', 160));
$asunto   = sinSaltos(limpiar($_POST['asunto'] ?? 'Cotización web', 160));
$mensaje  = limpiar($_POST['mensaje'] ?? '');

if ($nombre === '' || strlen(preg_replace('/\D/', '', $telefono)) < 8 || $mensaje === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Faltan datos obligatorios.']);
  exit;
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  $email = '';
}

$cuerpo  = "Nueva solicitud desde el sitio web Anlli Delici\n";
$cuerpo .= "==============================================\n\n";
$cuerpo .= $mensaje . "\n\n";
$cuerpo .= "Fecha de envío: " . date('d-m-Y H:i') . "\n";

$headers   = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'From: Anlli Delici Web <' . $REMITENTE . '>';
if ($email !== '') $headers[] = 'Reply-To: ' . $nombre . ' <' . $email . '>';

$ok = @mail($DESTINO, '=?UTF-8?B?' . base64_encode($asunto) . '?=', $cuerpo, implode("\r\n", $headers), '-f' . $REMITENTE);

if ($ok) {
  $_SESSION['ultimo_envio'] = time();
  echo json_encode(['ok' => true]);
} else {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'No se pudo enviar el correo.']);
}
