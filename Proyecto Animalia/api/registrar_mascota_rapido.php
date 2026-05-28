<?php

ob_start();
error_reporting(0);
ini_set('display_errors', 0);

header('Content-Type: application/json');

session_start();


include 'config.php'; 

$response = ["success" => false, "message" => "Error desconocido"];


if (!isset($_SESSION['id_persona'])) {
    ob_clean();
    echo json_encode([
        "success" => false, 
        "message" => "El servidor no reconoce tu sesión. Por favor, cierra sesión en la web y vuelve a entrar para refrescar la cookie."
    ]);
    exit;
}

$id_cliente = $_SESSION['id_persona'];
$nombre = $_POST['nombre'] ?? '';
$especie = $_POST['especie'] ?? '';
$raza = $_POST['raza'] ?? '';
$edad = $_POST['edad'] ?? 0;

try {

    $sql = "INSERT INTO mascotas (nombre, especie, raza, edad, id_cliente) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssii", $nombre, $especie, $raza, $edad, $id_cliente);

    if ($stmt->execute()) {
        $response = ["success" => true, "message" => "¡Mascota registrada!"];
    } else {
        $response["message"] = "Error en BD: " . $stmt->error;
    }
} catch (Exception $e) {
    $response["message"] = "Excepción: " . $e->getMessage();
}


ob_clean();
echo json_encode($response);