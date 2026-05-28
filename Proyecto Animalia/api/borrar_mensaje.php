<?php
// Evitamos que cualquier error de PHP ensucie el JSON
error_reporting(0);
ini_set('display_errors', 0);

include 'config.php';
session_start();

header('Content-Type: application/json');

// 1. Verificamos permisos
if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'admin' && $_SESSION['rol'] !== 'veterinario')) {
    echo json_encode(["exito" => false, "error" => "No tienes permiso"]);
    exit;
}

// 2. Obtenemos el ID desde la URL
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id > 0) {
    // 3. SEGÚN TU IMAGEN: La tabla es 'contactos' y la columna 'id_contacto'
    $sql = "DELETE FROM contactos WHERE id_contacto = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(["exito" => true]);
        } else {
            echo json_encode(["exito" => false, "error" => "No se encontró el mensaje en la base de datos."]);
        }
    } else {
        echo json_encode(["exito" => false, "error" => $conn->error]);
    }
} else {
    echo json_encode(["exito" => false, "error" => "ID no válido recibido"]);
}
exit;
?>