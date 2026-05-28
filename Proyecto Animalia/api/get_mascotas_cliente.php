<?php
ob_start();
error_reporting(0);
ini_set('display_errors', 0);
header('Content-Type: application/json');
session_start();

include 'config.php';

$response = ["success" => false, "data" => [], "message" => ""];


if (!isset($_SESSION['id_persona'])) {
    ob_clean();
    echo json_encode(["success" => false, "message" => "No hay sesión activa"]);
    exit;
}

$id_persona = $_SESSION['id_persona'];

try {
  
    $sql = "SELECT id_mascota, nombre, especie FROM mascotas WHERE id_cliente = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id_persona);
    $stmt->execute();
    $result = $stmt->get_result();

    $mascotas = [];
    while ($row = $result->fetch_assoc()) {
        $mascotas[] = $row;
    }

    $response["success"] = true;
    $response["data"] = $mascotas;

} catch (Exception $e) {
    $response["message"] = $e->getMessage();
}

ob_clean();
echo json_encode($response);