<?php
error_reporting(0);
ini_set('display_errors', 0);
include 'config.php';
header('Content-Type: application/json');

if (isset($_GET['id_mascota'])) {
    $id = (int)$_GET['id_mascota'];
  
  $sql = "SELECT H.descripcion, H.observaciones, H.fecha, P.nombre_usuario as veterinario 
            FROM historial H
            LEFT JOIN persona P ON H.id_veterinario = P.id_persona
            WHERE H.id_mascota = ? 
            ORDER BY H.fecha DESC";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $lista = [];
    while ($row = $result->fetch_assoc()) {
        $lista[] = $row;
    }
    echo json_encode(["success" => true, "data" => $lista]);
} else {
    echo json_encode(["success" => false]);
}