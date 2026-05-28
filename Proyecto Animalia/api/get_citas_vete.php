<?php
session_start();
header('Content-Type: application/json');
include 'config.php';

if (!isset($_SESSION['id_persona'])) {
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}

$id_logueado = $_SESSION['id_persona'];


$sql = "SELECT c.id_cita, c.fecha, c.hora, c.motivo, c.id_mascota,
               p.nombre_usuario AS cliente, 
               m.nombre AS mascota, m.especie 
        FROM cita c 
        JOIN persona p ON c.id_cliente = p.id_persona 
        JOIN mascotas m ON c.id_mascota = m.id_mascota 
        WHERE c.id_veterinario = ? 
        AND c.estado = 'pendiente'
        ORDER BY c.fecha ASC, c.hora ASC";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id_logueado);
$stmt->execute();
$result = $stmt->get_result();

$data = [];
while($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode(['success' => true, 'data' => $data]);