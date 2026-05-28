<?php
session_start();

header('Content-Type: application/json');
include 'config.php';

if (!isset($_SESSION['id_persona'])) {
    echo json_encode(['success' => false, 'message' => 'No hay sesión']);
    exit;
}

$id = $_SESSION['id_persona'];


$sql = "SELECT nombre_usuario, telefono, especialidad, biografia, foto FROM veterinario WHERE id_veterinario = '$id'";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $row['success'] = true;
    echo json_encode($row);
} else {
    echo json_encode(['success' => false, 'message' => 'Veterinario no encontrado']);
}
?>