<?php
// Evita que cualquier error de PHP ensucie la respuesta JSON
error_reporting(0);
ini_set('display_errors', 0);

include 'config.php';
session_start();

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);


if (isset($_SESSION['id_persona'], $data['id_mascota'], $data['descripcion'])) {
    
    $id_m    = (int)$data['id_mascota'];
    $desc    = $data['descripcion'];
    $obs     = $data['observaciones'] ?? '';
    $fecha   = date('Y-m-d');
    $id_vete = $_SESSION['id_persona'];

    if ($id_m <= 0) {
        echo json_encode(["success" => false, "message" => "ID de mascota no válido"]);
        exit;
    }

    $sql = "INSERT INTO historial (descripcion, observaciones, fecha, id_mascota, id_veterinario) 
            VALUES (?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssii", $desc, $obs, $fecha, $id_m, $id_vete);

    if ($stmt->execute()) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => "Error BD: " . $stmt->error]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Faltan datos o sesión caducada"]);
}
?>