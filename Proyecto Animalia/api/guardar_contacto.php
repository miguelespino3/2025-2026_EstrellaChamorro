<?php

error_reporting(0);
ini_set('display_errors', 0);

include 'config.php';

header('Content-Type: application/json');

try {
    
    $json = file_get_contents('php://input');
    $datos = json_decode($json, true);

    if (!$datos) {
        echo json_encode(["exito" => false, "error" => "No llegaron datos al servidor"]);
        exit;
    }

    $nombre  = $datos['nombre'];
    $email   = $datos['email'];
    $asunto  = $datos['asunto'];
    $mensaje = $datos['mensaje'];
    $destino = $datos['destino'] ?? 'admin';
    $estado  = 'pendiente';

  
    $sql = "INSERT INTO contactos (nombre, email, asunto, mensaje, estado, destino) VALUES (?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    
    if (!$stmt) {
        echo json_encode(["exito" => false, "error" => "Error en tabla: " . $conn->error]);
        exit;
    }

    $stmt->bind_param("ssssss", $nombre, $email, $asunto, $mensaje, $estado, $destino);
    
    if ($stmt->execute()) {
        echo json_encode(["exito" => true]);
    } else {
        echo json_encode(["exito" => false, "error" => "No se pudo guardar: " . $stmt->error]);
    }

} catch (Exception $e) {
    echo json_encode(["exito" => false, "error" => "Excepción: " . $e->getMessage()]);
}
?>