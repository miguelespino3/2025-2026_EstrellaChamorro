<?php
error_reporting(0);
ini_set('display_errors', 0);
header('Content-Type: application/json');

include 'config.php'; 

try {
    $id = isset($_GET['id']) ? intval($_GET['id']) : 0;

    if ($id <= 0) {
        throw new Exception("ID de mensaje no válido.");
    }

    // Preparamos la consulta para evitar inyección SQL
    $stmt = $conn->prepare("DELETE FROM contactos WHERE id_contacto = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(["success" => true]);
    } else {
        throw new Exception("No se pudo eliminar el registro de la base de datos.");
    }

    $stmt->close();
    $conn->close();

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>