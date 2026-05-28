<?php
// Silenciamos errores de texto para no romper el JSON
error_reporting(0);
ini_set('display_errors', 0);

header('Content-Type: application/json');


$ruta_config = 'config.php'; 

try {
    if (!file_exists($ruta_config)) {
        throw new Exception("Archivo de configuracion no encontrado.");
    }
    include $ruta_config;

   
    $sql = "SELECT id_contacto, nombre, email, asunto, mensaje, fecha FROM contactos WHERE destino = 'admin' ORDER BY fecha DESC";
    $result = $conn->query($sql);

    if (!$result) {
        throw new Exception("Error en la base de datos: " . $conn->error);
    }

    $mensajes = [];
    while ($row = $result->fetch_assoc()) {
        $mensajes[] = $row;
    }

    echo json_encode($mensajes);

} catch (Exception $e) {
    // Si algo falla, enviamos el error en formato JSON
    echo json_encode(["error" => $e->getMessage()]);
}