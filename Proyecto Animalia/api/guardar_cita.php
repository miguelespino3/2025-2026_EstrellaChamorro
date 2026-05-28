<?php
ob_start(); 
session_start();
include 'config.php'; 
header('Content-Type: application/json');

$response = ["success" => false, "message" => ""];

try {
  
    if (!isset($_SESSION['id_persona'])) {
        throw new Exception("Sesión no iniciada. Por favor, cierra sesión y vuelve a entrar.");
    }

    $id_cliente = $_SESSION['id_persona']; 
    $id_mascota = $_POST['id_mascota'] ?? null; 
    $id_vete = $_POST['id_veterinario'] ?? null;
    $fecha = $_POST['fecha'] ?? null;
    $hora = $_POST['hora'] ?? null;
    $motivo = $_POST['motivo'] ?? '';

    if (!$id_mascota || !$id_vete || !$fecha || !$hora) {
        throw new Exception("Faltan datos obligatorios (mascota, veterinario, fecha u hora).");
    }


    $sql = "INSERT INTO cita (fecha, hora, motivo, id_cliente, id_veterinario, id_mascota) VALUES (?, ?, ?, ?, ?, ?)";
    
    $stmtCita = $conn->prepare($sql);
    
    if (!$stmtCita) {
        throw new Exception("Error en la base de datos: " . $conn->error);
    }

    $stmtCita->bind_param("sssiii", $fecha, $hora, $motivo, $id_cliente, $id_vete, $id_mascota);

    if ($stmtCita->execute()) {
        $response["success"] = true;
        $response["message"] = "¡Cita reservada con éxito!";
    } else {
        throw new Exception("No se pudo guardar: " . $stmtCita->error);
    }

} catch (Exception $e) {
    $response["message"] = $e->getMessage();
}

ob_end_clean();
echo json_encode($response);